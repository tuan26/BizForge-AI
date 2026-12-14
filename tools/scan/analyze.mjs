#!/usr/bin/env node
// BizForge Website Quality Analyzer.
// Usage: node analyze.mjs <url> [url...] | --csv prospects.csv   [--out dir] [--no-lighthouse]
// For each site: desktop + mobile screenshots, technical/SEO/conversion checks, Lighthouse (mobile), plain-language issues,
// and a CRM-ready Website_Audit row (crm/schema.md). Visual quality is left for human review (visual_score = null).
// Reads only public pages, one site at a time, like a normal visitor. Never submits forms.
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync, readFileSync, existsSync, appendFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { auditRow } from "./lib/audit-score.mjs";
import { parseCsv, cell } from "./lib/csv.mjs";
const require = createRequire(import.meta.url);
const { chromium, devices } = require("playwright");

const argv = process.argv.slice(2);
const opt = (k) => { const i = argv.indexOf(k); return i >= 0 ? argv.splice(i, 2)[1] : undefined; };
const flag = (k) => { const i = argv.indexOf(k); if (i >= 0) argv.splice(i, 1); return i >= 0; };
const OUT = resolve(opt("--out") ?? join(import.meta.dirname, "../../data/audits"));
const csv = opt("--csv"); const noLh = flag("--no-lighthouse");
let targets = argv.map((u) => ({ url: u, prospect_id: "" }));
if (csv) targets = parseCsv(readFileSync(csv, "utf8")).filter((r) => r.website_url).map((r) => ({ url: r.website_url, prospect_id: r.prospect_id ?? "" }));
if (!targets.length) { console.error("Cần ít nhất một URL hoặc --csv"); process.exit(1); }
mkdirSync(OUT, { recursive: true });

const SOCIAL = /(^|\.)(facebook|fb|instagram|tiktok|zalo|shopee|lazada|linktr)\.(com|me|ee|vn)$/i;
const slug = (u) => new URL(u).hostname.replace(/^www\./, "").replace(/[^a-z0-9.-]/gi, "_");
const proxy = process.env.HTTPS_PROXY || process.env.https_proxy;

async function lighthouseRun(url) {
  const { default: lighthouse } = await import("lighthouse");
  const chromeLauncher = await import("chrome-launcher");
  const chrome = await chromeLauncher.launch({ chromePath: process.env.CHROME_PATH || chromium.executablePath(), chromeFlags: ["--headless=new", "--no-sandbox", ...(proxy ? [`--proxy-server=${proxy}`] : [])] });
  try {
    const r = await lighthouse(url, { port: chrome.port, output: "json", logLevel: "error", onlyCategories: ["performance", "seo", "accessibility", "best-practices"] });
    const c = r.lhr.categories, a = r.lhr.audits; const s = (k) => (c[k]?.score == null ? null : Math.round(c[k].score * 100));
    return { lhPerformance: s("performance"), lhSeo: s("seo"), lhAccessibility: s("accessibility"), lhBestPractices: s("best-practices"), lcpMs: Math.round(a["largest-contentful-paint"]?.numericValue ?? 0) || null, cls: a["cumulative-layout-shift"]?.numericValue ?? null };
  } finally { await chrome.kill(); }
}

