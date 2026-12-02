import { getPostsForPage, getAllPostSummaries, getAllTags, TOTAL_PAGES } from "@/lib/blog";
import { BlogExplorer } from "@/components/blog/blog-explorer";
import { Reveal } from "@/components/motion/reveal";

export function BlogListing({ page }: { page: number }) {
  const posts = getPostsForPage(page);
  const allPosts = getAllPostSummaries();
  const tags = getAllTags();

  return (
    <section className="bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
          pagePosts={posts}
          allPosts={allPosts}
          tags={tags}
          currentPage={page}
          totalPages={TOTAL_PAGES}
        />
      </div>
    </section>
  );
}
