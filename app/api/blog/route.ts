import { NextResponse } from "next/server";
import { readJsonBody } from "@/lib/http";
import { limits, tooManyRequests } from "@/lib/rate-limit";
import { blogFormSchema } from "@/lib/validations/blog";
import { createPost, MAX_BLOG_BODY_BYTES, TOO_MANY_BLOG_WRITES } from "@/lib/blog-store";
import { requireSession } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Publish a post. Any signed-in account (admin or job poster). */
export async function POST(request: Request) {
  const auth = await requireSession();
  if (auth.response) return auth.response;
  const wait = limits.blogWritesByAccount.consume(auth.session.email);
  if (wait) return tooManyRequests(wait, TOO_MANY_BLOG_WRITES);

  const read = await readJsonBody(request, MAX_BLOG_BODY_BYTES);
  if (read.response) return read.response;

  const parsed = blogFormSchema.safeParse(read.body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Please check the form for errors." }, { status: 400 });
  }

  try {
    const post = await createPost(parsed.data, auth.session.email);
    return NextResponse.json({ post }, { status: 201 });
  } catch (err) {
    if (err instanceof Error && err.message === "LIMIT") {
      return NextResponse.json(
        { error: "The blog has reached its post limit. Delete an old post first." },
        { status: 429 }
      );
    }
    console.error("Publishing blog post failed:", err);
    return NextResponse.json({ error: "We couldn't publish your post. Please try again." }, { status: 500 });
  }
}
