import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { BlogListing } from "@/components/blog/blog-listing";
import { TOTAL_PAGES } from "@/lib/blog";

type Props = {
  params: Promise<{ page: string }>;
};

export async function generateStaticParams() {
  return Array.from({ length: TOTAL_PAGES - 1 }, (_, i) => ({
    page: String(i + 2),
  }));
}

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

  if (!Number.isInteger(page) || page < 2 || page > TOTAL_PAGES) {
    if (page === 1) redirect("/blog");
    notFound();
  }

  return <BlogListing page={page} />;
}
