// Reveal robustness: content must never stay hidden (no-JS, no-scroll full-page capture, fast jumps, real wheel scroll).
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");
const base = process.argv[2] ?? "http://localhost:3100";
const hidden = (p) => p.evaluate(() => [...document.querySelectorAll("main *")].filter((e) => getComputedStyle(e).opacity === "0" && e.getBoundingClientRect().height > 0 && !e.closest("[aria-hidden],dialog,[role=dialog]")).length);
let fail = 0; const ok = (c, m) => { console.log(`${c ? "PASS" : "FAIL"} ${m}`); if (!c) fail++; };
const b = await chromium.launch();
for (const path of ["/vi/v3", "/vi/concepts/suong", "/vi/concepts/lang-spa", "/vi/concepts/moc"]) {
  let p = await (await b.newContext({ javaScriptEnabled: false })).newPage(); await p.goto(base + path); ok((await hidden(p)) === 0, `${path} no-JS: nothing hidden`); await p.close();
  p = await b.newPage({ viewport: { width: 1440, height: 900 } }); await p.goto(base + path, { waitUntil: "networkidle" }); await p.waitForTimeout(800);
  ok((await hidden(p)) === 0, `${path} loaded, not scrolled (full-page capture case): nothing hidden`);
  await p.evaluate(() => scrollTo(0, document.body.scrollHeight)); await p.waitForTimeout(1500);
  await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(400);
  ok((await hidden(p)) === 0, `${path} jump to bottom and back: nothing hidden`); await p.close();
  p = await b.newPage({ viewport: { width: 390, height: 844 } }); await p.goto(base + path, { waitUntil: "networkidle" });
  for (let y = 0; y < 12000; y += 400) { await p.mouse.wheel(0, 400); await p.waitForTimeout(60); }
  await p.waitForTimeout(1500); ok((await hidden(p)) === 0, `${path} mobile wheel scroll: all revealed`); await p.close();
}
await b.close(); process.exit(fail ? 1 : 0);
