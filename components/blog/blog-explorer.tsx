"use client";

import { useMemo, useState } from "react";
import type { BlogSummary } from "@/lib/blog";
import { BlogCard } from "@/components/blog/blog-card";
import { BlogPagination } from "@/components/blog/blog-pagination";
import { Reveal, RevealGroup } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

type Props = {
  pagePosts: BlogSummary[];
  allPosts: BlogSummary[];
  tags: { tag: string; count: number }[];
  currentPage: number;
  totalPages: number;
};

export function BlogExplorer({ pagePosts, allPosts, tags, currentPage, totalPages }: Props) {
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const filteredPosts = useMemo(() => {
    if (!activeTag) return pagePosts;
    return allPosts.filter((post) => post.tags?.includes(activeTag));
  }, [activeTag, pagePosts, allPosts]);

  return (
    <div>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => setActiveTag(null)}
          aria-pressed={activeTag === null}
          className={cn(
            "rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors",
            activeTag === null
              ? "bg-brand-indigo text-black"
              : "bg-slate-100 text-slate-600 hover:bg-slate-200"
          )}
        >
          All posts
        </button>
        {tags.map(({ tag, count }) => (
          <button
            key={tag}
            type="button"
            onClick={() => setActiveTag(tag)}
            aria-pressed={activeTag === tag}
            className={cn(
              "rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors",
              activeTag === tag
                ? "bg-brand-indigo text-black"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            )}
          >
            {tag}
            <span className="ml-1 text-xs opacity-70">{count}</span>
          </button>
        ))}
      </div>

      {filteredPosts.length === 0 ? (
        <p className="mt-14 text-center text-sm text-slate-500">
          No posts have the &ldquo;{activeTag}&rdquo; tag yet.
        </p>
      ) : (
        <RevealGroup className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPosts.map((post, index) => (
            <Reveal key={post.slug} delay={Math.min(index, 5) * 0.05}>
              <BlogCard post={post} />
            </Reveal>
          ))}
        </RevealGroup>
      )}

      {activeTag === null ? (
        <BlogPagination currentPage={currentPage} totalPages={totalPages} />
      ) : null}
    </div>
  );
}
