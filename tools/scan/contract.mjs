#!/usr/bin/env node
// Contract draft (website design & operation) from a customer profile in the Management Console.
//   node contract.mjs --key <scan>/<prospect_id> [--crm data/console/crm.json] [--contact data/console/contact.json] [--no-pdf]
// Output: data/console/contracts/<customer_id>.html and .pdf (data/ is gitignored). ALWAYS a draft:
// the Founder (and a lawyer if needed) reviews it before anything is signed. Missing facts stay as red blanks; nothing is made up.
// Prices, edit hours and warranty come from apps/website/src/content/pricing.json only once it is approved (approved=true);
// until then they stay as red blanks for the Founder. Package scope (pages, layouts, forms, revisions, edit hours) is filled
// once scope_approved_at is set (Founder approved the standard scope on 2026-12-17).
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";
import { pricing as PRICE, toId } from "./lib/pricing.mjs";

/** Standard scope of a design level in contract words, or a red blank until the Founder has approved the scope. */
function scopeText(level) {
  const l = toId(level), s = l && PRICE.scope[l];
  if (!s || !(PRICE.approved || PRICE.scope_approved_at)) return blank("phạm vi gói: số trang, bố cục, form, vòng chỉnh sửa");
  const n = (x, w) => (typeof x === "number" ? `${x} ${w}` : `${w} theo dự án`);
  return [`tối đa ${n(s.pages, "trang")}`, n(s.layouts, "bố cục khác nhau"), `${s.languages} ngôn ngữ`, n(s.forms, "form cơ bản"), typeof s.revisions === "number" ? `${s.revisions} vòng chỉnh sửa thiết kế` : "vòng chỉnh sửa theo hợp đồng", "responsive, SEO kỹ thuật cơ bản, SSL"].join(", ");
}

const ROOT = join(import.meta.dirname, "../..");
const argv = process.argv.slice(2);
const opt = (k, d) => { const i = argv.indexOf(k); return i >= 0 ? argv.splice(i, 2)[1] : d; };
const key = opt("--key"), crmFile = opt("--crm", join(ROOT, "data/console/crm.json")), contactFile = opt("--contact", join(ROOT, "data/console/contact.json"));
const noPdf = argv.includes("--no-pdf");
const readJson = (f, d) => { try { return JSON.parse(readFileSync(f, "utf8")); } catch { return d; } };
const entry = readJson(crmFile, {})[key];
if (!entry?.customer) { console.error(`Chưa có hồ sơ khách hàng cho ${key}. Tạo trong Console, tab Khách hàng.`); process.exit(1); }
const cu = entry.customer, me = readJson(contactFile, {});
// Price snapshot: the version frozen at signing, else the applied quote, else the current price list (draft contract).
const frozen = cu.signed_snapshot, q = cu.quote_snapshot;
const snap = { customer_id: cu.customer_id, generated_at: new Date().toISOString(), frozen: !!frozen, signed_at: frozen?.signed_at ?? null,
  estimate_ref: frozen?.estimate_ref ?? cu.estimate_ref ?? null, price_version: frozen?.price_version ?? q?.price_version ?? PRICE.version,
  price_approved: frozen?.price_approved ?? q?.price_approved ?? PRICE.approved, design_fee: frozen?.design_fee ?? cu.design_fee ?? null,
  design_level: cu.design_level ?? "", commercial_model: cu.commercial_model ?? "", quote: frozen?.quote ?? q ?? null };

