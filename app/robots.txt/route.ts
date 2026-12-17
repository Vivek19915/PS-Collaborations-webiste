import { SITE } from "@/lib/site-config";

/**
 * robots.txt, written by hand because Next's robots.ts can't emit the
 * Content-Signal line (https://contentsignals.org): how this site's content
 * may be used. Current policy: search, AI answers and AI training all allowed.
 */
export const dynamic = "force-static";

const CONTENT_SIGNAL = "search=yes, ai-input=yes, ai-train=yes";

const ROBOTS = `# As a condition of accessing this website, you agree to abide by the following content signals:
# (a) If a content-signal = yes, you may collect content for the corresponding use.
# (b) If a content-signal = no, you may not collect content for the corresponding use.
#
# search: building a search index and providing search results (links and short excerpts).
# ai-input: inputting content into AI models (e.g. retrieval-augmented generation, grounding, AI search answers).
# ai-train: training or fine-tuning AI models.

User-Agent: *
Content-Signal: ${CONTENT_SIGNAL}
Allow: /
Disallow: /api/
Disallow: /admin/

Sitemap: ${SITE.url}/sitemap.xml
`;

export function GET() {
  return new Response(ROBOTS, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
