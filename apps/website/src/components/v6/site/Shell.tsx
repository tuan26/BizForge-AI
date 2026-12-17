"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { LogoV3 } from "@/components/v3/Logo";
import { live } from "@/content/showroom";
import { LEVELS } from "@/lib/pricing";
import { tr, type V6Dict } from "@/i18n/v6/util";
import { Curl } from "./Curl";

export type Lang = { code: string; short: string; name: string };
type HeaderT = Pick<V6Dict, "nav" | "hero" | "locale">;

/** Language switch: same page in another language, keeping the filters (?query) and the section (#hash). No IP redirects. */
export function LangSwitch({ langs, current, label, big = false }: { langs: Lang[]; current: string; label: string; big?: boolean }) {
  const path = usePathname() ?? `/${current}/v6`;
  const to = (code: string) => path.replace(/^\/(vi|en|ja)(?=\/|$)/, `/${code}`);
  return (
    <nav aria-label={label} className={`flex items-center ${big ? "gap-2" : "gap-0.5"}`}>
      {langs.map((x) => (
        <a key={x.code} href={to(x.code)} hrefLang={x.code} lang={x.code} aria-current={x.code === current ? "true" : undefined}
          onClick={(e) => { if (location.hash || location.search) { e.preventDefault(); location.href = to(x.code) + location.search + location.hash; } }}
          className={big
            ? `min-h-11 rounded-full px-4 py-2.5 text-[15px] ${x.code === current ? "bg-[var(--ink)] text-white" : "ring-1 ring-[var(--line-2)]"}`
            : `grid min-h-11 min-w-9 place-items-center rounded-full px-1.5 text-[13.5px] font-medium tracking-[.02em] ${x.code === current ? "text-[var(--ink)] underline decoration-[var(--or)] decoration-2 underline-offset-[6px]" : "text-[var(--muted)] hover:text-[var(--ink)]"}`}>
          {big ? x.name : <><span aria-hidden>{x.short}</span><span className="sr-only">{x.name}</span></>}
        </a>
      ))}
    </nav>
  );
}

/** Swiss header: hairline, text nav, one orange action. `base` = homepage path (detail pages link back). */
export function V6Header({ l, base = "", t, langs }: { l: string; base?: string; t: HeaderT; langs: Lang[] }) {
  const nav = t.nav.items;
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  // Escape / close button return focus to the menu button; nav links let the anchor jump take focus.
  const close = () => { setOpen(false); requestAnimationFrame(() => trigger.current?.focus()); };
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") return close();
      if (e.key !== "Tab") return; // keep Tab inside the full-screen menu
      const f = [...document.querySelectorAll<HTMLElement>("#v6-menu a, #v6-menu button")];
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    };
    addEventListener("keydown", k); document.documentElement.style.overflow = "hidden";
    return () => { removeEventListener("keydown", k); document.documentElement.style.overflow = ""; };
  }, [open]);
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-white">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-6 px-5 md:px-10">
        <a href={`/${l}/v6`} aria-label={t.nav.home} className="shrink-0"><LogoV3 className="h-7" tail="#FF5B1F" /></a>
        <nav aria-label={t.nav.main} className="hidden items-center gap-8 text-[15px] text-[var(--ink-2)] lg:flex">
          {nav.map(([h, t]) => <a key={h} href={`${base}${h}`} className="py-2 transition-colors hover:text-[var(--ink)]">{t}</a>)}
        </nav>
        <div className="flex items-center gap-2">
          <div className="hidden md:block"><LangSwitch langs={langs} current={l} label={t.nav.language} /></div>
          <a href={`${base}#lien-he`} className="group hidden min-h-11 items-center gap-2 rounded-full bg-[var(--ink)] px-5 text-[15px] font-medium text-white transition-colors hover:bg-[#26261F] sm:inline-flex">
            {t.nav.talk}<Curl className="curl-turn size-3.5" />
          </a>
          <button ref={trigger} type="button" onClick={() => setOpen(true)} aria-expanded={open} aria-controls="v6-menu" className="grid size-11 place-items-center rounded-full ring-1 ring-[var(--line-2)] lg:hidden">
            <span className="sr-only">{t.nav.open}</span>
            <svg viewBox="0 0 24 24" aria-hidden className="size-5 stroke-current stroke-[1.6]"><path d="M4 9h16M4 15h16" /></svg>
          </button>
        </div>
      </div>
      {open && (
        <div id="v6-menu" role="dialog" aria-modal="true" aria-label={t.nav.menu} className="fixed inset-0 z-[60] flex flex-col bg-white px-5 pb-8 pt-3">
          <div className="flex h-12 items-center justify-between">
            <LogoV3 className="h-7" tail="#FF5B1F" />
            <button type="button" onClick={close} autoFocus className="grid size-11 place-items-center rounded-full ring-1 ring-[var(--line-2)]">
              <span className="sr-only">{t.nav.close}</span>
              <svg viewBox="0 0 24 24" aria-hidden className="size-5 stroke-current stroke-[1.6]"><path d="M6 6l12 12M18 6 6 18" /></svg>
            </button>
          </div>
          <nav aria-label={t.nav.mobile} className="mt-8 flex flex-col border-t border-[var(--ink)]">
            {nav.map(([h, t], i) => (
              <a key={h} href={`${base}${h}`} onClick={() => setOpen(false)} className="flex items-baseline gap-4 border-b border-[var(--line)] py-4">
                <span className="idx w-6">{String(i + 1).padStart(2, "0")}</span><span className="h-sub">{t}</span>
              </a>
            ))}
          </nav>
          <div className="mt-8"><p className="idx mb-3">{t.nav.language}</p><LangSwitch langs={langs} current={l} label={t.nav.language} big /></div>
          <a href={`${base}#lien-he`} onClick={() => setOpen(false)} className="mt-auto rounded-full bg-[var(--or)] px-6 py-4 text-center text-[16px] font-semibold text-[var(--ink)]">{t.nav.tell}</a>
        </div>
      )}
    </header>
  );
}

