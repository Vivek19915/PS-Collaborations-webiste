import { NextResponse } from "next/server";
import { readJsonBody } from "@/lib/http";
import { limits, tooManyRequests } from "@/lib/rate-limit";
import { isEnvAdmin, normalizeEmail, requireSession } from "@/lib/auth";
import { deleteUser, setPassword, setRole } from "@/lib/users-store";
import { updateUserSchema } from "@/lib/validations/user";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Params = { params: Promise<{ email: string }> };

/** The email from the URL. A stray "%" made decodeURIComponent throw, which surfaced as a 500. */
function emailParam(raw: string): string {
  let value = raw;
  try {
    value = decodeURIComponent(raw);
  } catch {
    // Not percent-encoded: use it as it is.
  }
  return normalizeEmail(value);
}

function notFound() {
  return NextResponse.json({ error: "That user no longer exists." }, { status: 404 });
}

function permanent() {
  return NextResponse.json(
    { error: "This admin is set in the server settings and can't be changed here." },
    { status: 403 }
  );
}

/** Reset a user's password ({ password }) or change their role ({ role }). */
export async function PATCH(request: Request, { params }: Params) {
  const auth = await requireSession({ admin: true });
  if (auth.response) return auth.response;
  const wait = limits.adminWritesByAccount.consume(auth.session.email);
  if (wait) return tooManyRequests(wait, "You've made a lot of user changes in a short time. Please wait a while and try again.");
  const email = emailParam((await params).email);
  if (isEnvAdmin(email)) return permanent();

  const read = await readJsonBody(request);
  if (read.response) return read.response;
  const { body } = read;
  const parsed = updateUserSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Please check the form." },
      { status: 400 }
    );
  }

  try {
    if ("password" in parsed.data) {
      const result = await setPassword(email, parsed.data.password);
      if (result === "not-found") return notFound();
      console.info(`Password for ${email} reset by ${auth.session.email}`);
      return NextResponse.json({ ok: true });
    }

    if (email === auth.session.email) {
      return NextResponse.json({ error: "You can't change your own role." }, { status: 400 });
    }
    const result = await setRole(email, parsed.data.role);
    if (result === "not-found") return notFound();
    console.info(`Role for ${email} set to ${parsed.data.role} by ${auth.session.email}`);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Updating user failed:", err);
    return NextResponse.json({ error: "Couldn't save the change. Please try again." }, { status: 500 });
  }
}

export async function DELETE(_request: Request, { params }: Params) {
  const auth = await requireSession({ admin: true });
  if (auth.response) return auth.response;
  const wait = limits.adminWritesByAccount.consume(auth.session.email);
  if (wait) return tooManyRequests(wait, "You've made a lot of user changes in a short time. Please wait a while and try again.");
  const email = emailParam((await params).email);
  if (isEnvAdmin(email)) return permanent();
  // The caller is an admin and can't remove themselves, so at least one admin always remains.
  if (email === auth.session.email) {
    return NextResponse.json({ error: "You can't remove your own access." }, { status: 400 });
  }

  try {
    const result = await deleteUser(email);
    if (result === "not-found") return notFound();
    console.info(`User ${email} removed by ${auth.session.email}`);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Deleting user failed:", err);
    return NextResponse.json({ error: "Couldn't remove the user. Please try again." }, { status: 500 });
  }
}
