// Customer Opportunity Scoring (pure). Weights in config/scoring.json. Output matches crm/schema.md Opportunity_Scoring.
// Every point carries a reason; missing data gets partial credit and is listed in `unverified_info`.
const norm = (s = "") => s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/gi, "d").toLowerCase();
const num = (v) => (v === "" || v == null || Number.isNaN(Number(v)) ? null : Number(v));
const tier = (v, steps) => { for (const [min, p] of steps) if (v >= min) return p; return 0; };
const tierDays = (d, steps) => { for (const [max, p] of steps) if (d <= max) return p; return 0; };

export function scoreProspect(p, audit, cfg, now = new Date()) {
  const reasons = [], unknown = [];
  const part = (key, got, why) => { const v = Math.min(cfg[key].max, Math.round(got)); reasons.push(`${key}: ${v}/${cfg[key].max} (${why})`); return v; };
  const half = (max) => max * cfg.unknown_credit;
  const ind = norm(p.industry);
  const indKey = Object.keys(cfg.business_value.industry).find((k) => ind.includes(k));

  // Activity
  const reviews = num(p.review_count); const last = p.last_review_date ? new Date(p.last_review_date) : null;
  let act; if (reviews == null && !last && p.activity_status === "POSSIBLY_CLOSED") act = part("activity", 0, "có dấu hiệu đã đóng cửa");
  else if (reviews == null && !last && p.activity_status === "ACTIVE_EVIDENCE") { unknown.push("Chưa có số đánh giá"); act = part("activity", cfg.activity.evidence_no_reviews, "có bằng chứng hoạt động có ngày, chưa có số đánh giá"); }
  else if (reviews == null && !last) { unknown.push("Chưa có số đánh giá / ngày đánh giá gần nhất"); act = part("activity", half(cfg.activity.max), "chưa có dữ liệu"); }
  else { const days = last ? Math.round((now - last) / 864e5) : null;
    const a1 = days == null ? half(10) : tierDays(days, cfg.activity.recency_days), a2 = reviews == null ? half(10) : tier(reviews, cfg.activity.reviews);
    if (days == null) unknown.push("Chưa có ngày đánh giá gần nhất"); if (reviews == null) unknown.push("Chưa có số đánh giá");
    act = part("activity", a1 + a2, `${reviews ?? "?"} đánh giá, gần nhất ${days ?? "?"} ngày trước`); }

  // Ability to pay
  const pl = num(p.price_level), br = num(p.branches);
  let pay; if (pl == null) { unknown.push("Chưa rõ mức giá (price level)"); pay = half(cfg.ability_to_pay.max); } else pay = cfg.ability_to_pay.price_level[String(pl)] ?? 0;
  if (br != null && br >= 2) pay += cfg.ability_to_pay.multi_branch_bonus;
  pay = part("ability_to_pay", pay, `mức giá ${pl ?? "?"}, ${br ?? "?"} chi nhánh`);

  // Website need (from the analyzer)
  // website_presence (from scan.mjs): NOT_FOUND_IN_SOURCES / SOCIAL_ONLY_IN_SOURCES mean "chưa tìm thấy", not "không có";
  // only NONE_CONFIRMED (Founder checked by hand) earns the full NOT_FOUND points.
  const pres = p.website_presence || "";
  const unconfirmed = !p.website_url && /_IN_SOURCES$/.test(pres);
  const st = audit?.website_status || (p.website_url || unconfirmed ? null : "NOT_FOUND");
  let need; if (unconfirmed) { unknown.push("Chưa xác nhận doanh nghiệp không có website (chỉ là chưa tìm thấy trong nguồn đã quét)");
    need = part("website_need", cfg.website_need.not_found_unconfirmed, pres === "SOCIAL_ONLY_IN_SOURCES" ? "chỉ thấy mạng xã hội, chưa thấy website" : "chưa tìm thấy website"); }
  else if (!st) { unknown.push("Chưa audit website"); need = part("website_need", half(cfg.website_need.max), "chưa audit"); }
  else if (cfg.website_need.status[st] != null) need = part("website_need", cfg.website_need.status[st], `website ${st}`);
  else { const auto = num(audit?.auto_score_without_visual); const v = auto == null ? half(cfg.website_need.max) : Math.max(cfg.website_need.active_min, cfg.website_need.max * (1 - auto / 80));
    need = part("website_need", v, `website đang hoạt động, điểm tự động ${auto ?? "?"}/80`); }

  // Business value by industry
  const bv = part("business_value", indKey ? cfg.business_value.industry[indKey] : cfg.business_value.default, indKey ? `ngành ${p.industry}` : "ngành chưa có trong bảng, dùng mặc định");

  // Decision-maker access: public business channels only
  const c = cfg.decision_maker_access; let acc = 0; const ch = [];
  if (p.business_phone) { acc += c.business_phone; ch.push("SĐT"); } if (/zalo/i.test(p.social_urls ?? "") || p.zalo) { acc += c.zalo; ch.push("Zalo"); }
  if (p.business_email) { acc += c.business_email; ch.push("email"); } if (/facebook|fb\.com/i.test(p.social_urls ?? "")) { acc += c.facebook; ch.push("Facebook"); }
  const dm = part("decision_maker_access", acc, ch.length ? `kênh công khai: ${ch.join(", ")}` : "chưa có kênh liên hệ công khai");

  // Upsell
  const u = cfg.upsell_potential; let up = 0; const uw = [];
  if (br != null && br >= 2) { up += u.multi_branch; uw.push("nhiều chi nhánh"); }
  if (indKey && u.booking_or_shop_industries.includes(indKey)) { up += u.booking_or_shop_industry; uw.push("ngành cần đặt lịch/bán hàng"); }
  if ((num(p.social_followers) ?? 0) >= 5000) { up += u.social_followers_5k; uw.push("mạng xã hội ≥ 5k"); }
  const ups = part("upsell_potential", up, uw.join(", ") || "chưa thấy dấu hiệu");

  const total = act + pay + need + bv + dm + ups;
  return {
    prospect_id: p.prospect_id, scored_at: now.toISOString(), activity: act, ability_to_pay: pay, website_need: need, business_value: bv,
    decision_maker_access: dm, upsell_potential: ups, total_score: total, reasons: reasons.join("; "), unverified_info: unknown.join("; "),
    confidence: unknown.length <= 1 ? "HIGH" : unknown.length <= 3 ? "MEDIUM" : "LOW", weights_version: cfg.version,
  };
}
