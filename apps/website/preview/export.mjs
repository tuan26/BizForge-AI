// Static snapshot of the preview routes from a running `next start` (port 3100) → preview/dist.
// Server Actions do not exist in the snapshot: the contact form shows its error state there (preview only).
import { mkdirSync, writeFileSync, cpSync, rmSync, readdirSync, readFileSync, statSync } from "node:fs";
const BASE = process.argv[2] ?? "http://localhost:3100";
const DIST = new URL("./dist/", import.meta.url).pathname;
// Showroom samples and their detail pages come from the catalog, so new samples are exported automatically.
const catalog = JSON.parse(readFileSync(new URL("../src/content/showroom.json", import.meta.url), "utf8")).samples.filter((s) => s.status === "live");
const routes = [...new Set([...["vi", "en", "ja"].flatMap((l) => [...["home-ai", "ai-chatbot", "demo", "pricing", "ai-solutions", "contact", "about", "website"].map((pg) => `/${l}/${pg}`), `/${l}/v6`, `/${l}/v6/mau`, `/${l}/v6/tinh-gia`, ...["starter", "l1", "l2", "l3", "l4"].map((lv) => `/${l}/v6/goi/${lv}`), ...catalog.map((s) => `/${l}/v6/mau/${s.code}`)]), "/vi/v6/typography", "/vi/v6/tu-van-toi", "/vi/v6/typography/compare", "/vi/v6/direction/a", "/vi/v6/direction/b", "/vi/v6/direction/c", "/vi/v5", "/vi/v5/hero/a", "/vi/v5/hero/b", "/vi/v5/hero/c", ...catalog.map((s) => `/vi/v5/mau/${s.code}`), "/vi/v4", "/vi/v3", ...catalog.map((s) => s.href), ...catalog.map((s) => `/vi/v4/mau/${s.code}`), "/vi/v4-lab/a", "/vi/v4-lab/b", "/vi/v4-lab/c", "/vi/v4-lab/3d"])];
rmSync(DIST, { recursive: true, force: true }); mkdirSync(DIST, { recursive: true });
for (const r of routes) {
  const res = await fetch(BASE + r); if (!res.ok) throw new Error(`${r} → ${res.status}`);
  const dir = DIST + r.slice(1); mkdirSync(dir, { recursive: true }); writeFileSync(dir + "/index.html", await res.text()); console.log("page", r);
}
cpSync(new URL("../.next/static", import.meta.url).pathname, DIST + "_next/static", { recursive: true });
for (const d of ["concepts", "v3", "showroom"]) cpSync(new URL(`../public/${d}`, import.meta.url).pathname, DIST + d, { recursive: true });
for (const f of ["favicon.ico", "icon.svg"]) { try { const r = await fetch(`${BASE}/${f}`); if (r.ok) writeFileSync(DIST + f, Buffer.from(await r.arrayBuffer())); } catch {} }
// AI site redirects (next.config.ts) as static stubs: the snapshot has no server to answer with a 307.
for (const l of ["vi", "en", "ja"]) for (const from of ["ai-consulting", "solutions"]) {
  const dir = `${DIST}${l}/${from}`; mkdirSync(dir, { recursive: true });
  writeFileSync(dir + "/index.html", `<!doctype html><meta charset=utf-8><meta name=robots content=noindex><meta http-equiv=refresh content="0;url=/${l}/ai-solutions"><link rel=canonical href="/${l}/ai-solutions"><a href="/${l}/ai-solutions">/${l}/ai-solutions</a>`);
}
writeFileSync(DIST + "404.html", "<!doctype html><meta charset=utf-8><meta name=robots content=noindex><title>404</title><p style=\"font:16px system-ui;padding:40px\">Không có trang này. <a href=\"/vi/v3\">Về BizForge preview</a></p>");
// Prune _next/static to files reachable from the exported pages (basename closure over HTML/CSS/JS): keeps KV writes low.
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(d + f).isDirectory() ? walk(d + f + "/") : [d + f]));
const statics = walk(DIST + "_next/static/"); const base = (f) => f.split("/").pop();
let text = routes.map((r) => readFileSync(DIST + r.slice(1) + "/index.html", "utf8")).join("\n");
const keep = new Set(); let grew = true;
while (grew) { grew = false; for (const f of statics) if (!keep.has(f) && text.includes(base(f))) { keep.add(f); grew = true; if (/\.(js|css)$/.test(f)) text += readFileSync(f, "utf8"); } }
for (const f of statics) if (!keep.has(f)) rmSync(f);
console.log("static kept", keep.size, "of", statics.length);
console.log("done");
