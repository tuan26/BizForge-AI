import type { CSSProperties } from "react";
import { geist } from "../fonts";
import { Lockup } from "@/components/v2/BrandMark";
import { BrowserFrame, PhoneFrame, ConceptTag } from "@/components/v2/Frames";
import { concepts, conceptViews } from "@/components/v2/Concepts";
import { PriceExplorer } from "@/components/v2/PriceExplorer";
import { ContactFormV2 } from "@/components/v2/ContactFormV2";
import { MobileMenu } from "@/components/v2/MobileMenu";
import { brand, nav, benefits, steps } from "@/components/v2/content";
import { warranty } from "@/config/policies";

/** Direction A · Minimal Premium — one family, centred calm hero, product as the hero image. */
const wrap = "mx-auto w-full max-w-[1200px] px-[var(--spacing-gutter)]";

export default function DirectionA() {
  const Spa = conceptViews.spa;
  return (
    <div className={`v2 ${geist.variable}`} style={{ "--v2-sans": "var(--f-geist)" } as CSSProperties}>
      <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/85 backdrop-blur-md">
        <div className={`${wrap} flex h-16 items-center justify-between`}>
          <a href="#top" aria-label="BizForge, về đầu trang"><Lockup id="b" /></a>
          <nav aria-label="Chính" className="hidden items-center gap-8 text-[14px] text-ink-2 md:flex">
            {nav.map((n) => <a key={n.href} href={n.href} className="transition-colors hover:text-ink">{n.label}</a>)}
          </nav>
          <div className="flex items-center gap-2">
            <a href="#lien-he" className="rounded-full bg-ink px-4 py-2 text-[14px] font-medium text-white transition-colors hover:bg-ink-2">Nhận thiết kế mẫu</a>
            <MobileMenu />
          </div>
        </div>
      </header>

      <main id="top">
        <section className="overflow-hidden pt-16 md:pt-24">
          <div className={`${wrap} text-center`}>
            <h1 className="mx-auto text-[clamp(2.1rem,5.4vw,4.4rem)] font-semibold leading-[1.06] tracking-[-0.04em]">{brand.h1Lines.map((l) => <span key={l} className="block">{l}</span>)}</h1>
            <p className="mx-auto mt-6 max-w-[52ch] text-[17px] leading-relaxed text-muted md:text-[19px]">{brand.lead}</p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <a href="#lien-he" className="rounded-full bg-ink px-6 py-3.5 text-[15px] font-medium text-white transition-colors hover:bg-ink-2">{brand.ctaPrimary}</a>
              <a href="#bang-gia" className="rounded-full px-6 py-3.5 text-[15px] font-medium text-ink ring-1 ring-line-strong transition-colors hover:bg-paper-2">{brand.ctaSecondary}</a>
            </div>
            <p className="mt-6 inline-flex items-center gap-2 text-[14px] text-ink-2"><i aria-hidden className="size-1.5 rounded-full bg-accent" />{brand.sales}</p>
          </div>

          <div className={`${wrap} v2-rise relative mt-14 md:mt-20`}>
            <BrowserFrame url={concepts[0].url} className="mx-auto w-full md:w-[86%]"><Spa.Desktop /></BrowserFrame>
            <PhoneFrame className="absolute -bottom-8 right-[var(--spacing-gutter)] w-[34%] max-w-[220px] md:right-[2%] md:w-[19%]"><Spa.Mobile /></PhoneFrame>
          </div>
          <p className={`${wrap} mt-16 flex flex-wrap items-center justify-center gap-3 text-center text-[13px] text-muted md:mt-20`}>
            <ConceptTag />Mây Spa là thương hiệu giả định, dùng để minh họa website đặt lịch.
          </p>
        </section>

        <section id="mau" className="overflow-x-clip py-[var(--spacing-section)]">
          <div className={wrap}>
            <h2 className="max-w-[20ch] text-[clamp(1.9rem,3.6vw,2.9rem)] font-semibold leading-[1.1] tracking-[-0.03em]">Mỗi ngành, một cách bán hàng khác nhau.</h2>
            <p className="mt-4 max-w-[56ch] text-[17px] leading-relaxed text-muted">Chúng tôi bắt đầu từ việc khách của bạn cần làm gì trên website, rồi mới đến màu sắc và hiệu ứng.</p>
            <div className="mt-16 space-y-24 md:space-y-32">
              {concepts.slice(1).map((c, i) => {
                const V = conceptViews[c.id];
                return (
                  <article key={c.id} className="grid items-center gap-10 md:grid-cols-12">
                    <div className={`relative md:col-span-8 ${i % 2 ? "md:order-2" : ""}`}>
                      <BrowserFrame url={c.url}><V.Desktop /></BrowserFrame>
                      <PhoneFrame className="absolute -bottom-10 -right-2 w-[26%] md:-right-8 md:w-[22%]"><V.Mobile /></PhoneFrame>
                    </div>
                    <div className="md:col-span-4">
                      <ConceptTag />
                      <h3 className="mt-4 text-2xl font-semibold tracking-[-0.02em]">{c.name}</h3>
                      <p className="mt-1 text-[15px] text-muted">{c.industry}</p>
                      <p className="mt-5 text-[17px] leading-relaxed text-ink-2">{c.goal}</p>
                    </div>
                  </article>
                );
              })}
            </div>
            <p className="mt-24 text-[15px] text-muted">Đang chuẩn bị thêm mẫu cho nội thất và thương hiệu cá nhân (KOL, chuyên gia).</p>
          </div>
        </section>

        <section id="dich-vu" className="border-t border-line py-[var(--spacing-section)]">
          <div className={`${wrap} grid gap-12 md:grid-cols-12`}>
            <div className="md:col-span-4">
              <h2 className="text-[clamp(1.9rem,3.6vw,2.9rem)] font-semibold leading-[1.1] tracking-[-0.03em]">{brand.intl}</h2>
              <p className="mt-4 text-[17px] leading-relaxed text-muted">Website làm nhanh, nhưng mỗi phần đều phục vụ một việc kinh doanh cụ thể.</p>
            </div>
            <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2 md:col-span-8">
              {benefits.map((b) => (
                <li key={b.t} className="border-t border-line pt-5">
                  <h3 className="text-[17px] font-semibold tracking-[-0.01em]">{b.t}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{b.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="quy-trinh" className="bg-paper-2 py-[var(--spacing-section)]">
          <div className={wrap}>
            <h2 className="max-w-[22ch] text-[clamp(1.9rem,3.6vw,2.9rem)] font-semibold leading-[1.1] tracking-[-0.03em]">Từ bản mẫu đến website chạy thật.</h2>
            <ol className="mt-14 grid gap-8 md:grid-cols-6 md:gap-5">
              {steps.map((s, i) => (
                <li key={s.t} className="relative md:pt-10">
                  <span aria-hidden className="absolute left-0 top-[14px] hidden h-px w-full bg-line-strong md:block" />
                  <span className={`relative z-10 grid size-7 place-items-center rounded-full text-[13px] font-semibold tnum md:absolute md:top-0 ${i === 1 ? "bg-accent-ink text-white" : "bg-paper text-ink ring-1 ring-line-strong"}`}>{i + 1}</span>
                  <h3 className="mt-3 text-[16px] font-semibold md:mt-0">{s.t}</h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="bang-gia" className="py-[var(--spacing-section)]">
          <div className={wrap}>
            <h2 className="text-[clamp(1.9rem,3.6vw,2.9rem)] font-semibold leading-[1.1] tracking-[-0.03em]">Giá rõ ràng trước khi bắt đầu.</h2>
            <p className="mt-4 max-w-[56ch] text-[17px] leading-relaxed text-muted">Chọn cách sở hữu phù hợp với dòng tiền của bạn. Mức thiết kế và cách sở hữu chọn độc lập với nhau.</p>
            <div className="mt-12"><PriceExplorer /></div>
            <div className="mt-20 grid gap-8 md:grid-cols-3">
              {warranty.items.slice(0, 3).map((w) => (
                <div key={w.title}><h3 className="text-[16px] font-semibold">{w.title}</h3><p className="mt-1.5 text-[14px] leading-relaxed text-muted">{w.body}</p></div>
              ))}
            </div>
          </div>
        </section>

        <section id="lien-he" className="pb-[var(--spacing-section)]">
          <div className={`${wrap}`}>
            <div className="grid gap-12 rounded-[28px] bg-paper-2 p-[clamp(1.5rem,5vw,4rem)] md:grid-cols-12">
              <div className="md:col-span-5">
                <h2 className="text-[clamp(1.9rem,3.6vw,2.9rem)] font-semibold leading-[1.1] tracking-[-0.03em]">{brand.sales}</h2>
                <p className="mt-4 text-[17px] leading-relaxed text-muted">Gửi tên và cách liên hệ. Với khách phù hợp, BizForge làm bản mẫu chạy thật để bạn bấm thử trước khi quyết định.</p>
              </div>
              <div className="md:col-span-7"><ContactFormV2 /></div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className={`${wrap} flex flex-col gap-6 py-12 text-[14px] text-muted md:flex-row md:items-center md:justify-between`}>
          <div className="flex items-center gap-4"><Lockup id="b" /><span>{brand.intl}</span></div>
          <p>Thông tin pháp lý và liên hệ đang được cập nhật. © BizForge.</p>
        </div>
      </footer>
    </div>
  );
}
