import "server-only";
import { pageCount, postsForPage } from "@/lib/blog";
import type { BlogPost } from "@/lib/blog/types";
import { getAllPosts } from "@/lib/blog-store";
import { getAllRoles, getJob } from "@/lib/jobs-store";
import {
  ABOUT,
  CORE_VALUES,
  ENGAGEMENT_MODELS,
  METHODOLOGY,
  SERVICE_PILLARS,
  SITE,
  SOCIAL_LINKS,
  TEAM,
  VISION_MISSION,
  WHY_US,
  type CareerRole,
  type ServicePillar,
} from "@/lib/site-config";

/**
 * Markdown versions of the site's pages, for AI agents (served from /md/...,
 * and from the normal URLs when a request asks for text/markdown), plus llms.txt.
 * Built from the same data as the pages, so they stay in step.
 */

const abs = (path: string) => `${SITE.url}${path}`;
/** Where the Markdown version of a page lives. */
export const mdPath = (path: string) => (path === "/" ? "/md" : `/md${path}`);

const list = (items: readonly string[]) => items.map((item) => `- ${item}`).join("\n");

const address = `${SITE.address.street}, ${SITE.address.city}, ${SITE.address.state} ${SITE.address.zip}, ${SITE.address.country}`;

function contactBlock(): string {
  return [
    "## Contact",
    "",
    `- Email: ${SITE.email}`,
    `- Phone: ${SITE.phone}`,
    `- Address: ${address}`,
    `- Hours: ${SITE.hours}`,
    `- Contact form: ${abs("/contact")}`,
  ].join("\n");
}

function serviceSummary(service: ServicePillar): string {
  return `- [${service.name}](${abs(mdPath(`/services/${service.slug}`))}): ${service.shortDescription}`;
}

/** A page: title, optional description line, then sections. */
function page(title: string, description: string, ...sections: string[]): string {
  return [`# ${title}`, "", `> ${description}`, "", ...sections.flatMap((s) => [s, ""])].join("\n").trimEnd() + "\n";
}

export function homeMd(): string {
  return page(
    SITE.name,
    SITE.description,
    `## Services\n\n${SERVICE_PILLARS.map(serviceSummary).join("\n")}`,
    `## Why ${SITE.name}\n\n${WHY_US.map((w) => `- **${w.title}:** ${w.description}`).join("\n")}`,
    `## Engagement models\n\n${ENGAGEMENT_MODELS.map(
      (m) => `### ${m.label}\n\n${m.tagline}. ${m.description}\n\nBest for:\n\n${list(m.bestFor)}`
    ).join("\n\n")}`,
    `## More\n\n- [About us](${abs(mdPath("/about"))})\n- [Careers](${abs(mdPath("/careers"))})\n- [Blog](${abs(mdPath("/blog"))})`,
    contactBlock()
  );
}

export function aboutMd(): string {
  return page(
    `About ${SITE.name}`,
    ABOUT.intro,
    `## ${ABOUT.headline}\n\n${ABOUT.whoWeAre}`,
    `## How we invest in our team\n\n${ABOUT.teamInvestment}`,
    `## Vision and mission\n\n${list(VISION_MISSION)}`,
    `## How we work\n\n${METHODOLOGY.map((m) => `${m.step}. **${m.title}:** ${m.description}`).join("\n")}`,
    `## Core values\n\n${CORE_VALUES.map((v) => `- **${v.title}:** ${v.description}`).join("\n")}`,
    `## Team\n\n${TEAM.map((t) => `- ${t.name}, ${t.title}`).join("\n")}`,
    contactBlock()
  );
}

export function servicesMd(): string {
  return page(
    "Services",
    `What ${SITE.name} offers.`,
    SERVICE_PILLARS.map(serviceSummary).join("\n"),
    contactBlock()
  );
}

export function serviceMd(slug: string): string | null {
  const service = SERVICE_PILLARS.find((s) => s.slug === slug);
  if (!service) return null;
  return page(
    service.name,
    service.shortDescription,
    service.description,
    ...(service.sections ?? []).map((s) => `## ${s.heading}\n\n${s.body}`),
    `## Capabilities\n\n${list(service.capabilities)}`,
    `## Deliverables\n\n${list(service.deliverables)}`,
    `## Outcomes\n\n${list(service.outcomes)}`,
    ...(service.closing ? [service.closing] : []),
    `To discuss this service, use the contact form at ${abs("/contact")} or email ${SITE.email}.`
  );
}

function roleSummary(role: CareerRole): string {
  const details = [role.location, role.type, role.experience, role.salary].filter(Boolean).join(" · ");
  return `- [${role.title}](${abs(mdPath(`/careers/${role.id}`))}): ${details}`;
}

