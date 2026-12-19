import "server-only";
import path from "node:path";
import { DATA_DIR } from "@/lib/data-dir";
import { createLock, readJsonFile, writeJsonFile } from "@/lib/json-file";
import { sortPosts } from "@/lib/blog";
import { canonicalCategory, categoryOptions, type BlogPost } from "@/lib/blog/types";
import { BATCH_1 } from "@/lib/blog/posts/batch-1";
import { BATCH_2 } from "@/lib/blog/posts/batch-2";
import { BATCH_3 } from "@/lib/blog/posts/batch-3";
import { BATCH_4 } from "@/lib/blog/posts/batch-4";
import { BATCH_5 } from "@/lib/blog/posts/batch-5";
import { parseContent, readingTime, slugify, splitTags, type BlogFormValues } from "@/lib/validations/blog";

/**
 * Blog posts: the built-in ones in lib/blog/posts, plus those signed-in accounts write
 * from the website (posted-posts.json in DATA_DIR). Edits and deletions of
 * built-in posts are kept in blog-overrides.json, the same way jobs work.
 */

const BUILTIN_POSTS: BlogPost[] = [...BATCH_1, ...BATCH_2, ...BATCH_3, ...BATCH_4, ...BATCH_5];

type StoredPost = BlogPost & { postedAt: string; author?: string };

const MAX_POSTS = 500;

/** Request body limit for the blog API: a post is capped at 50,000 characters; this leaves room for multi-byte text. */
export const MAX_BLOG_BODY_BYTES = 256 * 1024;

export const TOO_MANY_BLOG_WRITES =
  "You've made a lot of blog changes in a short time. Please wait a while and try again.";
const FILE = path.join(DATA_DIR, "posted-posts.json");
const OVERRIDES_FILE = path.join(DATA_DIR, "blog-overrides.json");

type Overrides = { edits: Record<string, Partial<BlogPost>>; deleted: string[] };

const locked = createLock();

const builtin = (slug: string) => BUILTIN_POSTS.find((p) => p.slug === slug);

async function readOverrides(tolerant = false): Promise<Overrides> {
  const parsed = (await readJsonFile(OVERRIDES_FILE, tolerant)) as Partial<Overrides> | undefined;
  return {
    edits: parsed?.edits && typeof parsed.edits === "object" ? parsed.edits : {},
    deleted: Array.isArray(parsed?.deleted) ? parsed.deleted : [],
  };
}

async function readPosted(tolerant = false): Promise<StoredPost[]> {
  const parsed = await readJsonFile(FILE, tolerant);
  return Array.isArray(parsed) ? parsed : [];
}

function toPublic(post: StoredPost): BlogPost {
  const copy: Partial<StoredPost> = { ...post };
  delete copy.postedAt;
  delete copy.author;
  return copy as BlogPost;
}

/** Today's date in India, as "YYYY-MM-DD". */
function today(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
}

function fromForm(v: BlogFormValues) {
  const content = parseContent(v.content);
  return {
    title: v.title,
    category: v.category,
    tags: splitTags(v.tags),
    excerpt: v.excerpt,
    content,
    readingTime: readingTime(content),
    // Empty strings (not undefined) so an edit can remove a built-in post's image:
    // undefined keys vanish from the JSON override and the original would show through.
    coverImage: v.coverImage,
    coverImageAlt: v.coverImage ? v.coverImageAlt : "",
  };
}

/** Every visible post, newest first. Posted ones come before built-in ones on the same date. */
export async function getAllPosts(): Promise<BlogPost[]> {
  const [posted, overrides] = await Promise.all([readPosted(true), readOverrides(true)]);
  const newestPosted = [...posted].sort((a, b) =>
    String(b.postedAt ?? "").localeCompare(String(a.postedAt ?? ""))
  );
  const builtins = BUILTIN_POSTS.filter((p) => !overrides.deleted.includes(p.slug)).map((p) => ({
    ...p,
    ...overrides.edits[p.slug],
  }));
  return sortPosts([...newestPosted.map(toPublic), ...builtins]);
}

export async function getPost(slug: string): Promise<BlogPost | null> {
  return (await getAllPosts()).find((p) => p.slug === slug) ?? null;
}

/** A slug no other post uses. Built-in slugs stay reserved even when deleted. */
function uniqueSlug(title: string, posted: StoredPost[]): string {
  const base = slugify(title);
  const taken = (slug: string) => !!builtin(slug) || posted.some((p) => p.slug === slug);
  if (!taken(base)) return base;
  for (let n = 2; ; n++) {
    const slug = `${base}-${n}`;
    if (!taken(slug)) return slug;
  }
}

/** The form values with the category spelled like an existing one, if it matches ignoring case. */
async function withCanonicalCategory(values: BlogFormValues): Promise<BlogFormValues> {
  const known = categoryOptions(await getAllPosts());
  return { ...values, category: canonicalCategory(values.category, known) };
}

export function createPost(values: BlogFormValues, author: string) {
  return locked(async () => {
    values = await withCanonicalCategory(values);
    const posted = await readPosted();
    if (posted.length >= MAX_POSTS) throw new Error("LIMIT");
    const post: StoredPost = {
      slug: uniqueSlug(values.title, posted),
      date: today(),
      ...fromForm(values),
      postedAt: new Date().toISOString(),
      author,
    };
    await writeJsonFile(FILE, [post, ...posted]);
    return toPublic(post);
  });
}

export function updatePost(slug: string, values: BlogFormValues) {
  return locked(async () => {
    values = await withCanonicalCategory(values);
    const base = builtin(slug);
    if (base) {
      const overrides = await readOverrides();
      if (overrides.deleted.includes(slug)) return "not-found" as const;
      const edit: Partial<BlogPost> = fromForm(values);
      // Built-in posts show a separate photo in the article. When the cover image
      // changes, drop that photo so the article shows the new image instead.
      if (values.coverImage !== base.coverImage) {
        edit.detailImage = "";
        edit.detailImageAlt = "";
      }
      overrides.edits[slug] = edit;
      await writeJsonFile(OVERRIDES_FILE, overrides);
      return { ...base, ...edit } as BlogPost;
    }
    const posted = await readPosted();
    const index = posted.findIndex((p) => p.slug === slug);
    if (index === -1) return "not-found" as const;
    posted[index] = { ...posted[index], ...fromForm(values) };
    await writeJsonFile(FILE, posted);
    return toPublic(posted[index]);
  });
}

export function deletePost(slug: string) {
  return locked(async () => {
    if (builtin(slug)) {
      const overrides = await readOverrides();
      if (overrides.deleted.includes(slug)) return "not-found" as const;
      overrides.deleted.push(slug);
      delete overrides.edits[slug];
      await writeJsonFile(OVERRIDES_FILE, overrides);
      return "ok" as const;
    }
    const posted = await readPosted();
    if (!posted.some((p) => p.slug === slug)) return "not-found" as const;
    await writeJsonFile(FILE, posted.filter((p) => p.slug !== slug));
    return "ok" as const;
  });
}
