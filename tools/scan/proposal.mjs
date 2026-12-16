#!/usr/bin/env node
// Proposal Generator V1: one internal brief per prospect, built only from saved evidence (scan + optional analyzer audit).
//   node proposal.mjs data/scans/<run>/prospects.csv [--top 5 | --ids P-1,P-2] [--audits data/audits]
// Output: data/scans/<run>/proposals/<prospect_id>.md. Status DRAFT: Founder verifies, edits and decides whether to contact.
// No prices: the price list is still pending Founder approval. No claims of rankings, traffic or revenue.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { parseCsv } from "./lib/csv.mjs";
import { domainKey, fold } from "./lib/dedupe.mjs";
import { pickSamples as pick } from "./lib/samples.mjs";
const argv = process.argv.slice(2); const opt = (k, d) => { const i = argv.indexOf(k); return i >= 0 ? argv.splice(i, 2)[1] : d; };
const ids = opt("--ids", ""), chosen = opt("--samples", ""), top = +opt("--top", 5), auditsDir = opt("--audits", join(import.meta.dirname, "../../data/audits"));
const file = argv[0]; if (!file) { console.error("node proposal.mjs <prospects.csv> [--top 5]"); process.exit(1); }
const all = parseCsv(readFileSync(file, "utf8")).sort((a, b) => +a.rank - +b.rank);
const rows = ids ? all.filter((r) => ids.split(",").includes(r.prospect_id)) : all.slice(0, top);
const outDir = join(dirname(file), "proposals"); mkdirSync(outDir, { recursive: true });
// Showroom catalog shared with the website: pick samples by industry (then by level) for each prospect.
const catalog = JSON.parse(readFileSync(join(import.meta.dirname, "../../apps/website/src/content/showroom.json"), "utf8")).samples.filter((s) => s.status === "live");
const PREVIEW = "https://bizforge-preview.bizforge-preview.workers.dev";
// --samples CODE,CODE: samples the Founder chose (e.g. in the Management Console); otherwise pick by industry.
const pickSamples = (industry, n = 2) => chosen ? catalog.filter((s) => chosen.split(",").includes(s.code)) : pick(catalog, industry, n);


const PRESENCE = {
  FOUND: "Có website trong nguồn dữ liệu", FOUND_UNMATCHED: "Có URL nhưng nội dung trang không khớp tên/SĐT (cần kiểm tra)",
  SOCIAL_ONLY_IN_SOURCES: "Chỉ thấy trang mạng xã hội, chưa thấy website riêng", NOT_FOUND_IN_SOURCES: "Chưa tìm thấy website trong nguồn đã quét",
  NONE_CONFIRMED: "Founder đã xác nhận chưa có website",
};
const ACT = { ACTIVE_EVIDENCE: "Có bằng chứng hoạt động có ngày", SOME_SIGNS: "Có một số dấu hiệu, chưa đủ để khẳng định đang hoạt động", UNVERIFIED: "Chưa xác minh", POSSIBLY_CLOSED: "Có dấu hiệu đã đóng cửa" };
// Starting suggestion by industry; Founder adjusts. Level names only (prices pending approval).
const FIT = { "nha hang": ["L1 Premium Design", "thực đơn có ảnh, đặt bàn, bản đồ, song ngữ Việt–Anh cho khách du lịch"],
  spa: ["L1 Premium Design", "bảng dịch vụ, đặt lịch, ảnh không gian"], "nha khoa": ["L1 Premium Design", "dịch vụ, đội ngũ, đặt lịch khám, câu hỏi thường gặp"],
  "noi that": ["L2 Creative Motion", "bộ sưu tập dự án, xem sản phẩm, đặt lịch tư vấn"] };

