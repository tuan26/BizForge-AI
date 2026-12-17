import type { Metadata } from "next";
import { vDisplay, vBody } from "@/components/v6/site/fonts";
import { V6Header, V6Footer } from "@/components/v6/site/Shell";
import { ShowroomV6 } from "@/components/v6/site/Showroom";
import { LevelGroups } from "@/components/v6/site/LevelGroups";
import { ContactV5 } from "@/components/v5/ContactV5";
import { live } from "@/content/showroom";
import { site } from "@/config/site";
import { getV6, v6Alternates, v6Langs } from "@/i18n/v6";
import { fmt } from "@/i18n/v6/util";

export async function showroomV6Metadata(l: string): Promise<Metadata> {
  const t = getV6(l), P = t.pkg.showroomPage;
  const title = fmt(P.metaTitle, { n: live.length }), description = fmt(P.metaDesc, { n: live.length });
  return { title, description, alternates: v6Alternates(l, "/mau"), openGraph: { title, description, locale: t.ogLocale, url: `/${l}/v6/mau` }, robots: { index: false, follow: false } };
}

/** Dedicated showroom (brief §13–14): level groups on top, filters synced to the URL (?level=l1&industry=…), request form below. */
export async function ShowroomPageV6({ l, fontClass = "" }: { l: string; fontClass?: string }) {
  const t = getV6(l), P = t.pkg, base = `/${l}/v6`;
  // Structured data: the catalog as an ItemList (names and URLs only; no prices, they are not approved).
  const jsonLd = { "@context": "https://schema.org", "@type": "ItemList", name: fmt(P.showroomPage.metaTitle, { n: live.length }), numberOfItems: live.length,
    itemListElement: live.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: `${s.code} ${s.name}`, url: `${site.url}${base}/mau/${s.code}` })) };
  return (
    <div className={`v5 v6 ${vDisplay.variable} ${vBody.variable} ${fontClass} min-h-dvh overflow-x-clip`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <V6Header l={l} base={base} t={{ nav: t.nav, hero: t.hero, locale: t.locale }} langs={v6Langs} />
      <main id="main">
        <section className="mx-auto max-w-[1440px] px-5 pb-10 pt-10 md:px-10 md:pt-14">
          <p className="text-[15px] text-[var(--muted)]"><a href={base} className="underline underline-offset-4 hover:text-[var(--ink)]">BizForge</a> / {P.showroomPage.title}</p>
          <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end">
            <h1 className="h-hero !text-[clamp(2.6rem,6vw,5.5rem)] lg:col-span-7">{P.showroomPage.title}</h1>
            <p className="lede lg:col-span-5">{fmt(P.showroomPage.lede, { n: live.length })}</p>
          </div>
          <div className="mt-10">
            <p className="mb-3 text-[14.5px] text-[var(--muted)]">{P.groups.lede}</p>
            <LevelGroups l={l} t={{ pkg: P, levelNames: t.levelNames, showroom: t.showroom }} compact />
          </div>
        </section>
        <section className="mx-auto max-w-[1440px] px-5 pb-24 md:px-10" aria-label={P.showroomPage.title}>
          <ShowroomV6 l={l} sync t={{ showroom: t.showroom, preview: t.preview, vocab: t.vocab, levelNames: t.levelNames, locale: t.locale, samples: t.samples, pkg: P, langs: t.langs }} />
          <p className="mt-10 max-w-[70ch] text-[13.5px] text-[var(--muted)]">{P.demo} {P.draft}</p>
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
