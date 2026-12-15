// Normalize + dedupe raw candidates from any provider. Pure functions (unit-tested).
export const fold = (s = "") => s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/gi, "d").toLowerCase();
const STOP = new Set(["nha", "hang", "quan", "restaurant", "cafe", "coffee", "spa", "the", "and", "va", "&", "-", "chi", "nhanh", "co", "so"]);
export const nameKey = (s) => fold(s).replace(/[^a-z0-9 ]+/g, " ").split(/\s+/).filter((w) => w && !STOP.has(w)).join(" ");
export function phoneKey(p = "") {
  let d = p.replace(/[^\d+]/g, ""); if (d.startsWith("+84")) d = "0" + d.slice(3); else if (d.startsWith("84") && d.length >= 11) d = "0" + d.slice(2);
  d = d.replace(/\D/g, ""); return d.length >= 9 ? d.slice(-9) : "";
}
export function domainKey(u = "") {
  if (!u) return ""; try { return new URL(/^https?:/i.test(u) ? u : "http://" + u).hostname.replace(/^www\./, "").toLowerCase(); } catch { return ""; }
}
export function metres(a, b) {
  if (a.lat == null || b.lat == null) return Infinity;
  const R = 6371e3, r = Math.PI / 180, dl = (b.lat - a.lat) * r, dn = (b.lon - a.lon) * r;
  const x = Math.sin(dl / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dn / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(x));
}
const jaccard = (a, b) => { const A = new Set(a.split(" ")), B = new Set(b.split(" ")); const i = [...A].filter((x) => B.has(x)).length; return i / (A.size + B.size - i || 1); };

// Two records are the same place when: same phone, or same non-social domain AND within 300 m, or near-identical name within 80 m.
export function samePlace(a, b) {
  const pa = phoneKey(a.phone), pb = phoneKey(b.phone);
  if (pa && pa === pb) return "phone";
  const d = metres(a, b), da = domainKey(a.website), db = domainKey(b.website);
  if (da && da === db && d < 300) return "domain";
  const na = nameKey(a.name), nb = nameKey(b.name);
  if (na && nb && d < 80 && (na === nb || jaccard(na, nb) >= 0.75)) return "name+distance";
  return "";
}

export function dedupe(list) {
  const out = [], dups = [];
  for (const c of list) {
    const hit = out.find((o) => samePlace(o, c));
    if (!hit) { out.push({ ...c, social: [...(c.social || [])], evidence: [...(c.evidence || [])], merged_from: [] }); continue; }
    const why = samePlace(hit, c); dups.push({ kept: hit.source_id, dropped: c.source_id, why });
    for (const k of ["phone", "email", "website", "address", "opening_hours"]) if (!hit[k] && c[k]) hit[k] = c[k];
    hit.social = [...new Set([...hit.social, ...(c.social || [])])]; hit.evidence.push(...(c.evidence || [])); hit.merged_from.push(c.source_id);
  }
  // Chains: same name key at several addresses. Counted, not merged (each branch is its own place).
  const counts = {}; for (const o of out) { const k = o.brand ? fold(o.brand) : nameKey(o.name); if (k) counts[k] = (counts[k] || 0) + 1; }
  for (const o of out) o.chain_size = counts[o.brand ? fold(o.brand) : nameKey(o.name)] || 1;
  return { unique: out, duplicates: dups };
}
