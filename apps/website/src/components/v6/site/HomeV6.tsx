import type { Metadata } from "next";
import { vDisplay, vBody, vAccent } from "@/components/v6/site/fonts";
import { V6Header, V6Footer } from "@/components/v6/site/Shell";
import { StageV6 } from "@/components/v6/site/Stage";
import { ConsultV6 } from "@/components/v6/site/Consult";
import { ShowroomV6 } from "@/components/v6/site/Showroom";
import { ProcessV6, ProcessHint, ServicesV6, FaqV6 } from "@/components/v6/site/Sections";
import { PricingV6 } from "@/components/v6/site/Pricing";
import { Curl } from "@/components/v6/site/Curl";
import { ContactV5 } from "@/components/v5/ContactV5";
import { Mark } from "@/components/v3/Logo";
import { live } from "@/content/showroom";
import { pricing } from "@/lib/pricing";
import { LevelGroups } from "@/components/v6/site/LevelGroups";
import { site } from "@/config/site";
import { getV6, v6Alternates, v6Langs } from "@/i18n/v6";
import { fmt } from "@/i18n/v6/util";

// Homepage V6 (Founder decision 2026-12-15: direction C + A, type option C) in VI / EN / JA. Preview only, never indexed. V5 stays for comparison.
export async function homeV6Metadata(l: string): Promise<Metadata> {
  const t = getV6(l);
  return {
    title: t.meta.title, description: t.meta.description, alternates: v6Alternates(l),
    openGraph: { type: "website", siteName: site.brand, title: t.meta.title, description: t.meta.description, locale: t.ogLocale, alternateLocale: v6Langs.filter((x) => x.code !== l).map((x) => getV6(x.code).ogLocale), url: `/${l}/v6` },
    robots: { index: false, follow: false },
  };
}

const wrap = "mx-auto max-w-[1440px] px-5 md:px-10";
const grid = `${wrap} grid gap-x-6 lg:grid-cols-12`;
/** Swiss section mark: index + name in the left column. The only repeated element between sections. */
const Mark2 = ({ n, t, dark = false }: { n: string; t: string; dark?: boolean }) => (
  <p className={`idx self-start lg:col-span-3 lg:pt-2 ${dark ? "!text-white/55" : ""}`}><span className="tabular-nums">({n})</span> {t}</p>
);

