// Upload preview/dist to the SITE KV namespace (bulk put, base64). KV free tier: 1000 writes/day; one deploy ≈ 100 keys.
// Redeploy: npm run build && npx next start -p 3100 &  →  node preview/export.mjs && node preview/kv-upload.mjs && npx wrangler deploy
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
const DIST = new URL("./dist/", import.meta.url).pathname;
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(d + f).isDirectory() ? walk(d + f + "/") : [d + f]));
const items = walk(DIST).map((p) => ({ key: p.slice(DIST.length), value: readFileSync(p).toString("base64"), base64: true }));
const tmp = new URL("./kv-bulk.json", import.meta.url).pathname; writeFileSync(tmp, JSON.stringify(items));
console.log(items.length, "keys");
execFileSync("npx", ["wrangler", "kv", "bulk", "put", tmp, "--binding", "SITE", "--remote"], { stdio: "inherit" });
