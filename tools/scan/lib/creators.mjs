// Creator Scanner: turn YouTube channel data into the shared prospects schema (type CREATOR) and score it.
// Heuristic priority (0–100) for whom to contact first, NOT a purchase probability. Weights in config/scoring.json → "creator".
import { domainKey } from "./dedupe.mjs";

const SOCIAL = /(^|\.)(facebook|fb|instagram|tiktok|zalo|shopee|lazada|threads|x|twitter|youtube|youtu|spotify|t)\.(com|me|vn|be|net)$/i;
const LINK_IN_BIO = /(^|\.)(linktr\.ee|beacons\.ai|bio\.link|lnk\.bio|linkin\.bio|taplink\.cc|msha\.ke|campsite\.bio|direct\.me)$/i;
const COMMERCE = /khoá học|khóa học|đặt hàng|order|shop|cửa hàng|booking|đặt lịch|tư vấn|hợp tác|collab|sponsor|quảng cáo|course|workshop|sản phẩm/i;
const BIZMAIL = /(hợp tác|liên hệ|công việc|business|collab|booking|work)[^@\n]{0,40}@|@[^\n]{0,60}(hợp tác|business|booking)/i;

/** Links and e-mails a channel shows publicly in its description. */
export function publicLinks(text = "") {
  const urls = [...new Set((text.match(/https?:\/\/[^\s)>\]"']+/gi) ?? []).map((u) => u.replace(/[.,;:!?]+$/, "")))];
  const emails = [...new Set((text.match(/[\w.+-]+@[\w-]+\.[\w.-]+/g) ?? []).map((e) => e.replace(/[.,;:]+$/, "").toLowerCase()))].filter((e) => !/\.(png|jpe?g|webp)$/.test(e));
  const own = [], social = [], bio = [];
  for (const u of urls) { const h = domainKey(u); if (!h) continue; (LINK_IN_BIO.test(h) ? bio : SOCIAL.test(h) ? social : own).push(u); }
  return { own, social, bio, emails };
}

const days = (iso, now) => (iso ? Math.floor((now - new Date(iso)) / 864e5) : null);
export function activityOf(lastUpload, now) {
  const d = days(lastUpload, now);
  if (d == null) return { status: "UNVERIFIED", signals: ["chưa đọc được video mới nhất"] };
  const s = [`video mới nhất ${lastUpload.slice(0, 10)} (${d} ngày trước)`];
  return { status: d <= 90 ? "ACTIVE_EVIDENCE" : d <= 365 ? "SOME_SIGNS" : "POSSIBLY_CLOSED", signals: s };
}

/** Map one channels.list item (+ latest upload date) to a prospects.csv row. */
export function channelToRow(ch, lastUpload, { topic, now, retrievedAt }) {
  const sn = ch.snippet ?? {}, st = ch.statistics ?? {}, desc = `${sn.description ?? ""}\n${ch.brandingSettings?.channel?.description ?? ""}`;
  const links = publicLinks(desc), url = `https://www.youtube.com/${sn.customUrl ? sn.customUrl.replace(/^@?/, "@") : "channel/" + ch.id}`;
  const act = activityOf(lastUpload, now);
  const presence = links.own.length ? "FOUND" : links.bio.length || links.social.length ? "SOCIAL_ONLY_IN_SOURCES" : "NOT_FOUND_IN_SOURCES";
  return {
    prospect_id: "", type: "CREATOR", name: sn.title ?? ch.id, industry: `Creator: ${topic}`, province_city: sn.country ?? "", district: "", address: "", lat: "", lon: "",
    website_url: links.own[0] ?? "", website_presence: presence, website_check: "NOT_CHECKED", website_match: "",
    social_urls: [url, ...links.social, ...links.bio].join(" "), business_phone: "", business_email: links.emails[0] ?? "", opening_hours: "",
    activity_status: act.status, activity_signals: act.signals.join("; "), review_count: "", last_review_date: lastUpload?.slice(0, 10) ?? "", price_level: "", branches: "",
    social_followers: st.hiddenSubscriberCount ? "" : st.subscriberCount ?? "", video_count: st.videoCount ?? "", view_count: st.viewCount ?? "",
    source_ids: `youtube/${ch.id}`, evidence_urls: url, retrieved_at: retrievedAt, founder_check: "", notes: "",
    _commerce: COMMERCE.test(desc), _bizmail: BIZMAIL.test(desc) || !!links.emails.length, _bio: links.bio.length > 0, _published: sn.publishedAt ?? "",
  };
}

export function scoreCreator(r, cfg) {
  const c = cfg.creator, reasons = [], unverified = []; const pick = (bands, v) => bands.find(([min]) => v >= min)?.[1] ?? 0;
  const subs = r.social_followers === "" ? null : +r.social_followers, d = r.last_review_date ? Math.floor((Date.now() - Date.parse(r.last_review_date)) / 864e5) : null;
  const activity = d == null ? Math.round(c.activity.max * cfg.unknown_credit) : pick(c.activity.recency_days.map(([n, p]) => [-n, p]), -d);
  reasons.push(d == null ? "chưa rõ lịch đăng video" : `đăng video ${d} ngày trước`); if (d == null) unverified.push("lịch đăng video");
  const audience = subs == null ? c.audience.hidden : pick(c.audience.subscribers, subs);
  reasons.push(subs == null ? "ẩn số người đăng ký" : `${subs.toLocaleString("vi-VN")} người đăng ký`);
  const need = c.website_need[r.website_presence] ?? 0;
  reasons.push(r.website_presence === "FOUND" ? `đã có website (${domainKey(r.website_url)}), có thể cần làm mới` : r._bio ? "chỉ có trang link-in-bio, chưa thấy website riêng" : "chưa thấy website riêng trong mô tả kênh");
  const commercial = Math.min(c.commercial.max, (r._commerce ? c.commercial.sells : 0) + (r._bizmail ? c.commercial.business_contact : 0));
  if (r._commerce) reasons.push("mô tả kênh có bán hàng/khoá học/hợp tác");
  const reach = r.business_email ? c.reach.email : c.reach.social_only;
  if (!r.business_email) unverified.push("email liên hệ công việc (có thể nằm sau nút 'Xem địa chỉ email' của YouTube)");
  const total = activity + audience + need + commercial + reach;
  return { total_score: total, confidence: d != null && subs != null ? "HIGH" : d != null || subs != null ? "MEDIUM" : "LOW", reasons: reasons.join("; "), unverified_info: unverified.join("; "),
    parts: { activity, audience, website_need: need, commercial, reach } };
}
