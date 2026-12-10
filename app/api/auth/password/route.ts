import { NextResponse } from "next/server";
import {
  clearLoginFailures,
  clientIp,
  loginBlocked,
  recordLoginFailure,
  requireSession,
  startSession,
  verifyCredentials,
} from "@/lib/auth";
import { setPassword } from "@/lib/users-store";
import { changeOwnPasswordSchema } from "@/lib/validations/user";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Signed-in user changes their own password. Other devices are signed out; this one stays in. */
export async function POST(request: Request) {
  const auth = await requireSession();
  if (auth.response) return auth.response;
  if (auth.session.permanent) {
    return NextResponse.json(
      { error: "Your password is set in the server settings (ADMIN_ACCOUNTS) and can't be changed here." },
      { status: 403 }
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
  const parsed = changeOwnPasswordSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Please check the form." },
      { status: 400 }
    );
  }

  const { email } = auth.session;
  if (!(await verifyCredentials(email, parsed.data.currentPassword))) {
    recordLoginFailure(ip);
    return NextResponse.json({ error: "Your current password is incorrect." }, { status: 400 });
  }
  clearLoginFailures(ip);

  try {
    const version = await setPassword(email, parsed.data.newPassword);
    if (version === "not-found") {
      return NextResponse.json({ error: "Please sign in to continue." }, { status: 401 });
    }
    await startSession(email, version);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Changing password failed:", err);
    return NextResponse.json({ error: "Couldn't change your password. Please try again." }, { status: 500 });
  }
}
