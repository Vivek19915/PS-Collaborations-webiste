import { NextResponse } from "next/server";
import { readJsonBody } from "@/lib/http";
import { limits, tooManyRequests } from "@/lib/rate-limit";
import { jobFormSchema } from "@/lib/validations/job";
import { createJob, listJobs } from "@/lib/jobs-store";
import { requireSession } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    return NextResponse.json({ jobs: await listJobs() });
  } catch (err) {
    console.error("Listing jobs failed:", err);
    return NextResponse.json({ error: "Couldn't load posted jobs." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const auth = await requireSession();
  if (auth.response) return auth.response;
  const wait = limits.jobWritesByAccount.consume(auth.session.email);
  if (wait) return tooManyRequests(wait, "You've made a lot of job changes in a short time. Please wait a while and try again.");

  const read = await readJsonBody(request);
  if (read.response) return read.response;
  const { body } = read;

  const parsed = jobFormSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Please check the form for errors." }, { status: 400 });
  }

  try {
    const job = await createJob(parsed.data);
    return NextResponse.json({ job }, { status: 201 });
  } catch (err) {
    if (err instanceof Error && err.message === "LIMIT") {
      return NextResponse.json(
        { error: "The job board is full right now. Please try again later." },
        { status: 429 }
      );
    }
    console.error("Posting job failed:", err);
    return NextResponse.json({ error: "We couldn't post your job. Please try again." }, { status: 500 });
  }
}
