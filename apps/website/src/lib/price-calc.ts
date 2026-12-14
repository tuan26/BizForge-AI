import { formatMoney, pricing, type DesignLevel, type ModelId } from "@/config/pricing";

/** Shared price arithmetic (same rules as V1 PricingTable; config unchanged). */
export function quote(lv: DesignLevel, model: ModelId, years: number, discount: number) {
  const f = 1 - discount;
  const m = (v: number | null) => formatMoney(v) ?? "Liên hệ";
  if (lv.designFee === null && lv.monthlyRent === null && lv.buyout === null) return { main: "Báo giá riêng", unit: "", lines: ["Theo phạm vi dự án"] };
  if (model === "A") {
    const renewal = lv.annualOperation === null ? null : Math.round(lv.annualOperation * f);
    const total = lv.designFee === null || renewal === null ? null : lv.designFee + renewal * (years - 1);
    return { main: m(lv.designFee), unit: "một lần", lines: [`Đã gồm vận hành năm đầu`, `Gia hạn từ năm 2: ${m(renewal)}/năm`, `Tổng ${years} năm: ${m(total)}`] };
  }
  if (model === "B") {
    const rent = lv.monthlyRent === null ? null : Math.round(lv.monthlyRent * f);
    return { main: rent === null ? "Liên hệ" : m(rent), unit: rent === null ? "" : "/ tháng", lines: [`Phí khởi tạo: ${lv.rentSetupFee === 0 ? "miễn phí" : m(lv.rentSetupFee)}`, `Thuê tối thiểu ${pricing.rentMinimumMonths} tháng`] };
  }
  return { main: m(lv.buyout), unit: lv.buyout === null ? "" : "một lần", lines: ["Bàn giao mã nguồn, tự vận hành"] };
}
