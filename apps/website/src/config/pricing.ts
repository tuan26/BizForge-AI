/**
 * LEGACY: V1–V5 archive pages and the V6 type lab only. The current price config is src/content/pricing.json (src/lib/pricing).
 * Pricing & service configuration (Constitution VI — never hard-code prices in components).
 * `approved: false` → UI shows a "draft / pending approval" notice.
 * Numbers are in `currency`; `null` = "Liên hệ" (contact for quote).
 * Proposed figures (2026-12-10, pending approval) from: docs/research/pricing-and-warranty-research.md
 */
export type LevelId = "starter" | "l1" | "l2" | "l3" | "l4";
export type ModelId = "A" | "B" | "C";

export interface DesignLevel {
  id: LevelId;
  code: string;
  name: string;
  summary: string;
  bestFor: string;
  includes: string[];
  pages: string;
  delivery: string;
  /** Model A: one-time design fee (year-1 operation included separately below) */
  designFee: number | null;
  /** Model A: annual operation fee from year 2 (year 1 included) */
  annualOperation: number | null;
  /** Model B: monthly rent */
  monthlyRent: number | null;
  /** Model B: setup fee */
  rentSetupFee: number | null;
  /** Model C: buyout price */
  buyout: number | null;
}

export interface Duration {
  id: "1y" | "2y" | "3y" | "5y";
  years: number;
  /** discount applied to operation/rent fees only, never to design fee */
  discount: number;
}

export interface Pricing {
  approved: boolean;
  currency: "VND" | "JPY";
  levels: DesignLevel[];
  durations: Duration[];
  rentMinimumMonths: number | null;
}

export const pricing: Pricing = {
  approved: false,
  currency: "VND",
  rentMinimumMonths: 12,
  durations: [
    { id: "1y", years: 1, discount: 0 },
    { id: "2y", years: 2, discount: 0.05 },
    { id: "3y", years: 3, discount: 0.1 },
    { id: "5y", years: 5, discount: 0.15 },
  ],
  levels: [
    {
      id: "starter",
      code: "Starter",
      name: "Khởi đầu",
      summary: "Website gọn, chỉn chu để có mặt chuyên nghiệp trên Google.",
      bestFor: "Cá nhân, cửa hàng nhỏ, chuyên gia mới bắt đầu",
      includes: ["Bố cục theo bộ khung BizForge", "Responsive", "SEO kỹ thuật cơ bản", "Form liên hệ, nút Zalo"],
      pages: "1–3 trang",
      delivery: "3–5 ngày",
      designFee: 9900000,
      annualOperation: 3600000,
      monthlyRent: 490000,
      rentSetupFee: 0,
      buyout: 19900000,
    },
    {
      id: "l1",
      code: "L1",
      name: "Premium Design",
      summary: "Art direction riêng, typography cao cấp, bố cục có chủ đích.",
      bestFor: "Spa, nhà hàng, thương hiệu cá nhân, chuyên gia",
      includes: ["Brand DNA & hướng thiết kế riêng", "4–6 trang", "CMS chỉnh nội dung", "SEO/AEO/GEO technical foundation"],
      pages: "4–6 trang",
      delivery: "7–10 ngày",
      designFee: 29000000,
      annualOperation: 7200000,
      monthlyRent: 1600000,
      rentSetupFee: 3000000,
      buyout: 49000000,
    },
    {
      id: "l2",
      code: "L2",
      name: "Creative Motion",
      summary: "Chuyển động kể chuyện thương hiệu, micro-interaction tinh tế.",
      bestFor: "Thương hiệu mỹ phẩm, nội thất, creator, KOL",
      includes: ["Mọi thứ của L1", "Scroll storytelling, hiệu ứng có mục đích", "Đặt lịch / form nâng cao", "Tối ưu hiệu năng trên mobile"],
      pages: "6–10 trang",
      delivery: "10–15 ngày",
      designFee: 59000000,
      annualOperation: 12000000,
      monthlyRent: 2900000,
      rentSetupFee: 6000000,
      buyout: 89000000,
    },
    {
      id: "l3",
      code: "L3",
      name: "Selective 3D",
      summary: "3D có chọn lọc cho sản phẩm hoặc không gian, có phương án dự phòng.",
      bestFor: "Mỹ phẩm, nội thất, sản xuất, sản phẩm cao cấp",
      includes: ["Mọi thứ của L2", "1–2 trải nghiệm 3D (sản phẩm/showroom)", "Ảnh tĩnh thay thế cho máy yếu", "Ngân sách hiệu năng riêng"],
      pages: "6–12 trang",
      delivery: "15–25 ngày",
      designFee: 119000000,
      annualOperation: 18000000,
      monthlyRent: 5500000,
      rentSetupFee: 12000000,
      buyout: 169000000,
    },
    {
      id: "l4",
      code: "L4",
      name: "Immersive 3D",
      summary: "Trải nghiệm nhập vai toàn trang cho chiến dịch và thương hiệu lớn.",
      bestFor: "Ra mắt sản phẩm, chiến dịch, thương hiệu cao cấp",
      includes: ["Thiết kế theo dự án", "WebGL/3D toàn trang", "Kiểm thử thiết bị mở rộng"],
      pages: "Theo dự án",
      delivery: "Theo dự án",
      designFee: null,
      annualOperation: null,
      monthlyRent: null,
      rentSetupFee: null,
      buyout: null,
    },
  ],
};

export function formatMoney(value: number | null, currency: Pricing["currency"] = pricing.currency) {
  if (value === null) return null;
  return new Intl.NumberFormat(currency === "VND" ? "vi-VN" : "ja-JP", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}
