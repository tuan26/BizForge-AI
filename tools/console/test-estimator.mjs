// Console Internal Estimator E2E (needs: node tools/console/server.mjs --port 4377). Creates TEST-ES estimates and deletes the
// unconfirmed ones through the API; confirmed TEST-ES versions (the API keeps them by design) are removed from the file at the end.
import { createRequire } from "module"; const req = createRequire(new URL("../../apps/website/", import.meta.url));
const { chromium } = req("playwright"); const { default: AxeBuilder } = await import(req.resolve("@axe-core/playwright"));
const b = await chromium.launch(); const fails = []; let n = 0; const ok = (c, m) => { n++; if (!c) fails.push(m); };
for (const w of [1280, 390]) {
const ctx = await b.newContext({ viewport: { width: w, height: 900 } }); const p = await ctx.newPage(); const errs = []; p.on("pageerror", (e) => errs.push(String(e))); p.on("console", (m) => m.type() === "error" && errs.push(m.text()));
p.on("dialog", (d) => d.accept("Khách quen, chấp nhận biên thấp"));
await p.goto("http://localhost:4377/#estimator", { waitUntil: "networkidle" }); await p.waitForTimeout(500);
ok(await p.locator("h1", { hasText: "Ước tính nội bộ" }).count() === 1, "estimator renders");
await p.selectOption("#esLevel", "starter"); await p.waitForTimeout(300);
await p.selectOption("#esAdd", "FP-BOOKING-PRO"); await p.waitForTimeout(300);
await p.selectOption("#esAdd", "BK-SLOTS"); await p.waitForTimeout(300);
const txt = await p.locator("#esForm").textContent();
ok(txt.includes("đã gồm trong gói khác"), "BK-SLOTS marked covered");
ok(txt.includes("6.470.000"), "list price starter + booking pro = 6.470.000");
ok(txt.includes("giờ AI") && txt.includes("tách riêng"), "AI hours/cost shown separately");
ok(txt.includes("Gia hạn/năm") && txt.includes("Mục tiêu nhóm"), "renewal margin + group target");
ok(await p.locator("[data-band=review]").count() === 1 && txt.includes("vẫn đạt mục tiêu nhóm"), "starter + booking pro 1 yr at list: 38% review, meets Starter group");
// roles mode: role rate inputs appear, cost changes, hours unchanged
const before = await p.locator("#esForm .kpi").first().textContent();
await p.click("summary:has-text(\"Đơn giá & giả định\")"); await p.selectOption("#esMode", "roles"); await p.waitForTimeout(400);
ok(await p.locator("[data-rr]").count() === 8, "8 role rate inputs");
ok((await p.locator("#esForm").textContent()).includes("Founder/BA/PM"), "staff breakdown by role");
ok((await p.locator("#esForm .kpi").first().textContent()) !== before, "roles mode changes human cost");
await p.selectOption("#esMode", "blended"); await p.waitForTimeout(400);
await p.fill("#esQuote", "3000000"); await p.locator("#esQuote").dispatchEvent("change"); await p.waitForTimeout(400);
ok((await p.locator("#esForm [role=alert]").textContent()).includes("LỖ"), "loss warning when quote below cost");
ok(await p.locator("#esHints li").count() >= 1, "optimisation hints shown before any price change");
await p.fill("#esQuote", "6000000"); await p.locator("#esQuote").dispatchEvent("change"); await p.waitForTimeout(400);
ok(await p.locator("[data-band=review]").count() === 1, "6.0M → review band"); await p.fill("#esQuote", "7500000"); await p.locator("#esQuote").dispatchEvent("change"); await p.waitForTimeout(400); ok(await p.locator("[data-band=target]").count() === 1, "7.5M → target band");
await p.fill("#esQuote", "3000000"); await p.locator("#esQuote").dispatchEvent("change"); await p.waitForTimeout(400);
await p.fill("#esTitle", "TEST-ES"); await p.locator("#esTitle").dispatchEvent("change"); await p.waitForTimeout(300);
await p.click("#esSave"); await p.waitForTimeout(800);
ok(await p.locator("#esConfirm").isDisabled(), "cannot confirm a loss");
await p.fill("#esQuote", ""); await p.locator("#esQuote").dispatchEvent("change"); await p.waitForTimeout(400);
await p.click("#esSave"); await p.waitForTimeout(800);
ok(await p.locator("#esConfirm").isEnabled(), "list price can be confirmed");
await p.click("#esConfirm"); await p.waitForTimeout(800);
ok((await p.locator("#esForm").textContent()).includes("Đã chốt"), "confirmed version locked");
ok(await p.locator("#esSave").count() === 0, "locked: no save button");
await p.click("summary:has-text(\"Giờ thực tế\")"); await p.fill("#esAct", "16"); await p.click("#esActSave"); await p.waitForTimeout(800);
ok((await p.locator("#esForm").textContent()).includes("thực tế 16"), "actual hours recorded");
const csvHref = await p.locator('a:has-text("Xuất CSV")').getAttribute("href");
const csv = await (await p.request.get("http://localhost:4377" + csvHref)).text();
ok(csv.includes("FP-BOOKING-PRO") && csv.includes("margin"), "CSV export");
const pr = await (await p.request.get("http://localhost:4377" + csvHref.replace(".csv", "/print"))).text();
ok(pr.includes("NỘI BỘ") && pr.includes("Giá tối thiểu"), "print view");
// confirm a loss via API directly must fail
const list = await (await p.request.get("http://localhost:4377/api/estimates")).json();
const id = list.find((e) => e.title === "TEST-ES").id;
const r1 = await p.request.post(`http://localhost:4377/api/estimates/${id}/1/confirm`, { data: {}, headers: { "content-type": "application/json" } });
ok(r1.status() === 400, "API refuses confirming loss version");
// risk band: confirm without a reason refused, with a reason accepted (v3 draft)
const calc = async (d) => (await (await p.request.post("http://localhost:4377/api/estimate/calc", { data: d, headers: { "content-type": "application/json" } })).json());
const riskQ = await calc({ level: "starter", quote_price: 2200000 });
ok(riskQ.band === "risk" && riskQ.needs_reason, "2.2M starter → risk band, reason needed");
const sv = await (await p.request.post("http://localhost:4377/api/estimates", { data: { id, draft: { level: "starter", quote_price: 2200000, title: "TEST-ES" } }, headers: { "content-type": "application/json" } })).json();
ok((await p.request.post(`http://localhost:4377/api/estimates/${id}/${sv.v}/confirm`, { data: {}, headers: { "content-type": "application/json" } })).status() === 400, "risk without reason refused");
// add-on mid-term: upkeep prorated
const ad = await calc({ kind: "addon", months_left: 6, level: "l1", items: [{ id: "FP-BOOKING-PRO" }] });
ok(ad.list.total === 2990000 + 245000 && ad.group === "addon", "add-on mid-term: 2.99M + 490k×6/12");
await p.click("#esNew"); await p.waitForTimeout(400); await p.selectOption("#esKind", "addon"); await p.waitForTimeout(400);
ok(await p.locator("#esMonths").count() === 1 && await p.locator("#esModel").count() === 0, "add-on form: months left, no model");
await p.selectOption("#esKind", "contract"); await p.waitForTimeout(400);
const ax = await new AxeBuilder({ page: p }).withTags(["wcag2a", "wcag2aa"]).analyze();
ok(!ax.violations.length, `axe ${w}: ` + ax.violations.map((v) => v.id + "(" + v.nodes.length + ")").join(","));
ok(!errs.length, "console errors " + errs.join("|").slice(0, 200));
if (w === 1280) await p.screenshot({ path: "/tmp/claude-0/s/505489484727/scratchpad/es-1280.png", fullPage: true });
await p.request.post(`http://localhost:4377/api/estimates/${id}/delete`, { data: {}, headers: { "content-type": "application/json" } });
await ctx.close();
}
await b.close();
{ const { readFileSync, writeFileSync, existsSync } = await import("node:fs"); const f = new URL("../../data/console/estimates.json", import.meta.url);
  if (existsSync(f)) { const all = JSON.parse(readFileSync(f, "utf8")); for (const [k, e] of Object.entries(all)) if (e.title === "TEST-ES") delete all[k]; writeFileSync(f, JSON.stringify(all, null, 1)); } }
console.log(`checked ${n}, fails ${fails.length}`); console.log(fails.join("\n"));
