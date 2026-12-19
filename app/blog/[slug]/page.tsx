import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { relatedPosts, formatBlogDate, categoryStyle, categoryOptions } from "@/lib/blog";
import { getAllPosts } from "@/lib/blog-store";
import { getSession } from "@/lib/auth";
import { PostBody } from "@/components/blog/post-body";
import { BlogOwnerActions } from "@/components/blog/blog-owner-actions";
import { BlogCard } from "@/components/blog/blog-card";
import { Reveal } from "@/components/motion/reveal";
import { SITE } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbJsonLd, ORG_ID } from "@/lib/structured-data";

type Props = {
  params: Promise<{ slug: string }>;
};

// Signed-in team members publish and edit posts from the website, so read them on each request.
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = (await getAllPosts()).find((p) => p.slug === slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      url: `${SITE.url}/blog/${post.slug}`,
      images: post.coverImage ? [{ url: post.coverImage }] : undefined,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const [posts, session] = await Promise.all([getAllPosts(), getSession()]);
  const post = posts.find((p) => p.slug === slug);

  if (!post) notFound();

  const related = relatedPosts(posts, post);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    ...(post.coverImage ? { image: `${SITE.url}${post.coverImage}` } : {}),
    mainEntityOfPage: `${SITE.url}/blog/${post.slug}`,
  };

  return (
    <>
      <JsonLd data={articleJsonLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          ["Blog", "/blog"],
          [post.title, `/blog/${post.slug}`],
        ])}
      />

      <article className="bg-background pt-10 pb-16 sm:pt-12 sm:pb-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-brand-indigo"
              >
                <ArrowLeft className="size-4" />
                Back to Blog
              </Link>
              {session ? <BlogOwnerActions post={post} categories={categoryOptions(posts)} /> : null}
            </div>

            <span
              className={cn(
                "mt-6 inline-flex w-fit items-center rounded-full px-2.5 py-1 text-xs font-semibold",
                categoryStyle(post.category)
              )}
            >
              {post.category}
            </span>

            <h1 className="mt-4 font-heading text-3xl font-bold tracking-tight text-brand-navy balance sm:text-4xl">
              {post.title}
            </h1>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-border pb-6 text-sm text-slate-500">
              <span className="flex items-center gap-1.5">
                <Calendar className="size-4" />
                {formatBlogDate(post.date)}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="size-4" />
                {post.readingTime}
              </span>
              <span>By {SITE.name}</span>
            </div>
          </Reveal>

          {post.detailImage ? (
            <Reveal delay={0.04}>
              {/* eslint-disable-next-line @next/next/no-img-element -- source photo's own aspect ratio varies; no cropping, so no raster optimization needed */}
              <img
                src={post.detailImage}
                alt={post.detailImageAlt ?? post.coverImageAlt ?? ""}
                className="mt-8 h-auto w-full rounded-xl object-contain"
              />
            </Reveal>
          ) : post.coverImage ? (
            <Reveal delay={0.04}>
              {/* eslint-disable-next-line @next/next/no-img-element -- local, pre-sized SVG illustration; raster optimization isn't needed */}
              <img
                src={post.coverImage}
                alt={post.coverImageAlt ?? ""}
                className="mt-8 aspect-[1200/630] w-full rounded-xl object-cover"
              />
            </Reveal>
          ) : null}

          <Reveal delay={0.08}>
            <div className="mt-8">
              <PostBody content={post.content} />
            </div>
          </Reveal>
        </div>
      </article>

      {related.length > 0 && (
        <section className="bg-slate-50 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <h2 className="font-heading text-2xl font-bold tracking-tight text-brand-navy">
                More from the blog
              </h2>
            </Reveal>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((relatedPost, index) => (
                <Reveal key={relatedPost.slug} delay={index * 0.06}>
                  <BlogCard post={relatedPost} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
