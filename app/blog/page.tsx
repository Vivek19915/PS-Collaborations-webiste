import type { Metadata } from "next";
import { BlogListing } from "@/components/blog/blog-listing";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Campus recruitment training tips, interview preparation guides, and hiring updates from PS Collaborations in Hyderabad.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return <BlogListing page={1} />;
}
