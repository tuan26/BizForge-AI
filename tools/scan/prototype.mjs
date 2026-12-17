#!/usr/bin/env node
// Prototype Generator V1: a personalised demo of one Showroom concept for one prospect.
//   node prototype.mjs data/scans/<run>/prospects.csv --id P-1 [--sample BF-FOOD-001] [--brand "Tên ngắn"] [--accent #8A3B12] [--base URL]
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
const id = opt("--id"), sampleCode = opt("--sample"), brandArg = opt("--brand"), accentArg = opt("--accent");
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
  const r = await personalise(page); if (r.error) { console.error(r.error); await browser.close(); process.exit(1); }
  Object.assign(report, r);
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
const meta = { prospect_id: id, prospect_name: p.name, brand, sample: sample.code, sample_name: sample.name, source_url: url, accent: accentArg ?? null, old_accent: report.oldAccent,
  generated_at: new Date().toISOString(), replaced: { names: report.names_replaced, phones: report.phones, colours: report.recoloured }, warnings,
  files: ["desktop.jpg", "mobile.jpg", "desktop-full.jpg", "mobile-full.jpg", "demo.mhtml"], status: "DRAFT_FOR_FOUNDER" };
writeFileSync(join(outDir, "prototype.json"), JSON.stringify(meta, null, 1));
console.log(`Đã tạo demo ${sample.code} → "${brand}" trong ${outDir}`);
console.log(`Thay: ${report.names_replaced} lần tên, ${report.phones} SĐT${accentArg ? `, màu chính ${report.oldAccent} → ${accentArg}` : ""}.`);
for (const w of warnings) console.log("Lưu ý:", w);
