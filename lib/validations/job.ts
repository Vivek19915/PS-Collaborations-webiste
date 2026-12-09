import { z } from "zod";

export const JOB_CATEGORIES = [
  "Sales",
  "Operations",
  "Voice/Support",
  "Leadership",
  "Technology",
] as const;

export const JOB_TYPES = [
  "Full-time",
  "Part-time",
  "Permanent",
  "Contractual / Temporary",
  "Freelance",
  "Internship",
  "Fresher",
  "Volunteer",
] as const;

export const HIRING_TIMELINES = [
  "1 to 3 days",
  "3 to 7 days",
  "1 to 2 weeks",
  "2 to 4 weeks",
  "More than 4 weeks",
] as const;

export const PAY_MODES = [
  { value: "range", label: "Range" },
  { value: "starting", label: "Starting amount" },
  { value: "maximum", label: "Maximum amount" },
  { value: "exact", label: "Exact amount" },
  { value: "custom", label: "Custom text" },
  { value: "none", label: "Don't show pay" },
] as const;

export type PayMode = (typeof PAY_MODES)[number]["value"];

export const PAY_RATES = ["per month", "LPA", "per year", "per week", "per day", "per hour"] as const;

export const BENEFITS = [
  "Flexible schedule",
  "Cell phone reimbursement",
  "Food provided",
  "Paid sick time",
  "Provident Fund",
  "Commuter assistance",
  "Paid time off",
  "Leave encashment",
  "Work from home",
  "Internet reimbursement",
  "Life insurance",
  "Health insurance",
  "Performance bonus",
  "Incentives",
] as const;

const lines = (label: string) =>
  z.string().trim().min(1, `Add at least one ${label}.`).max(3000, "Too long.");

const amount = z
  .string()
  .trim()
  .max(20, "Too long.")
  .regex(/^[₹\d.,\s]*$/, "Numbers only.");

/** Form values: responsibilities/requirements are one-per-line text. */
export const jobFormSchema = z
  .object({
    title: z.string().trim().min(3, "Enter a job title.").max(120, "Title is too long."),
    category: z.string().trim().min(2, "Enter a category.").max(40, "Category is too long."),
    location: z.string().trim().min(2, "Enter a location.").max(100),
    experience: z.string().trim().min(2, "Enter the experience needed.").max(120),

    jobTypes: z.array(z.string().max(40)).min(1, "Pick at least one job type.").max(JOB_TYPES.length),
    typeNote: z.string().trim().max(80, "Too long."),
    hiringTimeline: z.string().min(1, "Select a hiring timeline."),
    openings: z
      .number({ error: "Enter a number." })
      .int("Whole numbers only.")
      .min(1, "At least 1.")
      .max(999, "That's a lot — 999 max."),

    payMode: z.enum(PAY_MODES.map((m) => m.value) as [PayMode, ...PayMode[]]),
    payMin: amount,
    payMax: amount,
    payRate: z.string().max(20),
    payText: z.string().trim().max(120, "Too long."),
    benefits: z.array(z.string().max(60)).max(30),

    description: z
      .string()
      .trim()
      .min(30, "Please describe the role (30+ characters).")
      .max(2000, "Description is too long."),
    responsibilities: lines("responsibility"),
    requirements: lines("requirement"),

    contactEmail: z
      .string()
      .trim()
      .max(120)
      .refine((v) => v === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), "Enter a valid email."),
    contactPhone: z
      .string()
      .trim()
      .max(20, "Phone number is too long.")
      .regex(/^[0-9+\-()\s]*$/, "Enter a valid phone number."),
  })
  .superRefine((v, ctx) => {
    const need = (path: "payMin" | "payMax" | "payText", message: string) =>
      ctx.addIssue({ code: "custom", path: [path], message });
    if (v.payMode === "range") {
      if (!v.payMin) need("payMin", "Enter a minimum.");
      if (!v.payMax) need("payMax", "Enter a maximum.");
    } else if (v.payMode === "starting" || v.payMode === "maximum" || v.payMode === "exact") {
      if (!v.payMin) need("payMin", "Enter an amount.");
    } else if (v.payMode === "custom" && !v.payText) {
      need("payText", "Describe the pay.");
    }
  });

export type JobFormValues = z.infer<typeof jobFormSchema>;

export function splitLines(value: string): string[] {
  return value
    .split("\n")
    .map((line) => line.replace(/^[\s•\-*]+/, "").trim())
    .filter(Boolean)
    .slice(0, 20);
}

/** "Full-time, Internship (3 months)" from chips + optional note. */
export function composeType(jobTypes: string[], note: string) {
  const base = jobTypes.join(", ");
  return note ? `${base} (${note})` : base;
}

/** Best-effort reverse of composeType, for jobs written as free text. */
export function splitType(type: string): { jobTypes: string[]; typeNote: string } {
  let rest = type;
  const jobTypes: string[] = [];
  for (const label of JOB_TYPES) {
    const pattern =
      label === "Contractual / Temporary"
        ? /\b(contractual|temporary)\b/i
        : new RegExp(`\\b${label.replace(/[-/]/g, "\\$&")}\\b`, "i");
    if (pattern.test(rest)) {
      jobTypes.push(label);
      rest = rest.replace(pattern, " ");
    }
  }
  let typeNote = rest
    .replace(/[()]/g, " ")
    .replace(/\s+/g, " ")
    .replace(/^[\s,;/&-]+|[\s,;/&-]+$/g, "")
    .trim();
  if (/^(or|and)$/i.test(typeNote)) typeNote = "";
  return { jobTypes, typeNote };
}

function formatAmount(raw: string) {
  const value = raw.trim().replace(/^₹\s*/, "");
  if (/^\d[\d,]*$/.test(value)) return Number(value.replace(/,/g, "")).toLocaleString("en-IN");
  return value;
}

/** Display string for the card/detail page, e.g. "₹15,000 – ₹18,000 per month". */
export function composeSalary(v: Pick<JobFormValues, "payMode" | "payMin" | "payMax" | "payRate" | "payText">) {
  const min = `₹${formatAmount(v.payMin)}`;
  const max = `₹${formatAmount(v.payMax)}`;
  switch (v.payMode) {
    case "range":
      return `${min} – ${max} ${v.payRate}`;
    case "starting":
      return `From ${min} ${v.payRate}`;
    case "maximum":
      return `Up to ${min} ${v.payRate}`;
    case "exact":
      return `${min} ${v.payRate}`;
    case "custom":
      return v.payText;
    default:
      return "";
  }
}
