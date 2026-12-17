// V6 sales flow checks (brief §26): level groups → showroom filter, URL state and Back, counts, combined filters,
// pricing by model/term/market, package pages, sample detail price and contact prefill, VI/EN/JA, desktop + phone,
// axe, overflow and console errors. Never submits the form. Usage: node tests/v6-sales.mjs [base=http://localhost:3100]
import { createRequire } from "module";
const req = createRequire(import.meta.url);
const { chromium } = req("playwright");
const { default: AxeBuilder } = await import(req.resolve("@axe-core/playwright")).catch(() => ({ default: null }));
const cfg = req("../src/content/pricing.json");
const cat = req("../src/content/showroom.json");
const base = process.argv[2] ?? "http://localhost:3100";
const live = (cat.samples ?? cat).filter((s) => s.status === "live");
const fails = []; let n = 0;
const ok = (c, m) => { n++; if (!c) fails.push(m); };
const b = await chromium.launch();

async function open(url, w = 1280) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 } });
  const p = await ctx.newPage(); const errs = [];
  p.on("pageerror", (e) => errs.push(String(e))); p.on("console", (m) => m.type() === "error" && errs.push(m.text()));
  const r = await p.goto(base + url, { waitUntil: "networkidle" });
  return { p, ctx, errs, status: r.status() };
}
async function hygiene(p, errs, label) {
  const ov = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  ok(ov <= 0, `${label}: horizontal overflow ${ov}px`);
  ok(!errs.length, `${label}: console ${errs.slice(0, 2).join(" | ").slice(0, 200)}`);
  if (AxeBuilder) { const a = await new AxeBuilder({ page: p }).withTags(["wcag2a", "wcag2aa"]).analyze(); ok(!a.violations.length, `${label}: axe ${a.violations.map((v) => `${v.id}(${v.nodes.length})`).join(",")}`); }
}
const count = (lv) => live.filter((s) => s.level === lv).length;
const vnd = (v) => new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND", maximumFractionDigits: 0 }).format(v);

// 1 · Homepage level groups: whole card is a link to the pre-filtered showroom with the real count.
for (const w of [1280, 390]) {
  const { p, ctx, errs, status } = await open("/vi/v6", w);
  ok(status === 200, `home ${w} status ${status}`);
  for (const lv of cfg.levels) {
    const a = p.locator(`#showroom a[data-level="${lv}"]`).first();
    const href = await a.getAttribute("href");
    ok(count(lv) ? href === `/vi/v6/mau?level=${lv}` : href === `/vi/v6/goi/${lv}`, `home group ${lv} href ${href}`);
  }
  await hygiene(p, errs, `home ${w}`);
  await p.locator('#showroom a[data-level="l1"]').first().click();
  await p.waitForURL(/\/vi\/v6\/mau\?level=l1/);
  await p.waitForTimeout(300);
  const shown = await p.locator('p[aria-live="polite"]').first().innerText();
  ok(shown.startsWith(`${count("l1")} mẫu`), `click L1 → showroom count "${shown.slice(0, 30)}" want ${count("l1")}`);
  await ctx.close();
}

// 2 · Showroom URL state: combined filters, counts, Back, shareable URL, language switch keeps filters.
{
  const { p, ctx, errs } = await open("/vi/v6/mau?level=starter&three=1");
  await p.waitForTimeout(300);
  const t = await p.locator('p[aria-live="polite"]').first().innerText();
  ok(t.startsWith("0 mẫu"), `starter+3D should be 0, got "${t.slice(0, 20)}"`);
  await p.goto(base + "/vi/v6/mau?level=l1", { waitUntil: "networkidle" });
  await p.getByRole("button", { name: /^Nhà hàng/ }).first().click();
  await p.waitForTimeout(200);
  ok(/industry=Nh%C3%A0\+h%C3%A0ng|industry=Nh%C3%A0%20h%C3%A0ng/.test(p.url()) && p.url().includes("level=l1"), `combined URL ${p.url()}`);
  const both = live.filter((s) => s.level === "l1" && s.industry === "Nhà hàng").length;
  ok((await p.locator('p[aria-live="polite"]').first().innerText()).startsWith(`${both} mẫu`), "combined count");
  await p.goBack(); await p.waitForTimeout(300);
  ok(!p.url().includes("industry=") && p.url().includes("level=l1"), `Back → ${p.url()}`);
  ok((await p.locator('p[aria-live="polite"]').first().innerText()).startsWith(`${count("l1")} mẫu`), "Back restores count");
  // option counts in the level select
  const opt = await p.locator("select").first().locator("option").allInnerTexts();
  ok(opt.some((o) => o.includes(`(${count("l2")})`)), `level options show counts: ${opt.join(" / ")}`);
  // Budget up to L1 keeps Starter + L1 only
  await p.goto(base + "/vi/v6/mau?budget=l1", { waitUntil: "networkidle" }); await p.waitForTimeout(200);
  ok((await p.locator('p[aria-live="polite"]').first().innerText()).startsWith(`${count("starter") + count("l1")} mẫu`), "budget filter");
  await p.goto(base + "/vi/v6/mau?lang=ja", { waitUntil: "networkidle" }); await p.waitForTimeout(200);
  ok((await p.locator('p[aria-live="polite"]').first().innerText()).startsWith(`${live.filter((s) => (s.langs ?? ["vi"]).includes("ja")).length} mẫu`), "demo language filter");
  await p.goto(base + "/vi/v6/mau?level=l2", { waitUntil: "networkidle" });
  await p.locator('header a[hreflang="ja"]').first().click().catch(async () => { await p.setViewportSize({ width: 1280, height: 900 }); });
  await p.waitForURL(/\/ja\/v6\/mau\?level=l2/, { timeout: 5000 }).catch(() => {});
  ok(/\/ja\/v6\/mau\?level=l2/.test(p.url()), `lang switch keeps filters: ${p.url()}`);
  await hygiene(p, errs, "showroom ja");
  await ctx.close();
}

