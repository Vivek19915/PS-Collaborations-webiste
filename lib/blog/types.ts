export type BlogCategory =
  | "Campus Recruitment Training"
  | "Career Prep"
  | "Events & Hiring Drives"
  | "Company News";

export type BlogContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] };

export type BlogPost = {
  slug: string;
  title: string;
  date: string; // ISO date, e.g. "2025-12-31"
  category: BlogCategory;
  excerpt: string;
  readingTime: string;
  content: BlogContentBlock[];
};

export const BLOG_CATEGORY_STYLES: Record<BlogCategory, string> = {
  "Campus Recruitment Training": "bg-accent text-brand-indigo",
  "Career Prep": "bg-emerald-50 text-emerald-700",
  "Events & Hiring Drives": "bg-amber-50 text-amber-700",
  "Company News": "bg-slate-100 text-slate-700",
};
