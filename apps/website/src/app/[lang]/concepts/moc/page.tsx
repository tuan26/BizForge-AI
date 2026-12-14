import type { Metadata } from "next";
import { lang } from "next/root-params";
import { mocSerif, mocSans } from "../fonts";
import { Photo } from "@/components/concepts/Photo";
import { Reveal } from "@/components/concepts/Reveal";
import { SmoothScroll } from "@/components/concepts/SmoothScroll";
import { ConceptBadge } from "@/components/concepts/ConceptBadge";
import { TastingMenu } from "@/components/concepts/moc/TastingMenu";
import { Reservation } from "@/components/concepts/moc/Reservation";

export const metadata: Metadata = { title: "Mộc: Vietnamese Tasting Room (concept by BizForge)" };

const vars = {
  "--cx-bg": "#F5F0E7", "--cx-ink": "#1C1512", "--cx-muted": "#6E6259", "--cx-accent": "#7A1A14",
  "--cx-celadon": "#5E7A66", "--cx-line": "rgba(28,21,18,.15)", "--cx-serif": "var(--f-moc-serif)", "--cx-sans": "var(--f-moc-sans)",
} as React.CSSProperties;
const label = "text-[11px] font-medium uppercase tracking-[0.18em] [font-stretch:85%]";

export default async function Moc() {
  const l = await lang();
  return (
    <div className={`cx ${mocSerif.variable} ${mocSans.variable} min-h-dvh`} style={vars}>
      <SmoothScroll />
      <header className="border-b border-[var(--cx-line)]">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-4 md:px-10">
          <a href="#" className="serif text-[26px] italic leading-none">Mộc</a>
          <nav className={`hidden gap-8 md:flex ${label}`} aria-label="Điều hướng">
            <a href="#thuc-don" className="hover:text-[var(--cx-accent)]">Thực đơn</a>
            <a href="#gao" className="hover:text-[var(--cx-accent)]">Câu chuyện</a>
            <a href="#dat-ban" className="hover:text-[var(--cx-accent)]">Đặt bàn</a>
          </nav>
          <a href="#dat-ban" className={`bg-[var(--cx-accent)] px-4 py-2.5 text-white ${label}`}>Đặt bàn</a>
        </div>
      </header>

      <main>
        {/* Editorial hero: menu-card column + tall photograph */}
        <section className="mx-auto grid max-w-[1440px] md:grid-cols-12">
          <div className="flex flex-col justify-between gap-12 px-5 pb-10 pt-12 md:col-span-5 md:border-r md:border-[var(--cx-line)] md:px-10 md:pb-12 md:pt-16">
            <Reveal>
              <p className={`${label} text-[var(--cx-muted)]`}>Phòng nếm Việt · Sài Gòn · 24 chỗ</p>
              <h1 className="serif mt-6 text-[clamp(2.6rem,5.4vw,4.75rem)] font-normal leading-[1.02] tracking-[-0.015em] [font-stretch:92%]">
                Chín món.<br />Một mùa.<br /><em className="text-[var(--cx-accent)]">Một bát cơm</em> làm trọn.
              </h1>
            </Reveal>
            <Reveal delay={0.12}>
              <dl className="grid grid-cols-3 border-t border-[var(--cx-line)] pt-5">
                {[["Thực đơn", "9 món"], ["Thời lượng", "2 giờ"], ["Mỗi tối", "2 lượt"]].map(([k, v]) => (
                  <div key={k}><dt className={`${label} text-[var(--cx-muted)]`}>{k}</dt><dd className="serif mt-1.5 text-[22px]">{v}</dd></div>
                ))}
              </dl>
            </Reveal>
          </div>
          <div className="relative md:col-span-7">
            <Photo name="res-hero" priority alt="Bát cơm gạo mới trong bát men ngọc, chén trà và chén nước chấm trên khay sơn mài đỏ son" sizes="(min-width: 768px) 58vw, 100vw"
                   className="h-[56vh] min-h-[320px] w-full object-cover object-[35%_50%] md:h-[calc(100dvh-65px)] md:max-h-[860px]" />
            <p className={`absolute bottom-4 right-4 bg-[var(--cx-bg)]/90 px-3 py-2 ${label}`}>Mùa đông · thực đơn số 04</p>
          </div>
        </section>

        <TastingMenu />

        <section id="gao" className="relative">
          <Photo name="res-bowl" alt="Cận cảnh hạt gạo mới nấu trong bát men ngọc" sizes="100vw" className="h-[70vh] min-h-[360px] w-full object-cover" />
          <div className="mx-auto -mt-28 max-w-[1440px] px-5 md:-mt-40 md:px-10">
            <Reveal className="relative max-w-2xl bg-[var(--cx-bg)] p-7 md:p-12">
              <p className={`${label} text-[var(--cx-celadon)]`}>Món thứ chín</p>
              <p className="serif mt-5 text-[clamp(1.5rem,2.6vw,2.25rem)] leading-[1.25]">
                “Bữa nếm nào cũng kết thúc bằng cơm. Gạo mỗi mùa một khác, nên chúng tôi đổi nồi, đổi lửa, đổi cả cách vo.”
              </p>
              <p className="mt-6 text-[14px] text-[var(--cx-muted)]">Bếp trưởng (nhân vật minh hoạ)</p>
            </Reveal>
          </div>
        </section>

        <Reservation />
      </main>

      <footer className="border-t border-[var(--cx-line)] bg-[var(--cx-ink)] text-[var(--cx-bg)]">
        <div className="mx-auto grid max-w-[1440px] gap-8 px-5 py-14 md:grid-cols-12 md:px-10">
          <p className="serif text-[56px] italic leading-none md:col-span-5">Mộc</p>
          <p className="text-[14px] leading-relaxed opacity-75 md:col-span-4">Thứ Ba đến Chủ Nhật · Lượt 18:00 và 20:30</p>
          <p className="text-[13px] leading-relaxed opacity-60 md:col-span-3">Website concept do BizForge thiết kế. “Mộc” là nhà hàng hư cấu: món ăn, hình ảnh và giá chỉ để minh hoạ.</p>
        </div>
      </footer>
      <ConceptBadge lang={l} />
    </div>
  );
}
