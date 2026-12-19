import { MAX_IMAGE_BYTES } from "@/lib/validations/blog";

const ACCEPTED = ["image/jpeg", "image/png", "image/webp"];
/** Wider than the blog ever shows an image, even on high-density screens. */
const MAX_SIDE = 2000;
/** Files up to this size are sent as they are; bigger ones are shrunk first. */
const SEND_AS_IS = 1.5 * 1024 * 1024;

export class SessionExpiredError extends Error {}

function toJpeg(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) =>
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("Couldn't process that image."))), "image/jpeg", 0.85)
  );
}

/**
 * Phone photos are often several MB and 4000+ pixels wide. Shrink them to at
 * most 2000 px on the longest side as JPEG, which keeps uploads well under the
 * 5 MB limit and pages fast. Also converts formats the browser can open but
 * the site doesn't accept (such as iPhone HEIC photos in Safari).
 */
async function prepare(file: File): Promise<Blob> {
  const accepted = ACCEPTED.includes(file.type);
  if (accepted && file.size <= SEND_AS_IS) return file;

  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    if (accepted && file.size <= MAX_IMAGE_BYTES) return file;
    throw new Error("Use a JPG, PNG or WebP image.");
  }
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Couldn't process that image.");
  // JPEG has no transparency: put see-through areas (PNG logos) on white, not black.
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const jpeg = await toJpeg(canvas);
  // Keep the original if shrinking didn't actually help.
  return accepted && file.size <= MAX_IMAGE_BYTES && file.size <= jpeg.size ? file : jpeg;
}

/** Uploads a picture for a blog post and returns its address on the site. Signed-in accounts only. */
export async function uploadBlogImage(file: File): Promise<string> {
  const blob = await prepare(file);
  if (blob.size > MAX_IMAGE_BYTES) throw new Error("Images can be at most 5 MB.");
  const res = await fetch("/api/blog-images", {
    method: "POST",
    headers: { "Content-Type": blob.type || "application/octet-stream" },
    body: blob,
  });
  const data = await res.json().catch(() => null);
  if (res.status === 401) throw new SessionExpiredError("Your session has expired.");
  if (!res.ok || typeof data?.url !== "string") throw new Error(data?.error ?? "Couldn't upload that image.");
  return data.url;
}
