// YouTube Data API v3 (free quota: 10,000 units/day; no billing needed). Key from env YOUTUBE_API_KEY or
// data/console/youtube-key.txt (gitignored), sent as the X-Goog-Api-Key header, never in the URL or logs.
// Cost per run of N channels ≈ 100 per search page + 1 per 50 channels + 1 per channel (latest upload) units.
// API Services policy: stored API data must be refreshed or deleted within 30 days (summary.json carries refresh_by).
export const id = "youtube", cost = "free-quota";
// YOUTUBE_API_BASE only for local tests (must be http://localhost or 127.0.0.1).
const TEST_BASE = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?\/$/.test(process.env.YOUTUBE_API_BASE ?? "") ? process.env.YOUTUBE_API_BASE : null;
const API = TEST_BASE ?? "https://www.googleapis.com/youtube/v3/";

export function client(key, { fetchFn = fetch, log = () => {} } = {}) {
  if (!key) throw new Error("Chưa có YouTube API key. Tạo miễn phí: Google Cloud Console → bật YouTube Data API v3 → Credentials → API key (không cần bật thanh toán). Lưu vào biến YOUTUBE_API_KEY hoặc file data/console/youtube-key.txt.");
  let units = 0;
  const get = async (path, params, cost) => {
    const u = new URL(API + path); for (const [k, v] of Object.entries(params)) if (v != null) u.searchParams.set(k, v);
    const r = await fetchFn(u, { headers: { "X-Goog-Api-Key": key, accept: "application/json" }, signal: AbortSignal.timeout(20000) });
    units += cost; const j = await r.json().catch(() => ({}));
    if (!r.ok) { const reason = j.error?.errors?.[0]?.reason || r.status; throw new Error(reason === "quotaExceeded" ? "Hết hạn mức YouTube hôm nay (10.000 đơn vị), thử lại ngày mai." : reason === "keyInvalid" || r.status === 400 ? "API key không hợp lệ." : `YouTube API lỗi: ${reason}`); }
    return j;
  };
  return {
    get units() { return units; },
    async searchChannels(q, { region = "VN", lang = "vi", limit = 50 } = {}) {
      const ids = []; let pageToken;
      while (ids.length < limit) {
        const j = await get("search", { part: "snippet", type: "channel", q, regionCode: region, relevanceLanguage: lang, maxResults: Math.min(50, limit - ids.length), pageToken }, 100);
        for (const it of j.items ?? []) if (it.id?.channelId && !ids.includes(it.id.channelId)) ids.push(it.id.channelId);
        log(`tìm thấy ${ids.length} kênh`); pageToken = j.nextPageToken; if (!pageToken) break;
      }
      return ids;
    },
    async channels(ids) {
      const out = [];
      for (let i = 0; i < ids.length; i += 50) out.push(...((await get("channels", { part: "snippet,statistics,brandingSettings,contentDetails", id: ids.slice(i, i + 50).join(","), maxResults: 50 }, 1)).items ?? []));
      return out;
    },
    async latestUpload(uploadsPlaylistId) {
      if (!uploadsPlaylistId) return null;
      try { const j = await get("playlistItems", { part: "contentDetails", playlistId: uploadsPlaylistId, maxResults: 1 }, 1); return j.items?.[0]?.contentDetails?.videoPublishedAt ?? null; }
      catch { return null; } // channel with no public uploads
    },
  };
}
