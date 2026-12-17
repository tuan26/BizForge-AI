#!/usr/bin/env node
// Prototype Generator V1: a personalised demo of one Showroom concept for one prospect.
//   node prototype.mjs data/scans/<run>/prospects.csv --id P-1 [--sample BF-FOOD-001] [--brand "Tên ngắn"] [--accent #8A3B12] [--base URL]
//        [--tier quick|personal|sales] [--content content.json]
// Tiers (targets to verify, not promises):
//   quick     name, phone, city, accent (under 1 minute)
//   personal  + headline, intro, eyebrow, CTA, services the Founder entered, the business's own images, real contacts and
//             opening hours from evidence, SEO title/description, LocalBusiness JSON-LD (evidence fields only) (5–15 minutes with input)
//   sales     + automated desktop/mobile QA (overflow, broken images, page errors), Founder checklist, customer proposal draft (30–60 minutes)
// Nothing is invented: empty fields keep the sample's illustrative text, labelled as a demo. Output pages carry noindex.
// Opens the concept page (default: the public preview), then in the browser only: swaps the fictional brand name for the
// prospect's, recolours the accent, replaces sample phone numbers, and swaps the "fictional brand" notes for a demo notice.
// Output (data/ is gitignored): data/scans/<run>/prototypes/<id>/ desktop.jpg, mobile.jpg (first screen), desktop-full.jpg,
// mobile-full.jpg, demo.mhtml (opens in Chrome/Edge), prototype.json. Nothing is published or sent.
// Content (menu, prices, photos) stays illustrative and is labelled as such; the Founder decides whether to show it.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { parseCsv } from "./lib/csv.mjs";
import { fold } from "./lib/dedupe.mjs";
import { pickSamples } from "./lib/samples.mjs";

