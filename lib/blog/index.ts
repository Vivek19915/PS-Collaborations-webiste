import type { BlogPost } from "./types";

/**
 * Helpers over a list of posts. The posts themselves come from
 * getAllPosts() in lib/blog-store.ts: the built-in ones in ./posts plus those
 * written from the website.
 */

export const POSTS_PER_PAGE = 10;

/** Newest first. Stable, so on the same date the order given is kept. */
export function sortPosts(posts: BlogPost[]): BlogPost[] {
  return [...posts].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function pageCount(posts: BlogPost[]): number {
  return Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE));
}

export function postsForPage(posts: BlogPost[], page: number): BlogPost[] {
  const start = (page - 1) * POSTS_PER_PAGE;
  return posts.slice(start, start + POSTS_PER_PAGE);
}

export function relatedPosts(posts: BlogPost[], post: BlogPost, limit = 3): BlogPost[] {
  const sameCategory = posts.filter((p) => p.slug !== post.slug && p.category === post.category);
  if (sameCategory.length >= limit) return sameCategory.slice(0, limit);
  const fallback = posts.filter((p) => p.slug !== post.slug && !sameCategory.includes(p));
  return [...sameCategory, ...fallback].slice(0, limit);
}

export type BlogSummary = Pick<
  BlogPost,
  | "slug"
  | "title"
  | "date"
  | "category"
  | "tags"
  | "excerpt"
  | "readingTime"
  | "coverImage"
  | "coverImageAlt"
>;

export function toSummary({
  slug,
  title,
  date,
  category,
  tags,
  excerpt,
  readingTime,
  coverImage,
  coverImageAlt,
}: BlogPost): BlogSummary {
  return { slug, title, date, category, tags, excerpt, readingTime, coverImage, coverImageAlt };
}

export function tagCounts(posts: BlogPost[]): { tag: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const post of posts) {
    for (const tag of post.tags ?? []) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return Array.from(counts.entries())
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}

export function formatBlogDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export * from "./types";
