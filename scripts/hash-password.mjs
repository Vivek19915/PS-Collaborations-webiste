// Usage: npm run hash-password -- 'your-password'
// Prints a value to use after "email:" in ADMIN_ACCOUNTS.
import { randomBytes, scryptSync } from "node:crypto";

const password = process.argv[2];
if (!password) {
  console.error("Usage: npm run hash-password -- 'your-password'");
  process.exit(1);
}
const salt = randomBytes(16).toString("hex");
const hash = scryptSync(password, salt, 64).toString("hex");
// ":" not "$": Next.js expands "$name" inside .env files, which would corrupt the hash.
console.log(`scrypt:${salt}:${hash}`);
