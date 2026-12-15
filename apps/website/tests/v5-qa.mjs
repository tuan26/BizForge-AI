// V4/V5 QA: node tests/v5-qa.mjs [base] → specs/008-v5/qa/report.json
// Never submits a real form: the contact form is only submitted empty (validation), and no POST may leave the page.
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const AxeBuilder = require("@axe-core/playwright").default;
import { writeFileSync, mkdirSync } from "node:fs";

const base = process.argv[2] ?? "http://localhost:3100";
const out = new URL("../../../specs/008-v5/qa/", import.meta.url).pathname;
mkdirSync(out + "shots", { recursive: true });
const widths = [1920, 1440, 1280, 1024, 768, 390, 360];
const pages = { v4: "/vi/v4", v5: "/vi/v5" };
const R = { base, at: new Date().toISOString(), layout: [], links: {}, interact: [], axe: {}, reducedMotion: {} };
const b = await chromium.launch();
const log = (k, ok, info = "") => { R.interact.push({ check: k, ok, info }); console.log(ok ? "PASS" : "FAIL", k, info); };

// 1. Layout at 7 widths
for (const [v, path] of Object.entries(pages)) for (const w of widths) {
  const p = await b.newPage({ viewport: { width: w, height: 900 } });
  const errs = [], net = [], posts = [];
  p.on("console", (m) => m.type() === "error" && errs.push(m.text()));
  p.on("pageerror", (e) => errs.push(e.message));
  p.on("response", (r) => r.status() >= 400 && net.push(`${r.status()} ${r.url()}`));
  p.on("request", (r) => r.method() === "POST" && posts.push(r.url()));
  await p.goto(base + path, { waitUntil: "networkidle" });
  const m = await p.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 700) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); }
    scrollTo(0, document.body.scrollHeight); await new Promise((r) => setTimeout(r, 300));
    const foot = document.querySelector("footer").getBoundingClientRect();
    const header = document.querySelector("header").getBoundingClientRect();
    const docH = document.documentElement.scrollHeight;
    const textOverflow = [...document.querySelectorAll("h1,h2,h3,p,a,button,li,label,dd")].filter((e) => {
      const r = e.getBoundingClientRect(); if (!r.width || getComputedStyle(e).visibility === "hidden") return false;
      if (e.closest("[aria-roledescription=carousel],.v5-wall,iframe,[aria-hidden=true],.overflow-x-auto")) return false;
      return r.right > innerWidth + 1 || r.left < -1;
    }).map((e) => `${e.tagName}:${(e.textContent || "").trim().slice(0, 40)}`).slice(0, 5);
    return { overflow: document.documentElement.scrollWidth - innerWidth, afterFooter: Math.round(docH - (foot.bottom + scrollY)), headerTop: Math.round(header.top), textOverflow, height: docH };
  });
  await p.screenshot({ path: `${out}shots/${v}-${w}-end.jpg`, type: "jpeg", quality: 65 });
  await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(400);
  await p.screenshot({ path: `${out}shots/${v}-${w}-top.jpg`, type: "jpeg", quality: 65 });
  const row = { page: v, width: w, ...m, consoleErrors: errs, networkErrors: net, posts };
  row.ok = m.overflow <= 0 && Math.abs(m.afterFooter) <= 1 && m.headerTop === 0 && !m.textOverflow.length && !errs.length && !net.length && !posts.length;
  R.layout.push(row); console.log(row.ok ? "PASS" : "FAIL", v, w, JSON.stringify({ o: m.overflow, after: m.afterFooter, hdr: m.headerTop, txt: m.textOverflow, errs: errs.length, net: net.length }));
  await p.close();
}