const ROOT = join(import.meta.dirname, "../..");
const argv = process.argv.slice(2);
const opt = (k, d) => { const i = argv.indexOf(k); return i >= 0 ? argv.splice(i, 2)[1] : d; };
const id = opt("--id"), sampleCode = opt("--sample"), brandArg = opt("--brand"), accentArg = opt("--accent"), tier = opt("--tier", "quick"), contentFile = opt("--content");
if (!["quick", "personal", "sales"].includes(tier)) { console.error("--tier quick|personal|sales"); process.exit(1); }
const t0 = Date.now();
const BASE = (opt("--base") || process.env.PROTOTYPE_BASE || "https://bizforge-preview.bizforge-preview.workers.dev").replace(/\/$/, "");
const file = argv[0];
if (!file || !id) { console.error('node prototype.mjs <prospects.csv> --id P-1 [--sample CODE] [--brand "Tên"] [--accent #hex] [--base URL]'); process.exit(1); }
if (accentArg && !/^#[0-9a-f]{6}$/i.test(accentArg)) { console.error("--accent phải dạng #RRGGBB"); process.exit(1); }

const p = parseCsv(readFileSync(file, "utf8")).find((r) => r.prospect_id === id);
if (!p) { console.error("Không tìm thấy", id); process.exit(1); }
const catalog = JSON.parse(readFileSync(join(ROOT, "apps/website/src/content/showroom.json"), "utf8")).samples.filter((s) => s.status === "live" && s.href.startsWith("/vi/concepts/"));
const sample = sampleCode ? catalog.find((s) => s.code === sampleCode) : pickSamples(catalog, p.industry, 1)[0];
if (!sample) { console.error("Không có mẫu", sampleCode); process.exit(1); }

// Short brand for headlines: drop generic words ("Quán cà phê", "Restaurant"…) unless that leaves nothing. Founder can override with --brand.
const GENERIC = ["quan ca phe", "ca phe", "cafe", "coffee", "nha hang", "restaurant", "quan an", "quan", "tiem", "spa", "salon", "nha khoa", "phong kham", "bistro", "bar"];
function shortBrand(name) {
  let words = name.trim().split(/\s+/);
  for (const g of GENERIC) { const n = g.split(" ").length; for (let i = 0; i + n <= words.length; i++) if (fold(words.slice(i, i + n).join(" ")) === g && words.length > n) { words.splice(i, n); i--; } }
  const out = words.join(" ").replace(/^[-–·,\s]+|[-–·,\s]+$/g, "");
  return out.length >= 2 ? out : name.trim();
}
const brand = (brandArg || shortBrand(p.name)).slice(0, 40);

// WCAG contrast, to warn when the chosen accent is too light for white text or too close to the page background.
const lum = (hex) => { const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return Math.round(((x + 0.05) / (y + 0.05)) * 10) / 10; };

const outDir = join(dirname(file), "prototypes", id); mkdirSync(outDir, { recursive: true });
const { chromium } = createRequire(import.meta.url)("playwright");
const browser = await chromium.launch();
const url = BASE + sample.href;
const notice = `Bản demo đề xuất do BizForge dựng cho ${brand}. Nội dung, giá và hình ảnh chỉ để minh hoạ; chưa phải website chính thức.`;
// Content for personal/sales tiers: Founder input (content.json) + evidence from the scan. Never invented.
const input = contentFile ? JSON.parse(readFileSync(contentFile, "utf8")) : {};
const where = [p.district, /\p{L}/u.test(p.province_city) ? p.province_city.replace(/^(Thành phố|TP\.?)\s*/i, "") : ""].filter(Boolean).join(", ");
// OSM opening_hours ("Mo-Su 09:00-22:00") → Vietnamese for people.
const DAYS = { Mo: "Thứ 2", Tu: "Thứ 3", We: "Thứ 4", Th: "Thứ 5", Fr: "Thứ 6", Sa: "Thứ 7", Su: "Chủ nhật", PH: "ngày lễ" };
const hoursVi = (h) => { h = String(h ?? "").trim(); if (!/^[A-Za-z0-9 ,;:+\-]+$/.test(h)) return h; // only machine OSM syntax; anything typed by a person stays as is
  return h.replace(/\b(Mo|Tu|We|Th|Fr|Sa|Su|PH)\b/g, (d) => DAYS[d]).replace(/(\p{L}|\d) ?- ?(?=Thứ|Chủ)/gu, "$1 – ").replace(/,(?=Thứ|Chủ)/g, ", ")
    .replace(/(\d)-(\d)/g, "$1–$2").replace(/–00:00/g, "–24:00").replace(/;\s*/g, " · ").replace(/\boff\b/g, "nghỉ"); };
const content = tier === "quick" ? null : {
  brand, tagline: (input.tagline ?? "").trim(), lede: (input.lede ?? "").trim(), cta: (input.cta ?? "").trim(),
  eyebrow: (input.eyebrow ?? [p.industry, where].filter(Boolean).join(" · ")).trim(),
  services: (input.services ?? []).filter((x) => x?.name).slice(0, 12), images: (input.images ?? []).filter((u) => /^https?:\/\//.test(u)).slice(0, 6),
  address: input.address ?? p.address ?? "", phone: input.phone ?? p.business_phone ?? "", hours: hoursVi(input.hours ?? p.opening_hours ?? ""), email: input.email ?? p.business_email ?? "",
  website: input.website ?? (p.website_url || ""), lat: p.lat, lon: p.lon, industry: p.industry,
  seoTitle: (input.seo_title ?? `${brand}${p.industry ? " · " + p.industry : ""}${where ? " tại " + where : ""}`).slice(0, 70),
  seoDesc: (input.seo_description ?? input.lede ?? "").slice(0, 160), servicesNote: input.services_source ?? "",
};

// Personal/sales tiers: content slots found by structure (every concept: .cx wrapper, main h1, header CTA, footer).
async function deepen(page) {
  return page.evaluate((c) => {
    const cx = document.querySelector(".cx"), out = { headline: 0, lede: 0, eyebrow: 0, cta: 0, services: 0, images: 0, contact: 0, seo: 1 };
    const h1 = cx.querySelector("main h1, h1"), hero = h1?.closest("section") ?? h1?.parentElement;
    const el = (tag, css, text) => { const e = document.createElement(tag); if (css) e.style.cssText = css; if (text != null) e.textContent = text; return e; };
    if (h1 && c.tagline) { h1.textContent = c.tagline; out.headline = 1; }
    if (hero) {
      const ps = [...hero.querySelectorAll("p")].filter((x) => !x.closest("header"));
      const eyebrow = ps.find((x) => x.textContent.trim().length < 60 && (getComputedStyle(x).textTransform === "uppercase" || x.compareDocumentPosition(h1) & Node.DOCUMENT_POSITION_FOLLOWING));
      if (eyebrow && c.eyebrow) { eyebrow.textContent = c.eyebrow; out.eyebrow = 1; }
      const lede = ps.filter((x) => x !== eyebrow).sort((a, b) => b.textContent.length - a.textContent.length)[0];
      if (lede && c.lede) { lede.textContent = c.lede; out.lede = 1; }
    }
    const head = cx.querySelector("header"), ctaEl = head ? [...head.querySelectorAll("a,button")].at(-1) : null;
    if (ctaEl && c.cta) { const old = ctaEl.textContent.trim(); for (const x of cx.querySelectorAll("a,button")) if (x.textContent.trim() === old) { x.textContent = c.cta; out.cta++; } }
    for (const [i, src] of c.images.entries()) { const imgs = [...cx.querySelectorAll("main img")].filter((x) => x.getBoundingClientRect().width > 200); const im = imgs[i]; if (!im) break;
      im.closest("picture")?.querySelectorAll("source").forEach((s) => s.remove()); im.removeAttribute("srcset"); im.src = src; im.alt = `Ảnh của ${c.brand}`; out.images++; }
    const sec = (title) => { const s = el("section", "background:var(--cx-bg);color:var(--cx-ink);border-top:1px solid var(--cx-line,rgba(0,0,0,.12))"); s.dataset.bf = "personal";
      const w = el("div", "max-width:1200px;margin:0 auto;padding:72px 20px"); w.appendChild(el("h2", "font-family:var(--cx-serif,inherit);font-size:clamp(1.8rem,3.4vw,2.8rem);line-height:1.1;margin:0 0 28px;font-weight:400", title)); s.appendChild(w); return [s, w]; };
    const after = hero?.closest("main > *") ?? cx.querySelector("main > *");
    if (c.services.length && after) {
      const [s, w] = sec(`Dịch vụ tại ${c.brand}`), ul = el("ul", "list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:0 32px");
      for (const x of c.services) { const li = el("li", "display:flex;justify-content:space-between;gap:16px;padding:18px 0;border-bottom:1px solid var(--cx-line,rgba(0,0,0,.12))");
        const l = el("div"); l.appendChild(el("div", "font-size:17px", x.name)); if (x.note) l.appendChild(el("div", "font-size:14px;color:var(--cx-muted);margin-top:4px", x.note)); li.appendChild(l);
        if (x.price) li.appendChild(el("div", "white-space:nowrap;color:var(--cx-accent)", x.price)); ul.appendChild(li); out.services++; }
      w.appendChild(ul); if (c.servicesNote) w.appendChild(el("p", "font-size:13px;color:var(--cx-muted);margin-top:16px", c.servicesNote)); after.after(s);
    }
    const info = [["Địa chỉ", c.address], ["Điện thoại", c.phone], ["Giờ mở cửa", c.hours], ["Email", c.email]].filter(([, v]) => v);
    const footer = cx.querySelector("footer");
    if (info.length && footer) {
      const [s, w] = sec("Liên hệ"), dl = el("dl", "display:grid;grid-template-columns:max-content 1fr;gap:10px 28px;margin:0;font-size:16px");
      for (const [k, v] of info) { dl.appendChild(el("dt", "color:var(--cx-muted)", k)); const dd = el("dd", "margin:0"); if (k === "Điện thoại") { const a = el("a", "color:inherit", v); a.href = "tel:" + v.replace(/[^\d+]/g, ""); dd.appendChild(a); } else dd.textContent = v; dl.appendChild(dd); out.contact++; }
      w.appendChild(dl);
      if (c.lat && c.lon) { const a = el("a", "display:inline-block;margin-top:20px;color:var(--cx-accent)", "Chỉ đường"); a.href = `https://www.openstreetmap.org/?mlat=${c.lat}&mlon=${c.lon}#map=18/${c.lat}/${c.lon}`; w.appendChild(a); }
      footer.before(s);
    }
    document.title = c.seoTitle;
    const meta = (n, v) => { if (!v) return; let m = document.head.querySelector(`meta[name="${n}"]`); if (!m) { m = document.createElement("meta"); m.name = n; document.head.appendChild(m); } m.content = v; };
    meta("description", c.seoDesc); meta("robots", "noindex, nofollow");
    const ld = { "@context": "https://schema.org", "@type": "LocalBusiness", name: c.brand, ...(c.address && { address: c.address }), ...(c.phone && { telephone: c.phone }), ...(c.hours && { openingHours: c.hours }),
      ...(c.website && { url: c.website }), ...(c.lat && { geo: { "@type": "GeoCoordinates", latitude: +c.lat, longitude: +c.lon } }) };
    const sc = document.createElement("script"); sc.type = "application/ld+json"; sc.textContent = JSON.stringify(ld); document.head.appendChild(sc);
    return out;
  }, content);
}
async function qa(page) { // sales tier: what a person would otherwise check by hand on each screen
  return page.evaluate(async () => {
    await new Promise((r) => setTimeout(r, 300));
    const over = document.documentElement.scrollWidth - innerWidth;
    const broken = [...document.images].filter((i) => i.complete && i.naturalWidth === 0 && i.getBoundingClientRect().width > 0).map((i) => i.currentSrc || i.src).slice(0, 5);
    const tiny = [...document.querySelectorAll("a,button")].filter((a) => { const r = a.getBoundingClientRect(); return r.width > 0 && r.height > 0 && (r.height < 24 || r.width < 24) && innerWidth < 500; }).length;
    return { overflow_px: Math.max(0, over), broken_images: broken, small_tap_targets: tiny, title: document.title, has_h1: !!document.querySelector("h1"), robots: document.querySelector('meta[name="robots"]')?.content ?? "" };
  });
}

async function personalise(page) {
  await page.goto(url, { waitUntil: "networkidle", timeout: 60000 });
  await page.evaluate(async () => { await document.fonts.ready; for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 90)); } scrollTo(0, 0); });
  await page.waitForTimeout(1200);
  return page.evaluate(({ from, to, phone, accent, notice, city, local }) => {
    const cx = document.querySelector(".cx"); if (!cx) return { error: "Không thấy khung concept (.cx)" };
    const css = getComputedStyle(cx), oldAccent = css.getPropertyValue("--cx-accent").trim(), bg = css.getPropertyValue("--cx-bg").trim();
    const rgb = (hex) => { const h = hex.replace("#", ""); const f = h.length === 3 ? h.split("").map((c) => c + c).join("") : h; return `rgb(${parseInt(f.slice(0, 2), 16)}, ${parseInt(f.slice(2, 4), 16)}, ${parseInt(f.slice(4, 6), 16)})`; };
    let recoloured = 0;
    if (accent && /^#[0-9a-f]{3,6}$/i.test(oldAccent)) {
      const old = rgb(oldAccent);
      cx.style.setProperty("--cx-accent", accent);
      const props = ["color", "backgroundColor", "borderTopColor", "borderRightColor", "borderBottomColor", "borderLeftColor", "outlineColor", "fill", "stroke", "textDecorationColor"];
      for (const el of document.querySelectorAll(".cx, .cx *")) { const s = getComputedStyle(el); for (const k of props) if (s[k] === old) { el.style[k] = accent; recoloured++; }
        for (const a of ["fill", "stroke", "stop-color"]) if (el.getAttribute?.(a)?.toLowerCase() === oldAccent.toLowerCase()) { el.setAttribute(a, accent); recoloured++; } }
    }
    const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    // Lower-case form only for multi-word names: single-word brands are often ordinary words ("Lặng", "Mộc") inside sentences.
    const names = [...new Set([from, from.toUpperCase(), ...(/\s/.test(from.trim()) ? [from.toLowerCase()] : [])])].filter((x) => x.length > 1);
    const nameRe = new RegExp(`(?<![\\p{L}\\p{N}])(${names.map(esc).join("|")})(?![\\p{L}\\p{N}])`, "gu");
    const phoneRe = /(\+84|0)\d[\d .]{7,11}\d/g, fiction = /hư cấu|giả định|concept|架空|fictional/i;
    // Sample's own city → prospect's city. Travel/hotel samples keep other place names (they are destinations, not the address).
    const cityRe = local ? /Sài Gòn|TP\. ?HCM|TP\. ?Hồ Chí Minh|Hà Nội|Đà Lạt|Đà Nẵng|Hội An|Nha Trang|Hải Phòng|Cần Thơ|Huế/g : /Sài Gòn|TP\. ?HCM|TP\. ?Hồ Chí Minh|Hà Nội/g;
    let names_replaced = 0, phones = 0;
    const swap = (t) => t.replace(nameRe, (m) => { names_replaced++; return m === m.toUpperCase() && m !== m.toLowerCase() ? to.toUpperCase() : m === m.toLowerCase() && m !== m.toUpperCase() ? to.toLowerCase() : to; })
      .replace(phoneRe, () => { phones++; return phone; }).replace(cityRe, (m) => (city ? (m === m.toUpperCase() ? city.toUpperCase() : city) : m));
    for (const f of cx.querySelectorAll("footer")) f.textContent = notice;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const n of nodes) { if (!n.nodeValue.trim()) continue; if (fiction.test(n.nodeValue) && !n.parentElement?.closest("footer")) { n.nodeValue = "Bản demo: chưa gửi dữ liệu đi đâu."; continue; } n.nodeValue = swap(n.nodeValue); }
    for (const el of document.querySelectorAll("[alt],[aria-label],[title],[placeholder]")) for (const a of ["alt", "aria-label", "title", "placeholder"]) if (el.hasAttribute(a)) el.setAttribute(a, swap(el.getAttribute(a)));
    for (const a of document.querySelectorAll('a[href^="tel:"]')) a.href = "tel:" + phone.replace(/[^\d+]/g, "");
    // Replace the "Concept · thương hiệu hư cấu" badge with a demo label.
    for (const el of document.querySelectorAll("body *")) if (getComputedStyle(el).position === "fixed" && /BizForge/.test(el.textContent) && el.textContent.length < 80) el.remove();
    const tag = document.createElement("div"); tag.textContent = `Bản demo đề xuất cho ${to} · BizForge`;
    tag.id = "bf-demo-tag"; tag.style.cssText = "position:fixed;left:12px;bottom:12px;z-index:9999;padding:7px 12px;border-radius:99px;background:rgba(17,17,17,.86);color:#fff;font:500 12px/1 system-ui,sans-serif;box-shadow:0 2px 10px rgba(0,0,0,.2)";
    document.body.appendChild(tag);
    document.title = `${to} · bản demo đề xuất (BizForge)`;
    return { oldAccent, bg, recoloured, names_replaced, phones };
  }, { from: sample.name, to: brand, phone: p.business_phone || "0xxx xxx xxx", accent: accentArg, notice, city: /\p{L}/u.test(p.province_city) ? p.province_city.replace(/^(Thành phố|TP\.?)\s*/i, "") : "", local: !/du lịch|khách sạn|resort|travel/i.test(sample.industry) });
}

