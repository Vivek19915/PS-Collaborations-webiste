import "server-only";
import { randomBytes } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";
import { DATA_DIR } from "@/lib/data-dir";
import { CAREER_ROLES, type CareerRole } from "@/lib/site-config";
import type { JobFormValues } from "@/lib/validations/job";
import { composeSalary, composeType, splitLines } from "@/lib/validations/job";

type StoredJob = CareerRole & { postedAt: string };

const MAX_JOBS = 200;
const FILE = path.join(DATA_DIR, "posted-jobs.json");
const OVERRIDES_FILE = path.join(DATA_DIR, "job-overrides.json");

/** Edits/deletions applied on top of the built-in jobs in site-config.ts. */
type Overrides = { edits: Record<string, Partial<CareerRole>>; deleted: string[] };

/**
 * Parsed contents of a data file, or undefined if it doesn't exist.
 * `tolerant` (for pages that only display jobs): a damaged file is logged and
 * treated as empty, so the careers pages keep working. Writes read strictly,
 * so they fail instead of overwriting a damaged file and losing its contents.
 */
async function readJson(file: string, tolerant: boolean): Promise<unknown> {
  try {
    return JSON.parse(await fs.readFile(file, "utf8"));
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === "ENOENT") return undefined;
    if (tolerant && err instanceof SyntaxError) {
      console.error(`${file} is not valid JSON; treating it as empty until it is fixed.`, err);
      return undefined;
    }
    throw err;
  }
}

async function readOverrides(tolerant = false): Promise<Overrides> {
  const parsed = (await readJson(OVERRIDES_FILE, tolerant)) as Partial<Overrides> | undefined;
  return {
    edits: parsed?.edits && typeof parsed.edits === "object" ? parsed.edits : {},
    deleted: Array.isArray(parsed?.deleted) ? parsed.deleted : [],
  };
}

async function writeOverrides(overrides: Overrides) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tmp = `${OVERRIDES_FILE}.${process.pid}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(overrides, null, 2), "utf8");
  await fs.rename(tmp, OVERRIDES_FILE);
}

const isPosted = (id: string) => id.startsWith("posted-");

// Serialise read-modify-write cycles so concurrent requests can't clobber each other.
let queue: Promise<unknown> = Promise.resolve();
function locked<T>(fn: () => Promise<T>): Promise<T> {
  const run = queue.then(fn, fn);
  queue = run.catch(() => undefined);
  return run;
}

async function readAll(tolerant = false): Promise<StoredJob[]> {
  const parsed = await readJson(FILE, tolerant);
  return Array.isArray(parsed) ? parsed : [];
}

async function writeAll(jobs: StoredJob[]) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tmp = `${FILE}.${process.pid}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(jobs, null, 2), "utf8");
  await fs.rename(tmp, FILE);
}

function toPublic(job: StoredJob): CareerRole {
  const role: Partial<StoredJob> = { ...job };
  // Older records may still carry a tokenHash from when posts were owner-locked.
  delete (role as { tokenHash?: string }).tokenHash;
  delete role.postedAt;
  return role as CareerRole;
}

function fromForm(v: JobFormValues) {
  // Empty strings (not undefined) so an edit can clear a built-in job's salary:
  // undefined keys vanish from the JSON override and the original would show through.
  return {
    title: v.title,
    category: v.category,
    location: v.location,
    experience: v.experience,
    type: composeType(v.jobTypes, v.typeNote),
    jobTypes: v.jobTypes,
    typeNote: v.typeNote,
    hiringTimeline: v.hiringTimeline,
    openings: v.openings,
    salary: composeSalary(v),
    pay: { mode: v.payMode, min: v.payMin, max: v.payMax, rate: v.payRate, text: v.payText },
    benefits: v.benefits,
    description: v.description,
    responsibilities: splitLines(v.responsibilities),
    requirements: splitLines(v.requirements),
    contactEmail: v.contactEmail,
    contactPhone: v.contactPhone,
  };
}

export async function listJobs(): Promise<CareerRole[]> {
  const jobs = await readAll(true);
  return jobs
    .sort((a, b) => String(b.postedAt ?? "").localeCompare(String(a.postedAt ?? "")))
    .map(toPublic);
}

/** Every visible job: posted ones first, then built-in ones with edits/deletions applied. */
export async function getAllRoles(): Promise<CareerRole[]> {
  const [posted, overrides] = await Promise.all([listJobs(), readOverrides(true)]);
  const builtin = CAREER_ROLES.filter((r) => !overrides.deleted.includes(r.id)).map((r) => ({
    ...r,
    ...overrides.edits[r.id],
  }));
  return [...posted, ...builtin];
}

export async function getJob(id: string): Promise<CareerRole | null> {
  return (await getAllRoles()).find((r) => r.id === id) ?? null;
}

export function createJob(values: JobFormValues) {
  return locked(async () => {
    const jobs = await readAll();
    if (jobs.length >= MAX_JOBS) throw new Error("LIMIT");
    const job: StoredJob = {
      id: `posted-${randomBytes(6).toString("hex")}`,
      ...fromForm(values),
      isNew: true,
      postedAt: new Date().toISOString(),
    };
    await writeAll([job, ...jobs]);
    return toPublic(job);
  });
}

export function updateJob(id: string, values: JobFormValues) {
  return locked(async () => {
    if (!isPosted(id)) {
      const base = CAREER_ROLES.find((r) => r.id === id);
      const overrides = await readOverrides();
      if (!base || overrides.deleted.includes(id)) return "not-found" as const;
      overrides.edits[id] = fromForm(values);
      await writeOverrides(overrides);
      return { ...base, ...overrides.edits[id] } as CareerRole;
    }
    const jobs = await readAll();
    const index = jobs.findIndex((j) => j.id === id);
    if (index === -1) return "not-found" as const;
    jobs[index] = { ...jobs[index], ...fromForm(values) };
    await writeAll(jobs);
    return toPublic(jobs[index]);
  });
}

export function deleteJob(id: string) {
  return locked(async () => {
    if (!isPosted(id)) {
      const overrides = await readOverrides();
      if (!CAREER_ROLES.some((r) => r.id === id) || overrides.deleted.includes(id)) {
        return "not-found" as const;
      }
      overrides.deleted.push(id);
      delete overrides.edits[id];
      await writeOverrides(overrides);
      return "ok" as const;
    }
    const jobs = await readAll();
    const job = jobs.find((j) => j.id === id);
    if (!job) return "not-found" as const;
    await writeAll(jobs.filter((j) => j.id !== id));
    return "ok" as const;
  });
}
