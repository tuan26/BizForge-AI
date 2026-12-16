// Choose showroom samples to show a prospect: same/adjacent industry first, featured first, then fill from the rest.
import { fold } from "./dedupe.mjs";
const ALIAS = { "nha hang": ["nha hang", "ca phe", "do uong"], "ca phe": ["ca phe", "do uong", "nha hang"], spa: ["spa", "my pham"], "tham my": ["spa", "my pham"],
  "nha khoa": ["nha khoa", "phong kham", "spa"], "noi that": ["noi that", "kien truc"], "san xuat": ["san xuat", "b2b"], "ngoai ngu": ["giao duc", "ngoai ngu"], creator: ["creator", "kol", "giao duc"],
  gara: ["o to"], "o to": ["o to"], "xe may": ["o to"], "thu cung": ["thu cung", "spa"], "thu y": ["thu cung", "nha khoa"], pet: ["thu cung"],
  "tiem hoa": ["hoa & qua"], "hoa tuoi": ["hoa & qua"], "qua tang": ["hoa & qua"], cuoi: ["cuoi", "nhiep anh"], "su kien": ["cuoi"],
  luat: ["luat", "chuyen gia"], "chup anh": ["nhiep anh", "cuoi"], "nhiep anh": ["nhiep anh"], "nong san": ["nong san", "thuc pham"], "thuc pham": ["nong san"],
  "in an": ["in an"], "quang cao": ["in an"], "don dep": ["dich vu gia dinh"], "giup viec": ["dich vu gia dinh"], "ve sinh": ["dich vu gia dinh"],
  "am nhac": ["am nhac", "giao duc"], "day dan": ["am nhac", "giao duc"], piano: ["am nhac"] };
// Longest alias first, so "spa thú cưng" matches the pet entry before "spa".
const BYLEN = Object.entries(ALIAS).sort((a, b) => b[0].length - a[0].length);
export function pickSamples(catalog, industry, n = 2) {
  const k = fold(industry); const keys = BYLEN.find(([a]) => k.includes(a))?.[1] || [k];
  const ranked = catalog.map((s) => ({ s, rank: (() => { const i = keys.findIndex((x) => fold(s.industry).includes(x)); return i < 0 ? 99 : i; })() }))
    .sort((a, b) => a.rank - b.rank || Number(!!b.s.featured) - Number(!!a.s.featured));
  return ranked.slice(0, n).map((x) => x.s);
}
