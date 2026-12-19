import "server-only";
import { randomBytes } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";
import { DATA_DIR } from "@/lib/data-dir";
import { MAX_IMAGE_BYTES } from "@/lib/validations/blog";

/**
 * Pictures signed-in accounts upload for blog posts. Kept in DATA_DIR/blog-images (outside
 * the app folder, so deploys don't wipe them) and served from /blog-images/<name>.
 *
 * Only JPEG, PNG and WebP are accepted, recognised by their contents rather
 * than the name or type the browser claims. SVG is refused on purpose: an SVG
 * can carry script that would run on this site.
 */

const IMAGES_DIR = path.join(DATA_DIR, "blog-images");
const MAX_IMAGES = 2000;

const TYPES = {
  jpg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
} as const;
type Ext = keyof typeof TYPES;

/** Random names only: 24 hex characters and a known extension. Also blocks "../" tricks. */
const NAME = /^[a-f0-9]{24}\.(jpg|png|webp)$/;

function detect(bytes: Buffer): Ext | null {
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "jpg";
  if (bytes.length >= 8 && bytes.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) {
    return "png";
  }
  if (bytes.length >= 12 && bytes.toString("latin1", 0, 4) === "RIFF" && bytes.toString("latin1", 8, 12) === "WEBP") {
    return "webp";
  }
  return null;
}

export type SaveImageResult = { url: string } | { error: string; status: number };

export async function saveBlogImage(bytes: Buffer): Promise<SaveImageResult> {
  if (bytes.length === 0) return { error: "That file is empty.", status: 400 };
  if (bytes.length > MAX_IMAGE_BYTES) return { error: "Images can be at most 5 MB.", status: 413 };
  const ext = detect(bytes);
  if (!ext) return { error: "Use a JPG, PNG or WebP image.", status: 415 };

  await fs.mkdir(IMAGES_DIR, { recursive: true });
  const count = (await fs.readdir(IMAGES_DIR)).length;
  if (count >= MAX_IMAGES) {
    return { error: "The image store is full. Please contact the site developer.", status: 507 };
  }

  const name = `${randomBytes(12).toString("hex")}.${ext}`;
  // "wx": never overwrite an existing file.
  await fs.writeFile(path.join(IMAGES_DIR, name), bytes, { flag: "wx" });
  return { url: `/blog-images/${name}` };
}

/** The image's bytes and content type, or null if there is no such image. */
export async function readBlogImage(name: string): Promise<{ bytes: Buffer; type: string } | null> {
  if (!NAME.test(name)) return null;
  try {
    const bytes = await fs.readFile(path.join(IMAGES_DIR, name));
    return { bytes, type: TYPES[name.split(".")[1] as Ext] };
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw err;
  }
}
