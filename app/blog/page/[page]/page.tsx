import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { BlogListing } from "@/components/blog/blog-listing";
import { pageCount } from "@/lib/blog";
import { getAllPosts } from "@/lib/blog-store";

// Admins publish posts from the website, so read them on each request.
export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ page: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { page } = await params;
  return {
    title: `Blog — Page ${page}`,
    description:
      "Campus recruitment training tips, interview preparation guides, and hiring updates from PS Collaborations in Hyderabad.",
    alternates: { canonical: `/blog/page/${page}` },
  };
}

export default async function BlogPagedPage({ params }: Props) {
  const { page: pageParam } = await params;
  const page = Number(pageParam);
  const posts = await getAllPosts();

  if (!Number.isInteger(page) || page < 2 || page > pageCount(posts)) {
    if (page === 1) redirect("/blog");
    notFound();
  }

  return <BlogListing posts={posts} page={page} />;
}
