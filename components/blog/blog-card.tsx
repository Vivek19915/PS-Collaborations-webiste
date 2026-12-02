import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import type { BlogSummary } from "@/lib/blog";
import { formatBlogDate, BLOG_CATEGORY_STYLES } from "@/lib/blog";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function BlogCard({ post }: { post: BlogSummary }) {
  return (
    <Card className="group flex h-full flex-col overflow-hidden border border-border/70 ring-0 transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-900/5">
      {post.coverImage ? (
        <Link href={`/blog/${post.slug}`} className="block overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element -- local, pre-sized SVG illustration; raster optimization isn't needed */}
          <img
            src={post.coverImage}
            alt={post.coverImageAlt ?? ""}
            className="aspect-[1200/630] w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </Link>
      ) : null}
      <CardHeader>
        <span
          className={cn(
            "inline-flex w-fit items-center rounded-full px-2.5 py-1 text-xs font-semibold",
            BLOG_CATEGORY_STYLES[post.category]
          )}
        >
          {post.category}
        </span>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-4">
        <div>
          <h3 className="font-heading text-lg font-semibold text-brand-navy">
            <Link href={`/blog/${post.slug}`} className="hover:text-brand-indigo">
              {post.title}
            </Link>
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{post.excerpt}</p>
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-border/60 pt-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
            <span className="flex items-center gap-1.5">
              <Calendar className="size-3.5" />
              {formatBlogDate(post.date)}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="size-3.5" />
              {post.readingTime}
            </span>
          </div>
          <Link
            href={`/blog/${post.slug}`}
            className="flex items-center gap-1 text-sm font-semibold text-brand-indigo transition-colors group-hover:text-brand-indigo-hover"
          >
            Read
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
