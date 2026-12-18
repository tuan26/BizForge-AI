import type { Metadata } from "next";
import { vDisplay, vBody, vAccent } from "@/components/v6/site/fonts";
import { LogoV3 } from "@/components/v3/Logo";
import { v6Langs } from "@/i18n/v6";
import { getAi, aiAlternates, type AiDict } from "@/i18n/ai";
import { live } from "@/content/showroom";
import { site } from "@/config/site";
import { AiHeader } from "./Header";

export type AiPageKey = keyof AiDict["meta"];
const slug: Record<AiPageKey, string> = { home: "home-ai", chatbot: "ai-chatbot", demo: "demo", pricing: "pricing", solutions: "ai-solutions", contact: "contact", about: "about", website: "website" };

/** Preview only: every AI-site page is noindex until the Founder approves a launch. */
export function aiMetadata(l: string, page: AiPageKey): Metadata {
  const t = getAi(l);
  const [title, description] = t.meta[page];
  return {
    title, description, alternates: aiAlternates(l, slug[page]),
    openGraph: { type: "website", siteName: site.brand, title, description, locale: t.ogLocale, url: `/${l}/${slug[page]}` },
    robots: { index: false, follow: false },
  };
}

export const wrap = "mx-auto max-w-[1440px] px-5 md:px-10";
export const grid = `${wrap} grid gap-x-6 lg:grid-cols-12 [&>*]:min-w-0`;
/** Swiss section mark, same as V6: index + name in the left column. */
export const Mark2 = ({ n, t, dark = false }: { n?: string; t: string; dark?: boolean }) => (
  <p className={`idx self-start lg:col-span-3 lg:pt-2 ${dark ? "!text-white/60" : ""}`}>{n && <span className="tabular-nums">({n}) </span>}{t}</p>
);

/** Page frame for the AI site: V6 fonts and tokens, AI header, footer. `fontClass` adds the Japanese font on /ja. */
export function AiFrame({ l, fontClass = "", children }: { l: string; fontClass?: string; children: React.ReactNode }) {
  const t = getAi(l);
  const href = (k: string) => `/${l}/${k}`;
  const col = "text-[15px] text-white/70 transition-colors hover:text-white";
  return (
    <div className={`v5 v6 ${vDisplay.variable} ${vBody.variable} ${vAccent.variable} ${fontClass} min-h-dvh overflow-x-clip`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-[var(--ink)] focus:px-4 focus:py-3 focus:text-white">{t.skip}</a>
      <AiHeader l={l} t={{ nav: t.nav, demo: t.demo }} langs={v6Langs} n={live.length} />
      <main id="main">{children}</main>
      <footer className="bg-[var(--ink)] text-white [--mark-eye:#0E0E0C]">
        <div className={`${wrap} grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-12`}>
          <div className="lg:col-span-4">
            <LogoV3 className="h-8 text-white" tail="#FF5B1F" />
            <p className="h-card mt-6 !text-[20px]">{t.slogan}</p>
            <p className="mt-2 text-[14px] text-white/60">{t.craft}</p>
          </div>
          <div className="lg:col-span-3">
            <p className="idx !text-white/60">{t.footer.product}</p>
            <ul className="mt-4 space-y-2">{t.nav.items.filter(([k]) => k !== "website").map(([k, label]) => <li key={k}><a className={col} href={href(k)}>{label}</a></li>)}</ul>
          </div>
          <div className="lg:col-span-2">
            <p className="idx !text-white/60">{t.footer.web}</p>
            <ul className="mt-4 space-y-2">{t.websiteHub.items.map(([p, label]) => <li key={p}><a className={col} href={`/${l}${p}`}>{label}</a></li>)}</ul>
          </div>
          <div className="lg:col-span-3">
            <p className="idx !text-white/60">{t.footer.company}</p>
            <ul className="mt-4 space-y-2">
              <li><a className={col} href={href("about")}>{t.footer.about}</a></li>
              <li><a className={col} href={href("contact")}>{t.footer.contact}</a></li>
            </ul>
            <p className="mt-6 text-[14px] leading-relaxed text-white/60">{t.footer.legal}</p>
          </div>
        </div>
        <div className={`${wrap} flex flex-wrap justify-between gap-3 border-t border-white/12 py-6 text-[13px] text-white/60`}>
          <p>© BizForge</p><p>{t.footer.preview}</p>
        </div>
      </footer>
    </div>
  );
}
