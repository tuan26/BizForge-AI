// Static snapshot of the preview routes from a running `next start` (port 3100) → preview/dist.
// Server Actions do not exist in the snapshot: the contact form shows its error state there (preview only).
import { mkdirSync, writeFileSync, cpSync, rmSync } from "node:fs";
const BASE = process.argv[2] ?? "http://localhost:3100";
const DIST = new URL("./dist/", import.meta.url).pathname;
const routes = ["/vi/v3", "/vi/concepts/suong", "/vi/concepts/lang-spa", "/vi/concepts/moc"];
rmSync(DIST, { recursive: true, force: true }); mkdirSync(DIST, { recursive: true });
for (const r of routes) {
  const res = await fetch(BASE + r); if (!res.ok) throw new Error(`${r} → ${res.status}`);
  const dir = DIST + r.slice(1); mkdirSync(dir, { recursive: true }); writeFileSync(dir + "/index.html", await res.text()); console.log("page", r);
}
cpSync(new URL("../.next/static", import.meta.url).pathname, DIST + "_next/static", { recursive: true });
for (const d of ["concepts", "v3"]) cpSync(new URL(`../public/${d}`, import.meta.url).pathname, DIST + d, { recursive: true });
for (const f of ["favicon.ico", "icon.svg"]) { try { const r = await fetch(`${BASE}/${f}`); if (r.ok) writeFileSync(DIST + f, Buffer.from(await r.arrayBuffer())); } catch {} }
writeFileSync(DIST + "404.html", "<!doctype html><meta charset=utf-8><meta name=robots content=noindex><title>404</title><p style=\"font:16px system-ui;padding:40px\">Không có trang này. <a href=\"/vi/v3\">Về BizForge preview</a></p>");
console.log("done");
