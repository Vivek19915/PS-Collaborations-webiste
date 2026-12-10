import { NextResponse } from "next/server";
import { z } from "zod";
import {
  authConfigured,
  clearLoginFailures,
  clientIp,
  loginBlocked,
  recordLoginFailure,
  startSession,
  verifyCredentials,
} from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const loginSchema = z.object({
  email: z.string().trim().min(1).max(254),
  password: z.string().min(1).max(256),
});

export async function POST(request: Request) {
  if (!authConfigured()) {
    console.error("Login attempted but AUTH_SECRET is not configured (min 16 chars).");
    return NextResponse.json(
      { error: "Sign-in isn't set up on this site yet. Please contact the administrator." },
      { status: 503 }
    );
  }

  const ip = clientIp(request);
  if (loginBlocked(ip)) {
    return NextResponse.json(
      { error: "Too many attempts. Please wait 15 minutes and try again." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }
  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Enter your email and password." }, { status: 400 });
  }

  const account = await verifyCredentials(parsed.data.email, parsed.data.password);
  if (!account) {
    recordLoginFailure(ip);
    return NextResponse.json({ error: "Incorrect email or password." }, { status: 401 });
  }

  clearLoginFailures(ip);
  await startSession(account.email, account.sessionVersion);
  return NextResponse.json({
    user: { email: account.email, role: account.role, permanent: account.permanent },
  });
}
