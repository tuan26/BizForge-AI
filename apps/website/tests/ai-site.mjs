// AI site checks (specs/010-ai-chatbot, Phase 1): new routes in VI/EN/JA, old routes still up, redirects, the
// "Demo mô phỏng" label on every demo, chat flows (answer with source, handoff), no chatbot price while
// PRICING_PUBLIC=false, honest channel status, menus (desktop, mobile, website sidebar/drawer), axe, overflow, console.
// Never submits the form. Usage: node tests/ai-site.mjs [base=http://localhost:3100]
import { createRequire } from "module";
const req = createRequire(import.meta.url);
const { chromium } = req("playwright");
const { default: AxeBuilder } = await import(req.resolve("@axe-core/playwright")).catch(() => ({ default: null }));
const base = process.argv[2] ?? "http://localhost:3100";
const fails = []; let n = 0;
const ok = (c, m) => { n++; if (!c) fails.push(m); };
const b = await chromium.launch();
const LANGS = ["vi", "en", "ja"];
const PAGES = ["home-ai", "ai-chatbot", "demo", "pricing", "ai-solutions", "contact", "about", "website"];
const LABEL = { vi: "Demo mô phỏng", en: "Simulated demo", ja: "模擬デモ" };

async function open(url, w = 1280) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 } });
  const p = await ctx.newPage(); const errs = [];
  p.on("pageerror", (e) => errs.push(String(e))); p.on("console", (m) => m.type() === "error" && errs.push(m.text()));
  const r = await p.goto(base + url, { waitUntil: "networkidle" });
  return { p, ctx, errs, status: r.status() };
}
async function hygiene(p, errs, label) {
  // overflow-x-clip hides page overflow, so also look for elements that stick out of the viewport.
  const ov = await p.evaluate(() => Math.max(document.documentElement.scrollWidth - innerWidth,
    ...[...document.querySelectorAll("main *")].filter((e) => !e.closest("[class*=overflow-x-auto],[class*=overflow-hidden]")).map((e) => Math.round(e.getBoundingClientRect().right - innerWidth))));
  ok(ov <= 1, `${label}: element past viewport by ${ov}px`);
  ok(!errs.length, `${label}: console ${errs.slice(0, 2).join(" | ").slice(0, 200)}`);
  if (AxeBuilder) { const a = await new AxeBuilder({ page: p }).withTags(["wcag2a", "wcag2aa"]).analyze(); ok(!a.violations.length, `${label}: axe ${a.violations.map((v) => `${v.id}(${v.nodes.length})`).join(",")}`); }
}
const noPrice = (txt, label) => {
  // Any VND amount outside the demo bots' concept prices would be a chatbot price leak. Pricing pages carry no demo.
  ok(!/\d[\d.,]*\s*(đ|₫|VND|ドン)/.test(txt), `${label}: shows a price`);
  for (const s of ["390.000", "690.000", "590.000", "1.390.000", "1.190.000", "390,000", "690,000"]) ok(!txt.includes(s), `${label}: draft price ${s} visible`);
};

// 1. Every new page, every language: 200, noindex, AI header, honest labels.
for (const l of LANGS) for (const pg of PAGES) {
  const { p, ctx, errs, status } = await open(`/${l}/${pg}`);
  const label = `${l}/${pg}`;
  ok(status === 200, `${label}: status ${status}`);
  ok(/noindex/.test(await p.locator('meta[name="robots"]').getAttribute("content") ?? ""), `${label}: not noindex`);
  ok(await p.locator("header nav a").count() >= 5, `${label}: main menu missing`);
  ok(await p.getByTestId("talk").isVisible(), `${label}: talk button missing`);
  const demos = await p.getByTestId("chat-demo").count();
  ok((await p.getByTestId("demo-label").count()) === demos, `${label}: demo without label`);
  if (demos) ok((await p.getByTestId("demo-label").first().textContent()) === LABEL[l], `${label}: wrong demo label`);
  if (pg === "pricing" || pg === "ai-chatbot" || pg === "about") noPrice(await p.locator("main").innerText(), label);
  if (pg === "pricing" || pg === "home-ai") ok(await p.getByTestId("price-soon").count() === 3, `${label}: plans not marked coming soon`);
  const st = await p.locator("[data-testid=channels] li").evaluateAll((els) => els.map((e) => e.dataset.status));
  if (st.length) ok(!st.includes("available"), `${label}: a channel claims available`);
  if (l === "vi" || pg === "home-ai" || pg === "website") await hygiene(p, errs, `${label} 1280`);
  await ctx.close();
}

