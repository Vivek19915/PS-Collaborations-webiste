import { splitType, type JobFormValues } from "@/lib/validations/job";

/**
 * Pulls form fields out of a pasted job post (LinkedIn / WhatsApp style:
 * "Location: …", "Key Responsibilities:" followed by lines, etc.).
 * Returns only the fields it found, so it can be merged over the current form.
 */
export function parseJobPost(text: string): Partial<JobFormValues> {
  const lines = text
    .split(/\r?\n/)
    .map((l) => l.replace(/^[\s•\-*✅➤▪●◦]+/, "").trim())
    .filter((l) => l && !/^#\w/.test(l));
  const out: Partial<JobFormValues> = {};

  const field = (re: RegExp) => {
    for (const l of lines) {
      const m = l.match(re);
      if (m) return m[1].trim();
    }
    return "";
  };

  // Title: prefer the sentence ("is hiring an X for …"), else the "HIRING | X" banner.
  const sentence = text.match(/\bhiring\s+(?:an?\s+)?(.+?)\s+(?:for|at|in)\s/i);
  const banner = text.match(/hiring\s*[|:–-]\s*(.+)/i);
  const title = sentence?.[1] ?? (banner ? toTitleCase(banner[1]) : "");
  if (title && title.length <= 120) out.title = title.trim();

  const location = field(/^(?:job\s+)?location\s*:\s*(.+)/i);
  if (location) out.location = location;
  const experience = field(/^experience\s*:\s*(.+)/i);
  if (experience) out.experience = experience;

  const type = field(/^(?:employment|job)\s+type\s*:\s*(.+)/i);
  if (type) {
    const { jobTypes, typeNote } = splitType(type);
    if (jobTypes.length) out.jobTypes = jobTypes;
    out.typeNote = typeNote;
  }

  const salary = field(/^(?:salary|pay|ctc|compensation|stipend)\s*:\s*(.+)/i);
  if (salary) {
    out.payMode = "custom";
    out.payText = salary;
  }

  // Bulleted sections: everything under a heading until the next heading.
  const heading = /^[A-Za-z][A-Za-z &/']{2,40}[:?]$/;
  const section = (re: RegExp) => {
    const start = lines.findIndex((l) => heading.test(l) && re.test(l));
    if (start === -1) return "";
    const items: string[] = [];
    for (const l of lines.slice(start + 1)) {
      if (heading.test(l) || /^[\w ]+:\s*\S/.test(l)) break;
      items.push(l);
    }
    return items.join("\n");
  };
  const responsibilities = section(/responsibilit|duties|what you.?ll do|role/i);
  if (responsibilities) out.responsibilities = responsibilities;
  const requirements = section(/requirement|qualification|skills|eligibility|who can apply/i);
  if (requirements) out.requirements = requirements;

  // Description: the prose before the first "Field:" line or heading.
  const intro: string[] = [];
  for (const l of lines) {
    if (heading.test(l) || /^[\w ]+:\s*\S/.test(l)) {
      if (intro.length) break;
      continue;
    }
    if (/we are hiring|^job description/i.test(l)) continue;
    intro.push(l);
  }
  const description = intro.join(" ");
  if (description.length >= 30) out.description = description.slice(0, 2000);

  const email = text.match(/[\w.+-]+@[\w-]+\.[\w.]+/);
  if (email) out.contactEmail = email[0];
  const phone = text.match(/(\+?\d[\d\s-]{8,}\d)/);
  if (phone) out.contactPhone = phone[1].replace(/\s+/g, " ").trim();

  return out;
}

function toTitleCase(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/\b([a-z])/g, (c) => c.toUpperCase());
}
