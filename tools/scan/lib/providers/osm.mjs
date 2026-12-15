// OpenStreetMap provider: Overpass API (data) + Nominatim (area → bbox). Free, ODbL: credit "© OpenStreetMap contributors".
// Usage policy: one request at a time, real User-Agent, cache results, ≤1 req/s to Nominatim.
export const id = "osm", cost = "free", enabled = true;
const UA = "BizForge-scanner/0.1 (business directory research; low volume)";
export const OVERPASS = [
  "https://maps.mail.ru/osm/tools/overpass/api/interpreter",
  "https://overpass-api.de/api/interpreter",
  "https://overpass.kumi.systems/api/interpreter",
];

export function buildQuery(osmTags, bbox, timeout = 90) {
  const b = bbox.join(",");
  const parts = osmTags.map(([k, v]) => `nwr["${k}"="${v}"]["name"](${b});`).join("\n  ");
  return `[out:json][timeout:${timeout}];\n(\n  ${parts}\n);\nout center meta;`;
}

const pick = (t, ...keys) => { for (const k of keys) if (t[k]) return t[k].split(";")[0].trim(); return ""; };
const SOCIAL = /facebook\.com|fb\.com|instagram\.com|tiktok\.com|zalo\.me|youtube\.com/i;

export function normalize(el, retrievedAt) {
  const t = el.tags || {};
  const lat = el.lat ?? el.center?.lat, lon = el.lon ?? el.center?.lon;
  const url = `https://www.openstreetmap.org/${el.type}/${el.id}`;
  let website = pick(t, "website", "contact:website", "url");
  const social = ["contact:facebook", "facebook", "contact:instagram", "instagram", "contact:zalo", "contact:tiktok", "contact:youtube"]
    .map((k) => t[k]).filter(Boolean).map((s) => s.trim());
  if (website && SOCIAL.test(website)) { social.push(website); website = ""; }
  const address = [t["addr:housenumber"], t["addr:street"], t["addr:subdistrict"] || t["addr:quarter"], t["addr:district"], t["addr:city"]]
    .filter(Boolean).join(", ") || t["addr:full"] || "";
  const fields = Object.keys(t).filter((k) => /^(name|website|contact:|phone|email|opening_hours|addr:|check_date|survey|disused|was:|brand)/.test(k));
  return {
    source: "osm", source_id: `${el.type}/${el.id}`, name: t.name, name_en: t["name:en"] || "", lat, lon, address,
    district: t["addr:district"] || "", city: t["addr:city"] || "",
    phone: pick(t, "phone", "contact:phone", "contact:mobile"), email: pick(t, "email", "contact:email"),
    website, social, opening_hours: t.opening_hours || "", brand: t.brand || "", cuisine: t.cuisine || "",
    extra: { osm_version: el.version, osm_last_edit: el.timestamp || "", check_date: t.check_date || t["survey:date"] || "",
      closed_hint: Object.keys(t).some((k) => /^(disused|was|abandoned):/.test(k)) || t.opening_hours === "closed" },
    evidence: [{ source: "OpenStreetMap", url, retrieved_at: retrievedAt, fields }],
  };
}

async function post(endpoint, q, signal) {
  const r = await fetch(endpoint, { method: "POST", signal, headers: { "User-Agent": UA, "Content-Type": "application/x-www-form-urlencoded" }, body: "data=" + encodeURIComponent(q) });
  const text = await r.text();
  if (!r.ok || !text.trimStart().startsWith("{")) throw new Error(`${endpoint} → HTTP ${r.status}: ${text.slice(0, 120).replace(/\s+/g, " ")}`);
  return JSON.parse(text);
}

export async function search(query, ctx = {}) {
  const q = buildQuery(query.osmTags, query.bbox);
  const errors = [];
  for (const ep of ctx.endpoints || OVERPASS) {
    try {
      const json = await post(ep, q, AbortSignal.timeout(ctx.timeoutMs || 120000));
      const at = new Date().toISOString();
      ctx.log?.(`overpass ok: ${ep} (${json.elements.length} elements, data ${json.osm3s?.timestamp_osm_base || "?"})`);
      return { candidates: json.elements.filter((e) => e.tags?.name).map((e) => normalize(e, at)), meta: { endpoint: ep, osm_base: json.osm3s?.timestamp_osm_base, query: q } };
    } catch (e) { errors.push(String(e.message || e)); ctx.log?.(`overpass fail: ${ep}: ${e.message}`); }
  }
  throw new Error("All Overpass endpoints failed:\n" + errors.join("\n"));
}

// Nominatim: area name → bbox [south, west, north, east]
export async function areaToBbox(area) {
  const u = `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&countrycodes=vn&q=${encodeURIComponent(area)}`;
  const r = await fetch(u, { headers: { "User-Agent": UA, "Accept-Language": "vi" } });
  const [hit] = await r.json();
  if (!hit) throw new Error(`Nominatim: không tìm thấy khu vực "${area}"`);
  const [s, n, w, e] = hit.boundingbox.map(Number);
  return { bbox: [s, w, n, e], display_name: hit.display_name, osm: `${hit.osm_type}/${hit.osm_id}` };
}
