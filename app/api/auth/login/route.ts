import { NextResponse } from "next/server";
import { z } from "zod";
import { readJsonBody } from "@/lib/http";
import { authConfigured, isEnvAdmin, normalizeEmail, startSession, verifyCredentials } from "@/lib/auth";
import { clientIp, limits, tooManyRequests } from "@/lib/rate-limit";
import { busyResponse, HashBusyError } from "@/lib/password-hash";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const loginSchema = z.object({
  email: z.string().trim().min(1).max(254),
  password: z.string().min(1).max(256),
});

const TOO_MANY = "Too many attempts. Please wait a while and try again.";

export async function POST(request: Request) {
  if (!authConfigured()) {
    console.error("Login attempted but AUTH_SECRET is not configured (min 16 chars).");
    return NextResponse.json(
      { error: "Sign-in isn't set up on this site yet. Please contact the administrator." },
      { status: 503 }
    );
  }

  const ip = clientIp(request);
  const ipWait = limits.loginByIp.retryAfter(ip);
  if (ipWait) return tooManyRequests(ipWait, TOO_MANY);

  const read = await readJsonBody(request);
  if (read.response) return read.response;
  const { body } = read;
  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Enter your email and password." }, { status: 400 });
  }

  const email = normalizeEmail(parsed.data.email);
  // Permanent admins are exempt from the per-account limit, so an attacker
  // can't lock them out; they are still limited per IP.
  const accountLimited = !isEnvAdmin(email);
  const accountWait = accountLimited ? limits.loginByAccount.retryAfter(email) : 0;
  if (accountWait) return tooManyRequests(accountWait, TOO_MANY);

  let account;
  try {
    account = await verifyCredentials(email, parsed.data.password);
  } catch (err) {
    if (err instanceof HashBusyError) return busyResponse();
    throw err;
  }
  if (!account) {
    limits.loginByIp.hit(ip);
    if (accountLimited) limits.loginByAccount.hit(email);
    return NextResponse.json({ error: "Incorrect email or password." }, { status: 401 });
  }

  // Only the account's own count is cleared: clearing the IP's count would let
  // someone with one valid account reset it between guesses at other accounts.
  limits.loginByAccount.reset(email);
  await startSession(account.email, account.sessionVersion);
  return NextResponse.json({
    user: { email: account.email, role: account.role, permanent: account.permanent },
  });
}
