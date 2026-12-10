import { NextResponse } from "next/server";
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

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }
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
