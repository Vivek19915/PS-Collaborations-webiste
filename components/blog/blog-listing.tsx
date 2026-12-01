import { getPostsForPage, TOTAL_PAGES } from "@/lib/blog";
import { BlogCard } from "@/components/blog/blog-card";
import { BlogPagination } from "@/components/blog/blog-pagination";
import { Reveal, RevealGroup } from "@/components/motion/reveal";

export function BlogListing({ page }: { page: number }) {
  const posts = getPostsForPage(page);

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

        <RevealGroup className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, index) => (
            <Reveal key={post.slug} delay={Math.min(index, 5) * 0.05}>
              <BlogCard post={post} />
            </Reveal>
          ))}
        </RevealGroup>

        <BlogPagination currentPage={page} totalPages={TOTAL_PAGES} />
      </div>
    </section>
  );
}
