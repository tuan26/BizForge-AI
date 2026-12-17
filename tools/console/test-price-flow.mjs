// One price source + snapshots (brief 17/12 §5): CRM hint → estimate → confirm → apply to customer → sign → contract.
// Needs: node tools/console/server.mjs --port 4377 and an EMPTY data/console (the test removes what it creates).
import { readFileSync, existsSync, readdirSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
const B = "http://localhost:4377", ROOT = new URL("../../", import.meta.url).pathname, STATE = ROOT + "data/console";
if (existsSync(STATE) && readdirSync(STATE).length) { console.error("data/console không trống: không chạy test để tránh đụng dữ liệu thật."); process.exit(2); }
const P = JSON.parse(readFileSync(ROOT + "apps/website/src/content/pricing.json", "utf8"));
const { quoteContract } = await import(ROOT + "apps/website/src/lib/pricing/calc.mjs");
const fails = []; let n = 0; const ok = (c, m) => { n++; if (!c) fails.push(m); };
const post = async (p, d) => { const r = await fetch(B + p, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(d) }); return { status: r.status, body: await r.json().catch(() => null) }; };
const get = async (p) => (await fetch(B + p)).json();
try {
  const scan = "_test", id = "T-SPA";
  // 1. CRM: value from the price hint keeps the price version; a typed value drops it
  const pr = await get("/api/pricing");
  ok(pr.version === P.version && pr.levels.L1.A1 === quoteContract(P, { market: "vn", level: "l1", model: "A", years: 1 }).total, "Console price hint = calc.mjs on pricing.json");
  await post("/api/crm", { scan, id, pipeline_stage: "CONTACTED", design_level: "L1", est_value: pr.levels.L1.A1, price_version: pr.version });
  let deal = (await get("/api/deals")).deals.find((d) => d.key === `${scan}/${id}`);
  ok(deal?.est_value_price?.version === P.version, "deal keeps price version of hinted value");
  await post("/api/crm", { scan, id, est_value: 6500000 });
  deal = (await get("/api/deals")).deals.find((d) => d.key === `${scan}/${id}`);
  ok(deal.est_value === 6500000 && !deal.est_value_price, "typed value has no price version");
  // 2. Estimate for this deal: same list price as the website calculator
  const draft = { level: "l1", model: "A", years: 3, items: [{ id: "FP-BOOKING-LITE", qty: 1 }], customer_key: `${scan}/${id}`, customer_name: "Spa test", title: "TEST flow" };
  const calc = (await post("/api/estimate/calc", draft)).body;
  const web = quoteContract(P, { market: "vn", level: "l1", model: "A", years: 3, extras: { "FP-BOOKING-LITE": 1 } });
  ok(calc.list.total === web.total, `estimator list ${calc.list.total} = website calculator ${web.total}`);
  const s1 = (await post("/api/estimates", { draft })).body;
  const mine = await get(`/api/estimates?customer_key=${encodeURIComponent(`${scan}/${id}`)}`), other = await get("/api/estimates?customer_key=x/y");
  ok(mine.length === 1 && other.length === 0, "estimates filtered by deal");
  ok(mine[0].versions[0].price_version === P.version, "estimate version stores price version");
  // 3. Applying needs a confirmed estimate and a customer profile
  await post("/api/crm", { scan, id, pipeline_stage: "WON" });
  let r = await post("/api/customer", { scan, id, apply_estimate: { id: s1.id, v: 1 } });
  ok(r.status === 400, "draft estimate cannot be applied");
  ok((await post(`/api/estimates/${s1.id}/1/confirm`, {})).status === 200, "confirm estimate at list price");
  r = await post("/api/customer", { scan, id, apply_estimate: { id: s1.id, v: 1 } });
  const cu = r.body?.customer;
  ok(r.status === 200 && cu.design_fee === web.total && cu.design_level === "L1" && cu.commercial_model === "A", "applied: value, level, model from estimate");
  ok(cu.quote_snapshot?.price_version === P.version && cu.estimate_ref === `${s1.id}/v1`, "quote snapshot with price version");
  // 4. Signing freezes the price version; a new quote cannot replace it
  r = await post("/api/customer", { scan, id, patch: { signed_at: "2026-12-18" } });
  const ss = r.body.customer.signed_snapshot;
  ok(ss?.price_version === P.version && ss.design_fee === web.total && ss.estimate_ref === `${s1.id}/v1`, "signed snapshot frozen");
  r = await post("/api/customer", { scan, id, apply_estimate: { id: s1.id, v: 1 } });
  ok(r.status === 400, "cannot re-apply after signing");
  r = await post("/api/customer", { scan, id, patch: { notes: "x" } });
  ok(r.body.customer.signed_snapshot.at === ss.at, "snapshot unchanged by later edits");
  // 5. Contract cites the quote and writes the snapshot file
  execFileSync(process.execPath, [ROOT + "tools/scan/contract.mjs", "--key", `${scan}/${id}`, "--no-pdf"], { cwd: ROOT + "tools/scan" });
  const cid = r.body.customer.customer_id, html = readFileSync(`${STATE}/contracts/${cid}.html`, "utf8"), snap = JSON.parse(readFileSync(`${STATE}/contracts/${cid}.snapshot.json`, "utf8"));
  ok(html.includes(`${s1.id}/v1`) && html.includes(`phiên bản ${P.version}`) && html.includes("chốt ngày ký"), "contract cites quote + price version");
  ok(snap.frozen && snap.price_version === P.version && snap.design_fee === web.total, "contract snapshot file");
} finally {
  rmSync(STATE, { recursive: true, force: true }); // test data only (the guard above refused to run on a non-empty folder)
}
console.log(`checked ${n}, fails ${fails.length}`); console.log(fails.join("\n")); process.exit(fails.length ? 1 : 0);
