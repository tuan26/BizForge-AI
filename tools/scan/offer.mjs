#!/usr/bin/env node
// Customer-facing proposal (1–2 A4 pages): HTML + PDF, built only from saved evidence (scan row + optional analyzer audit).
//   node offer.mjs data/scans/<run>/prospects.csv --ids P-1[,P-2] [--samples CODE,CODE] [--final] [--no-pdf]
// Output: data/scans/<run>/proposals/<id>.client.html and .client.pdf (data/ is gitignored).
// Default is a DRAFT (watermark + missing-contact warnings). --final needs data/console/contact.json filled in.
// Nothing is sent: the Founder reads, edits if needed and decides whether to send it himself.
// No prices (pending approval), no ranking/traffic/revenue promises, no internal score or rank.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { parseCsv } from "./lib/csv.mjs";
import { domainKey } from "./lib/dedupe.mjs";
import { pickSamples } from "./lib/samples.mjs";
import { fitFor, isTouristArea } from "./lib/fit.mjs";

const ROOT = join(import.meta.dirname, "../..");
const argv = process.argv.slice(2);
const opt = (k, d) => { const i = argv.indexOf(k); return i >= 0 ? argv.splice(i, 2)[1] : d; };
const flag = (k) => { const i = argv.indexOf(k); if (i >= 0) argv.splice(i, 1); return i >= 0; };
const ids = opt("--ids", ""), chosen = opt("--samples", ""), auditsDir = opt("--audits", join(ROOT, "data/audits"));
const contactFile = opt("--contact", join(ROOT, "data/console/contact.json"));
const final = flag("--final"), noPdf = flag("--no-pdf");
const file = argv[0];
if (!file || !ids) { console.error("node offer.mjs <prospects.csv> --ids P-1[,P-2] [--samples CODE,CODE] [--final] [--no-pdf]"); process.exit(1); }

const readJson = (f, d) => { try { return JSON.parse(readFileSync(f, "utf8")); } catch { return d; } };
const contact = readJson(contactFile, {});
const hasContact = !!(contact.phone || contact.email || contact.zalo);
if (final && !hasContact) { console.error(`Chưa có thông tin liên hệ của BizForge trong ${contactFile} (xem config/contact.example.json). Bản chính thức cần ít nhất SĐT, Zalo hoặc email.`); process.exit(2); }

const rows = parseCsv(readFileSync(file, "utf8")).filter((r) => ids.split(",").includes(r.prospect_id));
if (!rows.length) { console.error("Không tìm thấy mã", ids); process.exit(1); }
const catalog = JSON.parse(readFileSync(join(ROOT, "apps/website/src/content/showroom.json"), "utf8")).samples.filter((s) => s.status === "live");
const PREVIEW = "https://bizforge-preview.bizforge-preview.workers.dev";
const PUBLIC = /^\/(vi\/v4|vi\/v5|vi\/concepts\/)/; // pages the preview worker serves without a password
const outDir = join(dirname(file), "proposals"); mkdirSync(outDir, { recursive: true });

const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const dataUri = (f, type) => (existsSync(f) ? `data:${type};base64,${readFileSync(f).toString("base64")}` : "");
const logo = readFileSync(join(ROOT, "brand/v3/logo/lockup-color.svg"), "utf8").replace(/<\?xml[^>]*>/, "");
const today = new Date();
const dateVi = today.toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" });
const missing = (what) => (final ? "" : `<span class="miss">[Founder bổ sung: ${esc(what)}]</span>`);

