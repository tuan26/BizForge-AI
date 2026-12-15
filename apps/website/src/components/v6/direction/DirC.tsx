import { HeroStage } from "@/components/v5/HeroStage";
import { LogoV3, Mark } from "@/components/v3/Logo";
import { Peek } from "@/components/lab/Peek";
import { TAIL } from "@/components/v3/logo-paths";
import { copy, count } from "./Common";

/**
 * Direction C · Expressive BizForge: the squirrel's tail becomes the graphic system (curl motif, underline swash,
 * loader, icon frame, rotating stamp). One motif, used in a few places, never as a cartoon.
 */
const wrap = "mx-auto max-w-[1480px] px-5 md:px-10";

/** The tail alone, cropped to its bounding box, as a reusable graphic. */
export function Curl({ className = "", fill = "#FF5B1F" }: { className?: string; fill?: string }) {
  return <svg viewBox="3 2 32 34" aria-hidden className={className}><path d={TAIL} fill={fill} /></svg>;
}
function Stamp() {
  return (
    <div className="relative hidden size-32 shrink-0 sm:block md:size-40" aria-hidden>
      <svg viewBox="0 0 160 160" className="v6-spin absolute inset-0 size-full">
        <defs><path id="v6c-ring" d="M80 80m-62 0a62 62 0 1 1 124 0a62 62 0 1 1-124 0" /></defs>
        <text className="fill-current text-[13.5px] font-semibold uppercase tracking-[0.22em]" style={{ fontFamily: "var(--f-brico)" }}><textPath href="#v6c-ring">Build Fast · Grow Smart · BizForge ·</textPath></text>
      </svg>
      <Mark className="absolute left-1/2 top-1/2 size-14 -translate-x-1/2 -translate-y-1/2 md:size-16" tail="#FF5B1F" />
    </div>
  );
}
const icons = [
  // ask: speech bubble whose tail is the curl
  <svg key="a" viewBox="0 0 48 48" className="size-12" aria-hidden><path d="M8 10h32a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4H22" className="fill-none stroke-current" strokeWidth="2.5" /><g transform="translate(4 22) scale(.55)"><path d={TAIL} fill="#FF5B1F" /></g></svg>,
  // try: phone with the curl as a tap
  <svg key="b" viewBox="0 0 48 48" className="size-12" aria-hidden><rect x="13" y="5" width="22" height="38" rx="5" className="fill-none stroke-current" strokeWidth="2.5" /><g transform="translate(15 16) scale(.5)"><path d={TAIL} fill="#FF5B1F" /></g></svg>,
  // one job: arrow rising out of the curl
  <svg key="c" viewBox="0 0 48 48" className="size-12" aria-hidden><g transform="translate(2 18) scale(.7)"><path d={TAIL} fill="#FF5B1F" /></g><path d="M26 30 40 10m0 0h-9m9 0v9" className="fill-none stroke-current" strokeWidth="2.5" /></svg>,
];

