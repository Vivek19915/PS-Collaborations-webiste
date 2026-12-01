import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site-config";
import { ALL_POSTS, TOTAL_PAGES } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/services", "/careers", "/about", "/contact", "/blog"];

  const staticEntries: MetadataRoute.Sitemap = routes.map((route) => ({
    url: `${SITE.url}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.7,
  }));

  const blogPaginationEntries: MetadataRoute.Sitemap = Array.from(
    { length: TOTAL_PAGES - 1 },
    (_, i) => ({
      url: `${SITE.url}/blog/page/${i + 2}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    })
  );

  const blogPostEntries: MetadataRoute.Sitemap = ALL_POSTS.map((post) => ({
    url: `${SITE.url}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  return [...staticEntries, ...blogPaginationEntries, ...blogPostEntries];
}
