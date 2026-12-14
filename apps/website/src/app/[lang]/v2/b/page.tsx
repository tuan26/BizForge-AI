import type { CSSProperties } from "react";
import { bricolage, bvp } from "../fonts";
import { Lockup } from "@/components/v2/BrandMark";
import { BrowserFrame, PhoneFrame, ConceptTag } from "@/components/v2/Frames";
import { concepts, conceptViews } from "@/components/v2/Concepts";
import { PriceExplorer } from "@/components/v2/PriceExplorer";
import { ContactFormV2 } from "@/components/v2/ContactFormV2";
import { MobileMenu } from "@/components/v2/MobileMenu";
import { brand, nav, benefits, steps } from "@/components/v2/content";

/**
 * Direction B · Creative Editorial — magazine logic: asymmetric 12-col grid, figure
 * captions, a "spread" of work in the first viewport, one typographic statement.
 */
const wrap = "mx-auto w-full max-w-[1320px] px-[var(--spacing-gutter)]";
const h2 = "text-[clamp(2rem,4.2vw,3.4rem)] font-[650] leading-[1.02] tracking-[-0.035em] [font-variation-settings:'opsz'_96,'wdth'_92]";

function Figure({ n, children, caption, className = "" }: { n: number; children: React.ReactNode; caption: string; className?: string }) {
  return (
    <figure className={className}>
      {children}
      <figcaption className="mt-4 flex gap-3 text-[13px] leading-snug text-muted">
        <span className="tnum shrink-0 whitespace-nowrap font-semibold text-ink">Hình {n}</span><span>{caption}</span>
      </figcaption>
    </figure>
  );
}

