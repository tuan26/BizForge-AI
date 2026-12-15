/**
 * Showroom catalog. One entry per concept website. Built to hold hundreds of entries:
 * filters, search and the selector all derive from this data, nothing is hard-coded in components.
 * Only `status: "live"` entries are shown publicly. Every entry is a fictional brand (Concept), never a real client.
 */
export type Level = "starter" | "l1" | "l2" | "l3" | "l4";
export type Sample = {
  slug: string; name: string; industry: string; style: string; level: Level;
  functions: string[]; feel: string[]; summary: string;
  href: string; shots: { desktop: string; mobile: string };
  status: "live" | "draft"; concept: true;
};

export const levels: Record<Level, { name: string; note: string }> = {
  starter: { name: "Starter", note: "Website gọn, ra mắt nhanh" },
  l1: { name: "L1 Premium Design", note: "Thiết kế riêng, chức năng bán hàng/đặt lịch" },
  l2: { name: "L2 Creative Motion", note: "Hiệu ứng chuyển động có chủ đích" },
  l3: { name: "L3 Selective 3D", note: "3D ở những điểm cần thiết" },
  l4: { name: "L4 Immersive 3D", note: "Trải nghiệm 3D toàn trang" },
};

/** Canonical industry list (Diversity Matrix, specs/005-v4/proposal.md §6). Selector shows all of them, even without a live sample yet. */
export const industries = [
  "Mỹ phẩm", "Spa & wellness", "Nhà hàng", "Quán cà phê", "Nha khoa & phòng khám", "Sản xuất & B2B", "Doanh nghiệp Nhật",
  "Nội thất", "Thời trang", "Creator & KOL", "Bất động sản", "Khách sạn & resort", "Kiến trúc", "Giáo dục & ngoại ngữ",
  "Du lịch", "Công nghệ", "Chuyên gia cá nhân",
];
export const feels = ["Sang trọng, tinh tế", "Ấm áp, gần gũi", "Thư thái, tự nhiên", "Chuyên nghiệp, tin cậy", "Táo bạo, nổi bật", "Vui, sáng tạo"];
export const needs = ["Bán sản phẩm online", "Đặt lịch hẹn", "Đặt bàn", "Giới thiệu dịch vụ", "Nhận báo giá", "Song ngữ"];

export const samples: Sample[] = [
  {
    slug: "suong", name: "Sương", industry: "Mỹ phẩm", style: "Luxury Editorial", level: "l1",
    functions: ["Bán sản phẩm online", "Giỏ hàng", "Thành phần & nồng độ"], feel: ["Sang trọng, tinh tế", "Thư thái, tự nhiên"],
    summary: "Cửa hàng ba sản phẩm: chọn dung tích, thêm vào giỏ, xem thành phần rõ ràng.",
    href: "/vi/concepts/suong", shots: { desktop: "/v3/shots/suong-desktop.webp", mobile: "/v3/shots/suong-mobile.webp" }, status: "live", concept: true,
  },
  {
    slug: "lang-spa", name: "Lặng", industry: "Spa & wellness", style: "Organic Premium", level: "l1",
    functions: ["Đặt lịch hẹn", "Bảng liệu trình", "Giới thiệu dịch vụ"], feel: ["Thư thái, tự nhiên", "Ấm áp, gần gũi"],
    summary: "Khách chọn liệu trình và giữ lịch trong ba bước, không cần nhắn tin hỏi giá.",
    href: "/vi/concepts/lang-spa", shots: { desktop: "/v3/shots/spa-desktop.webp", mobile: "/v3/shots/spa-mobile.webp" }, status: "live", concept: true,
  },
  {
    slug: "moc", name: "Mộc", industry: "Nhà hàng", style: "Food Storytelling", level: "l1",
    functions: ["Đặt bàn", "Thực đơn theo mùa", "Giới thiệu dịch vụ"], feel: ["Ấm áp, gần gũi", "Sang trọng, tinh tế"],
    summary: "Thực đơn theo mùa đọc như tạp chí, đặt bàn có tạm tính và số chỗ còn lại.",
    href: "/vi/concepts/moc", shots: { desktop: "/v3/shots/moc-desktop.webp", mobile: "/v3/shots/moc-mobile.webp" }, status: "live", concept: true,
  },
];

export const live = samples.filter((s) => s.status === "live");

/** Score a sample against visitor choices; used by the selector. Industry match dominates, then needs, then feel. */
export function match(s: Sample, q: { industry?: string; feel?: string; need?: string }) {
  let score = 0; const why: string[] = [];
  if (q.industry && s.industry === q.industry) { score += 6; why.push("cùng ngành"); }
  if (q.need && s.functions.includes(q.need)) { score += 3; why.push(`có chức năng ${q.need.toLowerCase()}`); }
  if (q.feel && s.feel.includes(q.feel)) { score += 2; why.push(`cảm giác ${q.feel.toLowerCase()}`); }
  return { score, why };
}
