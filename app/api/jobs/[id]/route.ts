import { NextResponse } from "next/server";
import { jobFormSchema } from "@/lib/validations/job";
import { deleteJob, updateJob } from "@/lib/jobs-store";
import { requireSession } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function failure() {
  return NextResponse.json({ error: "This job no longer exists." }, { status: 404 });
}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireSession();
  if (auth.response) return auth.response;
  const { id } = await params;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }
  const parsed = jobFormSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Please check the form for errors." }, { status: 400 });
  }

  try {
    const result = await updateJob(id, parsed.data);
    if (result === "not-found") return failure();
    return NextResponse.json({ job: result });
  } catch (err) {
    console.error("Updating job failed:", err);
    return NextResponse.json({ error: "We couldn't save your changes." }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireSession();
  if (auth.response) return auth.response;
  const { id } = await params;
  try {
    const result = await deleteJob(id);
    if (result !== "ok") return failure();
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Deleting job failed:", err);
    return NextResponse.json({ error: "We couldn't delete this job." }, { status: 500 });
  }
}