const shots = {}, report = {};
for (const [view, opts] of [["desktop", { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 }], ["mobile", { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }]]) {
  const ctx = await browser.newContext(opts); const page = await ctx.newPage();
  const errors = []; page.on("pageerror", (e) => errors.push(String(e).slice(0, 160)));
  const r = await personalise(page); if (r.error) { console.error(r.error); await browser.close(); process.exit(1); }
  Object.assign(report, r);
  if (content) report.deep = await deepen(page);
  if (tier === "sales") (report.qa ??= {})[view] = { ...(await qa(page)), page_errors: errors };
  await page.screenshot({ path: join(outDir, `${view}.jpg`), type: "jpeg", quality: 82 });
  await page.evaluate(() => { document.getElementById("bf-demo-tag").style.display = "none"; }); // the footer notice labels the full-page shot
  await page.screenshot({ path: join(outDir, `${view}-full.jpg`), type: "jpeg", quality: 72, fullPage: true, scale: "css" });
  await page.evaluate(() => { document.getElementById("bf-demo-tag").style.display = ""; });
  shots[view] = `${view}.jpg`;
  if (view === "desktop") { const cdp = await ctx.newCDPSession(page); const { data } = await cdp.send("Page.captureSnapshot", { format: "mhtml" }); writeFileSync(join(outDir, "demo.mhtml"), data); }
  await ctx.close();
}
await browser.close();

