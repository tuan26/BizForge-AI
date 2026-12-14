import type { CSSProperties } from "react";
import { lang } from "next/root-params";
import { bricolage, bvp } from "../v2/fonts";
import { LogoV3, Mark } from "@/components/v3/Logo";
import { HeroStage } from "@/components/v3/HeroStage";
import { ScrollShot } from "@/components/v3/ScrollShot";
import { portfolio } from "@/components/v3/portfolio";
import { PriceExplorer } from "@/components/v2/PriceExplorer";
import { ContactFormV2 } from "@/components/v2/ContactFormV2";
import { MobileMenu } from "@/components/v2/MobileMenu";
import { Reveal } from "@/components/concepts/Reveal";
import { brand, nav, benefits, steps } from "@/components/v2/content";

const fonts = { "--font-v2": "var(--f-bvp2)", "--font-v2-display": "var(--f-bricolage)" } as CSSProperties;
const eyebrow = "text-[13px] font-medium text-accent-ink";
const h2 = "text-[clamp(2rem,3.6vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.03em] [font-variation-settings:'wdth'_92]";

export default async function HomeV3() {
  const l = await lang();
  return (
    <div className={`v2 ${bricolage.variable} ${bvp.variable} min-h-dvh overflow-x-clip font-[family-name:var(--font-v2)]`} style={fonts}>
      <header className="sticky top-0 z-40 border-b border-line/70 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-6 px-5 py-3 md:px-8">
          <a href={`/${l}/v3`} className="text-ink"><LogoV3 className="h-9" /></a>
          <nav className="hidden items-center gap-8 text-[14px] text-ink-2 md:flex" aria-label="Chính">
            {nav.map((n) => <a key={n.href} href={n.href} className="hover:text-ink">{n.label}</a>)}
          </nav>
          <div className="flex items-center gap-2">
            <a href="#lien-he" className="hidden rounded-full bg-accent-ink px-4 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-accent-deep sm:inline-block">Nhận thiết kế mẫu</a>
            <MobileMenu />
          </div>
        </div>
      </header>

      <main>
        {/* Hero: approved wording left, the real product (running concept sites) right */}
        <section className="mx-auto grid max-w-[1360px] items-center gap-14 px-5 pb-24 pt-12 md:px-8 lg:grid-cols-12 lg:gap-10 lg:pb-32 lg:pt-20">
          <div className="lg:col-span-5">
            <p className={eyebrow}>Studio thiết kế website · Việt Nam</p>
            <h1 className="mt-5 text-[clamp(2.4rem,4.2vw,3.9rem)] font-semibold leading-[1.02] tracking-[-0.022em] [font-variation-settings:'wdth'_96]">
              <span className="block">{brand.h1Lines[0]}</span>
              <span className="block">Kinh doanh <span className="relative whitespace-nowrap">bứt phá.<svg viewBox="0 0 200 12" className="absolute -bottom-1.5 left-0 w-full" aria-hidden><path d="M2 9C50 3 120 2 198 6" stroke="#F97316" strokeWidth="4" fill="none" strokeLinecap="round" /></svg></span></span>
            </h1>
            <p className="mt-7 max-w-[34rem] text-[17px] leading-relaxed text-ink-2">{brand.lead}</p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a href="#lien-he" className="rounded-full bg-accent-ink px-6 py-3.5 text-[15px] font-medium text-white transition-[background,transform] hover:-translate-y-0.5 hover:bg-accent-deep">{brand.ctaPrimary}</a>
              <a href="#bang-gia" className="rounded-full px-5 py-3.5 text-[15px] font-medium text-ink ring-1 ring-line-strong hover:bg-paper-2">{brand.ctaSecondary}</a>
            </div>
            <p className="mt-8 flex items-start gap-3 border-t border-line pt-6 text-[14px] text-muted-strong">
              <Mark className="mt-0.5 size-6 shrink-0 text-ink" />
              <span><strong className="font-semibold text-ink">{brand.sales}</strong> Bấm thử bản mẫu chạy thật trên điện thoại của bạn, ưng rồi mới trả tiền.</span>
            </p>
          </div>
          <div className="lg:col-span-7"><HeroStage lang={l} /></div>
        </section>

        {/* Portfolio */}
        <section id="mau" className="border-t border-line bg-paper-2/60">
          <div className="mx-auto max-w-[1360px] px-5 py-24 md:px-8 md:py-32">
            <Reveal className="grid gap-6 md:grid-cols-12">
              <div className="md:col-span-7"><p className={eyebrow}>Mẫu thiết kế</p><h2 className={`mt-4 ${h2}`}>Ba thương hiệu hư cấu.<br />Ba website chạy thật.</h2></div>
              <p className="self-end text-[16px] leading-relaxed text-ink-2 md:col-span-5">Chúng tôi tự dựng thương hiệu, chụp sản phẩm bằng 3D và lập trình từng website, để bạn đánh giá năng lực bằng sản phẩm thật, không bằng lời hứa.</p>
            </Reveal>
            <div className="mt-16 space-y-24 md:space-y-32">
              {portfolio.map((c, i) => (
                <article key={c.id} className="grid items-center gap-10 lg:grid-cols-12">
                  <Reveal className={`lg:col-span-8 ${i % 2 ? "lg:order-2" : ""}`}>
                    <ScrollShot src={`/v3/shots/${c.id}-full.webp`} alt={`Toàn trang website concept ${c.brand}`} href={`/${l}/concepts/${c.slug}`} />
                  </Reveal>
                  <Reveal delay={0.1} className={`lg:col-span-4 ${i % 2 ? "lg:order-1" : ""}`}>
                    <p className="text-[13px] text-muted"><span className="tnum">0{i + 1}</span> · {c.field} · Concept</p>
                    <h3 className="mt-3 text-[clamp(2.2rem,3.4vw,3rem)] font-semibold tracking-[-0.03em]">{c.brand}</h3>
                    <p className="mt-4 text-[16px] leading-relaxed text-ink-2">{c.pitch}</p>
                    <ul className="mt-6 space-y-2.5 text-[15px]">
                      {c.features.map((f) => <li key={f} className="flex gap-3"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />{f}</li>)}
                    </ul>
                    <dl className="mt-7 grid grid-cols-2 gap-4 border-t border-line pt-5 text-[13px]">
                      <div><dt className="text-muted">Kiểu chữ</dt><dd className="mt-1 text-ink">{c.type}</dd></div>
                      <div><dt className="text-muted">Bảng màu</dt><dd className="mt-1.5 flex gap-1.5">{c.palette.map((p) => <span key={p} className="size-5 rounded-full ring-1 ring-black/10" style={{ background: p }} title={p} />)}</dd></div>
                    </dl>
                    <a href={`/${l}/concepts/${c.slug}`} className="mt-8 inline-flex items-center gap-2 rounded-full px-5 py-3 text-[14px] font-medium ring-1 ring-ink transition-colors hover:bg-ink hover:text-white">Trải nghiệm bản chạy thật ↗</a>
                  </Reveal>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits: editorial list, not cards */}
        <section id="dich-vu" className="mx-auto max-w-[1360px] px-5 py-24 md:px-8 md:py-32">
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-4"><p className={eyebrow}>Bạn nhận được gì</p><h2 className={`mt-4 ${h2}`}>Một website làm việc thay bạn.</h2></Reveal>
            <ol className="grid gap-x-12 sm:grid-cols-2 lg:col-span-8">
              {benefits.map((b, i) => (
                <Reveal as="li" key={b.t} delay={(i % 2) * 0.06} className="border-t border-line py-7">
                  <span className="tnum text-[13px] font-medium text-accent-ink">0{i + 1}</span>
                  <h3 className="mt-3 text-[20px] font-semibold leading-snug tracking-[-0.015em]">{b.t}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{b.d}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* Process: A's simple timeline */}
        <section id="quy-trinh" className="border-y border-line">
          <div className="mx-auto max-w-[1360px] px-5 py-24 md:px-8 md:py-28">
            <Reveal><p className={eyebrow}>Quy trình</p><h2 className={`mt-4 max-w-3xl ${h2}`}>Sáu bước, và bạn chỉ trả tiền sau bước thứ ba.</h2></Reveal>
            <ol className="relative mt-14 grid gap-8 md:grid-cols-6 md:gap-5">
              <span className="absolute left-[11px] top-3 h-[calc(100%-24px)] w-px bg-line-strong md:left-0 md:top-[11px] md:h-px md:w-full" aria-hidden />
              {steps.map((s, i) => {
                const key = i === 2;
                return (
                  <Reveal as="li" key={s.t} delay={i * 0.05} className="relative pl-10 md:pl-0">
                    <span className={`tnum absolute left-0 top-0 grid size-6 place-items-center rounded-full text-[11px] font-semibold md:static ${key ? "bg-accent text-white" : "bg-white text-ink ring-1 ring-line-strong"}`}>{i + 1}</span>
                    <h3 className="text-[17px] font-semibold md:mt-5">{s.t}</h3>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-ink-2">{s.d}</p>
                    {key && <p className="mt-3 inline-block rounded-full bg-accent-wash px-2.5 py-1 text-[12px] font-medium text-accent-deep">Chưa ưng, chưa trả tiền</p>}
                  </Reveal>
                );
              })}
            </ol>
          </div>
        </section>

        <section id="bang-gia" className="mx-auto max-w-[1360px] px-5 py-24 md:px-8 md:py-32">
          <Reveal><p className={eyebrow}>Bảng giá</p><h2 className={`mt-4 max-w-3xl ${h2}`}>Chọn quy mô, xem giá ngay.</h2></Reveal>
          <div className="mt-12"><PriceExplorer accent="accent" /></div>
        </section>

        <section id="lien-he" className="border-t border-line bg-paper-2/60">
          <div className="mx-auto grid max-w-[1360px] gap-12 px-5 py-24 md:grid-cols-12 md:px-8 md:py-32">
            <div className="md:col-span-5">
              <p className={eyebrow}>Liên hệ</p>
              <h2 className={`mt-4 ${h2}`}>{brand.ctaPrimary}</h2>
              <p className="mt-5 text-[17px] leading-relaxed text-ink-2">{brand.sales} Để lại vài dòng về doanh nghiệp của bạn, BizForge sẽ phản hồi để hẹn buổi trao đổi.</p>
            </div>
            <div className="md:col-span-6 md:col-start-7"><ContactFormV2 tone="accent" /></div>
          </div>
        </section>
      </main>

      <footer className="mx-auto max-w-[1360px] px-5 py-12 md:px-8">
        <div className="flex flex-col justify-between gap-8 border-t border-line pt-10 md:flex-row md:items-end">
          <div><LogoV3 className="h-9 text-ink" /><p className="mt-4 text-[15px] font-medium tracking-[-0.01em]">{brand.intl}</p></div>
          <p className="max-w-md text-[13px] leading-relaxed text-muted md:text-right">Lặng, Mộc và Sương là thương hiệu hư cấu do BizForge thiết kế để minh hoạ năng lực; không phải khách hàng thật. Ảnh được dựng 3D bởi BizForge.</p>
        </div>
      </footer>
    </div>
  );
}
