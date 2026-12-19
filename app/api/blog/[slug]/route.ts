import { NextResponse } from "next/server";
import { readJsonBody } from "@/lib/http";
import { limits, tooManyRequests } from "@/lib/rate-limit";
import { blogFormSchema } from "@/lib/validations/blog";
import { deletePost, MAX_BLOG_BODY_BYTES, TOO_MANY_BLOG_WRITES, updatePost } from "@/lib/blog-store";
import { requireSession } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function notFound() {
  return NextResponse.json({ error: "This post no longer exists." }, { status: 404 });
}

/** Edit a post. Any signed-in account. */
export async function PUT(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const auth = await requireSession();
  if (auth.response) return auth.response;
  const wait = limits.blogWritesByAccount.consume(auth.session.email);
  if (wait) return tooManyRequests(wait, TOO_MANY_BLOG_WRITES);
  const { slug } = await params;

  const read = await readJsonBody(request, MAX_BLOG_BODY_BYTES);
  if (read.response) return read.response;
  const parsed = blogFormSchema.safeParse(read.body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Please check the form for errors." }, { status: 400 });
  }

  try {
    const result = await updatePost(slug, parsed.data);
    if (result === "not-found") return notFound();
    return NextResponse.json({ post: result });
  } catch (err) {
    console.error("Updating blog post failed:", err);
    return NextResponse.json({ error: "We couldn't save your changes." }, { status: 500 });
  }
}

/** Delete a post. Any signed-in account. */
export async function DELETE(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const auth = await requireSession();
  if (auth.response) return auth.response;
  const wait = limits.blogWritesByAccount.consume(auth.session.email);
  if (wait) return tooManyRequests(wait, TOO_MANY_BLOG_WRITES);
  const { slug } = await params;
  try {
    const result = await deletePost(slug);
    if (result !== "ok") return notFound();
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Deleting blog post failed:", err);
    return NextResponse.json({ error: "We couldn't delete this post." }, { status: 500 });
  }
}