async function collect(browser, url, dir) {
  const f = { inputUrl: url, auditedAt: new Date().toISOString() };
  // Desktop pass: screenshot only.
  const d = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: "vi-VN" }); const dp = await d.newPage();
  let res;
  try { res = await dp.goto(url, { waitUntil: "load", timeout: 45000 }); } catch (e) { f.unreachable = true; f.error = e.message.split("\n")[0]; await d.close(); return f; }
  f.httpStatus = res?.status() ?? null; f.finalUrl = dp.url(); f.https = f.finalUrl.startsWith("https:");
  f.socialOnly = SOCIAL.test(new URL(f.finalUrl).hostname);
  await dp.waitForTimeout(1500); await dp.screenshot({ path: join(dir, "desktop.jpg"), type: "jpeg", quality: 70 }); await d.close();
  // Mobile pass: all checks.
  const m = await browser.newContext({ ...devices["iPhone 13"], locale: "vi-VN" }); const p = await m.newPage();
  let bytes = 0, requests = 0, consoleErrors = 0; const heavy = [];
  // Network failures are not counted: in a restricted network (cloud) blocked trackers would be false positives.
  p.on("console", (msg) => msg.type() === "error" && !/Failed to load resource|net::ERR_/i.test(msg.text()) && consoleErrors++); p.on("pageerror", () => consoleErrors++);
  p.on("response", async (r) => { requests++; const len = Number(r.headers()["content-length"] ?? 0); bytes += len; if (r.request().resourceType() === "image" && len > 400 * 1024) heavy.push({ url: r.url().slice(0, 120), kb: Math.round(len / 1024) }); });
  await p.goto(f.finalUrl, { waitUntil: "load", timeout: 45000 }).catch(() => {}); await p.waitForTimeout(2500);
  await p.screenshot({ path: join(dir, "mobile.jpg"), type: "jpeg", quality: 70 });
  const H = await p.evaluate(() => document.documentElement.scrollHeight);
  await p.screenshot({ path: join(dir, "mobile-full.jpg"), type: "jpeg", quality: 55, fullPage: true, clip: { x: 0, y: 0, width: 390, height: Math.min(H, 9000) } }).catch(() => {});
  Object.assign(f, await p.evaluate(() => {
    const q = (s) => [...document.querySelectorAll(s)]; const txt = document.body?.innerText ?? "";
    const visibleTop = (el) => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && r.top < innerHeight && cs.visibility !== "hidden" && cs.display !== "none"; };
    const ctaRe = /(đặt lịch|đặt bàn|đặt phòng|đặt hàng|đặt tour|mua ngay|thêm vào giỏ|báo giá|nhận tư vấn|đăng ký|book|reserve|order|buy|予約|お問い合わせ|購入)/i;
    const chat = q('a[href*="zalo.me"],a[href*="m.me/"],a[href*="messenger.com"],a[href*="wa.me"],a[href*="whatsapp"],a[href*="line.me"]');
    const tel = q('a[href^="tel:"]'); const ctas = q("a,button").filter((e) => ctaRe.test(e.innerText || e.getAttribute("aria-label") || ""));
    const years = [...txt.matchAll(/(?:©|copyright)[^0-9]{0,20}((?:19|20)\d{2})(?:\s*[-–]\s*((?:19|20)\d{2}))?/gi)].map((m) => Number(m[2] || m[1]));
    // Body text size = median font size of real paragraphs (≥ 40 chars), weighted by length.
    const sizes = q("p, li").filter((e) => e.innerText.trim().length >= 40).flatMap((e) => Array(Math.min(20, Math.ceil(e.innerText.length / 40))).fill(parseFloat(getComputedStyle(e).fontSize))).sort((a, b) => a - b);
    return {
      title: document.title?.trim() || "", metaDescription: document.querySelector('meta[name="description"]')?.content?.trim() || "",
      h1s: q("h1").map((h) => h.innerText.trim()).filter(Boolean), h1Count: q("h1").length,
      viewportMeta: !!document.querySelector('meta[name="viewport"]'), lang: document.documentElement.lang || "",
      canonical: document.querySelector('link[rel="canonical"]')?.href || "", robotsMeta: document.querySelector('meta[name="robots"]')?.content || "",
      ogImage: !!document.querySelector('meta[property="og:image"]'),
      jsonLdTypes: q('script[type="application/ld+json"]').flatMap((s) => { try { return JSON.stringify(JSON.parse(s.textContent)).match(/"@type":"[^"]+"/g) ?? []; } catch { return []; } }).map((t) => t.slice(9, -1)).slice(0, 12),
      telLinks: tel.length, chatLinks: chat.length, forms: document.forms.length, bookingCta: ctas.length > 0,
      mapOrAddress: !!document.querySelector('iframe[src*="google.com/maps"],iframe[src*="maps.google"],a[href*="maps.app.goo.gl"],a[href*="google.com/maps"]') || /(địa chỉ|address|住所)\s*[:：]/i.test(txt),
      mobileCtaAboveFold: [...tel, ...chat, ...ctas].some(visibleTop),
      images: q("img").length, imagesMissingAlt: q("img").filter((i) => !i.hasAttribute("alt")).length,
      mobileOverflowPx: Math.max(0, document.documentElement.scrollWidth - innerWidth), mobileBodyFontPx: sizes.length ? sizes[Math.floor(sizes.length / 2)] : parseFloat(getComputedStyle(document.body).fontSize),
      copyrightYear: years.length ? Math.max(...years) : null, textLength: txt.length,
    };
  }));
  f.pageWeightKb = Math.round(bytes / 1024); // estimate from content-length (chunked responses not counted) f.requests = requests; f.consoleErrors = consoleErrors; f.heavyImages = heavy;
  const origin = new URL(f.finalUrl).origin;
  const sm = await m.request.get(origin + "/sitemap.xml", { timeout: 15000 }).catch(() => null);
  f.sitemap = !!sm && sm.ok() && /<(urlset|sitemapindex)/.test(await sm.text().catch(() => ""));
  const rb = await m.request.get(origin + "/robots.txt", { timeout: 15000 }).catch(() => null); f.robotsTxt = !!rb && rb.ok();
  await m.close();
  return f;
}

const browser = await chromium.launch();
const csvOut = join(OUT, "website_audit.csv");
const COLS = ["audit_id", "prospect_id", "audited_at", "website_status", "lighthouse_performance_mobile", "lighthouse_seo", "lighthouse_accessibility", "visual_score", "mobile_score", "conversion_score", "total_quality_score", "key_issues", "evidence_urls", "confidence"];
if (!existsSync(csvOut)) writeFileSync(csvOut, "﻿" + COLS.join(",") + "\n");
for (const [i, t] of targets.entries()) {
  const id = `A-${new Date().toISOString().slice(0, 10).replace(/-/g, "")}-${String(i + 1).padStart(3, "0")}`;
  const dir = join(OUT, `${slug(t.url)}`); mkdirSync(dir, { recursive: true });
  process.stdout.write(`${id} ${t.url} … `);
  const f = await collect(browser, t.url, dir);
  if (!f.unreachable && !f.socialOnly && !noLh) { try { Object.assign(f, await lighthouseRun(f.finalUrl)); } catch (e) { f.lighthouseError = e.message.split("\n")[0]; } }
  const row = auditRow(f, { auditId: id, prospectId: t.prospect_id, evidence: dir });
  writeFileSync(join(dir, "audit.json"), JSON.stringify({ facts: f, row }, null, 1));
  appendFileSync(csvOut, COLS.map((k) => cell(row[k])).join(",") + "\n");
  console.log(`${row.website_status} · LH perf ${row.lighthouse_performance_mobile ?? "–"} seo ${row.lighthouse_seo ?? "–"} a11y ${row.lighthouse_accessibility ?? "–"} · mobile ${row.mobile_score}/15 · conversion ${row.conversion_score}/15 · tự động ${row.auto_score_without_visual ?? "–"}/80 · ${row._detail.issues.length} vấn đề`);
}
await browser.close();
console.log("Kết quả:", OUT);
