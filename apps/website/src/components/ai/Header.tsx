"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { LogoV3 } from "@/components/v3/Logo";
import { LangSwitch, type Lang } from "@/components/v6/site/Shell";
import type { AiDict } from "@/i18n/ai";
import { ChatDemo } from "./ChatDemo";

/** Keeps Tab inside an open dialog and closes it on Escape. */
function useDialog(open: boolean, id: string, close: () => void) {
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") return close();
      if (e.key !== "Tab") return;
      const f = [...document.querySelectorAll<HTMLElement>(`#${id} a, #${id} button, #${id} input`)].filter((x) => !x.hasAttribute("disabled"));
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [open, id, close]);
}

const ChatIcon = () => <svg viewBox="0 0 24 24" aria-hidden className="size-[18px] fill-none stroke-current stroke-[1.6]"><path d="M4 5h16v11H9l-5 4z" strokeLinejoin="round" /></svg>;

/**
 * AI-site header (specs/010-ai-chatbot/homepage.md §1): AI Chatbot · Website design · AI solutions · Demo · Pricing,
 * languages, "Chat with BizForge" (opens the simulated BizForge Assistant) and the orange early-trial CTA.
 * "Đăng nhập" stays hidden until an admin app exists (Phase 3).
 */
export function AiHeader({ l, t, langs, n }: { l: string; t: Pick<AiDict, "nav" | "demo">; langs: Lang[]; n: number }) {
  const path = usePathname() ?? "";
  const [menu, setMenu] = useState(false);
  const [chat, setChat] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const chatBtn = useRef<HTMLButtonElement>(null);
  const closeMenu = useCallback(() => { setMenu(false); requestAnimationFrame(() => menuBtn.current?.focus()); }, []);
  const closeChat = useCallback(() => { setChat(false); requestAnimationFrame(() => chatBtn.current?.focus()); }, []);
  useDialog(menu, "ai-menu", closeMenu);
  useDialog(chat, "ai-chat", closeChat);
  useEffect(() => { document.documentElement.style.overflow = menu ? "hidden" : ""; return () => { document.documentElement.style.overflow = ""; }; }, [menu]);
  const href = (k: string) => `/${l}/${k}`;
  const current = (k: string) => path === href(k) || path.startsWith(href(k) + "/");

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-white">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-5 md:px-10">
        <a href={href("home-ai")} aria-label={t.nav.home} className="shrink-0"><LogoV3 className="h-7" tail="#FF5B1F" /></a>
        <nav aria-label={t.nav.main} className="hidden items-center gap-6 text-[15px] text-[var(--ink-2)] lg:flex xl:gap-8">
          {t.nav.items.map(([k, label]) => (
            <a key={k} href={href(k)} aria-current={current(k) ? "page" : undefined}
              className="whitespace-nowrap py-2 transition-colors hover:text-[var(--ink)] aria-[current=page]:text-[var(--ink)] aria-[current=page]:underline aria-[current=page]:decoration-[var(--or)] aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-[6px]">{label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <div className="hidden xl:block"><LangSwitch langs={langs} current={l} label={t.nav.language} /></div>
          <button ref={chatBtn} type="button" onClick={() => setChat(true)} aria-expanded={chat} aria-controls="ai-chat" data-testid="talk"
            className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full px-3 text-[15px] font-medium ring-1 ring-[var(--line-2)] transition-colors hover:ring-[var(--ink)] 2xl:px-4">
            <ChatIcon /><span className="sr-only 2xl:not-sr-only">{t.nav.talk}</span>
          </button>
          <a href={href("contact")} className="hidden min-h-11 items-center whitespace-nowrap rounded-full bg-[var(--or)] px-5 text-[15px] font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--or-hover)] sm:inline-flex">{t.nav.cta}</a>
          <button ref={menuBtn} type="button" onClick={() => setMenu(true)} aria-expanded={menu} aria-controls="ai-menu" className="grid size-11 place-items-center rounded-full ring-1 ring-[var(--line-2)] lg:hidden">
            <span className="sr-only">{t.nav.open}</span>
            <svg viewBox="0 0 24 24" aria-hidden className="size-5 stroke-current stroke-[1.6]"><path d="M4 9h16M4 15h16" /></svg>
          </button>
        </div>
      </div>

      {menu && (
        <div id="ai-menu" role="dialog" aria-modal="true" aria-label={t.nav.menu} className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-white px-5 pb-8 pt-3">
          <div className="flex h-12 items-center justify-between">
            <LogoV3 className="h-7" tail="#FF5B1F" />
            <button type="button" onClick={closeMenu} autoFocus className="grid size-11 place-items-center rounded-full ring-1 ring-[var(--line-2)]">
              <span className="sr-only">{t.nav.close}</span>
              <svg viewBox="0 0 24 24" aria-hidden className="size-5 stroke-current stroke-[1.6]"><path d="M6 6l12 12M18 6 6 18" /></svg>
            </button>
          </div>
          <nav aria-label={t.nav.mobile} className="mt-8 flex flex-col border-t border-[var(--ink)]">
            {t.nav.items.map(([k, label], i) => (
              <a key={k} href={href(k)} aria-current={current(k) ? "page" : undefined} className="flex items-baseline gap-4 border-b border-[var(--line)] py-4">
                <span className="idx w-6">{String(i + 1).padStart(2, "0")}</span><span className="h-sub">{label}</span>
              </a>
            ))}
          </nav>
          <div className="mt-8"><p className="idx mb-3">{t.nav.language}</p><LangSwitch langs={langs} current={l} label={t.nav.language} big /></div>
          <div className="mt-auto grid gap-2 pt-8">
            <button type="button" onClick={() => { setMenu(false); setChat(true); }} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full text-[16px] font-medium ring-1 ring-[var(--line-2)]"><ChatIcon />{t.nav.talk}</button>
            <a href={href("contact")} className="rounded-full bg-[var(--or)] px-6 py-4 text-center text-[16px] font-semibold text-[var(--ink)]">{t.nav.cta}</a>
          </div>
        </div>
      )}

      {chat && (
        <div id="ai-chat" role="dialog" aria-modal="true" aria-label={t.nav.talk}
          className="fixed inset-x-3 bottom-3 top-3 z-[70] flex flex-col gap-2 sm:inset-x-auto sm:right-5 sm:top-auto sm:h-[min(640px,calc(100dvh-6rem))] sm:w-[400px]">
          <div className="flex items-center justify-between rounded-full bg-[var(--ink)] py-1 pl-4 pr-1 text-white shadow-lg">
            <p className="text-[14px] font-medium">{t.nav.talk}</p>
            <button type="button" onClick={closeChat} autoFocus className="grid size-10 place-items-center rounded-full hover:bg-white/10">
              <span className="sr-only">{t.demo.close}</span>
              <svg viewBox="0 0 24 24" aria-hidden className="size-5 stroke-current stroke-[1.6]"><path d="M6 6l12 12M18 6 6 18" /></svg>
            </button>
          </div>
          <div className="min-h-0 flex-1 shadow-2xl"><ChatDemo l={l} t={t.demo} n={n} only="bizforge" compact /></div>
          <a href={href("contact")} className="rounded-full bg-white py-2.5 text-center text-[14px] font-medium underline underline-offset-4 shadow-lg ring-1 ring-[var(--line)]">{t.demo.leave}</a>
        </div>
      )}
    </header>
  );
}
