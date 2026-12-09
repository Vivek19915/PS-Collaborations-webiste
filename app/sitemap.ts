import type { MetadataRoute } from "next";
import { SITE, SERVICE_PILLARS } from "@/lib/site-config";
import { getAllRoles } from "@/lib/jobs-store";
import { ALL_POSTS, TOTAL_PAGES } from "@/lib/blog";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const roles = await getAllRoles();
  const routes = ["", "/services", "/careers", "/about", "/contact", "/blog"];

  const staticEntries: MetadataRoute.Sitemap = routes.map((route) => ({
    url: `${SITE.url}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.7,
  }));

  const serviceEntries: MetadataRoute.Sitemap = SERVICE_PILLARS.map(
    (service) => ({
      url: `${SITE.url}/services/${service.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    })
  );

  const jobEntries: MetadataRoute.Sitemap = roles.map((role) => ({
    url: `${SITE.url}/careers/${role.id}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.5,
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

  return [
    ...staticEntries,
    ...serviceEntries,
    ...jobEntries,
    ...blogPaginationEntries,
    ...blogPostEntries,
  ];
}
