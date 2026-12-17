// Website Discovery without a paid search API: try the few domains a small business would most likely own
// (name → slug → .vn / .com.vn / .com) and accept one only when the page itself matches the business (same phone, or
// most name keywords). A hit is still marked for the Founder to confirm; a miss never means "has no website".
import { fold, nameKey } from "./dedupe.mjs";

const TLDS = [".vn", ".com.vn", ".com"];
const GENERIC = /\b(phong kham|nha khoa|tham my vien|tham my|my pham|thoi trang|noi that|khach san|nha hang|quan an|ca phe|coffee|cafe|salon|spa|tiem|vien|trung tam|cong ty|cua hang|shop|studio|clinic|beauty)\b/g;
/** Up to `max` candidate homepages for a business name. Names in non-Latin scripts are skipped (no reliable slug). */
export function domainCandidates(name, max = 6) {
  const f = fold(name).replace(/[^a-z0-9 ]+/g, " ").trim();
  if (!f || /[^\x00-\x7f]/.test(fold(name).replace(/[^\p{L}\p{N} ]/gu, ""))) return []; // Cyrillic, CJK…: no reliable slug
  const core = f.replace(GENERIC, " ").replace(/\s+/g, "");
  const slugs = [...new Set([core, nameKey(name).replace(/\s+/g, ""), f.replace(/\s+/g, "")])].filter((s) => s.length >= 4 && s.length <= 30);
  const out = [];
  for (const s of slugs) for (const t of TLDS) out.push(`https://${s}${t}`);
  return out.slice(0, max);
}
