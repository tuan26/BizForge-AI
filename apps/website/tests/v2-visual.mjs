// Visual Quality Gate capture for V2 previews: 6 widths × 3 directions + overflow check.
// Run: node tests/v2-visual.mjs [baseUrl] [outDir]
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");
const base = process.argv[2] ?? "http://localhost:3100";
const out = process.argv[3] ?? "../../specs/003-website-v2-redesign/evidence";
const widths = [375, 390, 768, 1024, 1440, 1920];
let fail = 0;
const b = await chromium.launch();
for (const v of ["a", "b", "c"]) {
  for (const w of widths) {
    const p = await b.newPage({ viewport: { width: w, height: w < 500 ? 844 : w < 1100 ? 1024 : w < 1600 ? 900 : 1080 } });
    const errs = [];
    p.on("pageerror", (e) => errs.push(e.message));
    await p.goto(`${base}/vi/v2/${v}`, { waitUntil: "networkidle" });
    await p.waitForTimeout(1300);
    const ov = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    const robots = await p.locator('meta[name="robots"]').getAttribute("content");
    const ok = ov <= 0 && !errs.length && /noindex/.test(robots ?? "");
    if (!ok) fail++;
    console.log(`${ok ? "PASS" : "FAIL"} ${v} ${w}px overflow=${ov} robots=${robots} errors=${errs.length}`);
    await p.screenshot({ path: `${out}/${v}-${w}.png` });
    if (w === 390 || w === 1440) await p.screenshot({ path: `${out}/${v}-${w}-full.jpg`, fullPage: true, type: "jpeg", quality: 75 });
    await p.close();
  }
}
await b.close();
process.exit(fail ? 1 : 0);