const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const blank = (what) => `<span class="blank">[${esc(what)}]</span>`;
const v = (val, what) => (val ? esc(val) : blank(what));
const dmy = (d) => (d ? d.split("-").reverse().join("/") : "");
const money = (n) => (n == null || n === "" ? "" : `${Number(n).toLocaleString("vi-VN")} đồng`);
const LEVEL = { STARTER: "Starter", L1: "L1 Premium Design", L2: "L2 Creative Motion", L3: "L3 Selective 3D", L4: "L4 Immersive 3D" };
const STEPS = ["Bên A gửi nội dung, ảnh, logo", "Chốt thiết kế trang chủ", "Dựng các trang và chức năng", "Bên A xem và góp ý", "Gắn tên miền, hosting, email", "SEO cơ bản, Google Business, dữ liệu cấu trúc", "Bàn giao, hướng dẫn sử dụng", "Nghiệm thu"];
// Ownership wording per commercial model: proposed policy (pending Founder approval), shown so the Founder can choose and edit.
const MODEL = {
  A: { name: "Phương án A: mua thiết kế và BizForge vận hành", own: "Bên A sở hữu nội dung và tên miền. Mã nguồn được cấp quyền sử dụng trong thời gian Bên B vận hành; Bên A có thể chuyển sang phương án C để nhận bàn giao mã nguồn theo thoả thuận riêng." },
  B: { name: "Phương án B: thuê website theo tháng", own: "Bên B giữ quyền sở hữu thiết kế và mã nguồn. Khi chấm dứt, website ngừng hoạt động; Bên B xuất nội dung của Bên A (chữ, ảnh Bên A cung cấp) để Bên A lưu giữ." },
  C: { name: "Phương án C: mua đứt, bàn giao mã nguồn", own: "Sau khi Bên A thanh toán đủ, Bên B bàn giao mã nguồn, hệ quản trị nội dung, tài liệu triển khai và một buổi hướng dẫn. Bên A tự vận hành hạ tầng." },
};
const model = MODEL[cu.commercial_model];
const pays = (cu.payments ?? []).filter((p) => p.amount);