export default function DirectionB() {
  const [spa, restaurant, cosmetics] = concepts;
  const S = conceptViews.spa, R = conceptViews.restaurant, C = conceptViews.cosmetics;
  return (
    <div className={`v2 ${bricolage.variable} ${bvp.variable}`} style={{ "--v2-sans": "var(--f-bvp2)", "--v2-display": "var(--f-bricolage)" } as CSSProperties}>
      <header className="sticky top-0 z-40 bg-paper/90 backdrop-blur-md">
        <div className={`${wrap} flex h-[72px] items-center justify-between border-b border-ink`}>
          <a href="#top" aria-label="BizForge, về đầu trang"><Lockup id="c" /></a>
          <nav aria-label="Chính" className="hidden gap-7 text-[15px] md:flex">
            {nav.map((n) => <a key={n.href} href={n.href} className="underline-offset-[6px] hover:underline">{n.label}</a>)}
          </nav>
          <div className="flex items-center gap-2">
            <a href="#lien-he" className="rounded-full bg-accent-ink px-4 py-2 text-[14px] font-medium text-white transition-colors hover:bg-accent-deep">Nhận thiết kế mẫu</a>
            <MobileMenu />
          </div>
        </div>
      </header>

      <main id="top">
        <section className={`${wrap} grid gap-8 pb-12 pt-12 md:grid-cols-12 md:pt-20`}>
          <h1 className="text-[clamp(2.05rem,5.4vw,4.6rem)] font-[700] leading-[1] tracking-[-0.045em] [font-variation-settings:'opsz'_96,'wdth'_88] md:col-span-8">
            {brand.h1Lines.map((l) => <span key={l} className="block">{l}</span>)}
          </h1>
          <div className="self-end md:col-span-4 md:pb-2">
            <p className="text-[17px] leading-relaxed text-ink-2">{brand.lead}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href="#lien-he" className="rounded-full bg-ink px-5 py-3 text-[15px] font-medium text-white transition-colors hover:bg-ink-2">{brand.ctaPrimary}</a>
              <a href="#bang-gia" className="text-[15px] font-medium underline decoration-accent decoration-2 underline-offset-[6px]">{brand.ctaSecondary}</a>
            </div>
          </div>
        </section>

        {/* The spread: work in the first viewport, staggered like a magazine layout */}
        <section aria-label="Mẫu thiết kế" className="border-y border-line bg-cloud/60">
          <div className={`${wrap} grid grid-cols-12 items-start gap-x-6 gap-y-10 py-12 md:py-16`}>
            <Figure n={1} caption={`${cosmetics.name}. Trang sản phẩm kể chuyện thành phần.`} className="col-span-12 md:col-span-7">
              <BrowserFrame url={cosmetics.url}><C.Desktop /></BrowserFrame>
            </Figure>
            <Figure n={2} caption={`${restaurant.name}. Đặt bàn trên điện thoại.`} className="col-span-6 md:col-span-2 md:mt-24">
              <PhoneFrame><R.Mobile /></PhoneFrame>
            </Figure>
            <Figure n={3} caption={`${spa.name}. Chọn giờ trống, giữ chỗ.`} className="col-span-6 md:col-span-3 md:mt-10">
              <PhoneFrame><S.Mobile /></PhoneFrame>
            </Figure>
            <p className="col-span-12 flex flex-wrap items-center gap-3 text-[13px] text-muted"><ConceptTag />Các thương hiệu trong hình là giả định, dùng để minh họa cách BizForge thiết kế cho từng ngành.</p>
          </div>
        </section>

        <section className={`${wrap} py-[var(--spacing-section)]`}>
          <p className="max-w-[22ch] text-[clamp(2rem,4.6vw,3.8rem)] font-[600] leading-[1.04] tracking-[-0.035em] [font-family:var(--font-v2-display)] [font-variation-settings:'opsz'_96,'wdth'_90]">
            Chưa ưng thì chưa trả tiền. <span className="text-muted">Bạn bấm thử bản mẫu trên điện thoại của mình trước.</span>
          </p>
        </section>

        <section id="mau" className="border-t border-ink">
          {[restaurant, spa].map((c, i) => {
            const V = conceptViews[c.id];
            return (
              <article key={c.id} className={`${wrap} grid gap-10 border-b border-line py-16 md:grid-cols-12 md:py-24`}>
                <div className={`md:col-span-4 ${i % 2 ? "md:order-2 md:col-start-9" : ""}`}>
                  <p className="text-[13px] text-muted">{c.industry}</p>
                  <h2 className={`${h2} mt-2`}>{c.name}</h2>
                  <p className="mt-6 text-[16px] leading-relaxed text-ink-2"><strong className="font-semibold text-ink">Bài toán.</strong> {c.problem}</p>
                  <p className="mt-3 text-[16px] leading-relaxed text-ink-2"><strong className="font-semibold text-ink">Thiết kế.</strong> {c.goal}</p>
                  <div className="mt-6"><ConceptTag /></div>
                </div>
                <div className={`md:col-span-8 ${i % 2 ? "md:order-1" : ""}`}><BrowserFrame url={c.url}><V.Desktop /></BrowserFrame></div>
              </article>
            );
          })}
        </section>

        <section id="dich-vu" className={`${wrap} grid gap-12 py-[var(--spacing-section)] md:grid-cols-12`}>
          <h2 className={`${h2} md:col-span-4`}>{brand.intl}</h2>
          <dl className="md:col-span-8">
            {benefits.map((b) => (
              <div key={b.t} className="grid gap-2 border-t border-line py-6 md:grid-cols-[1fr_1.2fr] md:gap-8">
                <dt className="text-[19px] font-[600] leading-snug tracking-[-0.01em] [font-family:var(--font-v2-display)]">{b.t}</dt>
                <dd className="text-[15px] leading-relaxed text-muted">{b.d}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="quy-trinh" className="bg-ink py-[var(--spacing-section)] text-white">
          <div className={`${wrap} grid gap-12 md:grid-cols-12`}>
            <div className="md:col-span-4">
              <h2 className={h2}>Sáu bước, một đầu mối.</h2>
              <p className="mt-4 text-[16px] leading-relaxed text-white/70">Bạn chỉ quyết định sau bước 3, khi đã bấm thử bản mẫu.</p>
            </div>
            <ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2 md:col-span-8 md:grid-cols-3">
              {steps.map((s, i) => (
                <li key={s.t}>
                  <span className={`tnum text-[44px] font-[600] leading-none [font-family:var(--font-v2-display)] ${i === 2 ? "text-accent" : "text-white/35"}`}>{i + 1}</span>
                  <h3 className="mt-3 text-[18px] font-semibold">{s.t}</h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-white/70">{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="bang-gia" className={`${wrap} py-[var(--spacing-section)]`}>
          <div className="grid gap-6 md:grid-cols-12">
            <h2 className={`${h2} md:col-span-6`}>Giá công khai. Chọn cách sở hữu.</h2>
            <p className="self-end text-[16px] leading-relaxed text-muted md:col-span-5 md:col-start-8">Mua rồi để BizForge vận hành, thuê theo tháng, hoặc mua đứt để tự quản. Mức thiết kế chọn riêng.</p>
          </div>
          <div className="mt-12"><PriceExplorer accent="accent" /></div>
        </section>

        <section id="lien-he" className="border-t border-ink">
          <div className={`${wrap} grid gap-12 py-[var(--spacing-section)] md:grid-cols-12`}>
            <div className="md:col-span-5">
              <h2 className={h2}>{brand.sales}</h2>
              <p className="mt-5 text-[17px] leading-relaxed text-ink-2">Gửi tên và cách liên hệ. Chúng tôi xem kênh hiện tại của bạn và đề xuất có nên làm bản mẫu không.</p>
            </div>
            <div className="md:col-span-6 md:col-start-7"><ContactFormV2 tone="accent" /></div>
          </div>
        </section>
      </main>

      <footer className="bg-paper-2">
        <div className={`${wrap} grid gap-6 py-12 text-[14px] text-muted md:grid-cols-12`}>
          <div className="md:col-span-6"><Lockup id="c" /><p className="mt-3">{brand.h1}</p></div>
          <p className="md:col-span-6 md:text-right">{brand.intl}<br />Thông tin pháp lý và liên hệ đang được cập nhật. © BizForge.</p>
        </div>
      </footer>
    </div>
  );
}
