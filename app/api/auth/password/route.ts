import { NextResponse } from "next/server";
import { readJsonBody } from "@/lib/http";
import { requireSession, startSession, verifyCredentials } from "@/lib/auth";
import { clientIp, limits, tooManyRequests } from "@/lib/rate-limit";
import { busyResponse, HashBusyError } from "@/lib/password-hash";
import { setPassword } from "@/lib/users-store";
import { changeOwnPasswordSchema } from "@/lib/validations/user";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const TOO_MANY = "Too many attempts. Please wait a while and try again.";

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

  const { email } = auth.session;
  const ip = clientIp(request);
  const wait = limits.loginByIp.retryAfter(ip) || limits.loginByAccount.retryAfter(email);
  if (wait) return tooManyRequests(wait, TOO_MANY);

  const read = await readJsonBody(request);
  if (read.response) return read.response;
  const { body } = read;
  const parsed = changeOwnPasswordSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Please check the form." },
      { status: 400 }
    );
  }

  let current;
  try {
    current = await verifyCredentials(email, parsed.data.currentPassword);
  } catch (err) {
    if (err instanceof HashBusyError) return busyResponse();
    throw err;
  }
  if (!current) {
    limits.loginByIp.hit(ip);
    limits.loginByAccount.hit(email);
    return NextResponse.json({ error: "Your current password is incorrect." }, { status: 400 });
  }
  limits.loginByAccount.reset(email);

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
