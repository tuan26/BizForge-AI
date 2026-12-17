import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { vDisplay, vBody } from "@/components/v6/site/fonts";
import { V6Header, V6Footer } from "@/components/v6/site/Shell";
import { Shot } from "@/components/v6/site/Showroom";
import { LevelGroups } from "@/components/v6/site/LevelGroups";
import { byLevel, scopeValue } from "@/components/v6/site/price";
import { QuoteBox } from "@/components/v6/site/QuoteBox";
import { ContactV5 } from "@/components/v5/ContactV5";
import { LEVELS, pricing, type LevelId } from "@/lib/pricing";
import { getV6, v6Alternates, v6Langs } from "@/i18n/v6";
import { fmt, tr } from "@/i18n/v6/util";

const isLevel = (x: string): x is LevelId => (LEVELS as string[]).includes(x);
export const packageV6Params = () => LEVELS.map((level) => ({ level }));
export async function packageV6Metadata(l: string, level: string): Promise<Metadata> {
  const t = getV6(l); if (!isLevel(level)) return { title: "BizForge", robots: { index: false, follow: false } };
  const name = t.levelNames[level];
  const title = fmt(t.pkg.page.metaTitle, { name }), description = fmt(t.pkg.page.metaDesc, { name, tag: t.pkg.levels[level].tag });
  return { title, description, alternates: v6Alternates(l, `/goi/${level}`), openGraph: { title, description, locale: t.ogLocale, url: `/${l}/v6/goi/${level}` }, robots: { index: false, follow: false } };
}

/** Package detail (brief §10–11, §13, §17): who it suits, prices by model and term, scope, not included, real samples of this level. */
export async function PackageV6({ l, level, fontClass = "" }: { l: string; level: string; fontClass?: string }) {
  if (!isLevel(level)) notFound();
  const t = getV6(l), P = t.pkg, base = `/${l}/v6`, name = t.levelNames[level];
  const samples = byLevel(level);
  const loc = pricing.markets[l === "ja" ? "jp" : l === "en" ? "intl" : "vn"].locale;
  return (
    <div className={`v5 v6 ${vDisplay.variable} ${vBody.variable} ${fontClass} min-h-dvh overflow-x-clip`}>
      <V6Header l={l} base={base} t={{ nav: t.nav, hero: t.hero, locale: t.locale }} langs={v6Langs} />
      <main id="main">
        <section className="mx-auto max-w-[1440px] px-5 pb-16 pt-10 md:px-10 md:pt-14">
          <p className="text-[15px] text-[var(--muted)]"><a href={`${base}#bang-gia`} className="underline underline-offset-4 hover:text-[var(--ink)]">{P.page.crumb}</a> / {name}</p>
          <div className="mt-6 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h1 className="h-hero !text-[clamp(2.4rem,5.4vw,5rem)]">{fmt(P.page.title, { name })}</h1>
              <p className="lede mt-5 max-w-[46ch]">{P.levels[level].tag}</p>
              <p className="mt-4 text-[15.5px]"><span className="text-[var(--muted)]">{P.fitsLabel} </span>{P.levels[level].fits}</p>
              {level === "l4" && <p role="note" className="mt-5 rounded-[6px] bg-[var(--or-wash)] p-4 text-[14.5px] text-[#8F2C05]">{P.page.l4note}</p>}
              <h2 className="h-sub mt-12">{P.page.scope}</h2>
              <dl className="mt-4 grid gap-x-8 sm:grid-cols-2">
                {(Object.keys(P.scope) as (keyof typeof P.scope)[]).map((k) => (
                  <div key={k} className="flex justify-between gap-4 border-t border-[var(--line-2)] py-3 text-[15px]"><dt className="text-[var(--muted)]">{P.scope[k]}</dt><dd className="text-right">{scopeValue(P, level, k, loc)}</dd></div>
                ))}
              </dl>
              <p className="mt-4 text-[13.5px] text-[var(--muted)]">{P.fair}</p>
              <h2 className="h-card mt-10">{P.notIncluded.title}</h2>
              <ul className="mt-3 flex flex-wrap gap-2">{pricing.not_included.map((x) => <li key={x} className="rounded-full px-3 py-1.5 text-[14px] ring-1 ring-[var(--line-2)]">{P.notIncluded.items[x] ?? x}</li>)}</ul>
              <p className="mt-6 text-[13.5px] text-[var(--ink-2)]">{P.demo}</p>
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <h2 className="sr-only">{P.page.prices}</h2>
              <div className="lg:sticky lg:top-24"><QuoteBox l={l} t={{ pkg: P, levelNames: t.levelNames }} level={level} /></div>
            </div>
          </div>
        </section>
        <section className="border-t border-[var(--ink)]">
          <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="h-sec">{P.page.samples}</h2>
              {samples.length > 0 && <a href={`${base}/mau?level=${level}`} className="min-h-11 py-2 text-[15px] font-medium underline decoration-[var(--or)] decoration-2 underline-offset-4">{fmt(P.btn.all, { n: samples.length })}</a>}
            </div>
            {samples.length === 0 ? <p className="mt-6 max-w-[60ch] text-[16px] text-[var(--ink-2)]">{P.page.noSamples}</p> : (
              <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
                {samples.slice(0, 8).map((x) => (
                  <a key={x.code} href={`${base}/mau/${x.code}`} className="group block">
                    <div className="aspect-[16/10.5] overflow-hidden rounded-[4px] ring-1 ring-black/[.06]"><Shot s={x} eager={false} t={t} /></div>
                    <p className="h-card mt-3 !text-[1.05rem]">{x.name}</p>
                    <p className="text-[14px] text-[var(--ink-2)]">{tr(t, x.industry)} · {x.style}</p>
                  </a>
                ))}
              </div>
            )}
            <h2 className="h-sub mt-20">{P.page.others}</h2>
            <div className="mt-6"><LevelGroups l={l} t={{ pkg: P, levelNames: t.levelNames, showroom: t.showroom }} current={level} compact /></div>
          </div>
        </section>
        <section id="lien-he" className="border-t border-[var(--ink)]">
          <div className="mx-auto grid max-w-[1440px] scroll-mt-16 gap-12 px-5 py-24 md:px-10 lg:grid-cols-12">
            <h2 className="h-sec lg:col-span-5">{fmt(P.page.want, { name })}</h2>
            <div className="lg:col-span-6 lg:col-start-7"><ContactV5 initial={fmt(P.interest, { level: name, model: P.models.A.t, term: "" })} t={t.contact} lang={l} vocab={t.vocab} /></div>
          </div>
        </section>
      </main>
      <V6Footer l={l} base={base} t={{ footer: t.footer, nav: t.nav, hero: t.hero, vocab: t.vocab, levelNames: t.levelNames }} />
    </div>
  );
}
