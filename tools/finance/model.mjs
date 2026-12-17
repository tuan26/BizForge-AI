// Unit economics + scenarios for the proposed price list (pricing.json) under config/cost-assumptions.json.
// node tools/finance/model.mjs [--md]   → three plans: "today" (audit hours), "target" (reuse), "recommended" (reuse + scope levers)
import { readFileSync } from "node:fs";
import { quoteContract } from "../../apps/website/src/lib/pricing/calc.mjs";
const root = new URL("../../", import.meta.url);
const P = JSON.parse(readFileSync(new URL("apps/website/src/content/pricing.json", root)));
const A = JSON.parse(readFileSync(new URL("config/cost-assumptions.json", root)));
const L = P.levels, tax = A.tax_pct / 100, R = A.retention_year2, Y = A.lifetime_years;

export function plan(name) {
  const rec = A.recommended;
  if (name === "recommended") return { name, hour: rec.hour_cost, build: rec.build_hours, sales: rec.sales_hours_per_won_deal, editUse: rec.edit_hours_usage, maint: rec.maint_hours_year };
  return { name, hour: A.hour_cost, build: A.build_hours[name], sales: A.sales_hours_per_won_deal, editUse: 1, maint: Object.fromEntries(L.map((l) => [l, P.scope[l].maint_hours_year])) };
}
const opsH = (pl, l) => P.scope[l].edit_hours_year * pl.editUse + pl.maint[l];
const opsCost = (pl, l) => opsH(pl, l) * pl.hour + A.infra_per_site_year[l];
const buildCost = (pl, l) => (pl.build[l] + pl.sales) * pl.hour;

export function unit(pl, l) {
  const p = P.markets.vn.prices[l];
  const fy = quoteContract(P, { market: "vn", level: l, model: "A", years: 1 }).total;
  const y1Cost = buildCost(pl, l) + opsCost(pl, l) + fy * tax;
  const renCost = opsCost(pl, l) + p.renewal * tax;
  // Lifetime (Y years, renewal retention R each year): revenue and cost of one A customer
  let lifeRev = fy, lifeCost = y1Cost, k = 1;
  for (let y = 2; y <= Y; y++) { k *= R; lifeRev += k * p.renewal; lifeCost += k * renCost; }
  const rent = p.monthly * 12;
  let rentRev = rent, rentCost = buildCost(pl, l) + opsCost(pl, l) + rent * tax; k = 1;
  for (let y = 2; y <= Y; y++) { k *= R; rentRev += k * rent; rentCost += k * (opsCost(pl, l) + rent * tax); }
  const cCost = buildCost(pl, l) + 4 * pl.hour + p.buyout * tax;
  // Max build hours for a 50% first-year margin on model A
  const maxBuild = Math.floor((fy * (0.5 - tax) - opsCost(pl, l)) / pl.hour) - pl.sales;
  return { l, fy, y1Cost, y1M: (fy - y1Cost) / fy, ren: p.renewal, renM: (p.renewal - renCost) / p.renewal, lifeM: (lifeRev - lifeCost) / lifeRev,
    rentY1M: (rent - buildCost(pl, l) - opsCost(pl, l) - rent * tax) / rent, rentLifeM: (rentRev - rentCost) / rentRev,
    payback: Math.ceil(buildCost(pl, l) / (p.monthly * (1 - tax) - opsCost(pl, l) / 12)), cM: (p.buyout - cCost) / p.buyout, maxBuild };
}

export function scenario(pl, n) {
  let rev = 0, cost = 0, deferred = 0, hours = 0, rec = 0, recCost = 0;
  for (const l of L) for (const [m, wm] of Object.entries(A.mix_models)) {
    const k = n * A.mix_levels[l] * wm; if (!k) continue;
    const p = P.markets.vn.prices[l], b = buildCost(pl, l), o = opsCost(pl, l);
    hours += k * (pl.build[l] + pl.sales + (m === "C" ? 4 : opsH(pl, l)));
    const y1 = m === "A" ? p.first_year : m === "B" ? p.monthly * 12 : p.buyout;
    rev += k * y1; cost += k * (b + (m === "C" ? 4 * pl.hour : o) + y1 * tax);
    if (m !== "C") { deferred += k * o; const r = m === "A" ? p.renewal : p.monthly * 12; rec += k * R * r; recCost += k * R * (o + r * tax); }
  }
  const fixed = 12 * A.claude_usd_month * A.usd_vnd + A.shared_server_year * Math.ceil(n / A.shared_server_sites) * 0.3;
  return { n, rev, cost: cost + fixed, gross: rev - cost - fixed, margin: (rev - cost - fixed) / rev, deferred, hours, fm: hours / A.founder_hours_month, rec, recM: (rec - recCost) / rec };
}

const md = process.argv.includes("--md");
const tr = (v) => (v / 1e6).toLocaleString("vi-VN", { maximumFractionDigits: 2 }) + "tr";
const pct = (v) => (v * 100).toFixed(0) + "%";
const row = (a) => (md ? `| ${a.join(" | ")} |` : a.join("\t"));
const head = (a) => { console.log(row(a)); if (md) console.log(row(a.map(() => "---"))); };
if (import.meta.url === `file://${process.argv[1]}`) {
  for (const name of ["today", "target", "recommended"]) {
    const pl = plan(name);
    console.log(`\n#### Phương án "${name}": ${pl.hour / 1000}k/giờ; công dựng ${L.map((l) => `${l} ${pl.build[l]}h`).join(", ")}; bán hàng ${pl.sales}h/hợp đồng; dùng ${pl.editUse * 100}% giờ sửa nội dung\n`);
    head(["Cấp", "Năm đầu (A)", "Chi phí năm đầu", "Biên năm đầu", "Biên gia hạn", `Biên ${Y} năm (A)`, "Biên thuê năm 1", `Biên thuê ${Y} năm`, "Hoàn vốn thuê (tháng)", "Biên mua đứt", "Giờ dựng tối đa để đạt 50% năm đầu"]);
    for (const l of L) { const u = unit(pl, l); console.log(row([l, tr(u.fy), tr(u.y1Cost), pct(u.y1M), pct(u.renM), pct(u.lifeM), pct(u.rentY1M), pct(u.rentLifeM), u.payback, pct(u.cM), u.maxBuild < 0 ? "không đạt" : u.maxBuild + "h"])); }
    console.log(`\nKịch bản (cơ cấu ${Object.entries(A.mix_levels).map(([k, v]) => `${k} ${v * 100}%`).join(", ")}; A/B/C ${Object.values(A.mix_models).map((v) => v * 100 + "%").join("/")}):\n`);
    head(["Khách/năm", "Doanh thu năm 1", "Chi phí", "Lãi gộp", "Biên", "Nghĩa vụ vận hành còn phải làm", "Giờ công/năm", "Người-tháng (120h)", "Doanh thu định kỳ năm 2", "Biên định kỳ"]);
    for (const n of [1, 5, 10, 20, 50, 54, 100]) { const s = scenario(pl, n); console.log(row([n === 54 ? "54 (4–5/tháng)" : n, tr(s.rev), tr(s.cost), tr(s.gross), pct(s.margin), tr(s.deferred), Math.round(s.hours), s.fm.toFixed(1), tr(s.rec), pct(s.recM)])); }
  }
}
