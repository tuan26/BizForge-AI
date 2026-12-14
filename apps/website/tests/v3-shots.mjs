// Captures the running concept sites → public/v3/shots (portfolio images for Homepage V3) + evidence.
// Usage: node tests/v3-shots.mjs [baseURL]   (server must be running)
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const BASE = process.argv[2] ?? "http://localhost:3100";
const OUT = "public/v3/shots"; const TMP = "/tmp/claude-0/s/505489484727/scratchpad/shots"; mkdirSync(OUT, { recursive: true }); mkdirSync(TMP, { recursive: true });
const sites = { spa: "lang-spa", moc: "moc", suong: "suong" };

async function settle(page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(1400);
}
const webp = (src, dst, w) => execFileSync("python3", ["-c", `from PIL import Image;im=Image.open("${src}").convert("RGB");W,H=im.size;im.resize((${w},round(H*${w}/W)),Image.LANCZOS).save("${dst}","WEBP",quality=80,method=6)`]);

const browser = await chromium.launch();
for (const [id, slug] of Object.entries(sites)) {
  const d = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, reducedMotion: "no-preference" });
  await d.goto(`${BASE}/vi/concepts/${slug}`, { waitUntil: "networkidle" }); await settle(d);
  await d.screenshot({ path: `${TMP}/${id}-desktop.png` });
  await d.screenshot({ path: `${TMP}/${id}-full.png`, fullPage: true });
  await d.close();
  const m = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await m.goto(`${BASE}/vi/concepts/${slug}`, { waitUntil: "networkidle" }); await settle(m);
  await m.screenshot({ path: `${TMP}/${id}-mobile.png` });
  await m.screenshot({ path: `${TMP}/${id}-mobile-full.png`, fullPage: true });
  await m.close();
  webp(`${TMP}/${id}-desktop.png`, `${OUT}/${id}-desktop.webp`, 1440);
  webp(`${TMP}/${id}-full.png`, `${OUT}/${id}-full.webp`, 1200);
  webp(`${TMP}/${id}-mobile.png`, `${OUT}/${id}-mobile.webp`, 520);
  console.log("shot", id);
}
await browser.close();