// 2. Links: every internal href on V4, V5 and V5 detail pages
const ctx = await b.newContext(); const lp = await ctx.newPage();
const hrefs = new Set();
for (const path of ["/vi/v4", "/vi/v5", "/vi/v5/mau/BF-FOOD-001", "/vi/v5/hero/a", "/vi/v5/hero/b", "/vi/v5/hero/c"]) {
  await lp.goto(base + path, { waitUntil: "domcontentloaded" });
  const ids = await lp.evaluate(() => [...document.querySelectorAll("[id]")].map((e) => e.id));
  for (const h of await lp.evaluate(() => [...document.querySelectorAll("a[href]")].map((a) => a.getAttribute("href")))) {
    if (h.startsWith("#")) { if (h.length > 1 && !ids.includes(h.slice(1))) R.links[`${path}${h}`] = "missing anchor"; continue; }
    if (h.startsWith("/")) hrefs.add(h.split("#")[0]);
  }
}
for (const h of hrefs) { const r = await ctx.request.get(base + h); if (r.status() !== 200) R.links[h] = r.status(); }
log("links", !Object.keys(R.links).length, `${hrefs.size} internal links, broken: ${JSON.stringify(R.links)}`);
await ctx.close();

// 3. Interactions on V5
{
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } }); const posts = [];
  p.on("request", (r) => r.method() === "POST" && posts.push(r.url()));
  await p.goto(base + "/vi/v5", { waitUntil: "networkidle" });
  // Hero carousel by keyboard
  const name0 = await p.locator("[aria-live=polite] .fd").first().textContent();
  await p.locator("[aria-roledescription=carousel]").focus(); await p.keyboard.press("ArrowRight"); await p.waitForTimeout(1200);
  const name1 = await p.locator("[aria-live=polite] .fd").first().textContent();
  log("hero: ArrowRight changes sample", name0 !== name1, `${name0} → ${name1}`);
  await p.getByRole("button", { name: "Mẫu sau" }).click(); await p.waitForTimeout(1200);
  log("hero: next button", (await p.locator("[aria-live=polite] .fd").first().textContent()) !== name1);
  // Smart Match
  const sm = p.locator("#smart-match");
  const before = await sm.locator("#sm-result .fd").first().textContent();
  await sm.getByRole("button", { name: "Nội thất", exact: true }).click(); await p.waitForTimeout(900);
  const after = await sm.locator("#sm-result .fd").first().textContent();
  log("smart match: industry changes result", before !== after && after.includes("Ghế Lá"), `${before} → ${after}`);
  // Showroom filter + search + empty state + preview dialog
  const sr = p.locator("#showroom"); const count = async () => (await sr.locator("p[aria-live]").textContent()).match(/\d+/)[0];
  const all = await count();
  await sr.getByRole("button", { name: /^Nhà hàng/ }).click(); await p.waitForTimeout(500);
  log("showroom: industry chip filters", (await count()) === "1", `${all} → ${await count()}`);
  await sr.getByRole("button", { name: /^Tất cả/ }).click();
  await sr.getByPlaceholder("Tìm theo tên, ngành, chức năng").fill("dat lich"); await p.waitForTimeout(400);
  log("showroom: accent-insensitive search", Number(await count()) >= 1, `"dat lich" → ${await count()}`);
  await sr.getByPlaceholder("Tìm theo tên, ngành, chức năng").fill("zzzz"); await p.waitForTimeout(400);
  log("showroom: empty state", await sr.getByText("Chưa có mẫu khớp").isVisible());
  await sr.getByPlaceholder("Tìm theo tên, ngành, chức năng").fill("");
  await sr.locator("article").first().hover(); await sr.getByRole("button", { name: "Xem trực tiếp" }).first().click();
  const dlg = p.getByRole("dialog"); await dlg.waitFor();
  await p.waitForTimeout(1500);
  const iframeOk = await p.frameLocator("dialog iframe, [role=dialog] iframe").locator("body").isVisible();
  log("showroom: live preview dialog + iframe", iframeOk);
  await p.keyboard.press("Escape"); await p.waitForTimeout(300);
  log("showroom: dialog closes on Escape", !(await dlg.isVisible().catch(() => false)));
  // Interest → contact prefill
  await sr.getByRole("button", { name: "Đăng ký thiết kế tương tự" }).first().click(); await p.waitForTimeout(900);
  log("CTA: 'Đăng ký thiết kế tương tự' prefills contact", await p.locator("#lien-he").getByText("Mẫu quan tâm").isVisible());
  // Form validation: submit empty only
  await p.locator("#lien-he form button[type=submit], #lien-he form button:not([type])").last().click(); await p.waitForTimeout(400);
  const invalid = await p.locator("#lien-he [aria-invalid=true]").count();
  const focused = await p.evaluate(() => document.activeElement?.getAttribute("name"));
  log("form: empty submit shows 3 errors, focuses first", invalid === 3 && focused === "name", `invalid=${invalid} focus=${focused}`);
  log("form: no POST sent during tests", posts.length === 0, posts.join(","));
  // FAQ
  const d = p.locator("#hoi-dap details").first(); await d.locator("summary").click();
  log("faq: details opens", await d.evaluate((e) => e.open));
  // Pricing toggles still work in V5
  const pg = p.locator("#bang-gia"); const t1 = await pg.innerText(); await pg.getByRole("radio", { name: "Thuê theo tháng" }).click();
  log("pricing: model switch, numbers from config", t1 !== (await pg.innerText()) && /490\.000/.test(await pg.innerText()));
  await p.close();
}
// Keyboard: skip link + visible focus
{
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } }); await p.goto(base + "/vi/v5", { waitUntil: "networkidle" });
  await p.keyboard.press("Tab");
  const skip = await p.evaluate(() => document.activeElement?.textContent);
  await p.keyboard.press("Tab");
  const outline = await p.evaluate(() => getComputedStyle(document.activeElement).outlineStyle);
  log("keyboard: skip link first, focus ring visible", skip === "Bỏ qua menu" && outline !== "none", `first=${skip} outline=${outline}`);
  await p.close();
}
// Mobile menu
{
  const p = await b.newPage({ viewport: { width: 390, height: 844 } }); await p.goto(base + "/vi/v5", { waitUntil: "networkidle" });
  await p.getByRole("button", { name: "Mở menu" }).click(); const open = await p.getByRole("dialog", { name: "Menu" }).isVisible();
  await p.keyboard.press("Escape"); const closed = !(await p.getByRole("dialog", { name: "Menu" }).isVisible().catch(() => false));
  log("mobile menu: opens, closes on Escape", open && closed);
  await p.close();
}
// 4. Reduced motion: no running animations, carousel does not auto-advance
{
  const c = await b.newContext({ reducedMotion: "reduce", viewport: { width: 1440, height: 900 } }); const p = await c.newPage();
  await p.goto(base + "/vi/v5", { waitUntil: "networkidle" });
  const n0 = await p.locator("[aria-live=polite] .fd").first().textContent(); await p.waitForTimeout(6500);
  const n1 = await p.locator("[aria-live=polite] .fd").first().textContent();
  const running = await p.evaluate(() => document.getAnimations().filter((a) => a.playState === "running" && a.effect?.getTiming().iterations === Infinity).length);
  R.reducedMotion = { autoAdvance: n0 !== n1, infiniteAnimations: running };
  log("reduced motion: no auto-advance, no infinite animations", n0 === n1 && running === 0, JSON.stringify(R.reducedMotion));
  await c.close();
}
// 5. axe-core (WCAG 2.1 A/AA) on V4, V5, a V5 detail page, at desktop and mobile
for (const [k, path] of [["v4", "/vi/v4"], ["v5", "/vi/v5"], ["v5-detail", "/vi/v5/mau/BF-JAPAN-001"]]) for (const w of [1440, 390]) {
  const c = await b.newContext({ viewport: { width: w, height: 900 } }); const p = await c.newPage(); await p.goto(base + path, { waitUntil: "networkidle" });
  const res = await new AxeBuilder({ page: p }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).exclude("iframe").analyze();
  R.axe[`${k}-${w}`] = res.violations.map((v) => ({ id: v.id, impact: v.impact, nodes: v.nodes.length, help: v.help, sample: v.nodes[0]?.target.join(" ") }));
  console.log("axe", k, w, res.violations.map((v) => `${v.id}(${v.nodes.length})`).join(" ") || "0 violations");
  await c.close();
}
await b.close();
writeFileSync(out + "report.json", JSON.stringify(R, null, 1));
const fails = R.layout.filter((r) => !r.ok).length + R.interact.filter((r) => !r.ok).length;
console.log(`\nlayout ${R.layout.length - R.layout.filter((r) => !r.ok).length}/${R.layout.length} · interactions ${R.interact.filter((r) => r.ok).length}/${R.interact.length} · axe pages with violations ${Object.values(R.axe).filter((v) => v.length).length}/${Object.keys(R.axe).length}`);
process.exit(fails ? 1 : 0);
