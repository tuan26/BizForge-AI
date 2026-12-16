import type { Metadata } from "next";
import { SectionHeading, Faq, HoursTable, ContactBar, LocalBusinessJsonLd, type Hours } from "@/components/kit";
import { KitDemo } from "@/components/kit/KitDemo";

// Internal catalog of the BizForge component kit (noindex via the concepts layout; not in preview/export.mjs).
export const metadata: Metadata = { title: "BizForge kit: khối dựng sẵn" };
const vars = { "--cx-bg": "#FAF8F4", "--cx-ink": "#1B1A17", "--cx-muted": "#5F5A52", "--cx-accent": "#8A3B12", "--cx-line": "rgba(27,26,23,.14)", "--cx-serif": "Georgia, 'Times New Roman', serif", "--cx-sans": "system-ui, sans-serif" } as React.CSSProperties;
const HOURS: Hours = [{ days: [2, 3, 4, 5, 6, 0], open: "10:00", close: "14:00" }, { days: [2, 3, 4, 5, 6, 0], open: "17:00", close: "22:00" }];

export default function Kit() {
  return (
    <div className="cx min-h-dvh pb-24" style={vars}>
      <main className="mx-auto max-w-[1100px] space-y-20 px-5 py-14 md:px-10">
        <SectionHeading as="h1" eyebrow="BizForge kit" title="Khối dựng sẵn cho website khách" lead="Dùng chung cho mẫu concept, bản demo và website thật. Đổi màu, chữ bằng biến --cx-* trên khung bọc. Dữ liệu dưới đây là minh hoạ." />
        <section aria-labelledby="k1" className="space-y-8"><SectionHeading title={<span id="k1">Thực đơn và đặt chỗ</span>} /><KitDemo /></section>
        <section aria-labelledby="k2" className="grid grid-cols-1 gap-12 md:grid-cols-2 [&>*]:min-w-0">
          <div><SectionHeading title={<span id="k2">Giờ mở cửa</span>} /><HoursTable hours={HOURS} className="mt-6" /></div>
          <div><SectionHeading as="h3" title="Câu hỏi thường gặp" /><Faq className="mt-6" items={[{ q: "Có chỗ đậu xe không?", a: "Trả lời theo thông tin thật của khách." }, { q: "Có nhận đặt tiệc không?", a: "Trả lời theo thông tin thật của khách." }]} /></div>
        </section>
        <section aria-labelledby="k3"><SectionHeading title={<span id="k3">Dữ liệu có cấu trúc</span>} lead="LocalBusinessJsonLd ghi tên, địa chỉ, giờ mở cửa, điện thoại dạng schema.org (xem mã nguồn trang). Chỉ dùng dữ liệu thật của khách." /></section>
      </main>
      <ContactBar phone="0000 000 000" mapQuery="Hoàn Kiếm, Hà Nội" />
      <LocalBusinessJsonLd b={{ type: "Restaurant", name: "Tên quán (minh hoạ)", hours: HOURS, address: { city: "Hà Nội" } }} />
    </div>
  );
}
