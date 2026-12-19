import "server-only";
import { promises as fs } from "node:fs";
import { DATA_DIR } from "@/lib/data-dir";

/**
 * Parsed contents of a data file, or undefined if it doesn't exist.
 * `tolerant` (for pages that only display data): a damaged file is logged and
 * treated as empty, so the pages keep working. Writes read strictly, so they
 * fail instead of overwriting a damaged file and losing its contents.
 */
export async function readJsonFile(file: string, tolerant: boolean): Promise<unknown> {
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

/** Writes through a temporary file, so a crash mid-write can't leave half a file. */
export async function writeJsonFile(file: string, data: unknown): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tmp = `${file}.${process.pid}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(data, null, 2), "utf8");
  await fs.rename(tmp, file);
}

/** Runs read-modify-write cycles one at a time, so concurrent requests can't clobber each other. */
export function createLock() {
  let queue: Promise<unknown> = Promise.resolve();
  return function locked<T>(fn: () => Promise<T>): Promise<T> {
    const run = queue.then(fn, fn);
    queue = run.catch(() => undefined);
    return run;
  };
}