function observations(p, audit) {
  const o = [], name = esc(p.name);
  if (audit) {
    o.push(`Chúng tôi đã mở website <b>${esc(audit.host)}</b> như một khách hàng bình thường (máy tính và điện thoại) ngày ${esc(String(audit.audited_at ?? "").slice(0, 10).split("-").reverse().join("/"))}.`);
    const issues = audit.issues.slice(0, 5);
    if (issues.length) o.push(...issues.map(esc)); else o.push("Chúng tôi chưa thấy lỗi kỹ thuật lớn. Phần có thể làm tốt hơn chủ yếu là hình ảnh và cách dẫn khách tới đặt chỗ/liên hệ.");
  } else if (p.website_url && p.website_presence === "FOUND") {
    o.push(`Chúng tôi thấy ${name} có website (${esc(p.website_url)}). Báo cáo chi tiết về tốc độ và hiển thị trên điện thoại có thể gửi kèm khi anh/chị quan tâm.`);
  } else if (p.website_presence === "SOCIAL_ONLY_IN_SOURCES") {
    o.push(`Chúng tôi thấy ${name} có trang mạng xã hội, nhưng chưa tìm thấy website riêng. Nếu đã có, mong anh/chị bỏ qua phần này.`);
  } else {
    o.push(`Chúng tôi chưa tìm thấy website riêng của ${name} trên bản đồ trực tuyến. Có thể chúng tôi đã bỏ sót; nếu đã có, mong anh/chị bỏ qua phần này.`);
  }
  if (!p.opening_hours) o.push("Bản đồ trực tuyến (OpenStreetMap) chưa có giờ mở cửa của quán/cơ sở.");
  return o;
}

function ideas(p, fit) {
  const i = [];
  if (!p.website_url) i.push("Một website riêng để khách xem dịch vụ, giờ mở cửa và chỉ đường ở cùng một chỗ, không phụ thuộc vào thuật toán mạng xã hội.");
  else i.push("Làm mới website để khách trên điện thoại xem nhanh, rõ và liên hệ được bằng một chạm.");
  i.push(`Chức năng phù hợp: ${esc(fit[1])}.`);
  if (isTouristArea(p)) i.push("Khu vực có nhiều khách nước ngoài: có thể thêm bản tiếng Anh.");
  i.push("Thông tin doanh nghiệp có cấu trúc (giờ mở cửa, địa chỉ, điện thoại) để Google và các công cụ AI đọc đúng.");
  return i;
}

const footer = () => {
  const c = contact, line = [c.contact_name && `${esc(c.contact_name)}${c.role ? ", " + esc(c.role) : ""}`, c.phone && `ĐT ${esc(c.phone)}`, c.zalo && `Zalo ${esc(c.zalo)}`, c.email && esc(c.email), c.website && esc(c.website)].filter(Boolean);
  const legal = [c.legal_name && esc(c.legal_name), c.tax_id && `MST ${esc(c.tax_id)}`, c.address && esc(c.address)].filter(Boolean);
  return `<footer><b>${esc(c.brand || "BizForge")}</b> · ${line.length ? line.join(" · ") : missing("người liên hệ, SĐT/Zalo, email")}${legal.length ? `<br>${legal.join(" · ")}` : final ? "" : `<br>${missing("tên pháp nhân, MST, địa chỉ (nếu muốn ghi)")}`}</footer>`;
};