const html = `<!doctype html><html lang="vi"><head><meta charset="utf-8"><title>Hợp đồng (nháp) · ${esc(cu.legal_name || cu.customer_id)}</title><meta name="robots" content="noindex"><style>
@page{size:A4;margin:18mm 18mm 20mm}body{font:11pt/1.55 "Times New Roman",Tinos,serif;color:#111;max-width:174mm;margin:0 auto}
h1{font-size:15pt;text-align:center;margin:4px 0 2px;text-transform:uppercase}h2{font-size:11.5pt;margin:14px 0 4px;text-transform:uppercase;break-after:avoid}
.c{text-align:center}.draft{border:1.5px dashed #b91c1c;color:#7f1d1d;background:#fef2f2;padding:6px 10px;font:9pt/1.45 system-ui,sans-serif;margin:0 0 12px}
.blank{background:#fee2e2;color:#991b1b;padding:0 3px;font-family:system-ui,sans-serif;font-size:9pt}p{margin:4px 0;text-align:justify}ol,ul{margin:2px 0;padding-left:20px}
table{border-collapse:collapse;width:100%;font-size:10pt;margin:4px 0}td,th{border:1px solid #999;padding:3px 6px;text-align:left}.sign{display:grid;grid-template-columns:1fr 1fr;text-align:center;margin-top:24px;break-inside:avoid}
.sign div{min-height:34mm}body::before{content:"BẢN NHÁP";position:fixed;top:45%;left:50%;transform:translate(-50%,-50%) rotate(-30deg);font:800 80pt system-ui;color:rgba(185,28,28,.06);z-index:-1}
@media screen{body{padding:24px 0}}
</style></head><body>
<div class="draft"><b>BẢN NHÁP do Console tạo, chưa có giá trị pháp lý.</b> Founder đọc lại toàn bộ; nên nhờ luật sư xem trước khi ký. Ô đỏ là thông tin còn thiếu. Giá, số giờ bảo trì và thời hạn bảo hành chỉ điền khi bảng giá đã được duyệt.</div>
<p class="c"><b>CỘNG HOÀ XÃ HỘI CHỦ NGHĨA VIỆT NAM</b><br><b>Độc lập – Tự do – Hạnh phúc</b></p>
<h1>Hợp đồng thiết kế và triển khai website</h1>
<p class="c">Số: ${v("", "số hợp đồng")} · Mã khách hàng: ${esc(cu.customer_id)}</p>
<p>Căn cứ Bộ luật Dân sự năm 2015 và Luật Thương mại năm 2005; căn cứ nhu cầu và khả năng của hai bên. Hôm nay, ngày ${v(dmy(cu.signed_at), "ngày ký")}, hai bên gồm:</p>
<h2>Bên A (khách hàng)</h2>
<p>Tên: ${v(cu.legal_name, "tên pháp lý của khách")}<br>Mã số thuế: ${v(cu.tax_code, "MST nếu có")}<br>Địa chỉ: ${v(cu.address, "địa chỉ theo giấy tờ")}<br>Người đại diện: ${v(cu.decision_maker, "người đại diện, chức vụ")}<br>Người liên hệ: ${v(cu.contact_person, "người liên hệ")}</p>
<h2>Bên B (BizForge)</h2>
<p>Tên: ${v(me.legal_name, "tên pháp nhân BizForge")}<br>Mã số thuế: ${v(me.tax_id, "MST BizForge")}<br>Địa chỉ: ${v(me.address, "địa chỉ BizForge")}<br>Người đại diện: ${v(me.contact_name ? `${me.contact_name}${me.role ? ", " + me.role : ""}` : "", "người đại diện, chức vụ")}<br>Liên hệ: ${v([me.phone, me.email].filter(Boolean).join(" · "), "SĐT, email")}</p>
<h2>Điều 1. Nội dung công việc</h2>
<ol><li>Bên B thiết kế và triển khai website ${v(cu.website_name, "tên website / tên miền")} cho Bên A, gói ${v(LEVEL[cu.design_level], "gói thiết kế")}, ngôn ngữ ${v(cu.language, "ngôn ngữ")}.</li>
<li>Phạm vi chuẩn của gói: ${scopeText(cu.design_level)}. Trang, ngôn ngữ, chức năng thêm ngoài phạm vi chuẩn: ${blank("liệt kê hoặc ghi 'theo Phụ lục 1'")}.</li>
<li>Các bước thực hiện: ${STEPS.map((s, i) => `(${i + 1}) ${s}`).join("; ")}.</li>
<li>Phạm vi không bao gồm: viết nội dung dài, chụp ảnh, quảng cáo trả phí, trừ khi ghi trong Phụ lục.</li></ol>
<h2>Điều 2. Thời gian thực hiện</h2>
<p>Bắt đầu từ ${v(dmy(cu.service_start), "ngày bắt đầu")}; dự kiến bàn giao ${v(dmy(cu.service_end), "ngày bàn giao")}, với điều kiện Bên A gửi đủ nội dung theo bước (1). Thời gian Bên A chậm gửi nội dung hoặc chậm phản hồi không tính vào thời hạn của Bên B. Số vòng góp ý thiết kế: ${blank("số vòng")}.</p>
<h2>Điều 3. Giá trị hợp đồng và thanh toán</h2>
<p>Giá trị hợp đồng: ${v(money(cu.design_fee), "giá trị theo bảng giá đã duyệt")} (${blank("đã/chưa gồm VAT")}).</p>
${snap.estimate_ref ? `<p class="ref">Căn cứ báo giá số ${esc(snap.estimate_ref)} theo bảng giá phiên bản ${esc(snap.price_version)}${snap.frozen ? `, chốt ngày ký ${esc(dmy(snap.signed_at))}` : ""}. Thay đổi bảng giá sau ngày ký không áp dụng cho hợp đồng này.</p>` : ""}
${pays.length ? `<table><thead><tr><th>Đợt</th><th>Số tiền</th><th>Hạn thanh toán</th></tr></thead><tbody>${pays.map((p) => `<tr><td>${esc(p.type || "")}</td><td>${esc(money(p.amount))}</td><td>${v(dmy(p.due_date), "hạn")}</td></tr>`).join("")}</tbody></table>` : `<p>Lịch thanh toán: ${blank("các đợt, số tiền, hạn")}.</p>`}
<p>Hình thức: chuyển khoản vào tài khoản ${blank("số tài khoản, ngân hàng, tên chủ tài khoản của Bên B")}.</p>
<h2>Điều 4. Vận hành, bảo trì và gia hạn</h2>
<p>${model ? esc(model.name) + "." : blank("chọn phương án A / B / C")} Thời gian vận hành ${blank("số năm")}; phí gia hạn ${blank("theo bảng giá đã duyệt")}. Hỗ trợ sửa nội dung nhỏ ${(PRICE.approved || PRICE.scope_approved_at) && toId(cu.design_level) ? `${PRICE.scope[toId(cu.design_level)].edit_hours_year} giờ/năm (không cộng dồn)` : blank("số giờ/năm theo gói")}, trong giờ hành chính, phản hồi trong ${blank("số giờ làm việc")}. Bên B không cam kết hỗ trợ không giới hạn hoặc trực 24/7. Bên B nhắc gia hạn tên miền, hosting trước ngày hết hạn; tên miền đăng ký đứng tên ${blank("Bên A / Bên B")}.</p>
<h2>Điều 5. Nghiệm thu và bảo hành</h2>
<p>Bên A kiểm tra trong ${blank("số ngày")} ngày kể từ khi Bên B thông báo hoàn thành; quá hạn không phản hồi thì coi như nghiệm thu. Bên B sửa lỗi do mình gây ra trong ${blank("thời hạn bảo hành")} kể từ ngày nghiệm thu. Không bảo hành lỗi do bên thứ ba sửa mã nguồn hoặc thay đổi môi trường ngoài hướng dẫn.</p>
<h2>Điều 6. Quyền sở hữu và nội dung</h2>
<p>${model ? esc(model.own) : blank("điều khoản sở hữu theo phương án đã chọn")} Bên A chịu trách nhiệm về quyền sử dụng chữ, ảnh, logo do Bên A cung cấp. Bên B chỉ dùng hình ảnh, phông chữ có giấy phép phù hợp. Bên B được nêu website trong hồ sơ năng lực ${blank("có / không, tuỳ Bên A đồng ý")}.</p>
<h2>Điều 7. Cam kết về kết quả</h2>
<p>Bên B làm website đúng chuẩn kỹ thuật cơ bản cho tìm kiếm (tiêu đề, mô tả, dữ liệu có cấu trúc, tốc độ), nhưng không cam kết thứ hạng trên Google, lượng truy cập, doanh thu hay việc được các công cụ AI giới thiệu.</p>
<h2>Điều 8. Bảo mật và dữ liệu cá nhân</h2>
<p>Hai bên giữ bí mật thông tin của nhau. Dữ liệu khách hàng của Bên A thu qua website (ví dụ form liên hệ) thuộc về Bên A; Bên B chỉ xử lý để vận hành website theo yêu cầu của Bên A và tuân thủ quy định pháp luật Việt Nam về bảo vệ dữ liệu cá nhân.</p>
<h2>Điều 9. Chấm dứt hợp đồng</h2>
<p>Một bên được chấm dứt khi bên kia vi phạm nghĩa vụ và không khắc phục trong ${blank("số ngày")} ngày kể từ khi nhận thông báo bằng văn bản. Khi chấm dứt, hai bên thanh toán phần việc đã thực hiện; ${blank("xử lý tiền đặt cọc")}.</p>
<h2>Điều 10. Giải quyết tranh chấp và hiệu lực</h2>
<p>Tranh chấp được thương lượng trước; không thương lượng được thì đưa ra Toà án nhân dân có thẩm quyền. Hợp đồng có hiệu lực từ ngày ký, lập thành 02 bản, mỗi bên giữ 01 bản có giá trị như nhau.</p>
<div class="sign"><div><b>ĐẠI DIỆN BÊN A</b><br><i>(ký, ghi rõ họ tên)</i></div><div><b>ĐẠI DIỆN BÊN B</b><br><i>(ký, ghi rõ họ tên)</i></div></div>
</body></html>`;

