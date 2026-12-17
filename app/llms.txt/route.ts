import { llmsTxt } from "@/lib/agent-content";

/** https://llmstxt.org: a Markdown summary of the site for AI tools. */
export const dynamic = "force-static";

export function GET() {
  return new Response(llmsTxt(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
