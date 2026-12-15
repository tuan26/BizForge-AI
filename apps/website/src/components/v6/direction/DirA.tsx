import { HeroStage } from "@/components/v5/HeroStage";
import { LogoV3 } from "@/components/v3/Logo";
import { copy, count } from "./Common";

/** Direction A · Swiss Creative Studio: visible 12-col grid, medium weights at large sizes, deliberate offsets, orange only as a signal. */
const grid = "mx-auto grid max-w-[1480px] grid-cols-4 gap-x-5 px-5 md:grid-cols-12 md:px-10";
const lines = { backgroundImage: "repeating-linear-gradient(to right, transparent 0, transparent calc((100% - 11*20px)/12), rgba(14,14,12,.06) calc((100% - 11*20px)/12), rgba(14,14,12,.06) calc((100% - 11*20px)/12 + 1px), transparent calc((100% - 11*20px)/12 + 1px), transparent calc((100% - 11*20px)/12 + 20px))" };

export function DirA({ l }: { l: string }) {
  return (
    <div className="v6t" data-o="b" style={{ ["--hero-w" as string]: 500, ["--sec-w" as string]: 400, ["--hero-track" as string]: "-0.045em" }}>
      <header className={`${grid} t-cap items-baseline border-b border-[var(--ink)] py-4`}>
        <a href={`/${l}/v6/direction/a`} aria-label="BizForge" className="col-span-2 md:col-span-3"><LogoV3 className="h-6" tail="#FF5B1F" /></a>
        <span className="hidden text-[var(--muted)] md:col-span-3 md:block">Studio website cho doanh nghiệp nhỏ</span>
        <nav aria-label="Chính" className="col-span-2 flex justify-end gap-5 whitespace-nowrap md:col-span-6"><a href="#a-showroom" className="hidden md:inline">Showroom</a><a href="#a-nguyen-tac" className="hidden md:inline">Nguyên tắc</a><a href="#a-lien-he" className="text-[var(--or-ink)]">Liên hệ ●</a></nav>
      </header>
      <main>

      <section aria-labelledby="a-h1" className="relative">
        <div aria-hidden className="pointer-events-none absolute inset-0 mx-auto hidden max-w-[1480px] px-10 md:block"><div className="h-full" style={lines} /></div>
        <div className={`${grid} relative pb-14 pt-16 md:pt-24`}>
          <p className="t-cap col-span-4 mb-10 text-[var(--muted)] md:col-span-2 md:mb-0 md:pt-4">(01)<br />Showroom<br />{count} mẫu Concept</p>
          <h1 id="a-h1" className="t-hero col-span-4 md:col-span-10 md:!text-[clamp(3rem,8.4vw,120px)]">{copy.h1a}<br /><span className="md:pl-[calc(100%/10*2)]">{copy.h1b}</span></h1>
          <p className="t-body col-span-4 mt-10 text-[var(--ink-2)] md:col-span-4 md:col-start-7 md:mt-14">{copy.lede}</p>
          <div className="col-span-4 mt-6 flex items-start gap-2 md:col-span-2 md:col-start-11 md:mt-14 md:flex-col">
            <a href="#a-lien-he" className="t-btn inline-flex min-h-12 items-center bg-[var(--ink)] px-5 text-white transition-colors hover:bg-[var(--or-ink)]">Kể về doanh nghiệp →</a>
            <a href={`/${l}/v5#showroom`} className="t-btn inline-flex min-h-12 items-center underline decoration-1 underline-offset-4">Xem showroom</a>
          </div>
        </div>
        <div id="a-showroom" className="relative border-t border-[var(--line-2)]">
          <p className={`${grid} t-cap py-3 text-[var(--muted)]`}><span className="col-span-2">Fig. 01</span><span className="col-span-2 md:col-span-6">Kéo, bấm mũi tên hoặc chọn ngành để xem mẫu</span></p>
          <HeroStage l={l} />
        </div>
      </section>

      <section id="a-nguyen-tac" aria-labelledby="a-p" className="border-t border-[var(--ink)]">
        <div className={`${grid} py-20 md:py-28`}>
          <p className="t-cap col-span-4 text-[var(--muted)] md:col-span-2">(02)<br />Nguyên tắc</p>
          <h2 id="a-p" className="t-sec col-span-4 mt-6 md:col-span-10 md:mt-0">{copy.p1}<br /><span className="block md:pl-[calc(100%/10*3)]">{copy.p2.replace("mục tiêu.", "")}<span className="text-[var(--or-ink)]">mục tiêu.</span></span></h2>
        </div>
        <ol className="border-t border-[var(--line-2)]">
          {copy.principles.map(([t, d], i) => (
            <li key={t} className="border-b border-[var(--line-2)]">
              <div className={`${grid} items-baseline py-8`}>
                <span className="t-num col-span-1 text-[40px] text-[var(--muted)] md:col-span-2 md:text-[56px]">{String(i + 1).padStart(2, "0")}</span>
                <p className="t-sub col-span-3 md:col-span-5">{t}</p>
                <p className="t-body col-span-4 mt-3 text-[var(--ink-2)] md:col-span-4 md:col-start-9 md:mt-0">{d}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      </main>
      <footer id="a-lien-he" className="bg-[var(--ink)] text-white [--mark-eye:#0E0E0C]">
        <div className={`${grid} pt-20`}>
          <p className="t-cap col-span-4 text-white/60 md:col-span-2">(03)<br />Liên hệ</p>
          <p className="t-sec col-span-4 mt-6 md:col-span-7 md:mt-0">{copy.contact}</p>
          <p className="t-body col-span-4 mt-6 text-white/70 md:col-span-3 md:mt-0">{copy.contactSub}</p>
        </div>
        <div className={`${grid} t-cap mt-20 border-t border-white/15 py-5 text-white/60`}>
          <a className="col-span-2 hover:text-white" href={`/${l}/v5#showroom`}>Showroom</a>
          <a className="col-span-2 hover:text-white" href={`/${l}/v5#bang-gia`}>Bảng giá</a>
          <span className="col-span-4 md:col-span-6 md:col-start-7 md:text-right">Mẫu trên trang là Concept, không phải khách hàng thật.</span>
        </div>
        <div className="mx-auto max-w-[1480px] px-5 pb-8 md:px-10"><LogoV3 className="h-auto w-full" tail="#FF5B1F" /></div>
      </footer>
    </div>
  );
}
