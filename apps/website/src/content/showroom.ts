/**
 * Showroom catalog API. Data lives in showroom.json (shared with tools/scan). Everything on the homepage
 * (hero reel, selector, filters, detail pages) derives from it, so adding a sample = adding one JSON entry + screenshots.
 * Only `status: "live"` entries are public. No entry may claim to be a client project unless kind === "client".
 */
import data from "./showroom.json";

export type Level = "starter" | "l1" | "l2" | "l3" | "l4";
export type Kind = "concept" | "licensed-template" | "client";
export type Sample = {
  code: string; slug: string; name: string; kind: Kind; industry: string; style: string; level: Level;
  functions: string[]; feel: string[]; summary: string; href: string; shots: { desktop: string; mobile: string };
  palette: string[]; type: string; tech: string[]; status: "live" | "draft"; featured?: boolean; added: string;
  references: string[]; credit?: string;
  /** Audit 17/12: why this level (VI, internal/Console), estimated production hours to adapt for a client, motion depth, real 3D. */
  level_reason?: string; effort_hours?: [number, number]; motion?: "basic" | "creative"; three?: boolean;
  /** Languages the demo site itself is written in (default ["vi"]). The showroom pages around it are VI/EN/JA. */
  langs?: string[];
  /** Position in the V6 hero reel (1 = first). Order alternates loud and calm palettes so no single sample dominates. */
  hero?: number;
  /** Comparison set this sample belongs to (same brand built at several levels), and a short muted preview video (loaded on demand). */
  set?: string; preview?: string;
};

export const samples = data.samples as Sample[];
export const live = samples.filter((s) => s.status === "live");
export const featured = (() => { const f = live.filter((s) => s.featured); return f.length ? f : live; })();
/** V6 hero reel: every sample with a `hero` position, in that order (falls back to `featured`). */
export const heroReel = (() => { const h = live.filter((s) => s.hero).sort((a, b) => a.hero! - b.hero!); return h.length ? h : featured; })();
export const newest = [...live].sort((a, b) => b.added.localeCompare(a.added));
export const byCode = (code: string) => live.find((s) => s.code.toLowerCase() === code.toLowerCase());

export const kinds: Record<Kind, string> = {
  concept: "Concept do BizForge phát triển",
  "licensed-template": "Template có giấy phép, BizForge tuỳ biến",
  client: "Dự án khách hàng",
};
export const levels: Record<Level, { name: string; note: string }> = {
  starter: { name: "Starter", note: "Website gọn, ra mắt nhanh" },
  l1: { name: "L1 Premium Design", note: "Thiết kế riêng, chức năng bán hàng/đặt lịch" },
  l2: { name: "L2 Creative Motion", note: "Hiệu ứng chuyển động có chủ đích" },
  l3: { name: "L3 Selective 3D", note: "3D ở những điểm cần thiết" },
  l4: { name: "L4 Immersive 3D", note: "Trải nghiệm 3D toàn trang" },
};

/** Canonical industry list for the selector: catalog industries first, then the rest of the Diversity Matrix. */
const matrix = ["Mỹ phẩm", "Spa & wellness", "Nhà hàng", "Quán cà phê & đồ uống", "Nha khoa & phòng khám", "Sản xuất & B2B", "Doanh nghiệp Nhật",
  "Nội thất", "Thời trang", "Creator & KOL", "Bất động sản", "Khách sạn & resort", "Kiến trúc", "Giáo dục & ngoại ngữ", "Du lịch", "Công nghệ", "Chuyên gia cá nhân"];
export const industries = [...new Set([...live.map((s) => s.industry), ...matrix])];
export const feels = ["Sang trọng, tinh tế", "Ấm áp, gần gũi", "Thư thái, tự nhiên", "Chuyên nghiệp, tin cậy", "Táo bạo, nổi bật", "Vui, sáng tạo"];
export const needs = [...new Set(["Bán sản phẩm online", "Đặt lịch hẹn", "Đặt bàn", "Giới thiệu dịch vụ", "Nhận báo giá", "Song ngữ", ...live.flatMap((s) => s.functions)])];

export function match(s: Sample, q: { industry?: string; feel?: string; need?: string }) {
  let score = 0; const why: string[] = [];
  if (q.industry && s.industry === q.industry) { score += 6; why.push("cùng ngành"); }
  if (q.need && s.functions.includes(q.need)) { score += 3; why.push(`có chức năng ${q.need.toLowerCase()}`); }
  if (q.feel && s.feel.includes(q.feel)) { score += 2; why.push(`cảm giác ${q.feel.toLowerCase()}`); }
  return { score, why };
}
