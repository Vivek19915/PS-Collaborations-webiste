import "server-only";
import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";

/**
 * Password hashing that doesn't freeze the site.
 *
 * scrypt is slow on purpose. The synchronous version blocked the whole server
 * while it ran, so a flood of sign-in attempts stalled every visitor. This
 * runs it on Node's worker threads instead, at most MAX_CONCURRENT at a time:
 * those threads also serve file reads, so leaving some free keeps pages fast.
 * Sign-in attempts beyond the waiting line are refused with HashBusyError.
 */

const MAX_CONCURRENT = 2;
const MAX_WAITING = 20;

let active = 0;
const waiting: (() => void)[] = [];

/** Too many password checks are already queued; the caller should answer "try again shortly". */
export class HashBusyError extends Error {
  constructor() {
    super("Password hashing is busy");
    this.name = "HashBusyError";
  }
}

/** Runs `fn` in a hashing slot. `queueLimit: false` always waits (for admin actions, which are rare). */
async function withSlot<T>(fn: () => Promise<T>, queueLimit: boolean): Promise<T> {
  if (active < MAX_CONCURRENT) {
    active += 1;
  } else {
    if (queueLimit && waiting.length >= MAX_WAITING) throw new HashBusyError();
    // The finishing task hands its slot straight to us, so `active` stays the same.
    await new Promise<void>((resolve) => waiting.push(resolve));
  }
  try {
    return await fn();
  } finally {
    const next = waiting.shift();
    if (next) next();
    else active -= 1;
  }
}

function scryptHex(password: string, salt: string): Promise<string> {
  return new Promise((resolve, reject) => {
    scrypt(password, salt, 64, (err, key) => (err ? reject(err) : resolve(key.toString("hex"))));
  });
}

/** The reply for HashBusyError: a 503 the sign-in forms show as-is. */
export function busyResponse(): Response {
  return Response.json(
    { error: "We're getting a lot of sign-in attempts right now. Please try again in a few seconds." },
    { status: 503, headers: { "Retry-After": "5" } }
  );
}

export function safeEqual(a: string, b: string): boolean {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  if (ab.length !== bb.length) {
    // Still spend the comparison time so length isn't leaked by timing.
    timingSafeEqual(ab, ab);
    return false;
  }
  return timingSafeEqual(ab, bb);
}

/** A new salted hash, stored as "scrypt$salt$hash". */
export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16).toString("hex");
  const hash = await withSlot(() => scryptHex(password, salt), false);
  return `scrypt$${salt}$${hash}`;
}

/**
 * `stored` is "scrypt$salt$hash" (users.json), "scrypt:salt:hash" (env files — Next.js expands
 * `$` in .env files, so the hash script prints this form), or, for env admins, a plain password.
 * Throws HashBusyError when too many checks are already waiting.
 */
export async function passwordMatches(stored: string, given: string): Promise<boolean> {
  if (stored.startsWith("scrypt$") || stored.startsWith("scrypt:")) {
    const [, salt, hash] = stored.split(stored[6]);
    if (!salt || !hash) return false;
    return safeEqual(await withSlot(() => scryptHex(given, salt), true), hash);
  }
  return safeEqual(stored, given);
}