export async function careersMd(): Promise<string> {
  const roles = await getAllRoles();
  return page(
    `Careers at ${SITE.name}`,
    `Open roles at ${SITE.name} in ${SITE.address.city}. Apply on each role's page.`,
    roles.length ? `## Open roles\n\n${roles.map(roleSummary).join("\n")}` : "No open roles right now.",
    contactBlock()
  );
}

export async function jobMd(id: string): Promise<string | null> {
  const role = await getJob(id);
  if (!role) return null;
  const facts = [
    ["Category", role.category],
    ["Location", role.location],
    ["Job type", role.type],
    ["Experience", role.experience],
    ["Pay", role.salary || "Not disclosed"],
    ["Openings", role.openings ? String(role.openings) : ""],
    ["Hiring timeline", role.hiringTimeline ?? ""],
  ].filter(([, value]) => value);
  return page(
    role.title,
    `${role.category} role at ${SITE.name}, ${role.location}.`,
    facts.map(([label, value]) => `- **${label}:** ${value}`).join("\n"),
    role.description,
    `## Responsibilities\n\n${list(role.responsibilities)}`,
    `## Requirements\n\n${list(role.requirements)}`,
    ...(role.benefits?.length ? [`## Benefits\n\n${list(role.benefits)}`] : []),
    `## How to apply\n\nApply on ${abs(`/careers/${role.id}`)} or email ${role.contactEmail || SITE.email}${
      role.contactPhone ? ` / call ${role.contactPhone}` : ""
    }.`
  );
}

function postSummary(post: BlogPost): string {
  return `- [${post.title}](${abs(mdPath(`/blog/${post.slug}`))}) (${post.date}): ${post.excerpt}`;
}

export async function blogMd(pageNumber = 1): Promise<string | null> {
  const posts = await getAllPosts();
  const pages = pageCount(posts);
  if (!Number.isInteger(pageNumber) || pageNumber < 1 || pageNumber > pages) return null;
  const next = pageNumber < pages ? `\n\n[Older posts](${abs(mdPath(`/blog/page/${pageNumber + 1}`))})` : "";
  return page(
    pageNumber === 1 ? "Blog" : `Blog — page ${pageNumber}`,
    "Campus recruitment training tips, interview preparation guides, and hiring updates.",
    postsForPage(posts, pageNumber).map(postSummary).join("\n") + next
  );
}

export async function postMd(slug: string): Promise<string | null> {
  const post = (await getAllPosts()).find((p) => p.slug === slug);
  if (!post) return null;
  const body = post.content
    .map((block) => {
      switch (block.type) {
        case "heading":
          return `## ${block.text}`;
        case "list":
          return list(block.items);
        case "image":
          return `![${block.alt}](${/^https?:/.test(block.src) ? block.src : abs(block.src)})`;
        default:
          return block.text;
      }
    })
    .join("\n\n");
  return page(post.title, post.excerpt, `*${post.date} · ${post.category} · ${post.readingTime}*`, body);
}

export function contactMd(): string {
  return page(
    `Contact ${SITE.name}`,
    "Tell us about your project and we'll get back to you.",
    contactBlock(),
    `## Social\n\n${SOCIAL_LINKS.map((s) => `- [${s.label}](${s.href})`).join("\n")}`
  );
}

/** /llms.txt (https://llmstxt.org): a summary of the site with links to its Markdown pages. */
export async function llmsTxt(): Promise<string> {
  const posts = await getAllPosts();
  return page(
    SITE.name,
    SITE.description,
    `${SITE.name} is based in ${SITE.address.city}, ${SITE.address.state}, ${SITE.address.country}. ` +
      `Contact: ${SITE.email}, ${SITE.phone} (${SITE.hours}). ` +
      `Any page on this site is also available as Markdown: request it with \`Accept: text/markdown\`, or use the /md/ links below.`,
    `## Main pages\n\n${[
      `- [Home](${abs(mdPath("/"))}): overview, services, engagement models`,
      `- [About us](${abs(mdPath("/about"))}): who we are, vision and mission, values, team`,
      `- [Services](${abs(mdPath("/services"))}): every service we offer`,
      `- [Careers](${abs(mdPath("/careers"))}): open roles and how to apply`,
      `- [Contact](${abs(mdPath("/contact"))}): email, phone, address, contact form`,
    ].join("\n")}`,
    `## Services\n\n${SERVICE_PILLARS.map(serviceSummary).join("\n")}`,
    `## Blog\n\n${posts.slice(0, 10).map(postSummary).join("\n")}\n- [All posts](${abs(mdPath("/blog"))})`,
    `## Optional\n\n${[
      ...SOCIAL_LINKS.map((s) => `- [${s.label}](${s.href})`),
      `- [Sitemap](${abs("/sitemap.xml")})`,
    ].join("\n")}`
  );
}