let browser;
for (const p of rows) {
  const fit = fitFor(p.industry);
  const host = domainKey(p.website_url), adir = host && join(auditsDir, host);
  const raw = adir && existsSync(join(adir, "audit.json")) ? readJson(join(adir, "audit.json"), null) : null;
  const audit = raw && { host, audited_at: raw.row?.audited_at, issues: (raw.row?._detail?.issues ?? []).map((i) => i.text) };
  const pdir = join(dirname(file), "prototypes", p.prospect_id), proto = readJson(join(pdir, "prototype.json"), null);
  const samples = (chosen ? catalog.filter((s) => chosen.split(",").includes(s.code)) : pickSamples(catalog, p.industry, 3)).filter((s) => s.code !== proto?.sample).slice(0, proto ? 1 : 2);
  const sampleHtml = samples.map((s) => {
    const url = PUBLIC.test(s.href) ? PREVIEW + s.href : ""; const img = dataUri(join(ROOT, "apps/website/public", s.shots.desktop), "image/webp");
    return `<figure>${img ? `<img src="${img}" alt="Ảnh chụp mẫu ${esc(s.name)}">` : ""}<figcaption><b>${esc(s.name)}</b> · ${esc(s.industry)} · ${esc(s.style)}<br>
      <span class="mute">${s.kind === "licensed-template" ? "Template có giấy phép, BizForge tuỳ biến." : "Bản concept do BizForge thiết kế, thương hiệu hư cấu, không phải khách hàng thật."}</span>
      ${url ? `<br><a href="${esc(url)}">${esc(url.replace(/^https:\/\//, ""))}</a>` : ""}</figcaption></figure>`;
  }).join("");
  // Personalised demo from prototype.mjs, if the Founder made one: shown first, labelled as a quick sketch.
  const protoHtml = proto ? `<section class="keep"><h2>Phác thảo nhanh cho ${esc(proto.brand)}</h2><p class="lead">Dựng từ mẫu ${esc(proto.sample_name)} với tên${proto.accent ? " và màu" : ""} của ${esc(p.name)}, để anh/chị hình dung. Nội dung, giá và hình ảnh trong ảnh là minh hoạ; website thật sẽ làm theo thông tin của anh/chị.</p>
    <div class="proto"><img src="${dataUri(join(pdir, "desktop.jpg"), "image/jpeg")}" alt="Phác thảo trên máy tính"><img src="${dataUri(join(pdir, "mobile.jpg"), "image/jpeg")}" alt="Phác thảo trên điện thoại"></div></section>` : "";
  const shots = audit ? ["desktop", "mobile"].map((k) => dataUri(join(adir, `${k}.jpg`), "image/jpeg")).filter(Boolean) : [];

  const html = `<!doctype html><html lang="vi"><head><meta charset="utf-8"><title>Đề xuất website · ${esc(p.name)}</title>
<meta name="robots" content="noindex"><style>
@page{size:A4;margin:14mm 15mm}
*{box-sizing:border-box}body{font:10.5pt/1.5 "Be Vietnam Pro","Segoe UI",Roboto,Arial,sans-serif;color:#1f2937;margin:0;max-width:180mm;margin-inline:auto}
header{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:2px solid #F97316;padding-bottom:8px;margin-bottom:14px}
header svg{height:34px;width:auto}header .meta{text-align:right;font-size:9pt;color:#6b7280}
h1{font-size:19pt;line-height:1.2;margin:0 0 4px;color:#111827}h2{font-size:12.5pt;margin:18px 0 6px;color:#111827;break-after:avoid}
.lead{color:#4b5563;margin:0 0 6px}ul{margin:0;padding-left:18px}li{margin:3px 0}
.draft{border:1.5px dashed #dc2626;color:#991b1b;background:#fef2f2;padding:6px 10px;border-radius:6px;font-size:9pt;margin-bottom:12px}
body.is-draft::before{content:"BẢN NHÁP";position:fixed;top:45%;left:50%;transform:translate(-50%,-50%) rotate(-28deg);font-size:88pt;font-weight:800;color:rgba(220,38,38,.07);z-index:-1;white-space:nowrap}
.miss{color:#b91c1c;background:#fee2e2;padding:0 4px;border-radius:3px}
.shots{display:flex;gap:8px;margin:8px 0;align-items:flex-start}.shots img{border:1px solid #e5e7eb;border-radius:4px;max-height:52mm;width:auto;max-width:100%}
.proto{display:grid;grid-template-columns:3.2fr 1fr;gap:10px;align-items:start;break-inside:avoid}.proto img{width:100%;border:1px solid #e5e7eb;border-radius:6px}
.keep{break-inside:avoid}.samples{display:grid;grid-template-columns:1fr 1fr;gap:12px}figure{margin:0;break-inside:avoid}figure img{width:100%;aspect-ratio:16/10;object-fit:cover;object-position:top;border:1px solid #e5e7eb;border-radius:6px}
figcaption{font-size:9pt;margin-top:4px}a{color:#c2410c;word-break:break-all}.mute{color:#6b7280}
.box{background:#fff7ed;border-radius:8px;padding:10px 12px;break-inside:avoid}ol{margin:0;padding-left:18px}
.note{font-size:8.5pt;color:#6b7280;margin-top:14px}footer{margin-top:16px;border-top:1px solid #e5e7eb;padding-top:8px;font-size:9pt;color:#374151}
@media screen{body{padding:24px 0}}
</style></head><body class="${final ? "" : "is-draft"}">
<header>${logo}<div class="meta">Đề xuất website<br>${esc(dateVi)}</div></header>
${final ? "" : `<div class="draft"><b>Bản nháp nội bộ.</b> Founder kiểm tra từng câu trước khi gửi. Chỉ gửi sau khi đã xác minh doanh nghiệp còn hoạt động và thông tin bên dưới đúng.</div>`}
<h1>Gợi ý website cho ${esc(p.name)}</h1>
<p class="lead">Kính gửi anh/chị chủ ${esc(p.name)}${p.address ? ` (${esc(p.address)})` : ""}. BizForge là studio thiết kế website cho doanh nghiệp nhỏ. Dưới đây là vài quan sát từ thông tin công khai và một hướng đề xuất ngắn.</p>
<h2>Điều chúng tôi quan sát được</h2><ul>${observations(p, audit).map((o) => `<li>${o}</li>`).join("")}</ul>
${shots.length ? `<div class="shots">${shots.map((s, i) => `<img src="${s}" alt="${i ? "Điện thoại" : "Máy tính"}: ảnh chụp website hiện tại">`).join("")}</div>` : ""}
<h2>Hướng đề xuất</h2><ul>${ideas(p, fit).map((o) => `<li>${o}</li>`).join("")}</ul>
${protoHtml}
${samples.length ? `<section class="keep"><h2>${proto ? "Mẫu tham khảo khác" : "Mẫu tham khảo"}</h2><p class="lead">Để anh/chị hình dung phong cách. Website thật sẽ làm theo thương hiệu, màu sắc và nội dung của ${esc(p.name)}.</p><div class="samples">${sampleHtml}</div></section>` : ""}
<h2>Gói gợi ý và chi phí</h2><div class="box">Gói gợi ý ban đầu: <b>${esc(fit[0])}</b>. Chi phí BizForge báo sau khi trao đổi nhu cầu cụ thể (số trang, chức năng, ngôn ngữ). Báo giá gửi bằng văn bản trước khi anh/chị quyết định.</div>
<h2>Bước tiếp theo</h2><ol><li>Trao đổi ngắn 15–20 phút (gọi hoặc gặp) để hiểu nhu cầu.</li><li>BizForge gửi phạm vi công việc và báo giá.</li><li>Anh/chị quyết định. Không có ràng buộc nào trước khi ký.</li></ol>
<p class="note">Quan sát dựa trên thông tin công khai tại ngày ${esc(dateVi)}; có thể chưa đầy đủ. BizForge không cam kết thứ hạng trên Google hay việc được công cụ AI giới thiệu. Nếu anh/chị không muốn nhận thêm thông tin, chỉ cần báo lại, chúng tôi sẽ không liên hệ nữa.</p>
${footer()}
</body></html>`;
  const base = join(outDir, `${p.prospect_id}.client`);
  writeFileSync(base + ".html", html); console.log("đã tạo", base + ".html");
  if (noPdf) continue;
  try {
    if (!browser) { const { chromium } = createRequire(import.meta.url)("playwright"); browser = await chromium.launch(); }
    const page = await browser.newPage(); await page.setContent(html, { waitUntil: "load" });
    await page.pdf({ path: base + ".pdf", format: "A4", printBackground: true, margin: { top: "14mm", bottom: "14mm", left: "15mm", right: "15mm" } });
    await page.close(); console.log("đã tạo", base + ".pdf");
  } catch (e) { console.log(`Không tạo được PDF (${e.message.split("\n")[0]}). Mở file HTML bằng Chrome và chọn In → Lưu thành PDF.`); }
}
await browser?.close();
