import { NextResponse } from "next/server";
import { readJsonBody } from "@/lib/http";
import { limits, tooManyRequests } from "@/lib/rate-limit";
import { isEnvAdmin, requireSession } from "@/lib/auth";
import { createUser } from "@/lib/users-store";
import { listAllUsers } from "@/lib/user-directory";
import { newUserSchema } from "@/lib/validations/user";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const auth = await requireSession({ admin: true });
  if (auth.response) return auth.response;
  try {
    return NextResponse.json(
      { users: await listAllUsers() },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    console.error("Listing users failed:", err);
    return NextResponse.json({ error: "Couldn't load users." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const auth = await requireSession({ admin: true });
  if (auth.response) return auth.response;
  const wait = limits.adminWritesByAccount.consume(auth.session.email);
  if (wait) return tooManyRequests(wait, "You've made a lot of user changes in a short time. Please wait a while and try again.");

  const read = await readJsonBody(request);
  if (read.response) return read.response;
  const { body } = read;
  const parsed = newUserSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Please check the form." },
      { status: 400 }
    );
  }

  const { email, password, role } = parsed.data;
  if (isEnvAdmin(email)) {
    return NextResponse.json({ error: "That email already has access." }, { status: 409 });
  }

  try {
    const result = await createUser({ email, password, role, createdBy: auth.session.email });
    if (result === "exists") {
      return NextResponse.json({ error: "That email already has access." }, { status: 409 });
    }
    if (result === "limit") {
      return NextResponse.json({ error: "User limit reached." }, { status: 429 });
    }
    console.info(`User ${email} (${role}) added by ${auth.session.email}`);
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (err) {
    console.error("Adding user failed:", err);
    return NextResponse.json({ error: "Couldn't add the user. Please try again." }, { status: 500 });
  }
}