export function DirC({ l }: { l: string }) {
  return (
    <div className="v6t" data-o="c">
      <header className={`${wrap} flex h-16 items-center justify-between`}>
        <a href={`/${l}/v6/direction/c`} aria-label="BizForge"><LogoV3 className="h-8" tail="#FF5B1F" /></a>
        <nav aria-label="Chính" className="t-btn flex gap-6 !font-medium"><a href="#c-showroom" className="hidden sm:inline">Showroom</a><a href="#c-cach-lam">Cách làm</a><a href="#c-lien-he" className="group inline-flex items-center gap-1.5">Trò chuyện<Curl className="size-4 transition-transform duration-500 ease-[var(--ease-out)] group-hover:rotate-[200deg]" /></a></nav>
      </header>
      <main>

      <section aria-labelledby="c-h1" className="relative overflow-x-clip pt-10 md:pt-16">
        <Curl className="pointer-events-none absolute -right-[3vw] top-[1vw] w-[34vw] max-w-[520px] opacity-[.1]" fill="#FF5B1F" />
        <div className={`${wrap} relative grid gap-8 lg:grid-cols-12 lg:items-end`}>
          <h1 id="c-h1" className="t-hero lg:col-span-9 lg:!text-[clamp(3rem,8.6vw,124px)]">
            {copy.h1a}{" "}
            <span className="relative inline-block whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 96, "wdth" 75', fontWeight: 700 }}>
              trước khi
              <svg viewBox="0 0 300 30" preserveAspectRatio="none" aria-hidden className="absolute -bottom-[.12em] left-0 h-[.22em] w-full"><path className="v6-draw" d="M3 20 C 60 4, 130 30, 190 14 S 280 8, 297 20" pathLength={1} fill="none" stroke="#FF5B1F" strokeWidth="6" strokeLinecap="round" /></svg>
            </span>{" "}
            bạn quyết định.
          </h1>
          <div className="flex items-end justify-between gap-6 lg:col-span-3 lg:flex-col lg:items-start">
            <p className="t-body text-[var(--ink-2)]">{copy.lede}</p>
            <Stamp />
          </div>
        </div>
        <div id="c-showroom" className="relative mt-10">
          <div className={`${wrap} flex items-end justify-between`}>
            <p role="status" className="t-cap inline-flex items-center gap-2 rounded-full bg-[var(--paper-2)] px-3 py-2 text-[var(--ink-2)]"><Curl className="v6-spin-fast size-4" />Đang xếp {count} mẫu cho bạn xem</p>
            <span className="translate-y-3" title="Chú sóc nhìn theo con trỏ"><Peek className="size-16 md:size-20" /></span>
          </div>
          <HeroStage l={l} />
        </div>
      </section>

      <section id="c-cach-lam" aria-labelledby="c-p" className="mt-10 bg-[var(--ink)] text-white [--mark-eye:#0E0E0C]">
        <div className={`${wrap} py-20 md:py-28`}>
          <h2 id="c-p" className="t-sec max-w-[22ch]">{copy.p1} <span className="text-[var(--or)]">{copy.p2}</span></h2>
          <ul className="mt-16 grid gap-px overflow-hidden rounded-[20px] bg-white/12 md:grid-cols-3">
            {copy.principles.map(([t, d], i) => (
              <li key={t} className="group bg-[var(--ink)] p-7 transition-colors duration-300 hover:bg-[#1A1A17] md:p-9">
                <span className="block text-white transition-transform duration-500 ease-[var(--ease-out)] group-hover:-rotate-6">{icons[i]}</span>
                <p className="t-sub mt-8 !text-[24px]">{t}</p>
                <p className="t-body mt-4 text-white/70">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      </main>
      <footer id="c-lien-he" className="overflow-hidden bg-[var(--ink)] text-white [--mark-eye:#0E0E0C]">
        <div className={`${wrap} border-t border-white/12 pt-20`}>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <p className="t-hero !text-[clamp(2.4rem,6vw,88px)] lg:col-span-8">Hãy kể cho chúng tôi về <span className="text-[var(--or)]">doanh nghiệp của bạn.</span></p>
            <div className="lg:col-span-4">
              <p className="t-body text-white/70">{copy.contactSub}</p>
              <a href={`/${l}/v5#lien-he`} className="t-btn group mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--or)] px-6 text-[var(--ink)]">Bắt đầu trò chuyện<Curl fill="#0E0E0C" className="size-4 transition-transform duration-500 ease-[var(--ease-out)] group-hover:rotate-[200deg]" /></a>
            </div>
          </div>
          <LogoV3 className="mt-24 h-auto w-full" tail="#FF5B1F" />
          <p className="t-cap flex flex-wrap justify-between gap-3 py-6 text-white/60"><span>Build Fast. Grow Smart.</span><span>Mẫu trên trang là Concept, không phải khách hàng thật.</span></p>
        </div>
      </footer>
    </div>
  );
}