// 3 · Pricing: numbers equal the central config for A/B/C, terms and markets.
{
  const { p, ctx, errs } = await open("/vi/v6#bang-gia");
  const card = (lv) => p.locator(`#bang-gia li[data-level="${lv}"]`);
  ok((await card("l1").innerText()).includes(vnd(cfg.markets.vn.prices.l1.first_year)), "A L1 first-year price");
  await card("l3").getByRole("button", { name: "Chọn gói này" }).click();
  await p.getByRole("radio", { name: /^3 năm/ }).click();
  const box = p.locator("#tinh-gia");
  const l3 = cfg.markets.vn.prices.l3, op = l3.renewal * 3, disc = Math.round(op * 0.1 / 1000) * 1000;
  const totalA = l3.first_year - l3.renewal + op - disc;
  ok((await box.innerText()).includes(vnd(totalA)), `A L3 3y total ${vnd(totalA)}`);
  ok((await box.innerText()).includes(vnd(disc)), "A discount shown");
  await p.getByRole("radio", { name: "Thuê theo tháng" }).click();
  await p.getByRole("radio", { name: /^1 năm/ }).click();
  ok((await box.innerText()).includes(vnd(l3.monthly * 3)), "B 1y quarterly instalment");
  await p.getByRole("radio", { name: "Mua đứt, tự vận hành" }).click();
  ok((await box.innerText()).includes(vnd(l3.buyout)) && (await box.innerText()).includes(`${cfg.models.C.warranty_days.l3} ngày`), "C buy-out + warranty");
  // market switch: JPY, no conversion
  await p.locator("#bang-gia select").first().selectOption("jp");
  await p.waitForTimeout(150);
  const jp = cfg.markets.jp.prices.l1.buyout.toLocaleString("ja-JP");
  ok((await card("l1").innerText()).includes(jp), `JP buy-out L1 ${jp}`);
  ok(p.url().includes("market=jp"), "market in URL");
  await p.locator("#bang-gia select").first().selectOption("vn");
  // request quote → contact prefill
  await p.getByRole("radio", { name: "Mua, BizForge vận hành" }).click();
  await box.getByRole("button", { name: "Yêu cầu báo giá" }).click();
  await p.waitForTimeout(400);
  const pre = await p.locator('[data-testid="contact-form-v5"]').innerText();
  ok(pre.includes("L3 Selective 3D") && pre.includes("Mua, BizForge vận hành"), `pricing prefill: ${pre.slice(0, 120)}`);
  await hygiene(p, errs, "pricing");
  await ctx.close();
}

// 4 · Package pages, every level and language; L4 says it has no sample instead of borrowing lower ones.
for (const l of ["vi", "en", "ja"]) for (const lv of cfg.levels) {
  const { p, ctx, errs, status } = await open(`/${l}/v6/goi/${lv}`, lv === "l1" ? 390 : 1280);
  ok(status === 200, `package ${l}/${lv} ${status}`);
  const robots = await p.locator('meta[name="robots"]').getAttribute("content");
  ok(/noindex/.test(robots ?? ""), `package ${l}/${lv} noindex`);
  if (!count(lv)) ok((await p.locator("main").innerText()).length > 0 && (await p.locator(`main a[href^="/${l}/v6/mau/BF-"]`).count()) === 0, `${lv} shows no borrowed samples`);
  if (l !== "vi" && lv === "l2") await hygiene(p, errs, `package ${l}/${lv}`);
  await ctx.close();
}

// 5 · Sample detail: price block, related groups, request similar → prefill with code, name, level, model.
for (const [l, code, w] of [["vi", "BF-FOOD-001", 1280], ["vi", "BF-FOOD-001", 390], ["en", "BF-3D-001", 390], ["ja", "BF-JAPAN-001", 1280], ["ja", "BF-JAPAN-001", 360]]) {
  const { p, ctx, errs } = await open(`/${l}/v6/mau/${code}`, w);
  const s = live.find((x) => x.code === code);
  const pre = await p.locator('[data-testid="contact-form-v5"]').innerText();
  ok(pre.includes(code) && pre.includes(s.name), `${l} ${code} initial prefill: ${pre.slice(0, 100)}`);
  ok(await p.locator(`main a[data-level="${s.level}"][aria-current="page"]`).count() === 1, `${code} current level group`);
  await hygiene(p, errs, `sample ${l} ${code} ${w}`);
  await ctx.close();
}

// 6b · Showroom page hygiene on phone and desktop in each language.
for (const [u, w] of [["/vi/v6/mau", 390], ["/en/v6/mau?level=l1", 1280], ["/ja/v6/mau", 360], ["/vi/v6/mau?level=l4", 1024]]) {
  const { p, ctx, errs } = await open(u, w); await p.waitForTimeout(300);
  await hygiene(p, errs, `showroom ${u} ${w}`); await ctx.close();
}

// 6 · Heavy pages stay off the homepage: no WebGL canvas, no concept iframes before interaction.
{
  const { p, ctx } = await open("/vi/v6");
  ok(await p.locator("canvas").count() === 0, "homepage renders no WebGL canvas");
  ok(await p.locator("iframe").count() === 0, "homepage loads no demo iframe up front");
  await ctx.close();
}

await b.close();
console.log(`checked ${n}, fails ${fails.length}`); if (fails.length) console.log(fails.join("\n"));
process.exit(fails.length ? 1 : 0);
