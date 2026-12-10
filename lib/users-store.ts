import "server-only";
import { randomBytes, scryptSync } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";

/**
 * Users who can sign in, managed from /admin/users.
 * Stored as JSON next to the jobs data (JOBS_DATA_DIR, default ./data).
 * Passwords are only ever stored as salted scrypt hashes.
 */

export type Role = "admin" | "poster";

export type StoredUser = {
  email: string;
  passwordHash: string;
  role: Role;
  /** Bumped on password reset; sessions carrying an older value are rejected. */
  sessionVersion: number;
  createdAt: string;
  createdBy: string;
};

const MAX_USERS = 500;
const DATA_DIR = process.env.JOBS_DATA_DIR || path.join(process.cwd(), "data");
const FILE = path.join(DATA_DIR, "users.json");

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  return `scrypt$${salt}$${scryptSync(password, salt, 64).toString("hex")}`;
}

// Serialise read-modify-write cycles so concurrent requests can't clobber each other.
let queue: Promise<unknown> = Promise.resolve();
function locked<T>(fn: () => Promise<T>): Promise<T> {
  const run = queue.then(fn, fn);
  queue = run.catch(() => undefined);
  return run;
}

export async function readUsers(): Promise<StoredUser[]> {
  try {
    const parsed = JSON.parse(await fs.readFile(FILE, "utf8"));
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw err;
  }
}

async function writeUsers(users: StoredUser[]) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tmp = `${FILE}.${process.pid}.tmp`;
  // 0600: only the app's own OS user can read the hashes.
  await fs.writeFile(tmp, JSON.stringify(users, null, 2), { encoding: "utf8", mode: 0o600 });
  await fs.rename(tmp, FILE);
}

export async function findUser(email: string): Promise<StoredUser | null> {
  const users = await readUsers();
  return users.find((u) => u.email === email) ?? null;
}

export function createUser(input: {
  email: string;
  password: string;
  role: Role;
  createdBy: string;
}): Promise<StoredUser | "exists" | "limit"> {
  return locked(async () => {
    const users = await readUsers();
    if (users.some((u) => u.email === input.email)) return "exists";
    if (users.length >= MAX_USERS) return "limit";
    const user: StoredUser = {
      email: input.email,
      passwordHash: hashPassword(input.password),
      role: input.role,
      sessionVersion: 1,
      createdAt: new Date().toISOString(),
      createdBy: input.createdBy,
    };
    await writeUsers([...users, user]);
    return user;
  });
}

/** Sets a new password and signs the user out everywhere. Returns the new sessionVersion. */
export function setPassword(email: string, password: string): Promise<number | "not-found"> {
  return locked(async () => {
    const users = await readUsers();
    const user = users.find((u) => u.email === email);
    if (!user) return "not-found";
    user.passwordHash = hashPassword(password);
    user.sessionVersion += 1;
    await writeUsers(users);
    return user.sessionVersion;
  });
}

export function setRole(email: string, role: Role): Promise<"ok" | "not-found"> {
  return locked(async () => {
    const users = await readUsers();
    const user = users.find((u) => u.email === email);
    if (!user) return "not-found";
    user.role = role;
    await writeUsers(users);
    return "ok";
  });
}

export function deleteUser(email: string): Promise<"ok" | "not-found"> {
  return locked(async () => {
    const users = await readUsers();
    const next = users.filter((u) => u.email !== email);
    if (next.length === users.length) return "not-found";
    await writeUsers(next);
    return "ok";
  });
}
