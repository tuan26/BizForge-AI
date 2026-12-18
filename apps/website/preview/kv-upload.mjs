// Upload preview/dist to the SITE KV namespace (bulk put, base64). KV free tier: 1000 writes/day, so only changed files are written (--all forces a full upload).
// Redeploy: npm run build && npx next start -p 3100 &  →  node preview/export.mjs && node preview/kv-upload.mjs && npx wrangler deploy
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
const DIST = new URL("./dist/", import.meta.url).pathname;
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(d + f).isDirectory() ? walk(d + f + "/") : [d + f]));
// Incremental: only keys whose content changed since the last upload (manifest of sha1 per key, kept locally).
const MAN = new URL("./.kv-manifest.json", import.meta.url).pathname;
let man = {}; try { man = JSON.parse(readFileSync(MAN, "utf8")); } catch {}
const all = walk(DIST).map((p) => { const buf = readFileSync(p); return { key: p.slice(DIST.length), buf, hash: createHash("sha1").update(buf).digest("hex") }; });
// --only=<regex>: upload just the matching changed keys (e.g. new pages + new static files when the daily quota is short);
// the manifest records only what was uploaded, so the rest is picked up by the next full run.
const only = process.argv.find((a) => a.startsWith("--only="))?.slice(7);
const changed = (process.argv.includes("--all") ? all : all.filter((x) => man[x.key] !== x.hash)).filter((x) => !only || new RegExp(only).test(x.key));
const items = changed.map((x) => ({ key: x.key, value: x.buf.toString("base64"), base64: true }));
console.log(all.length, "files,", items.length, "changed");
if (!items.length) process.exit(0);
const tmp = new URL("./kv-bulk.json", import.meta.url).pathname; writeFileSync(tmp, JSON.stringify(items));
execFileSync("npx", ["wrangler", "kv", "bulk", "put", tmp, "--binding", "SITE", "--remote"], { stdio: "inherit" });
for (const x of changed) man[x.key] = x.hash; writeFileSync(MAN, JSON.stringify(man));
