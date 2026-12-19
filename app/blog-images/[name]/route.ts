import { readBlogImage } from "@/lib/blog-images";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Serves pictures uploaded for blog posts (see lib/blog-images.ts). */
export async function GET(_request: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  try {
    const image = await readBlogImage(name);
    if (!image) return new Response("Not found", { status: 404 });
    return new Response(new Uint8Array(image.bytes), {
      headers: {
        "Content-Type": image.type,
        "Content-Length": String(image.bytes.length),
        // Names are random and never reused, so a picture never changes.
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch (err) {
    console.error("Reading blog image failed:", err);
    return new Response("Error", { status: 500 });
  }
}
