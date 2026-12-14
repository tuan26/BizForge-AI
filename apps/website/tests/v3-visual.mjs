// Visual Quality Gate for V3: Homepage + 3 concepts × 6 widths. Overflow, console errors, noindex, screenshots.
// Run: node tests/v3-visual.mjs [baseUrl] [outDir]
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
const { chromium } = createRequire(import.meta.url)("playwright");
const base = process.argv[2] ?? "http://localhost:3100";
const out = process.argv[3] ?? "../../specs/004-v3/evidence"; mkdirSync(out, { recursive: true });
const pages = { home: "/vi/v3", spa: "/vi/concepts/lang-spa", moc: "/vi/concepts/moc", suong: "/vi/concepts/suong" };
const widths = [375, 390, 768, 1024, 1440, 1920];
let fail = 0;
const b = await chromium.launch();
for (const [k, path] of Object.entries(pages)) {
  for (const w of widths) {
    const p = await b.newPage({ viewport: { width: w, height: w < 500 ? 844 : w < 1100 ? 1024 : w < 1600 ? 900 : 1080 }, reducedMotion: "reduce", ...(process.env.PW_AUTH ? { httpCredentials: { username: "x", password: process.env.PW_AUTH } } : {}) });
    const errs = [];
    p.on("pageerror", (e) => errs.push(e.message));
    p.on("console", (m) => m.type() === "error" && errs.push(m.text()));
    await p.goto(base + path, { waitUntil: "networkidle" });
    await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 350) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 220)); } scrollTo(0, 0); });
    await p.waitForTimeout(1200);
    const ov = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    const robots = await p.locator('meta[name="robots"]').first().getAttribute("content");
    const ok = ov <= 0 && !errs.length && /noindex/.test(robots ?? "");
    if (!ok) fail++;
    console.log(`${ok ? "PASS" : "FAIL"} ${k} ${w}px overflow=${ov} robots=${robots} errors=${errs.length} ${errs.slice(0, 2).join(" | ")}`);
    await p.screenshot({ path: `${out}/${k}-${w}.jpg`, type: "jpeg", quality: 80 });
    if (w === 390 || w === 1440) await p.screenshot({ path: `${out}/${k}-${w}-full.jpg`, fullPage: true, type: "jpeg", quality: 72 });
    await p.close();
  }
}
await b.close();
process.exit(fail ? 1 : 0);