const dir = join(ROOT, "data/console/contracts"); mkdirSync(dir, { recursive: true });
const base = join(dir, cu.customer_id);
writeFileSync(base + ".html", html); console.log("đã tạo", base + ".html");
writeFileSync(base + ".snapshot.json", JSON.stringify(snap, null, 1)); console.log(`bảng giá ${snap.price_version}${snap.frozen ? " (đã chốt khi ký)" : ""}`);
const blanks = (html.match(/class="blank"/g) ?? []).length; console.log(`Còn ${blanks} chỗ trống cần điền.`);
if (!noPdf) {
  try {
    const { chromium } = createRequire(import.meta.url)("playwright"); const b = await chromium.launch(); const pg = await b.newPage();
    await pg.setContent(html, { waitUntil: "load" }); await pg.pdf({ path: base + ".pdf", format: "A4", printBackground: true, margin: { top: "18mm", bottom: "20mm", left: "18mm", right: "18mm" },
      displayHeaderFooter: true, headerTemplate: "<span></span>", footerTemplate: '<div style="font:8px system-ui;width:100%;text-align:center;color:#888">Bản nháp · trang <span class="pageNumber"></span>/<span class="totalPages"></span></div>' });
    await b.close(); console.log("đã tạo", base + ".pdf");
  } catch (e) { console.log(`Không tạo được PDF (${e.message.split("\n")[0]}). Mở file HTML bằng Chrome, In → Lưu thành PDF.`); }
}