/** Closing screen, kept from V5 (Founder: 92/100), with the V6 type scale and a Swiss site map. */
export function V6Footer({ l, base = "", t }: { l: string; base?: string; t: Pick<V6Dict, "footer" | "nav" | "hero" | "vocab" | "levelNames"> }) {
  const nav = t.nav.items;
  const col = "text-[15px] text-white/70 transition-colors hover:text-white";
  return (
    <footer className="overflow-hidden bg-[var(--ink)] text-white [--mark-eye:#0E0E0C]">
      <div className="mx-auto max-w-[1440px] px-5 pt-24 md:px-10 md:pt-28">
        <div className="grid gap-10 border-b border-white/12 pb-16 lg:grid-cols-12 lg:items-end">
          <p className="h-sec lg:col-span-8">{t.footer.title} <span className="text-[var(--or)]">{t.footer.accent}</span></p>
          <div className="lg:col-span-4 lg:text-right">
            <a href={`${base}#lien-he`} className="group inline-flex items-center gap-2 rounded-full bg-[var(--or)] px-7 py-4 text-[16px] font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--or-hover)]">{t.hero.cta}<Curl fill="#0E0E0C" className="curl-turn size-4" /></a>
          </div>
        </div>
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="idx !text-white/50">{t.footer.showroom}</p>
            <ul className="mt-4 space-y-2">{live.slice(0, 8).map((s) => <li key={s.code}><a className={col} href={`/${l}/v6/mau/${s.code}`}>{s.name} <span className="text-white/55">· {tr(t, s.industry)}</span></a></li>)}</ul>
          </div>
          <div className="lg:col-span-3">
            <p className="idx !text-white/50">{t.footer.packages}</p>
            <ul className="mt-4 space-y-2">{LEVELS.map((lv) => <li key={lv}><a className={col} href={`/${l}/v6/goi/${lv}`}>{t.levelNames[lv]}</a></li>)}</ul>
          </div>
          <div className="lg:col-span-2">
            <p className="idx !text-white/50">BizForge</p>
            <ul className="mt-4 space-y-2">{nav.slice(1).map(([h, t]) => <li key={h}><a className={col} href={`${base}${h}`}>{t}</a></li>)}<li><a className={col} href={`${base}#lien-he`}>{t.nav.contact}</a></li></ul>
          </div>
          <div className="lg:col-span-3">
            <p className="idx !text-white/50">{t.footer.note}</p>
            <p className="mt-4 text-[14px] leading-relaxed text-white/60">{t.footer.noteBody}</p>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-[1440px] px-5 md:px-10" aria-hidden><LogoV3 className="h-auto w-full text-white" tail="#FF5B1F" /></div>
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 pb-8 pt-6 text-[13px] text-white/55 md:px-10">
        <p className="h-card !text-[18px] text-white">{t.hero.kicker}</p>
        <p>{t.footer.preview}</p>
      </div>
    </footer>
  );
}
