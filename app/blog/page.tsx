import type { Metadata } from "next";
import { BlogListing } from "@/components/blog/blog-listing";
import { getAllPosts } from "@/lib/blog-store";

// Admins publish posts from the website, so read them on each request.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Campus recruitment training tips, interview preparation guides, and hiring updates from PS Collaborations in Hyderabad.",
  alternates: { canonical: "/blog" },
};

export default async function BlogPage() {
  return <BlogListing posts={await getAllPosts()} page={1} />;
}
