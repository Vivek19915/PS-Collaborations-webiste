import {
  aboutMd,
  blogMd,
  careersMd,
  contactMd,
  homeMd,
  jobMd,
  postMd,
  serviceMd,
  servicesMd,
} from "@/lib/agent-content";
import { SITE } from "@/lib/site-config";

/**
 * Markdown versions of the site's pages for AI agents: /md, /md/about,
 * /md/services/<slug>, /md/careers/<id>, /md/blog/<slug>, ...
 * next.config.mjs also routes the normal URLs here when a request's Accept
 * header asks for text/markdown.
 */

// Careers and the blog read posted jobs and posts at request time.
export const dynamic = "force-dynamic";

async function render(slug: string[]): Promise<string | null> {
  const [first, second, third, ...rest] = slug;
  if (rest.length) return null;
  switch (first) {
    case undefined:
      return homeMd();
    case "about":
      return second ? null : aboutMd();
    case "services":
      return third ? null : second ? serviceMd(second) : servicesMd();
    case "careers":
      return third ? null : second ? jobMd(second) : careersMd();
    case "contact":
      return second ? null : contactMd();
    case "blog":
      if (second === "page") return third ? blogMd(Number(third)) : null;
      return third ? null : second ? postMd(second) : blogMd();
    default:
      return null;
  }
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug = [] } = await params;
  const markdown = await render(slug);
  if (markdown === null) {
    return new Response("# Not found\n", {
      status: 404,
      headers: { "Content-Type": "text/markdown; charset=utf-8" },
    });
  }
  const htmlPath = slug.length ? `/${slug.join("/")}` : "/";
  return new Response(markdown, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      // The same URL can return HTML or Markdown, so caches must key on Accept.
      Vary: "Accept",
      // Search engines should index the HTML page, not this copy.
      "X-Robots-Tag": "noindex",
      Link: `<${SITE.url}${htmlPath}>; rel="canonical"`,
    },
  });
}
