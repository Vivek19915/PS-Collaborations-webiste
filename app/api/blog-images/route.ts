import { NextResponse } from "next/server";
import { readBodyBytes } from "@/lib/http";
import { limits, tooManyRequests } from "@/lib/rate-limit";
import { requireSession } from "@/lib/auth";
import { saveBlogImage } from "@/lib/blog-images";
import { MAX_IMAGE_BYTES } from "@/lib/validations/blog";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Upload a picture for a blog post. Any signed-in account. The body is the image file
 * itself (not a form), so nothing needs parsing beyond checking its bytes.
 * Answers with { url } to use as a cover image or inside the post.
 */
export async function POST(request: Request) {
  const auth = await requireSession();
  if (auth.response) return auth.response;
  const wait = limits.blogImageUploadsByAccount.consume(auth.session.email);
  if (wait) return tooManyRequests(wait, "You've uploaded a lot of images in a short time. Please wait a while and try again.");

  const read = await readBodyBytes(request, MAX_IMAGE_BYTES, "Images can be at most 5 MB.");
  if (read.response) return read.response;

  try {
    const result = await saveBlogImage(read.bytes);
    if ("error" in result) return NextResponse.json({ error: result.error }, { status: result.status });
    return NextResponse.json(result, { status: 201 });
  } catch (err) {
    console.error("Saving blog image failed:", err);
    return NextResponse.json({ error: "We couldn't save that image. Please try again." }, { status: 500 });
  }
}
