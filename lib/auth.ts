import "server-only";
import { createHmac, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { findUser, type Role } from "@/lib/users-store";

/**
 * Login for job posting and user management.
 *
 * Two sources of accounts:
 *  - ADMIN_ACCOUNTS (env): permanent admins, "email:password" pairs, comma-separated.
 *    They can't be edited or removed from the website — the emergency key.
 *    Generate a hashed password with `npm run hash-password -- 'your-password'`.
 *  - users.json in DATA_DIR (lib/data-dir.ts): everyone added from /admin/users.
 *
 * AUTH_SECRET (env) signs the session cookie so it can't be forged or edited.
 */

export const SESSION_COOKIE = "psc_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

export type SessionUser = {
  email: string;
  role: Role;
  /** True for ADMIN_ACCOUNTS entries: not editable from the website. */
  permanent: boolean;
};

type Account = SessionUser & { passwordHash: string; sessionVersion: number };

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

/** Permanent admins from the ADMIN_ACCOUNTS environment variable. */
export function envAdmins(): { email: string; password: string }[] {
  return (process.env.ADMIN_ACCOUNTS ?? "")
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean)
    .map((entry) => {
      const sep = entry.indexOf(":");
      if (sep <= 0) return null;
      return { email: normalizeEmail(entry.slice(0, sep)), password: entry.slice(sep + 1) };
    })
    .filter((a): a is { email: string; password: string } => !!a && !!a.password);
}

export function isEnvAdmin(email: string): boolean {
  return envAdmins().some((a) => a.email === email);
}

async function findAccount(email: string): Promise<Account | null> {
  const env = envAdmins().find((a) => a.email === email);
  if (env) {
    return { email, role: "admin", permanent: true, passwordHash: env.password, sessionVersion: 0 };
  }
  const user = await findUser(email);
  if (!user) return null;
  return {
    email: user.email,
    role: user.role,
    permanent: false,
    passwordHash: user.passwordHash,
    sessionVersion: user.sessionVersion,
  };
}

function getSecret(): string | null {
  const secret = process.env.AUTH_SECRET;
  return secret && secret.length >= 16 ? secret : null;
}

/** Login needs a signing secret; without it nobody can sign in. */
export function authConfigured(): boolean {
  return !!getSecret();
}

function safeEqual(a: string, b: string): boolean {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  if (ab.length !== bb.length) {
    // Still spend the comparison time so length isn't leaked by timing.
    timingSafeEqual(ab, ab);
    return false;
  }
  return timingSafeEqual(ab, bb);
}

/**
 * `stored` is "scrypt$salt$hash" (users.json), "scrypt:salt:hash" (env files — Next.js expands
 * `$` in .env files, so the hash script prints this form), or, for env admins, a plain password.
 */
function passwordMatches(stored: string, given: string): boolean {
  if (stored.startsWith("scrypt$") || stored.startsWith("scrypt:")) {
    const [, salt, hash] = stored.split(stored[6]);
    if (!salt || !hash) return false;
    return safeEqual(scryptSync(given, salt, 64).toString("hex"), hash);
  }
  return safeEqual(stored, given);
}

const DUMMY_HASH = `scrypt$00000000000000000000000000000000$${"0".repeat(128)}`;

/** Returns the account when the credentials are valid, otherwise null. */
export async function verifyCredentials(email: string, password: string): Promise<Account | null> {
  const account = await findAccount(normalizeEmail(email));
  // Hash even for unknown emails so response time doesn't reveal which accounts exist.
  const ok = passwordMatches(account?.passwordHash ?? DUMMY_HASH, password);
  return account && ok ? account : null;
}

function sign(payload: string, secret: string): string {
  return createHmac("sha256", secret).update(payload).digest("base64url");
}

function createToken(email: string, sessionVersion: number, secret: string): string {
  const payload = Buffer.from(
    JSON.stringify({ email, v: sessionVersion, exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS })
  ).toString("base64url");
  return `${payload}.${sign(payload, secret)}`;
}

async function readToken(token: string | undefined): Promise<SessionUser | null> {
  const secret = getSecret();
  if (!token || !secret) return null;
  const [payload, signature] = token.split(".");
  if (!payload || !signature || !safeEqual(sign(payload, secret), signature)) return null;
  let data: { email?: unknown; v?: unknown; exp?: unknown };
  try {
    data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
  } catch {
    return null;
  }
  if (typeof data.email !== "string" || typeof data.v !== "number" || typeof data.exp !== "number") {
    return null;
  }
  if (data.exp < Math.floor(Date.now() / 1000)) return null;
  // The account must still exist, and its password must not have been reset since this login.
  const account = await findAccount(data.email);
  if (!account || account.sessionVersion !== data.v) return null;
  return { email: account.email, role: account.role, permanent: account.permanent };
}

/** The signed-in user for the current request, or null. Role is always read fresh. */
export async function getSession(): Promise<SessionUser | null> {
  const store = await cookies();
  return readToken(store.get(SESSION_COOKIE)?.value);
}

export async function startSession(email: string, sessionVersion: number): Promise<void> {
  const secret = getSecret();
  if (!secret) throw new Error("AUTH_SECRET is not configured");
  const store = await cookies();
  store.set(SESSION_COOKIE, createToken(email, sessionVersion, secret), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });
}

export async function endSession(): Promise<void> {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
}

/** For route handlers: the session, or a ready-made 401/403 response. */
export async function requireSession(
  opts: { admin?: boolean } = {}
): Promise<{ session: SessionUser; response?: never } | { session?: never; response: NextResponse }> {
  const session = await getSession();
  if (!session) {
    return { response: NextResponse.json({ error: "Please sign in to continue." }, { status: 401 }) };
  }
  if (opts.admin && session.role !== "admin") {
    return { response: NextResponse.json({ error: "Only admins can do this." }, { status: 403 }) };
  }
  return { session };
}

/* Simple in-memory brute-force guard: 10 failed attempts per key per 15 minutes. */
const FAIL_WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILS = 10;
const failures = new Map<string, { count: number; resetAt: number }>();

export function loginBlocked(key: string): boolean {
  const entry = failures.get(key);
  if (!entry) return false;
  if (entry.resetAt < Date.now()) {
    failures.delete(key);
    return false;
  }
  return entry.count >= MAX_FAILS;
}

export function recordLoginFailure(key: string): void {
  const now = Date.now();
  const entry = failures.get(key);
  if (!entry || entry.resetAt < now) {
    failures.set(key, { count: 1, resetAt: now + FAIL_WINDOW_MS });
  } else {
    entry.count += 1;
  }
  if (failures.size > 5000) {
    for (const [k, v] of failures) if (v.resetAt < now) failures.delete(k);
  }
}

export function clearLoginFailures(key: string): void {
  failures.delete(key);
}

export function clientIp(request: Request): string {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}
