import { Suspense } from "react";
import { postsForPage, tagCounts, toSummary, pageCount, categoryOptions, type BlogPost } from "@/lib/blog";
import { BlogExplorer } from "@/components/blog/blog-explorer";
import { BlogAdminBar } from "@/components/blog/blog-admin-bar";
import { Reveal } from "@/components/motion/reveal";

/** `posts`: every visible post, newest first (getAllPosts). `page` must be within range. */
export function BlogListing({ posts, page }: { posts: BlogPost[]; page: number }) {
  return (
    <section className="bg-background pt-10 pb-16 sm:pt-12 sm:pb-20">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Suspense fallback={null}>
          <BlogAdminBar categories={categoryOptions(posts)} />
        </Suspense>

        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wide text-brand-indigo">
              Blog
            </span>
            <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-brand-navy balance sm:text-5xl">
              Insights on placements, hiring, and IT careers
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Campus recruitment training, interview preparation, and hiring
              updates from the PS Collaborations team in Hyderabad.
            </p>
          </div>
        </Reveal>

        <BlogExplorer
          pagePosts={postsForPage(posts, page).map(toSummary)}
          allPosts={posts.map(toSummary)}
          tags={tagCounts(posts)}
          currentPage={page}
          totalPages={pageCount(posts)}
        />
      </div>
    </section>
  );
}
