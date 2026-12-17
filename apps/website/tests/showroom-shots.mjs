// Captures Showroom thumbnails for catalog samples → public/showroom/<CODE>/{desktop,mobile}.webp
// Usage: node tests/showroom-shots.mjs [baseURL] [CODE ...]   (server must be running; default: samples whose shots are missing)
import { createRequire } from "node:module";
import { existsSync, mkdirSync, readFileSync, mkdtempSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join } from "node:path";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const [BASE = "http://localhost:3100", ...codes] = process.argv.slice(2);
const { samples } = JSON.parse(readFileSync("src/content/showroom.json", "utf8"));
const todo = samples.filter((s) => s.status === "live" && (codes.length ? codes.includes(s.code) : !existsSync(`public${s.shots.desktop}`)));
const TMP = mkdtempSync(join(tmpdir(), "shots-"));
const webp = (src, dst, w) => execFileSync("python3", ["-c", "import sys;from PIL import Image;im=Image.open(sys.argv[1]).convert('RGB');W,H=im.size;w=int(sys.argv[3]);im.resize((w,round(H*w/W)),Image.LANCZOS).save(sys.argv[2],'WEBP',quality=80,method=6)", src, dst, String(w)]);
async function settle(page) {
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 100)); } window.scrollTo(0, 0); });
  await page.waitForTimeout(1500);
}
const browser = await chromium.launch({ args: ["--enable-unsafe-swiftshader", "--use-angle=swiftshader", "--ignore-gpu-blocklist"] }); // WebGL samples render in headless too
for (const s of todo) {
  mkdirSync(`public/showroom/${s.code}`, { recursive: true });
  for (const [view, opts, w] of [["desktop", { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 }, 1440], ["mobile", { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }, 520]]) {
    const ctx = await browser.newContext(opts); const p = await ctx.newPage();
    await p.goto(`${BASE}${s.href}`, { waitUntil: "networkidle" }); await settle(p); if (s.three) await p.waitForTimeout(3000);
    const png = `${TMP}/${s.code}-${view}.png`; await p.screenshot({ path: png });
    webp(png, `public${s.shots[view]}`, w); await ctx.close();
  }
  console.log("shot", s.code);
}
await browser.close();
