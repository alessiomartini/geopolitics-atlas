#!/usr/bin/env node
// Report only: conflict pages from the oldest lastVerified to the newest.
// Ties are broken by the last commit that touched content/<id>.md, then by id.
// Plain Node built-ins only. Usage: node scripts/oldest-pages.mjs [how-many]
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const ctx = vm.createContext({});
vm.runInContext(
  readFileSync(join(root, "data/conflicts.js"), "utf8") + "\n;globalThis.__out = { CONFLICTS, lastVerifiedInfo };",
  ctx,
  { filename: "data/conflicts.js" },
);
const { CONFLICTS, lastVerifiedInfo } = ctx.__out;

// "-" when git is unavailable or the file is not committed. A shallow clone gives misleading dates.
function lastCommit(file) {
  try {
    return execFileSync("git", ["log", "-1", "--format=%cs", "--", file], { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim() || "-";
  } catch {
    return "-";
  }
}

const rows = CONFLICTS
  .map((c) => ({ id: c.id, ...lastVerifiedInfo(c), commit: lastCommit(c.content) }))
  .sort((a, b) => a.date.localeCompare(b.date) || a.commit.localeCompare(b.commit) || a.id.localeCompare(b.id));

const n = Number(process.argv[2]) || rows.length;
console.log("lastVerified  days  stale  last commit  id");
for (const r of rows.slice(0, n)) {
  console.log(`${r.date}    ${String(r.days).padStart(4)}  ${r.stale ? "yes  " : "no   "}  ${r.commit.padEnd(11)}  ${r.id}`);
}
