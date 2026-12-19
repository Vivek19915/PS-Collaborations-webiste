import "server-only";
import { NextResponse } from "next/server";

/**
 * In-memory rate limiting.
 *
 * Counts live in this server process: they reset when the app restarts, and
 * each process keeps its own. That suits a single Node process (Hostinger's
 * setup). If the site ever runs as several instances, move the counts to a
 * shared store such as Redis.
 */

type Bucket = { count: number; resetAt: number };

const MAX_KEY_LENGTH = 200;

export type RateLimiter = {
  /** Seconds until `key` may act again, or 0 if it isn't blocked. Doesn't count anything. */
  retryAfter(key: string): number;
  /** Counts one action for `key`. */
  hit(key: string): void;
  /** Counts one action if `key` isn't blocked. Returns seconds to wait, or 0 if allowed. */
  consume(key: string): number;
  reset(key: string): void;
};

/**
 * Fixed-window limiter: `limit` actions per key per `windowMs`. Holds at most
 * `maxKeys` keys, so a flood of distinct keys can't grow memory without bound;
 * when full, expired keys go first, then the oldest.
 */
export function createRateLimiter(opts: { limit: number; windowMs: number; maxKeys?: number }): RateLimiter {
  const { limit, windowMs, maxKeys = 10_000 } = opts;
  const buckets = new Map<string, Bucket>();

  const live = (key: string, now: number) => {
    const bucket = buckets.get(key);
    if (bucket && bucket.resetAt <= now) {
      buckets.delete(key);
      return undefined;
    }
    return bucket;
  };

  const makeRoom = (now: number) => {
    if (buckets.size < maxKeys) return;
    for (const [k, b] of buckets) if (b.resetAt <= now) buckets.delete(k);
    // Still full: drop the oldest tenth (Map keeps insertion order).
    for (const k of buckets.keys()) {
      if (buckets.size < maxKeys * 0.9) break;
      buckets.delete(k);
    }
  };

  const retryAfter = (rawKey: string) => {
    const now = Date.now();
    const bucket = live(rawKey.slice(0, MAX_KEY_LENGTH), now);
    return bucket && bucket.count >= limit ? Math.max(1, Math.ceil((bucket.resetAt - now) / 1000)) : 0;
  };

  const hit = (rawKey: string) => {
    const key = rawKey.slice(0, MAX_KEY_LENGTH);
    const now = Date.now();
    const bucket = live(key, now);
    if (bucket) {
      bucket.count += 1;
      return;
    }
    makeRoom(now);
    buckets.set(key, { count: 1, resetAt: now + windowMs });
  };

  return {
    retryAfter,
    hit,
    consume(key) {
      const wait = retryAfter(key);
      if (!wait) hit(key);
      return wait;
    },
    reset(key) {
      buckets.delete(key.slice(0, MAX_KEY_LENGTH));
    },
  };
}

function positiveInt(value: string | undefined, fallback: number): number {
  const n = Number(value);
  return Number.isInteger(n) && n > 0 ? n : fallback;
}

const MINUTE = 60 * 1000;
const HOUR = 60 * MINUTE;

/** Every limit the site enforces, in one place. */
export const limits = {
  /** Failed sign-ins (and wrong current passwords) per IP. */
  loginByIp: createRateLimiter({ limit: 10, windowMs: 15 * MINUTE }),
  /** Failed sign-ins per account, so guessing from many IPs is still capped. */
  loginByAccount: createRateLimiter({ limit: 20, windowMs: HOUR }),
  /** Contact form submissions per IP. */
  contactByIp: createRateLimiter({ limit: 5, windowMs: HOUR }),
  /** Job applications per IP. */
  applyByIp: createRateLimiter({ limit: 5, windowMs: HOUR }),
  /**
   * Emails sent by the contact and apply forms together, site-wide. Keeps the
   * Resend quota from being used up even by an attacker with many IPs.
   */
  emailsPerDay: createRateLimiter({
    limit: positiveInt(process.env.EMAIL_DAILY_LIMIT, 80),
    windowMs: 24 * HOUR,
  }),
  /** Job posts, edits and deletions per signed-in account. */
  jobWritesByAccount: createRateLimiter({ limit: 30, windowMs: HOUR }),
  /** Blog posts, edits and deletions per account. */
  blogWritesByAccount: createRateLimiter({ limit: 30, windowMs: HOUR }),
  /** Blog image uploads per account. */
  blogImageUploadsByAccount: createRateLimiter({ limit: 60, windowMs: HOUR }),
  /** User additions, resets, role changes and removals per admin. */
  adminWritesByAccount: createRateLimiter({ limit: 30, windowMs: HOUR }),
};

/** A 429 response with a Retry-After header. */
export function tooManyRequests(retryAfterSeconds: number, error: string): NextResponse {
  return NextResponse.json(
    { error },
    { status: 429, headers: { "Retry-After": String(retryAfterSeconds) } }
  );
}

/**
 * The visitor's IP address, for rate limiting.
 *
 * X-Forwarded-For is a list that anyone can start with fake entries; each
 * proxy in front of the app appends the address it saw. Only the entries
 * added by our own proxies can be trusted, so read from the right:
 * TRUSTED_PROXY_COUNT (default 1) is how many proxies sit in front of the app.
 */
export function clientIp(request: Request): string {
  const entries = (request.headers.get("x-forwarded-for") ?? "")
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean);
  if (!entries.length) return "unknown";
  const hops = positiveInt(process.env.TRUSTED_PROXY_COUNT, 1);
  return entries[Math.max(0, entries.length - hops)];
}
