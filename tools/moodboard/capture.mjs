// Chụp moodboard trên MÁY CÁ NHÂN (mạng cloud bị chặn CDN/Cloudflare).
// Cách chạy:  cd tools/moodboard && npm i -D playwright && npx playwright install chromium && node capture.mjs
// Kết quả: ./out/<host>_<path>.{desktop,mobile}.jpg  → copy vào specs/004-v3/research/refs/
// Chỉ chụp ảnh màn hình để tham khảo nội bộ (fair use nghiên cứu); không tái sử dụng ảnh/nội dung của site khác.
import { chromium, devices } from "playwright";
import { readFileSync, mkdirSync } from "node:fs";

const urls = readFileSync(new URL("./urls.txt", import.meta.url), "utf8")
  .split("\n").map((l) => l.trim()).filter((l) => l && !l.startsWith("#"));
mkdirSync("out", { recursive: true });
const slug = (u) => u.replace(/^https?:\/\//, "").replace(/[^a-z0-9]+/gi, "_").replace(/_+$/, "");

const browser = await chromium.launch({ headless: false }); // headful: ít bị chặn hơn, bạn có thể tự đóng popup cookie
for (const [name, ctxOpts] of [["desktop", { viewport: { width: 1440, height: 900 } }], ["mobile", devices["iPhone 14"]]]) {
  const ctx = await browser.newContext(ctxOpts);
  for (const url of urls) {
    const page = await ctx.newPage();
    try {
      await page.goto(url, { waitUntil: "networkidle", timeout: 45000 });
      await page.waitForTimeout(2500);                       // để animation/hero ổn định
      await page.screenshot({ path: `out/${slug(url)}.${name}.jpg`, quality: 82, type: "jpeg" });           // màn đầu
      await page.screenshot({ path: `out/${slug(url)}.${name}.full.jpg`, quality: 70, type: "jpeg", fullPage: true });
      console.log("ok  ", name, url);
    } catch (e) { console.log("FAIL", name, url, e.message.split("\n")[0]); }
    await page.close();
  }
  await ctx.close();
}
await browser.close();