// 2. Old routes and redirects.
for (const r of ["/vi", "/vi/v6", "/en/v6", "/ja/v6", "/vi/v6/mau", "/vi/v6/tinh-gia", "/vi/v5", "/vi/v4", "/vi/concepts/lang-spa"]) {
  const res = await fetch(base + r); ok(res.status === 200, `${r}: ${res.status}`);
}
for (const [from, to] of [["/vi/ai-consulting", "/vi/ai-solutions"], ["/en/solutions", "/en/ai-solutions"], ["/ja/ai-consulting", "/ja/ai-solutions"]]) {
  const res = await fetch(base + from, { redirect: "manual" });
  ok([307, 308].includes(res.status) && (res.headers.get("location") ?? "").endsWith(to), `${from} → ${to}: ${res.status} ${res.headers.get("location")}`);
}

// 3. Chat flows on the homepage demo.
{
  const { p, ctx } = await open("/vi/home-ai");
  const d = p.getByTestId("chat-demo").first();
  await d.getByRole("button", { name: "Liệu trình đá nóng bao nhiêu tiền?" }).click();
  let last = d.locator("[data-kind]").last();
  ok((await last.getAttribute("data-kind")) === "answer", "price question: not an answer");
  ok((await last.innerText()).includes("1.250.000đ"), "price question: wrong price");
  ok(await last.getByTestId("source").count() === 1, "price question: no source");
  await d.getByRole("button", { name: "Có dịch vụ cho bà bầu không?" }).click();
  last = d.locator("[data-kind]").last();
  ok((await last.getAttribute("data-kind")) === "handoff", "pregnancy: not handed off");
  ok((await last.innerText()).includes("Cần người"), "pregnancy: no handoff badge");
  await d.locator("input").fill("gia lieu trinh thao moc");
  await d.locator("input").press("Enter");
  ok((await d.locator("[data-kind]").last().innerText()).includes("980.000đ"), "no-diacritics question failed");
  await d.getByRole("tab", { name: /Mộc/ }).click();
  ok((await d.getAttribute("data-bot")) === "moc" && (await d.locator("[data-kind]").count()) === 0, "switching industry did not reset");
  ok(await d.locator('[aria-disabled="true"]').count() === 3, "coming-soon industries missing");
  // "Chat with BizForge" opens the BizForge Assistant, which never quotes a chatbot price.
  await p.getByTestId("talk").click();
  const panel = p.locator("#ai-chat");
  ok(await panel.isVisible(), "talk panel did not open");
  ok((await panel.getByTestId("demo-label").textContent()) === LABEL.vi, "talk panel without label");
  await panel.getByRole("button", { name: "Chatbot của BizForge giá bao nhiêu?" }).click();
  noPrice(await panel.locator("[data-kind]").last().innerText(), "BizForge assistant price answer");
  await p.keyboard.press("Escape");
  ok(!(await panel.isVisible()), "Escape did not close the talk panel");
  await ctx.close();
}
{
  const { p, ctx } = await open("/ja/demo");
  const d = p.getByTestId("chat-demo");
  await d.getByRole("button", { name: "ホットストーンの料金は？" }).click();
  ok((await d.locator("[data-kind]").last().getAttribute("data-kind")) === "answer", "ja: price question not answered");
  await ctx.close();
}

// 4. Phone: menu dialog, website drawer, overflow.
for (const l of LANGS) {
  const { p, ctx, errs } = await open(`/${l}/home-ai`, 390);
  await hygiene(p, errs, `${l}/home-ai 390`);
  await p.locator('button[aria-controls="ai-menu"]').click();
  const m = p.locator("#ai-menu");
  ok(await m.isVisible(), `${l}: mobile menu did not open`);
  ok(await m.locator("nav").first().locator("a").count() === 5, `${l}: mobile menu items`);
  await p.keyboard.press("Escape");
  ok(!(await m.isVisible()), `${l}: Escape did not close mobile menu`);
  await p.goto(`${base}/${l}/website`, { waitUntil: "networkidle" });
  ok(!(await p.getByTestId("web-sidebar").isVisible()), `${l}: sidebar visible on phone`);
  await p.getByTestId("web-drawer-btn").click();
  ok(await p.locator("#web-drawer a").count() === 6, `${l}: drawer items`);
  await p.keyboard.press("Escape");
  ok(!(await p.locator("#web-drawer").isVisible()), `${l}: Escape did not close drawer`);
  await hygiene(p, [], `${l}/website 390`);
  await ctx.close();
}
{
  const { p, ctx } = await open("/vi/website", 1440);
  ok(await p.getByTestId("web-sidebar").isVisible(), "desktop: website sidebar hidden");
  ok(await p.getByTestId("web-sidebar").locator("a").count() === 6, "desktop: sidebar items");
  await ctx.close();
}

await b.close();
console.log(`checked ${n}, fails ${fails.length}`); if (fails.length) console.log(fails.join("\n"));
process.exit(fails.length ? 1 : 0);