const warnings = [];
if (!report.names_replaced) warnings.push(`Không thấy tên mẫu "${sample.name}" trên trang để thay.`);
if (accentArg) {
  const onWhite = contrast(accentArg, "#FFFFFF"), onBg = /^#[0-9a-f]{6}$/i.test(report.bg) ? contrast(accentArg, report.bg) : null;
  if (onWhite < 4.5) warnings.push(`Màu ${accentArg} trên chữ trắng chỉ đạt tương phản ${onWhite}:1 (cần ≥ 4,5): nút có thể khó đọc.`);
  if (onBg != null && onBg < 3) warnings.push(`Màu ${accentArg} gần màu nền ${report.bg} (tương phản ${onBg}:1).`);
}
if (!p.business_phone) warnings.push("Chưa có SĐT công khai: số trên demo là 0xxx xxx xxx.");
if (content) {
  if (!content.tagline) warnings.push("Chưa nhập câu tiêu đề: vẫn là câu của mẫu.");
  if (!content.services.length) warnings.push("Chưa nhập dịch vụ: phần dịch vụ vẫn là minh hoạ của mẫu.");
  if (!content.images.length) warnings.push("Chưa có ảnh của doanh nghiệp: ảnh vẫn là ảnh mẫu.");
}
for (const [v, q] of Object.entries(report.qa ?? {})) {
  if (q.overflow_px > 1) warnings.push(`${v}: tràn ngang ${q.overflow_px}px.`);
  if (q.broken_images.length) warnings.push(`${v}: ${q.broken_images.length} ảnh không tải được.`);
  if (q.page_errors.length) warnings.push(`${v}: ${q.page_errors.length} lỗi JavaScript.`);
  if (q.small_tap_targets > 3) warnings.push(`${v}: ${q.small_tap_targets} nút/link nhỏ hơn 24px trên điện thoại.`);
}
const checklist = tier === "sales" ? ["Đọc lại toàn bộ chữ: không còn thông tin của mẫu gây hiểu nhầm", "Dịch vụ, giá, giờ mở cửa khớp nguồn công khai hoặc khách cung cấp", "Ảnh là của doanh nghiệp hoặc có giấy phép",
  "Xem trên điện thoại thật", "So với website hiện tại (nếu có): bản demo giải quyết đúng vấn đề đã ghi trong phân tích", "Bản gửi khách: đọc lại, quyết định có gửi hay không"] : [];
