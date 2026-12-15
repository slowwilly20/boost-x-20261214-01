// Boost make.fun on X entry validator (boost-x-daily-20261214-2000).
// Reads POSTS.json, validates 1-4 unique X status URLs all from one
// account, then copies the file unchanged to the output dir. The house
// reads the posts themselves; this program only proves the list is
// well-formed and finishes cleanly, twice, with the same bytes.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const raw = readFileSync(join(botDir, "POSTS.json"), "utf8");
const data = JSON.parse(raw) as { posts?: unknown };
if (!Array.isArray(data.posts) || data.posts.length < 1 || data.posts.length > 4) {
  throw new Error("POSTS.json must list 1 to 4 posts");
}
const seen = new Set<string>();
let handle: string | null = null;
for (const p of data.posts) {
  if (typeof p !== "string") throw new Error("post address must be a string");
  const m = p.match(/^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/(?:([A-Za-z0-9_]+)\/status|i\/web\/status)\/(\d+)(?:[?#].*)?$/);
  if (!m) throw new Error(`not an X status address: ${p}`);
  if (seen.has(m[2])) throw new Error(`duplicate post id: ${m[2]}`);
  seen.add(m[2]);
  if (m[1]) {
    const h = m[1].toLowerCase();
    if (handle === null) handle = h;
    else if (handle !== h) throw new Error(`posts from more than one account: ${handle} and ${h}`);
  }
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POSTS.json"), raw);
console.log(`ok: ${data.posts.length} post(s) validated`);
