import type { CSSProperties } from "react";
import { mona } from "../fonts";
import { Lockup } from "@/components/v2/BrandMark";
import { ConceptStage } from "@/components/v2/ConceptStage";
import { BeforeAfter } from "@/components/v2/BeforeAfter";
import { PriceExplorer } from "@/components/v2/PriceExplorer";
import { ContactFormV2 } from "@/components/v2/ContactFormV2";
import { MobileMenu } from "@/components/v2/MobileMenu";
import { brand, nav, benefits, steps } from "@/components/v2/content";

/**
 * Direction C · Interactive Studio — the page is a workbench: the visitor operates the
 * product (switch concepts, drag before/after) instead of reading claims about it.
 */
const wrap = "mx-auto w-full max-w-[1240px] px-[var(--spacing-gutter)]";
const h2 = "text-[clamp(1.9rem,3.8vw,3rem)] font-[640] leading-[1.06] tracking-[-0.03em] [font-variation-settings:'wdth'_112]";

export default function DirectionC() {
  return (
    <div className={`v2 ${mona.variable}`} style={{ "--v2-sans": "var(--f-mona)" } as CSSProperties}>
      <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/85 backdrop-blur-md">
        <div className={`${wrap} flex h-16 items-center justify-between`}>
          <a href="#top" aria-label="BizForge, về đầu trang"><Lockup id="a" /></a>
          <nav aria-label="Chính" className="hidden gap-8 text-[14px] text-ink-2 md:flex">
            {nav.map((n) => <a key={n.href} href={n.href} className="transition-colors hover:text-ink">{n.label}</a>)}
          </nav>
          <div className="flex items-center gap-2">
            <a href="#lien-he" className="rounded-[var(--radius-control)] bg-ink px-4 py-2 text-[14px] font-medium text-white transition-colors hover:bg-ink-2">Nhận thiết kế mẫu</a>
            <MobileMenu />
          </div>
        </div>
      </header>

      <main id="top">
        <section className={`${wrap} pt-12 md:pt-16`}>
          <div className="grid gap-8 md:grid-cols-12 md:items-end">
            <h1 className="text-[clamp(2.3rem,5.2vw,4.2rem)] font-[680] leading-[1.02] tracking-[-0.035em] [font-variation-settings:'wdth'_118] md:col-span-7">
              {brand.h1Lines.map((l) => <span key={l} className="block">{l}</span>)}
            </h1>
            <div className="md:col-span-5">
              <p className="text-[17px] leading-relaxed text-ink-2">{brand.lead}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#lien-he" className="rounded-[var(--radius-control)] bg-ink px-5 py-3 text-[15px] font-medium text-white transition-colors hover:bg-ink-2">{brand.ctaPrimary}</a>
                <a href="#bang-gia" className="rounded-[var(--radius-control)] px-5 py-3 text-[15px] font-medium ring-1 ring-line-strong transition-colors hover:bg-paper-2">{brand.ctaSecondary}</a>
              </div>
            </div>
          </div>
          <div className="mt-12 rounded-[28px] bg-paper-2 p-4 ring-1 ring-line md:mt-14 md:p-8">
            <p className="mb-5 text-[15px] font-medium text-ink"><span className="mr-2 inline-block size-2 rounded-full bg-accent align-middle" aria-hidden />{brand.sales} <span className="font-normal text-muted">Bấm để đổi ngành.</span></p>
            <ConceptStage />
          </div>
        </section>

        <section id="mau" className={`${wrap} py-[var(--spacing-section)]`}>
          <div className="mx-auto max-w-[40rem] text-center">
            <h2 className={h2}>Kéo để thấy khác biệt.</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-muted">Cùng một spa. Bên trái là kiểu website nhiều nơi đang dùng; bên phải là bản mẫu có giờ trống và nút giữ chỗ ngay màn hình đầu.</p>
          </div>
          <div className="mt-12"><BeforeAfter /></div>
        </section>

        <section id="dich-vu" className="border-y border-line bg-paper-2 py-[var(--spacing-section)]">
          <div className={wrap}>
            <h2 className={`${h2} max-w-[18ch]`}>{brand.intl}</h2>
            <div className="mt-12 grid gap-px overflow-hidden rounded-[20px] bg-line ring-1 ring-line sm:grid-cols-2 lg:grid-cols-3">
              {benefits.map((b) => (
                <div key={b.t} className="bg-paper p-7">
                  <h3 className="text-[18px] font-semibold leading-snug tracking-[-0.01em]">{b.t}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{b.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="quy-trinh" className={`${wrap} py-[var(--spacing-section)]`}>
          <h2 className={h2}>Quy trình</h2>
          <ol className="mt-10 grid gap-3 md:grid-cols-6">
            {steps.map((s, i) => (
              <li key={s.t} className={`rounded-[16px] p-5 ring-1 ${i < 3 ? "bg-accent-wash ring-accent/25" : "bg-paper ring-line"}`}>
                <span className="tnum text-[13px] font-semibold text-accent-ink">Bước {i + 1}</span>
                <h3 className="mt-2 text-[16px] font-semibold">{s.t}</h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted-strong">{s.d}</p>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-[14px] text-muted">Ba bước đầu (nền cam nhạt) bạn chưa phải trả phí.</p>
        </section>

        <section id="bang-gia" className="border-t border-line py-[var(--spacing-section)]">
          <div className={wrap}>
            <h2 className={h2}>Bảng giá</h2>
            <p className="mt-4 max-w-[56ch] text-[17px] leading-relaxed text-muted">Chọn cách sở hữu và thời hạn, giá cập nhật ngay.</p>
            <div className="mt-10"><PriceExplorer /></div>
          </div>
        </section>

        <section id="lien-he" className="pb-[var(--spacing-section)]">
          <div className={`${wrap}`}>
            <div className="grid gap-10 rounded-[28px] p-[clamp(1.5rem,5vw,4rem)] ring-1 ring-line md:grid-cols-12">
              <div className="md:col-span-5">
                <h2 className={h2}>Bản mẫu cho chính bạn.</h2>
                <p className="mt-4 text-[17px] leading-relaxed text-muted">Gửi kênh hiện tại của bạn. Nếu phù hợp, bạn nhận bản mẫu để bấm thử trên điện thoại.</p>
              </div>
              <div className="md:col-span-7"><ContactFormV2 /></div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className={`${wrap} flex flex-col gap-4 py-10 text-[14px] text-muted md:flex-row md:items-center md:justify-between`}>
          <div className="flex items-center gap-4"><Lockup id="a" /><span>{brand.intl}</span></div>
          <p>Thông tin pháp lý và liên hệ đang được cập nhật. © BizForge.</p>
        </div>
      </footer>
    </div>
  );
}
