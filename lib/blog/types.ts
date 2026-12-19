/** Suggested categories. Authors can also type their own. */
export const BLOG_CATEGORIES = [
  "Campus Recruitment Training",
  "Career Prep",
  "Events & Hiring Drives",
  "Company News",
  "Tech Trends",
] as const;

export type BlogContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] }
  | { type: "image"; src: string; alt: string };

export type BlogPost = {
  slug: string;
  title: string;
  date: string; // ISO date, e.g. "2025-12-31"
  category: string;
  tags?: string[];
  excerpt: string;
  readingTime: string;
  content: BlogContentBlock[];
  coverImage?: string;
  coverImageAlt?: string;
  /** A real photo/banner shown inside the article body; falls back to coverImage when absent. */
  detailImage?: string;
  detailImageAlt?: string;
};

const BLOG_CATEGORY_STYLES: Record<string, string> = {
  "Campus Recruitment Training": "bg-brand-indigo text-black",
  "Career Prep": "bg-accent text-brand-indigo",
  "Events & Hiring Drives": "bg-brand-navy text-white",
  "Company News": "bg-slate-100 text-slate-700",
  "Tech Trends": "bg-amber-100 text-amber-800",
};

/** Badge colours for a category. Categories authors typed themselves get a neutral badge. */
export function categoryStyle(category: string): string {
  return BLOG_CATEGORY_STYLES[category] ?? "bg-slate-100 text-slate-700";
}

/** The suggested categories, then any others posts already use, without duplicates. */
export function categoryOptions(posts: Pick<BlogPost, "category">[]): string[] {
  const seen = new Map<string, string>();
  for (const c of [...BLOG_CATEGORIES, ...posts.map((p) => p.category)]) {
    const key = c.toLowerCase();
    if (!seen.has(key)) seen.set(key, c);
  }
  return [...seen.values()];
}

/** Use an existing category's spelling when one matches ignoring case, so "career prep" joins "Career Prep". */
export function canonicalCategory(value: string, known: string[]): string {
  const clean = value.trim().replace(/\s+/g, " ");
  return known.find((c) => c.toLowerCase() === clean.toLowerCase()) ?? clean;
}
