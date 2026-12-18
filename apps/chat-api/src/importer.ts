import type { FactInput } from "./facts.ts";

/** RFC 4180-style CSV: commas, quoted fields with "" escapes, CRLF or LF. Enough for files saved from Excel/Sheets. */
export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [], field = "", quoted = false;
  const src = text.replace(/^\uFEFF/, "");
  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (quoted) {
      if (ch === '"' && src[i + 1] === '"') { field += '"'; i++; }
      else if (ch === '"') quoted = false;
      else field += ch;
    } else if (ch === '"' && field === "") quoted = true;
    else if (ch === ",") { row.push(field); field = ""; }
    else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && src[i + 1] === "\n") i++;
      row.push(field); field = "";
      if (row.some((x) => x.trim())) rows.push(row);
      row = [];
    } else field += ch;
  }
  row.push(field);
  if (row.some((x) => x.trim())) rows.push(row);
  return rows;
}

const slugify = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/gi, "d").toLowerCase()
  .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);

/**
 * Turns a CSV into fact drafts. Header (any order, case-insensitive):
 *   slug (optional), kind (fact|faq, default fact), keys ("|" between phrases), vi, en, ja, source
 * Every row becomes a DRAFT: nothing is published by importing. Bad rows are reported, not guessed.
 */
export function factsFromCsv(text: string, botId: string): { facts: FactInput[]; errors: string[] } {
  const [head, ...rows] = parseCsv(text);
  const errors: string[] = [];
  if (!head) return { facts: [], errors: ["empty file"] };
  const col = Object.fromEntries(head.map((h, i) => [h.trim().toLowerCase(), i]));
  if (col.vi === undefined && col.en === undefined && col.ja === undefined) return { facts: [], errors: ["need at least one of the columns vi, en, ja"] };
  if (col.keys === undefined) return { facts: [], errors: ["need a keys column (phrases customers use, separated by |)"] };
  const get = (r: string[], k: string) => (col[k] === undefined ? "" : (r[col[k]] ?? "").trim());
  const seen = new Set<string>();
  const facts: FactInput[] = [];
  rows.forEach((r, i) => {
    const line = i + 2;
    const content: Record<string, string> = Object.fromEntries((["vi", "en", "ja"] as const).map((l) => [l, get(r, l)]).filter(([, v]) => v));
    const keys = get(r, "keys").split("|").map((k) => k.trim()).filter(Boolean);
    const kind = (get(r, "kind") || "fact").toLowerCase();
    const slug = get(r, "slug") || slugify(keys[0] ?? "");
    if (!Object.keys(content).length) return errors.push(`line ${line}: no answer text`);
    if (!keys.length) return errors.push(`line ${line}: no keys`);
    if (kind !== "fact" && kind !== "faq") return errors.push(`line ${line}: kind must be fact or faq`);
    if (!/^[a-z0-9-]{2,60}$/.test(slug)) return errors.push(`line ${line}: bad slug "${slug}"`);
    if (seen.has(slug)) return errors.push(`line ${line}: duplicate slug "${slug}"`);
    if (Object.values(content).some((v) => v.length > 4000)) return errors.push(`line ${line}: answer longer than 4000 characters`);
    seen.add(slug);
    const source = get(r, "source") || "CSV import";
    facts.push({ botId, slug, kind, keys: keys.slice(0, 40), content, source: Object.fromEntries(Object.keys(content).map((l) => [l, source])) });
  });
  return { facts, errors };
}
