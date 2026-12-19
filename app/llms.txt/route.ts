import { llmsTxt } from "@/lib/agent-content";

// Lists the latest blog posts, which admins publish from the website.
export const dynamic = "force-dynamic";

/** https://llmstxt.org: a Markdown summary of the site for AI tools. */
export async function GET() {
  return new Response(await llmsTxt(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
