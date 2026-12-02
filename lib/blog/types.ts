export type BlogCategory =
  | "Campus Recruitment Training"
  | "Career Prep"
  | "Events & Hiring Drives"
  | "Company News"
  | "Tech Trends";

export type BlogContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] }
  | { type: "image"; src: string; alt: string };

export type BlogPost = {
  slug: string;
  title: string;
  date: string; // ISO date, e.g. "2025-12-31"
  category: BlogCategory;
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

export const BLOG_CATEGORY_STYLES: Record<BlogCategory, string> = {
  "Campus Recruitment Training": "bg-brand-indigo text-black",
  "Career Prep": "bg-accent text-brand-indigo",
  "Events & Hiring Drives": "bg-brand-navy text-white",
  "Company News": "bg-slate-100 text-slate-700",
  "Tech Trends": "bg-amber-100 text-amber-800",
};
