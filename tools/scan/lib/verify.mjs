// Business Activity Verification + Website Discovery. Evidence-only: never call a business "active" or "paying" on a guess.
import { fold, nameKey, phoneKey, domainKey } from "./dedupe.mjs";
const SOCIAL = /facebook\.com|fb\.com|instagram\.com|tiktok\.com|zalo\.me|youtube\.com/i;
const DIRECTORY = /foody\.vn|shopeefood|grab\.com|tripadvisor|google\.com\/maps|booking\.com|agoda|traveloka|pasgo|now\.vn|be\.com\.vn/i;

// --- Website presence (from source data only) ---
// FOUND: a non-social, non-directory URL is listed.  SOCIAL_ONLY_IN_SOURCES / NOT_FOUND_IN_SOURCES mean "chưa tìm thấy",
// never "không có website": OSM and most directories are incomplete. NONE_CONFIRMED is set only by the Founder.
export function websitePresence(c) {
  const urls = [c.website, ...(c.social || [])].filter(Boolean);
  const site = urls.find((u) => !SOCIAL.test(u) && !DIRECTORY.test(u));
  if (site) return { presence: "FOUND", website: site };
  if (urls.some((u) => SOCIAL.test(u))) return { presence: "SOCIAL_ONLY_IN_SOURCES", website: "" };
  return { presence: "NOT_FOUND_IN_SOURCES", website: "" };
}

// --- Does a fetched page belong to this business? ---
export function pageMatches(c, html) {
  const text = fold(html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " "));
  const words = nameKey(c.name).split(" ").filter((w) => w.length >= 3);
  const hits = words.filter((w) => text.includes(w)).length;
  const pk = phoneKey(c.phone);
  const phoneHit = pk && html.replace(/\D/g, "").includes(pk);
  if (phoneHit) return { match: "VERIFIED", why: "số điện thoại trùng" };
  if (words.length && hits / words.length >= 0.6) return { match: "LIKELY", why: `tên trùng ${hits}/${words.length} từ khóa` };
  return { match: "MISMATCH", why: `tên trùng ${hits}/${words.length} từ khóa, không thấy số điện thoại` };
}

// Extract public business contacts + freshness hints from the official site's HTML.
export function extractContacts(html, nowYear) {
  const uniq = (a) => [...new Set(a)];
  const tel = uniq([...html.matchAll(/href=["']tel:([^"']+)/gi)].map((m) => m[1].trim())).slice(0, 3);
  const mail = uniq([...html.matchAll(/href=["']mailto:([^"'?]+)/gi)].map((m) => m[1].trim().toLowerCase())).slice(0, 3);
  const social = uniq([...html.matchAll(/href=["'](https?:\/\/(?:www\.)?(?:facebook\.com|fb\.com|instagram\.com|tiktok\.com|zalo\.me|youtube\.com)[^"']*)/gi)].map((m) => m[1])).slice(0, 6);
  const years = [...html.matchAll(/(?:©|&copy;|copyright)\s*(?:\d{4}\s*[-–]\s*)?(20\d\d)/gi)].map((m) => +m[1]).filter((y) => y <= nowYear);
  return { tel, mail, social, copyright_year: years.length ? Math.max(...years) : null };
}

// Fetch the homepage as a normal visitor would (one GET, no forms, no retries past redirects).
export async function checkWebsite(c, { timeoutMs = 15000, now = new Date() } = {}) {
  const url = /^https?:/i.test(c.website) ? c.website : "http://" + c.website;
  const at = new Date().toISOString();
  try {
    const r = await fetch(url, { redirect: "follow", signal: AbortSignal.timeout(timeoutMs), headers: { "User-Agent": "Mozilla/5.0 (compatible; BizForge-audit/0.1)", "Accept-Language": "vi,en" } });
    const html = (await r.text()).slice(0, 2_000_000);
    if (!r.ok) return { check: "BROKEN", http: r.status, final_url: r.url, at };
    const m = pageMatches(c, html), k = extractContacts(html, now.getFullYear());
    return { check: "OK", http: r.status, final_url: r.url, at, match: m.match, match_why: m.why, ...k };
  } catch (e) {
    const msg = String(e.cause?.code || e.cause?.message || e.message || e);
    if (/Invalid URL/i.test(String(e.message))) return { check: "BROKEN", error: "URL sai định dạng trong nguồn dữ liệu", at };
    // Behind a proxy/sandbox (cloud session) a failed request says nothing about the business: record NOT_CHECKED.
    if (behindProxy()) return { check: "NOT_CHECKED", error: "môi trường dùng proxy, không phân biệt được lỗi mạng với website hỏng: " + msg.slice(0, 60), at };
    if (/ENOTFOUND|ERR_TLS|CERT_|ECONNREFUSED/i.test(msg)) return { check: "BROKEN", error: msg.slice(0, 120), at };
    return { check: "NOT_CHECKED", error: "không phản hồi (timeout/mạng): " + msg.slice(0, 80), at };
  }
}
export const behindProxy = () => Boolean(process.env.HTTPS_PROXY || process.env.https_proxy || process.env.HTTP_PROXY);

// --- Activity verification ---
// ACTIVE_EVIDENCE   : dated evidence ≤ 12 months (OSM check_date/survey, site copyright = this/last year, Founder confirmed).
// SOME_SIGNS        : weaker signs (OSM edited ≤ 24 months, opening hours listed, reachable site or social page).
// POSSIBLY_CLOSED   : explicit closed/disused tag.
// UNVERIFIED        : nothing. Default. Scoring treats it as unknown, not as inactive.
export function activity(c, web, now = new Date()) {
  const ev = [], months = (d) => (now - new Date(d)) / (30.44 * 864e5);
  if (c.extra?.closed_hint) return { status: "POSSIBLY_CLOSED", signals: ["OSM có thẻ đã đóng cửa/không còn hoạt động"] };
  let strong = false, weak = false;
  if (c.extra?.check_date && months(c.extra.check_date) <= 12) { strong = true; ev.push(`OSM khảo sát ${c.extra.check_date}`); }
  if (web?.copyright_year && web.copyright_year >= now.getFullYear() - 1) { strong = true; ev.push(`website ghi © ${web.copyright_year}`); }
  if (c.extra?.founder_confirmed) { strong = true; ev.push("Founder xác nhận"); }
  if (c.extra?.osm_last_edit && months(c.extra.osm_last_edit) <= 24) { weak = true; ev.push(`OSM sửa ${c.extra.osm_last_edit.slice(0, 10)}`); }
  if (c.opening_hours) { weak = true; ev.push("có giờ mở cửa"); }
  if (web?.check === "OK") { weak = true; ev.push("website truy cập được"); }
  if ((c.social || []).length) { weak = true; ev.push("có trang mạng xã hội (chưa kiểm tra bài đăng gần nhất)"); }
  return { status: strong ? "ACTIVE_EVIDENCE" : weak ? "SOME_SIGNS" : "UNVERIFIED", signals: ev };
}
export { domainKey };