for (const p of rows) {
  const ind = fold(p.industry); const fit = Object.entries(FIT).find(([k]) => ind.includes(k))?.[1] || ["Starter hoặc L1", "trang giới thiệu, dịch vụ, liên hệ"];
  const host = domainKey(p.website_url); const auditPath = host && join(auditsDir, host, "audit.json");
  const audit = auditPath && existsSync(auditPath) ? JSON.parse(readFileSync(auditPath, "utf8")) : null;
  const tourist = /[a-z]/i.test(p.name) && /hoan kiem|pho co|old quarter/i.test(fold(p.address + " " + p.province_city));
  const obs = [];
  obs.push(`Website: ${PRESENCE[p.website_presence] || p.website_presence}${p.website_url ? ` (${p.website_url})` : ""}.`);
  if (p.website_check === "NOT_CHECKED" && p.website_url) obs.push("Website chưa được mở kiểm tra (môi trường quét không truy cập được). Cần chạy `analyze.mjs` trên máy Founder.");
  // audit.json = { facts, row }: issues live in row._detail.issues ({ text })
  if (audit) obs.push(...(audit.row?._detail?.issues || []).slice(0, 5).map((i) => i.text));
  if (!p.business_phone && !p.business_email) obs.push("Chưa thấy số điện thoại hoặc email công khai trong nguồn đã quét.");
  if (!p.opening_hours) obs.push("Nguồn bản đồ chưa có giờ mở cửa.");
  const ideas = [];
  if (!p.website_url) ideas.push("Một website riêng để khách tìm thấy thực đơn/dịch vụ, giờ mở cửa và chỉ đường ở cùng một chỗ, không phụ thuộc mạng xã hội.");
  ideas.push(`Chức năng gợi ý: ${fit[1]}.`);
  if (tourist) ideas.push("Khu vực có nhiều khách du lịch: cân nhắc bản tiếng Anh.");
  ideas.push("Dữ liệu doanh nghiệp có cấu trúc (giờ mở cửa, địa chỉ, điện thoại) để Google và công cụ AI đọc đúng thông tin. Không cam kết thứ hạng.");

  const md = `# Đề xuất nội bộ: ${p.name}

> **Trạng thái: BẢN NHÁP NỘI BỘ.** Chỉ dựa trên dữ liệu công khai đã lưu. Founder kiểm tra, sửa và tự quyết định có liên hệ hay không. Không gửi tự động.

| | |
|---|---|
| Mã | ${p.prospect_id} (hạng ${p.rank}, ${p.total_score}/100, độ tin cậy ${p.confidence}) |
| Ngành | ${p.industry} |
| Địa chỉ | ${p.address || "chưa có trong nguồn"} |
| Liên hệ công khai | ${[p.business_phone, p.business_email, p.social_urls].filter(Boolean).join(" · ") || "chưa có"} |
| Hoạt động | ${ACT[p.activity_status] || p.activity_status}${p.activity_signals ? `: ${p.activity_signals}` : ""} |

## Điều đã quan sát
${obs.map((o) => `- ${o}`).join("\n")}

## Điều chưa biết (phải xác minh trước khi liên hệ)
${(p.unverified_info || "").split("; ").filter(Boolean).map((u) => `- ${u}`).join("\n") || "- Không có"}
- Doanh nghiệp còn hoạt động ở địa chỉ này không (xem bài đăng mạng xã hội gần nhất hoặc ghé qua).
- Đã có website ở nơi khác chưa (tìm tên trên Google bằng trình duyệt).
- Người quyết định là ai.

## Hướng đề xuất
${ideas.map((o) => `- ${o}`).join("\n")}
- Mức gợi ý ban đầu: **${fit[0]}**. Giá theo bảng giá khi Founder đã chốt (hiện chưa chốt).
${pickSamples(p.industry).map((s) => `- Mẫu gợi ý để cho khách xem: **${s.code} ${s.name}** (${s.industry}, ${s.style}, ${s.kind === "licensed-template" ? "template có giấy phép, BizForge tuỳ biến" : "concept"}): ${PREVIEW}/vi/v6/mau/${s.code}`).join("\n")}
- Preview có mật khẩu: chỉ gửi link khi Founder đã quyết định liên hệ.

## Nguồn bằng chứng
${(p.evidence_urls || "").split(" ").filter(Boolean).map((u) => `- ${u} (lấy lúc ${p.retrieved_at})`).join("\n")}
- Dữ liệu bản đồ © OpenStreetMap contributors (ODbL).

## Ghi chú của Founder
- Kết quả kiểm tra: 
- Đã liên hệ (ngày, kênh): 
- Phản hồi: 
`;
  writeFileSync(join(outDir, `${p.prospect_id}.md`), md);
  console.log("đã tạo", join(outDir, `${p.prospect_id}.md`));
}
