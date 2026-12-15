// Manual import: Founder pastes businesses found by hand (Google Maps viewed in a browser, Facebook, directories, referrals).
// Columns (any subset): name,address,district,city,phone,email,website,social,opening_hours,lat,lon,source_url,notes
import { readFileSync } from "node:fs";
import { parseCsv } from "../csv.mjs";
export const id = "csv", cost = "free", enabled = true;
export async function search(query, ctx = {}) {
  const at = new Date().toISOString();
  const rows = parseCsv(readFileSync(query.file, "utf8"));
  return { meta: { file: query.file }, candidates: rows.filter((r) => r.name).map((r, i) => ({
    source: "csv", source_id: `csv/${i + 1}`, name: r.name, name_en: "", lat: r.lat ? +r.lat : null, lon: r.lon ? +r.lon : null,
    address: r.address || "", district: r.district || "", city: r.city || "", phone: r.phone || "", email: r.email || "",
    website: r.website || "", social: (r.social || "").split(/\s+/).filter(Boolean), opening_hours: r.opening_hours || "",
    brand: "", cuisine: "", extra: { notes: r.notes || "" },
    evidence: [{ source: "Founder nhập tay", url: r.source_url || "", retrieved_at: at, fields: Object.keys(r).filter((k) => r[k]) }],
  })) };
}
