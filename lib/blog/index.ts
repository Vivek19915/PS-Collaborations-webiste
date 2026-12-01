import { BATCH_1 } from "./posts/batch-1";
import { BATCH_2 } from "./posts/batch-2";
import { BATCH_3 } from "./posts/batch-3";
import { BATCH_4 } from "./posts/batch-4";
import type { BlogPost } from "./types";

export const POSTS_PER_PAGE = 10;

export const ALL_POSTS: BlogPost[] = [...BATCH_1, ...BATCH_2, ...BATCH_3, ...BATCH_4].sort(
  (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
);

export const TOTAL_PAGES = Math.ceil(ALL_POSTS.length / POSTS_PER_PAGE);

export function getPostsForPage(page: number): BlogPost[] {
  const start = (page - 1) * POSTS_PER_PAGE;
  return ALL_POSTS.slice(start, start + POSTS_PER_PAGE);
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return ALL_POSTS.find((post) => post.slug === slug);
}

export function getRelatedPosts(post: BlogPost, limit = 3): BlogPost[] {
  const sameCategory = ALL_POSTS.filter(
    (p) => p.slug !== post.slug && p.category === post.category
  );
  if (sameCategory.length >= limit) return sameCategory.slice(0, limit);
  const fallback = ALL_POSTS.filter(
    (p) => p.slug !== post.slug && !sameCategory.includes(p)
  );
  return [...sameCategory, ...fallback].slice(0, limit);
}

export function formatBlogDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export * from "./types";
