import type { Metadata } from "next";
import { vDisplay, vBody } from "@/components/v6/site/fonts";
import { V6Header, V6Footer } from "@/components/v6/site/Shell";
import { Calculator } from "@/components/v6/site/Calculator";
import { ContactV5 } from "@/components/v5/ContactV5";
import { getV6, v6Alternates, v6Langs } from "@/i18n/v6";

export async function calculatorV6Metadata(l: string): Promise<Metadata> {
  const t = getV6(l), C = t.pkg.calc;
  return { title: C.metaTitle, description: C.metaDesc, alternates: v6Alternates(l, "/tinh-gia"), openGraph: { title: C.metaTitle, description: C.metaDesc, locale: t.ogLocale, url: `/${l}/v6/tinh-gia` }, robots: { index: false, follow: false } };
}

/** Customer Cost Calculator page (Hybrid Estimation brief §10): calculator, then the quote-request form it pre-fills. */
export async function CalculatorPageV6({ l, fontClass = "" }: { l: string; fontClass?: string }) {
  const t = getV6(l), P = t.pkg, C = P.calc, base = `/${l}/v6`;
  return (
    <div className={`v5 v6 ${vDisplay.variable} ${vBody.variable} ${fontClass} min-h-dvh overflow-x-clip`}>
      <V6Header l={l} base={base} t={{ nav: t.nav, hero: t.hero, locale: t.locale }} langs={v6Langs} />
      <main id="main">
        <section className="mx-auto max-w-[1440px] px-5 pb-20 pt-10 md:px-10 md:pt-14">
          <p className="text-[15px] text-[var(--muted)]"><a href={`${base}#bang-gia`} className="underline underline-offset-4 hover:text-[var(--ink)]">{P.page.crumb}</a> / {C.title}</p>
          <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end">
            <h1 className="h-hero !text-[clamp(2.4rem,5.4vw,5rem)] lg:col-span-7">{C.title}</h1>
            <p className="lede lg:col-span-5">{C.lede}</p>
          </div>
          <div className="mt-12"><Calculator l={l} t={{ pkg: P, levelNames: t.levelNames, showroom: t.showroom }} /></div>
        </section>
        <section id="lien-he" className="border-t border-[var(--ink)]">
          <div className="mx-auto grid max-w-[1440px] scroll-mt-16 gap-12 px-5 py-24 md:px-10 lg:grid-cols-12">
            <h2 className="h-sec lg:col-span-5">{C.steps.send}</h2>
            <div className="lg:col-span-6 lg:col-start-7"><ContactV5 t={t.contact} lang={l} vocab={t.vocab} /></div>
          </div>
        </section>
      </main>
      <V6Footer l={l} base={base} t={{ footer: t.footer, nav: t.nav, hero: t.hero, vocab: t.vocab, levelNames: t.levelNames }} />
    </div>
  );
}
