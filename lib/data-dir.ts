import "server-only";
import os from "node:os";
import path from "node:path";

/**
 * Folder for the site's runtime data: users.json, posted-jobs.json,
 * job-overrides.json, posted-posts.json, blog-overrides.json and the
 * blog-images folder of uploaded pictures.
 *
 * In production this must live OUTSIDE the app folder: hosts such as Hostinger
 * replace the app folder on every deploy, which used to wipe every added user
 * and posted job. Chosen in this order:
 *   1. JOBS_DATA_DIR, if set (an absolute path)
 *   2. production: ~/ps-collaborations-data (the hosting account's home folder)
 *   3. development: ./data in the project
 */
export const DATA_DIR =
  process.env.JOBS_DATA_DIR?.trim() ||
  (process.env.NODE_ENV === "production"
    ? path.join(os.homedir(), "ps-collaborations-data")
    : path.join(process.cwd(), "data"));
