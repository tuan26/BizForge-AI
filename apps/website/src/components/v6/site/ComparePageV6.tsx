import type { Metadata } from "next";
import { vDisplay, vBody } from "@/components/v6/site/fonts";
import { V6Header, V6Footer } from "@/components/v6/site/Shell";
import { ContactV5 } from "@/components/v5/ContactV5";
import { live } from "@/content/showroom";
import { LEVELS, defaultMarket, levelPrice, money } from "@/lib/pricing";
import { getV6, v6Alternates, v6Langs } from "@/i18n/v6";
import { fmt } from "@/i18n/v6/util";
import { PreviewVideo } from "./PreviewVideo";
import { fromLabel } from "./price";

export async function compareV6Metadata(l: string): Promise<Metadata> {
  const C = getV6(l).pkg.cmp;
  return { title: C.metaTitle, description: C.metaDesc, alternates: v6Alternates(l, "/so-sanh"), robots: { index: false, follow: false } };
}

/** Same brand (Ghế Lá), same content, five levels side by side: what changes, and why the price changes. */
export async function ComparePageV6({ l, fontClass = "" }: { l: string; fontClass?: string }) {
  const t = getV6(l), P = t.pkg, C = P.cmp, base = `/${l}/v6`, market = defaultMarket(l);
  const set = LEVELS.map((lv) => live.find((s) => s.set === "ghe-la" && s.level === lv)).filter((s) => !!s);
  const price = (lv: (typeof LEVELS)[number]) => { const p = levelPrice(market, lv); const x = money(market, p.first_year)!; return p.from ? fromLabel(P, x) : x; };
  return (
    <div className={`v5 v6 ${vDisplay.variable} ${vBody.variable} ${fontClass} min-h-dvh overflow-x-clip`}>
      <V6Header l={l} base={base} t={{ nav: t.nav, hero: t.hero, locale: t.locale }} langs={v6Langs} />
      <main id="main">
        <section className="mx-auto max-w-[1440px] px-5 pb-10 pt-10 md:px-10 md:pt-14">
          <p className="text-[15px] text-[var(--muted)]"><a href={base} className="underline underline-offset-4 hover:text-[var(--ink)]">BizForge</a> / <a href={`${base}/mau`} className="underline underline-offset-4 hover:text-[var(--ink)]">{P.showroomPage.title}</a> / {C.title}</p>
          <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end">
            <h1 className="h-hero !text-[clamp(2.6rem,6vw,5.5rem)] lg:col-span-7">{C.title}</h1>
            <p className="lede lg:col-span-5">{C.lede}</p>
          </div>
        </section>

        <section className="mx-auto max-w-[1440px] px-5 md:px-10" aria-label={C.title}>
          <ol className="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-3 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 xl:grid-cols-5">
            {set.map((s, i) => (
              <li key={s.code} className="flex w-[84%] shrink-0 snap-start flex-col rounded-[6px] p-3 ring-1 ring-[var(--line-2)] sm:w-[48%] md:w-auto">
                <div className="aspect-[16/10] overflow-hidden rounded-[3px] bg-[var(--paper-2)]">
                  {s.preview ? <PreviewVideo src={s.preview} poster={s.shots.desktop} alt={s.name} className="h-full w-full object-cover" />
                    : <img src={s.shots.desktop} alt={s.name} loading="lazy" className="h-full w-full object-cover object-top" />}
                </div>
                <p className="idx mt-3"><span className="tabular-nums">{String(i + 1).padStart(2, "0")}</span></p>
                <h2 className="h-card mt-1 !text-[1.1rem]">{t.levelNames[s.level]}</h2>
                <p className="mt-1 text-[14.5px]"><span className="font-medium tabular-nums">{price(s.level)}</span> <span className="text-[var(--muted)]">{P.firstYear}</span></p>
                <p className="mt-3 text-[12.5px] uppercase tracking-[0.08em] text-[var(--muted)]">{C.vsLower}</p>
                <ul className="mb-4 mt-1.5 space-y-1.5 text-[13.5px] leading-snug text-[var(--ink-2)]">
                  {P.levels[s.level].diff.map((d) => <li key={d} className="flex gap-2"><span aria-hidden className="mt-[0.45em] size-1.5 shrink-0 rounded-full bg-[var(--or)]" />{d}</li>)}
                </ul>
                <a href={s.href} target="_blank" rel="noopener" className="mt-auto inline-flex items-center justify-center gap-1.5 rounded-full bg-[var(--ink)] px-4 py-2.5 text-[14px] font-medium text-white hover:opacity-90">{fmt(C.open, { level: s.level === "starter" ? "Starter" : s.level.toUpperCase() })} <span aria-hidden>↗</span></a>
              </li>
            ))}
          </ol>
          <p className="mt-3 text-[13px] text-[var(--muted)]">{C.video}</p>
        </section>

        <section className="mx-auto max-w-[1440px] px-5 py-20 md:px-10">
          <h2 className="h-sec">{C.matrix}</h2>
          <div className="mt-8 overflow-x-auto" tabIndex={0} role="region" aria-label={C.matrix}>
            <table className="w-full min-w-[880px] border-collapse text-left text-[14.5px]">
              <thead><tr className="border-b border-[var(--ink)]"><th scope="col" className="w-[16%] py-3 pr-4 font-medium text-[var(--muted)]" />{LEVELS.map((lv) => <th key={lv} scope="col" className="py-3 pr-4 font-medium">{t.levelNames[lv]}</th>)}</tr></thead>
              <tbody>{C.rows.map((r) => (
                <tr key={r[0]} className="border-b border-[var(--line-2)] align-top"><th scope="row" className="py-3 pr-4 font-medium">{r[0]}</th>{r.slice(1).map((c, i) => <td key={i} className="py-3 pr-4 text-[var(--ink-2)]">{c}</td>)}</tr>))}
              </tbody>
            </table>
          </div>
          <div className="mt-14 grid gap-6 lg:grid-cols-12">
            <h2 className="h-sub lg:col-span-4">{C.whyTitle}</h2>
            <div className="lg:col-span-7 lg:col-start-6"><p className="lede !text-[17px]">{C.why}</p><p className="mt-5 text-[13.5px] text-[var(--muted)]">{C.note}</p>
              <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">{LEVELS.map((lv) => <a key={lv} href={`${base}/goi/${lv}`} className="underline decoration-[var(--or)] decoration-2 underline-offset-4 hover:decoration-[var(--ink)]">{t.levelNames[lv]}</a>)}</p></div>
          </div>
        </section>

        <section id="lien-he" className="border-t border-[var(--ink)]">
          <div className="mx-auto grid max-w-[1440px] scroll-mt-16 gap-12 px-5 py-24 md:px-10 lg:grid-cols-12">
            <h2 className="h-sec lg:col-span-5">{t.sec.contact.title}</h2>
            <div className="lg:col-span-6 lg:col-start-7"><ContactV5 t={t.contact} lang={l} vocab={t.vocab} /></div>
          </div>
        </section>
      </main>
      <V6Footer l={l} base={base} t={{ footer: t.footer, nav: t.nav, hero: t.hero, vocab: t.vocab, levelNames: t.levelNames }} />
    </div>
  );
}
