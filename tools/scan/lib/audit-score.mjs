// Pure scoring for the Website Quality Analyzer. Input: facts collected by analyze.mjs. No I/O here (unit-tested).
// Weights total 100 and follow crm/schema.md (Website_Audit). Visual quality is NOT automated: it needs a human
// (or a reviewed AI critique) looking at the screenshots, so total_quality_score stays null until visual_score is set.
export const AUDIT_VERSION = "audit-1.0";
export const WEIGHTS = { visual: 20, mobile: 15, conversion: 15, performance: 15, seo: 20, accessibility: 15 };

const pts = (ok, n) => (ok ? n : 0);

/** Mobile usability 0–15, each point with a reason. */
export function mobileScore(f) {
  const items = [
    ["Có thẻ viewport cho điện thoại", pts(f.viewportMeta, 3), 3],
    ["Không bị tràn ngang trên màn hình 390px", pts(f.mobileOverflowPx <= 2, 4), 4],
    ["Cỡ chữ nội dung trên mobile ≥ 14px", pts((f.mobileBodyFontPx ?? 0) >= 14, 2), 2],
    ["Có nút gọi / Zalo / liên hệ thấy ngay màn hình đầu trên mobile", pts(f.mobileCtaAboveFold, 3), 3],
    ["Tốc độ mobile (Lighthouse) ≥ 50", f.lhPerformance == null ? 0 : Math.round(Math.min(1, f.lhPerformance / 50) * 3), 3],
  ];
  return pack(items);
}

/** Conversion readiness 0–15: can a visitor act (call, chat, book, find you)? */
export function conversionScore(f) {
  const items = [
    ["Có liên kết gọi điện (tel:)", pts(f.telLinks > 0, 3), 3],
    ["Có Zalo / Messenger / WhatsApp", pts(f.chatLinks > 0, 3), 3],
    ["Có form liên hệ / đăng ký", pts(f.forms > 0, 3), 3],
    ["Có nút đặt lịch / đặt bàn / mua / báo giá", pts(f.bookingCta, 3), 3],
    ["Có địa chỉ hoặc bản đồ", pts(f.mapOrAddress, 3), 3],
  ];
  return pack(items);
}

function pack(items) {
  return { score: items.reduce((s, i) => s + i[1], 0), max: items.reduce((s, i) => s + i[2], 0), items: items.map(([label, got, max]) => ({ label, got, max })) };
}

