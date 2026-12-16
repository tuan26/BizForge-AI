import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { vDisplay, vBody } from "@/components/v6/site/fonts";
import { V6Header, V6Footer } from "@/components/v6/site/Shell";
import { Shot } from "@/components/v6/site/Showroom";
import { DetailPreview } from "@/components/v5/DetailPreview";
import { ContactV5 } from "@/components/v5/ContactV5";
import { byCode, live } from "@/content/showroom";
import { getV6, v6Alternates, v6Langs } from "@/i18n/v6";
import { fmt, lower, tr } from "@/i18n/v6/util";

export const sampleV6Params = () => live.map((s) => ({ code: s.code }));
export async function sampleV6Metadata(l: string, code: string): Promise<Metadata> {
  const t = getV6(l); const s = byCode(code);
  if (!s) return { title: "BizForge", robots: { index: false, follow: false } };
  const title = fmt(t.meta.sampleTitle, { code: s.code, name: s.name, industry: lower(t, tr(t, s.industry)) });
  const description = fmt(t.meta.sampleDescription, { summary: t.samples[s.code]?.summary ?? s.summary });
  return { title, description, alternates: v6Alternates(l, `/mau/${s.code}`), openGraph: { title, description, locale: t.ogLocale, url: `/${l}/v6/mau/${s.code}`, images: [s.shots.desktop] }, robots: { index: false, follow: false } };
}

/** V6 sample detail (same content as V5): live preview (iframe of the running concept), facts, palette, related samples, request form. */
export async function SampleV6({ l, code, fontClass = "" }: { l: string; code: string; fontClass?: string }) {
  const t = getV6(l), D = t.detail, L = (x: string) => tr(t, x); const s = byCode(code); if (!s) notFound();
  const demoLangs = (s.langs ?? ["vi"]).map((x) => t.langs[x] ?? x).join(", ");
  const base = `/${l}/v6`;
  const related = live.filter((x) => x.code !== s.code).sort((a, b) => Number(b.industry === s.industry) - Number(a.industry === s.industry) || Number(b.level === s.level) - Number(a.level === s.level)).slice(0, 3);
  const rows: [string, string][] = [[D.rows.code, s.code], [D.rows.kind, t.kinds[s.kind]], [D.rows.industry, L(s.industry)], [D.rows.style, s.style], [D.rows.level, t.levelNames[s.level]], [D.rows.lang, demoLangs], [D.rows.type, s.type], [D.rows.tech, s.tech.join(", ")]];
  return (
    <div className={`v5 v6 ${vDisplay.variable} ${vBody.variable} ${fontClass} min-h-dvh overflow-x-clip`}>
      <V6Header l={l} base={base} t={{ nav: t.nav, hero: t.hero, locale: t.locale }} langs={v6Langs} />
      <main id="main">
        <section className="mx-auto max-w-[1440px] px-5 pb-20 pt-10 md:px-10 md:pt-14">
          <p className="text-[15px] text-[var(--muted)]"><a href={`${base}#showroom`} className="underline underline-offset-4 hover:text-[var(--ink)]">{D.crumb}</a> / <span className="tnum">{s.code}</span></p>
          <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end">
            <h1 className="h-hero !text-[clamp(2.6rem,6vw,5.5rem)] lg:col-span-7">{s.name}</h1>
            <p className="lede lg:col-span-5">{t.samples[s.code]?.summary ?? s.summary}</p>
          </div>
          <div className="mt-12"><DetailPreview s={s} t={t.preview} viewLabel={t.showroom.viewOn} note={fmt(t.preview.demoLang, { x: demoLangs })} /></div>
          <div className="mt-16 grid gap-12 lg:grid-cols-12">
            <dl className="grid grid-cols-2 gap-x-8 gap-y-6 lg:col-span-7">
              {rows.map(([k, v]) => <div key={k} className="border-t border-[var(--line-2)] pt-4"><dt className="text-[14px] text-[var(--muted)]">{k}</dt><dd className="mt-1 text-[16px]">{v}</dd></div>)}
            </dl>
            <div className="lg:col-span-5">
              <p className="text-[14px] text-[var(--muted)]">{D.functions}</p>
              <ul className="mt-3 flex flex-wrap gap-2">{s.functions.map((f) => <li key={f} className="rounded-full px-4 py-2 text-[15px] ring-1 ring-[var(--line-2)]">{L(f)}</li>)}</ul>
              <p className="mt-8 text-[14px] text-[var(--muted)]">{D.palette}</p>
              <div className="mt-3 flex gap-2">{s.palette.map((p) => <span key={p} className="size-10 rounded-full ring-1 ring-black/10" style={{ background: p }} title={p} />)}</div>
              {s.credit && <p className="mt-8 text-[14px] text-[var(--muted)]">{t.samples[s.code]?.credit ?? s.credit}</p>}
            </div>
          </div>
        </section>
        <section className="border-t border-[var(--ink)]">
          <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-10">
            <h2 className="h-sec">{D.related}</h2>
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {related.map((x) => (
                <a key={x.code} href={`${base}/mau/${x.code}`} className="group block">
                  <div className="aspect-[16/10.5] overflow-hidden rounded-[4px] ring-1 ring-black/[.06]"><Shot s={x} eager={false} t={t} /></div>
                  <p className="h-card mt-4">{x.name}</p>
                  <p className="text-[15px] text-[var(--ink-2)]">{L(x.industry)} · {x.style}</p>
                </a>
              ))}
            </div>
          </div>
        </section>
        <section id="lien-he" className="mx-auto grid max-w-[1440px] scroll-mt-16 gap-12 px-5 py-24 md:px-10 lg:grid-cols-12">
          <h2 className="h-sec lg:col-span-5">{fmt(D.want, { name: s.name })} <span className="font-[300]">{D.wantLight}</span></h2>
          <div className="lg:col-span-6 lg:col-start-7"><ContactV5 initial={fmt(t.showroom.similarInterest, { name: s.name })} t={t.contact} lang={l} vocab={t.vocab} /></div>
        </section>
      </main>
      <V6Footer l={l} base={base} t={{ footer: t.footer, nav: t.nav, hero: t.hero, vocab: t.vocab, levelNames: t.levelNames }} />
    </div>
  );
}