/** `fontClass`: extra font variables (the Japanese font, passed only by the /ja route tree so VI/EN never load its CSS). */
export async function HomeV6({ l, fontClass = "", consultTone = "light" }: { l: string; fontClass?: string; consultTone?: "light" | "dark" }) {
  const dark = consultTone === "dark";
  const t = getV6(l), S = t.sec;
  // Structured data: only facts that are true today (no address, phone, ratings or reviews).
  const jsonLd = { "@context": "https://schema.org", "@type": "WebSite", name: site.brand, url: `${site.url}/${l}/v6`, inLanguage: l, description: t.meta.description, publisher: { "@type": "Organization", name: site.brand, slogan: t.hero.kicker } };
  return (
    <div className={`v5 v6 ${vDisplay.variable} ${vBody.variable} ${vAccent.variable} ${fontClass} min-h-dvh overflow-x-clip`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-[var(--ink)] focus:px-4 focus:py-3 focus:text-white">{t.skip}</a>
      <V6Header l={l} t={{ nav: t.nav, hero: t.hero, locale: t.locale }} langs={v6Langs} />
      <main id="main">
        {/* Hero: expressive (swash, squirrel lockup, 3D stage) on a Swiss grid */}
        <section aria-labelledby="hero-title" className="pb-20 pt-12 md:pb-28 md:pt-16">
          <div className={`${grid} gap-y-10 lg:items-end`}>
            <div className="lg:col-span-8">
              <p className="flex items-center gap-2.5 text-[14px] font-medium text-[var(--ink-2)]"><Mark className="size-6" tail="#FF5B1F" />BizForge · {t.hero.kicker}</p>
              <h1 id="hero-title" className="h-hero mt-8">
                <span className="rise"><span>{t.hero.l1}</span></span>
                <span className="rise"><span className="font-[300] text-[var(--ink-2)]">{t.hero.l2a}{l === "ja" ? "" : " "}
                  <span className="relative inline-block whitespace-nowrap font-[520] text-[var(--ink)]">{t.hero.l2b}
                    <svg viewBox="0 0 300 30" preserveAspectRatio="none" aria-hidden className="absolute -bottom-[.06em] left-0 h-[.2em] w-[92%]"><path className="swash" d="M3 20 C 60 4, 130 30, 190 14 S 280 8, 297 20" pathLength={1} fill="none" stroke="#FF5B1F" strokeWidth="5" strokeLinecap="round" /></svg>
                  </span></span></span>
              </h1>
            </div>
            <div className="lg:col-span-4 lg:pb-2">
              <p className="h-sub">{t.hero.sub}</p>
              <p className="lede mt-4 max-w-[38ch]">{fmt(t.hero.lede, { n: live.length })}</p>
              <div className="mt-7 flex flex-wrap gap-2">
                <a href="#tu-van" className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--or)] px-6 text-[15px] font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--or-hover)]">{t.hero.find}<Curl fill="#0E0E0C" className="curl-turn size-3.5" /></a>
                <a href="#lien-he" className="inline-flex min-h-12 items-center rounded-full px-5 text-[15px] font-medium ring-1 ring-[var(--line-2)] transition-colors hover:ring-[var(--ink)]">{t.hero.cta}</a>
              </div>
            </div>
          </div>
          <div className="mt-12 md:mt-16"><StageV6 l={l} t={{ stage: t.stage, vocab: t.vocab, showroom: t.showroom }} /></div>
        </section>

        {/* 01 Consultation */}
        <section id="tu-van" aria-labelledby="tv-title" className={`scroll-mt-16 ${dark ? "cs-dark bg-[var(--ink)] text-white" : "cs-light border-y border-[var(--line)] bg-[var(--paper-2)]"}`}>
          <div className={`${grid} gap-y-6 py-24 md:py-28`}>
            <Mark2 n="01" t={S.consult.mark} dark={dark} />
            <div className="lg:col-span-9">
              <h2 id="tv-title" className="h-sec max-w-[18ch]">{S.consult.title}</h2>
              <p className={`lede mt-5 max-w-[52ch] ${dark ? "!text-white/70" : ""}`}>{S.consult.lede}</p>
            </div>
            <div className="mt-12 lg:col-span-12"><ConsultV6 l={l} t={{ consult: t.consult, vocab: t.vocab, levelNames: t.levelNames, locale: t.locale }} /></div>
          </div>
        </section>

        {/* 02 Showroom: Swiss, the business asset */}
        <section id="showroom" aria-labelledby="sr-title" className="scroll-mt-16 py-24 md:py-28">
          <div className={`${grid} mb-12 gap-y-6 lg:items-end`}>
            <Mark2 n="02" t={S.showroom.mark} />
            <h2 id="sr-title" className="h-sec lg:col-span-6">{S.showroom.title} <span className="font-[300]">{S.showroom.light}</span></h2>
            <div className="flex items-end gap-4 lg:col-span-3 lg:justify-end">
              <span className="num text-[88px] md:text-[112px]" aria-hidden>{String(live.length).padStart(2, "0")}</span>
              <p className="cap max-w-[22ch] pb-2">{S.showroom.cap}</p>
            </div>
          </div>
          <div className={`${wrap} mb-14`}>
            <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2"><h3 className="h-card">{t.pkg.groups.title}</h3><p className="text-[14.5px] text-[var(--muted)]">{t.pkg.groups.lede}</p></div>
            <LevelGroups l={l} t={{ pkg: t.pkg, levelNames: t.levelNames, showroom: t.showroom }} />
          </div>
          <div className={wrap}><ShowroomV6 l={l} t={{ showroom: t.showroom, preview: t.preview, vocab: t.vocab, levelNames: t.levelNames, locale: t.locale, samples: t.samples, pkg: t.pkg, langs: t.langs }} /></div>
        </section>

        {/* 03 Why + services: the one editorial moment (Fraunces italic) */}
        <section id="dich-vu" aria-labelledby="why-title" className="scroll-mt-16 border-t border-[var(--ink)]">
          <div className={`${grid} gap-y-6 py-24 md:py-28`}>
            <Mark2 n="03" t={S.why.mark} />
            <h2 id="why-title" className="h-sec lg:col-span-9">
              <span className="block text-[var(--muted)]">{S.why.a}</span>
              <span className="block"><span className="acc">{S.why.b1}</span>{l === "ja" ? "" : " "}{S.why.b2}</span>
            </h2>
            <p className="lede mt-4 max-w-[54ch] lg:col-span-6 lg:col-start-4">{S.why.lede}</p>
            <div className="mt-14 lg:col-span-9 lg:col-start-4"><ServicesV6 t={t.services} art={t.servicesArt} /></div>
          </div>
        </section>

        {/* 04 Process: compact, the advantage in the middle */}
        <section id="quy-trinh" aria-labelledby="pr-title" className="scroll-mt-16 border-t border-[var(--line)]">
          <div className={`${grid} gap-y-6 pb-20 pt-24 md:pt-28`}>
            <Mark2 n="04" t={S.process.mark} />
            <div className="lg:col-span-9">
              <h2 id="pr-title" className="h-sec">{S.process.title}</h2>
              <p className="lede mt-4 max-w-[52ch]">{S.process.lede}</p>
            </div>
          </div>
          <div className={`${wrap} pb-24 md:pb-28`}><ProcessV6 t={t.process} /><ProcessHint t={t.process} /></div>
        </section>

        {/* 05 Pricing */}
        <section id="bang-gia" aria-labelledby="pg-title" className="scroll-mt-16 border-t border-[var(--ink)]">
          <div className={`${grid} gap-y-6 py-24 md:py-28`}>
            <Mark2 n="05" t={S.pricing.mark} />
            <div className="lg:col-span-9">
              <h2 id="pg-title" className="h-sec max-w-[20ch]">{S.pricing.title} <span className="font-[300]">{S.pricing.light}</span></h2>
              {!pricing.approved && <p role="note" className="mt-5 inline-block rounded-full bg-[var(--or-wash)] px-4 py-2 text-[14px] text-[#8F2C05]">{S.pricing.draft}</p>}
            </div>
            <div className="mt-10 min-w-0 lg:col-span-12"><PricingV6 l={l} t={{ pkg: t.pkg, levelNames: t.levelNames }} /></div>
          </div>
        </section>

        {/* 06 FAQ */}
        <section id="hoi-dap" aria-labelledby="faq-title" className="scroll-mt-16 border-t border-[var(--line)]">
          <div className={`${grid} gap-y-8 py-24 md:py-28`}>
            <div className="lg:col-span-3"><p className="idx">(06) {S.faq.mark}</p><h2 id="faq-title" className="h-sub mt-4 max-w-[14ch]">{S.faq.title}</h2></div>
            <div className="lg:col-span-9"><FaqV6 t={t.faq} /></div>
          </div>
        </section>

        {/* 07 Contact: personal invitation */}
        <section id="lien-he" aria-labelledby="ct-title" className="scroll-mt-16 border-t border-[var(--ink)]">
          <div className={`${grid} gap-y-10 py-24 md:py-28`}>
            <div className="lg:col-span-5">
              <p className="idx">(07) {S.contact.mark}</p>
              <h2 id="ct-title" className="h-sec mt-6">{S.contact.title}</h2>
              <p className="lede mt-5 max-w-[42ch]">{S.contact.lede}</p>
              <ul className="mt-8 space-y-2 border-t border-[var(--line)] pt-5 text-[15px] text-[var(--ink-2)]">
                {S.contact.points.map((x) => <li key={x}>{x}</li>)}
              </ul>
            </div>
            <div className="lg:col-span-6 lg:col-start-7"><ContactV5 t={t.contact} lang={l} vocab={t.vocab} /></div>
          </div>
        </section>
      </main>
      <V6Footer l={l} t={{ footer: t.footer, nav: t.nav, hero: t.hero, vocab: t.vocab, levelNames: t.levelNames }} />
    </div>
  );
}
