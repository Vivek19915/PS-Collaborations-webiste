import { z } from "zod";
import type { BlogContentBlock } from "@/lib/blog/types";

/**
 * Blog posts written from the website. The body is plain text in a small
 * Markdown-like format, so built-in posts can be edited the same way:
 *
 *   ## A heading
 *   A paragraph. Lines next to each other join into one paragraph.
 *   - a list item
 *   ![Image description](https://example.com/photo.jpg)
 *
 * A blank line ends a paragraph or list.
 */

export const MAX_POST_CONTENT = 50_000;

/** Largest picture an account can upload (the browser shrinks bigger photos first). */
export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

/** An image address: https://… or a path on this site (/images/…). */
const IMAGE_URL = /^(https:\/\/[^\s"'<>()]+|\/(?!\/)[^\s"'<>()]*)$/;

export function isImageUrl(value: string): boolean {
  return IMAGE_URL.test(value);
}

export const blogFormSchema = z.object({
  title: z.string().trim().min(5, "Enter a title (5+ characters).").max(150, "Title is too long."),
  category: z
    .string()
    .trim()
    .min(2, "Enter a category (2+ characters).")
    .max(40, "Keep the category under 40 characters."),
  tags: z.string().trim().max(200, "Too many tags."),
  excerpt: z
    .string()
    .trim()
    .min(30, "Write a short summary (30+ characters).")
    .max(300, "Keep the summary under 300 characters."),
  content: z
    .string()
    .trim()
    .min(100, "The post is too short (100+ characters).")
    .max(MAX_POST_CONTENT, "The post is too long."),
  coverImage: z
    .string()
    .trim()
    .max(500, "Image address is too long.")
    .refine((v) => v === "" || isImageUrl(v), "Use an https:// image address or a /images/… path."),
  coverImageAlt: z.string().trim().max(150, "Too long."),
});

export type BlogFormValues = z.infer<typeof blogFormSchema>;

/** "CRT, Placements,  Interviews" → ["CRT", "Placements", "Interviews"], no duplicates, at most 8. */
export function splitTags(value: string): string[] {
  const seen = new Set<string>();
  const tags: string[] = [];
  for (const raw of value.split(",")) {
    const tag = raw.trim().replace(/\s+/g, " ").slice(0, 40);
    const key = tag.toLowerCase();
    if (!tag || seen.has(key)) continue;
    seen.add(key);
    tags.push(tag);
  }
  return tags.slice(0, 8);
}

const HEADING = /^#{1,3}\s+(.+)$/;
const LIST_ITEM = /^\s*[-*•]\s+(.+)$/;
const IMAGE = /^!\[([^\]]*)\]\(([^)\s]+)\)$/;

/** Parses the body text into content blocks. */
export function parseContent(text: string): BlogContentBlock[] {
  const blocks: BlogContentBlock[] = [];
  let paragraph: string[] = [];
  let list: string[] = [];

  const flush = () => {
    if (paragraph.length) blocks.push({ type: "paragraph", text: paragraph.join(" ") });
    if (list.length) blocks.push({ type: "list", items: list });
    paragraph = [];
    list = [];
  };

  for (const rawLine of text.replace(/\r\n?/g, "\n").split("\n")) {
    const line = rawLine.trim();
    if (!line) {
      flush();
      continue;
    }
    const heading = HEADING.exec(line);
    if (heading) {
      flush();
      blocks.push({ type: "heading", text: heading[1].trim() });
      continue;
    }
    const image = IMAGE.exec(line);
    if (image && isImageUrl(image[2])) {
      flush();
      blocks.push({ type: "image", src: image[2], alt: image[1].trim() });
      continue;
    }
    const item = LIST_ITEM.exec(rawLine);
    if (item) {
      if (paragraph.length) flush();
      list.push(item[1].trim());
      continue;
    }
    if (list.length) flush();
    paragraph.push(line);
  }
  flush();
  return blocks;
}

/** The reverse of parseContent, to fill the edit form. */
export function serializeContent(blocks: BlogContentBlock[]): string {
  return blocks
    .map((block) => {
      switch (block.type) {
        case "heading":
          return `## ${block.text}`;
        case "list":
          return block.items.map((item) => `- ${item}`).join("\n");
        case "image":
          return `![${block.alt}](${block.src})`;
        default:
          return block.text;
      }
    })
    .join("\n\n");
}

/** "5 min read", at about 200 words a minute. */
export function readingTime(blocks: BlogContentBlock[]): string {
  const words = blocks
    .flatMap((b) => (b.type === "list" ? b.items : b.type === "image" ? [] : [b.text]))
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 200))} min read`;
}

/** URL-safe slug from a title. */
export function slugify(title: string): string {
  const slug = title
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/g, "");
  return slug || "post";
}
