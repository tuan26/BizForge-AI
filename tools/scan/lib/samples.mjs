// Choose showroom samples to show a prospect: same/adjacent industry first, featured first, then fill from the rest.
import { fold } from "./dedupe.mjs";
const ALIAS = { "nha hang": ["nha hang", "ca phe", "do uong"], "ca phe": ["ca phe", "do uong", "nha hang"], spa: ["spa", "my pham"], "tham my": ["spa", "my pham"],
  "nha khoa": ["nha khoa", "phong kham", "spa"], "noi that": ["noi that", "kien truc"], "san xuat": ["san xuat", "b2b"], "ngoai ngu": ["giao duc", "ngoai ngu"], creator: ["creator", "kol", "giao duc"] };
export function pickSamples(catalog, industry, n = 2) {
  const k = fold(industry); const keys = Object.entries(ALIAS).find(([a]) => k.includes(a))?.[1] || [k];
  const ranked = catalog.map((s) => ({ s, rank: (() => { const i = keys.findIndex((x) => fold(s.industry).includes(x)); return i < 0 ? 99 : i; })() }))
    .sort((a, b) => a.rank - b.rank || Number(!!b.s.featured) - Number(!!a.s.featured));
  return ranked.slice(0, n).map((x) => x.s);
}