// Sales tier: the customer proposal draft goes with the demo (offer.mjs, DRAFT watermark, nothing sent).
let offer = null;
if (tier === "sales") {
  const { spawnSync } = await import("node:child_process");
  const r = spawnSync(process.execPath, [join(import.meta.dirname, "offer.mjs"), file, "--ids", id, "--samples", sample.code], { encoding: "utf8" });
  offer = r.status === 0 ? `proposals/${id}.client.pdf` : null;
  if (!offer) warnings.push("Chưa tạo được bản đề xuất gửi khách: " + (r.stderr || r.stdout).trim().split("\n").at(-1));
}
const meta = { prospect_id: id, prospect_name: p.name, brand, sample: sample.code, sample_name: sample.name, source_url: url, accent: accentArg ?? null, old_accent: report.oldAccent,
  generated_at: new Date().toISOString(), tier, duration_s: Math.round((Date.now() - t0) / 100) / 10, content: content && { ...content, brand: undefined },
  replaced: { names: report.names_replaced, phones: report.phones, colours: report.recoloured, ...(report.deep ?? {}) }, qa: report.qa ?? null, checklist, offer, warnings,
  files: ["desktop.jpg", "mobile.jpg", "desktop-full.jpg", "mobile-full.jpg", "demo.mhtml"], status: "DRAFT_FOR_FOUNDER" };
writeFileSync(join(outDir, "prototype.json"), JSON.stringify(meta, null, 1));
console.log(`Đã tạo demo (${tier}) ${sample.code} → "${brand}" trong ${outDir} sau ${meta.duration_s} giây`);
if (report.deep) console.log(`Cá nhân hoá: tiêu đề ${report.deep.headline}, giới thiệu ${report.deep.lede}, dòng trên tiêu đề ${report.deep.eyebrow}, nút ${report.deep.cta}, dịch vụ ${report.deep.services}, ảnh ${report.deep.images}, liên hệ ${report.deep.contact}, SEO có.`);
console.log(`Thay: ${report.names_replaced} lần tên, ${report.phones} SĐT${accentArg ? `, màu chính ${report.oldAccent} → ${accentArg}` : ""}.`);
for (const w of warnings) console.log("Lưu ý:", w);