/** Plain-language issues for the customer report, most important first. Each has evidence. */
export function keyIssues(f) {
  const out = [];
  const add = (sev, text, evidence) => out.push({ sev, text, evidence });
  if (!f.https) add(3, "Website chưa dùng HTTPS: trình duyệt có thể báo 'Không an toàn'.", f.finalUrl);
  if (f.mobileOverflowPx > 2) add(3, `Trên điện thoại, trang bị tràn ngang ${f.mobileOverflowPx}px (phải kéo ngang để đọc).`, "mobile.jpg");
  if (!f.viewportMeta) add(3, "Thiếu cấu hình hiển thị cho điện thoại (viewport).", "<head>");
  if (f.lhPerformance != null && f.lhPerformance < 50) add(3, `Tải chậm trên điện thoại: điểm tốc độ ${f.lhPerformance}/100.`, `LCP ${f.lcpMs ?? "?"} ms`);
  if (!f.title) add(2, "Trang chủ không có tiêu đề (title) cho Google.", "<title>");
  else if (f.title.length > 65) add(1, `Tiêu đề quá dài (${f.title.length} ký tự), Google sẽ cắt bớt.`, f.title);
  if (!f.metaDescription) add(2, "Thiếu mô tả (meta description): Google tự lấy đoạn chữ bất kỳ.", "<meta name=description>");
  if (f.h1Count === 0) add(2, "Không có tiêu đề chính (H1) trên trang.", "H1 = 0");
  if (f.h1Count > 1) add(1, `Có ${f.h1Count} tiêu đề chính (H1), nên chỉ có 1.`, f.h1s?.slice(0, 3).join(" | "));
  if (!f.jsonLdTypes?.length) add(1, "Chưa có dữ liệu có cấu trúc (schema) để Google/AI hiểu doanh nghiệp.", "JSON-LD = 0");
  if (f.telLinks === 0 && f.chatLinks === 0) add(3, "Không có nút gọi hoặc Zalo: khách muốn liên hệ phải tự tìm số.", "tel:/zalo = 0");
  if (f.forms === 0 && !f.bookingCta) add(2, "Không có form hoặc nút đặt lịch/mua/báo giá.", "form = 0");
  if (f.imagesMissingAlt > 3) add(1, `${f.imagesMissingAlt} ảnh thiếu mô tả (alt): kém cho SEO và người khiếm thị.`, `${f.imagesMissingAlt}/${f.images}`);
  if (f.heavyImages?.length) add(2, `${f.heavyImages.length} ảnh nặng trên 400 KB làm chậm trang.`, f.heavyImages.slice(0, 3).map((i) => `${i.kb}KB ${i.url}`).join(" | "));
  if (f.pageWeightKb > 4000) add(2, `Trang nặng ${Math.round(f.pageWeightKb / 1024 * 10) / 10} MB.`, `${f.requests} requests`);
  if (f.consoleErrors > 0) add(1, `Có ${f.consoleErrors} lỗi kỹ thuật khi tải trang.`, "console");
  if (!f.sitemap) add(1, "Không tìm thấy sitemap.xml.", "/sitemap.xml");
  if (f.copyrightYear && f.copyrightYear < new Date().getFullYear() - 2) add(1, `Chân trang ghi năm ${f.copyrightYear}: dễ bị xem là website bỏ quên.`, `© ${f.copyrightYear}`);
  return out.sort((a, b) => b.sev - a.sev);
}

/** website_status enum from crm/schema.md. */
export function websiteStatus(f) {
  if (f.unreachable) return f.httpStatus ? "BROKEN" : "NOT_FOUND";
  if (f.httpStatus >= 400) return "BROKEN";
  if (f.socialOnly) return "SOCIAL_ONLY";
  const outdated = (f.copyrightYear && f.copyrightYear < new Date().getFullYear() - 3) || !f.viewportMeta || !f.https;
  return outdated ? "OUTDATED" : "ACTIVE";
}

/** Assemble the CRM Website_Audit row. visual_score must be filled by a reviewer (0–20) before a total exists. */
export function auditRow(f, { auditId, prospectId = "", visual = null, evidence = "" } = {}) {
  const m = mobileScore(f), c = conversionScore(f);
  const lh = (v, w) => (v == null ? null : Math.round((v / 100) * w * 10) / 10);
  const parts = { mobile: m.score, conversion: c.score, performance: lh(f.lhPerformance, WEIGHTS.performance), seo: lh(f.lhSeo, WEIGHTS.seo), accessibility: lh(f.lhAccessibility, WEIGHTS.accessibility) };
  const autoKnown = Object.values(parts).every((v) => v != null);
  const autoSum = autoKnown ? Object.values(parts).reduce((s, v) => s + v, 0) : null;
  const issues = keyIssues(f);
  return {
    audit_id: auditId, prospect_id: prospectId, audited_at: f.auditedAt, website_status: websiteStatus(f),
    lighthouse_performance_mobile: f.lhPerformance, lighthouse_seo: f.lhSeo, lighthouse_accessibility: f.lhAccessibility,
    visual_score: visual, mobile_score: m.score, conversion_score: c.score,
    total_quality_score: visual != null && autoSum != null ? Math.round(autoSum + visual) : null,
    auto_score_without_visual: autoSum == null ? null : Math.round(autoSum), // out of 80
    key_issues: issues.slice(0, 6).map((i) => i.text).join(" • "),
    evidence_urls: evidence,
    confidence: f.unreachable ? "LOW" : f.lhPerformance == null ? "MEDIUM" : "HIGH",
    _detail: { mobile: m, conversion: c, issues, version: AUDIT_VERSION },
  };
}
