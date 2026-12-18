"use client";
import { useEffect, useRef, useState } from "react";

/**
 * Website-area vertical menu: sticky left column on desktop, drawer on mobile. Items are sections of the same page
 * (/website#showroom …), so the AI site header stays; the current section is marked while scrolling.
 */
export function WebsiteNav({ l, items, label, closeLabel }: { l: string; items: [string, string, string][]; label: string; closeLabel: string }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const ids = items.map(([p]) => p.split("#")[1] ?? "");
    // Current section = the last one whose top has passed 35% of the screen; at the very bottom, the last section.
    const spy = () => {
      const els = ids.map((id) => document.getElementById(id)).filter((e): e is HTMLElement => !!e);
      if (!els.length) return;
      const bottom = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
      const lastInView = bottom ? els.filter((e) => e.getBoundingClientRect().top < innerHeight).at(-1) : undefined;
      const passed = els.filter((e) => e.getBoundingClientRect().top <= innerHeight * 0.35).at(-1);
      setActive((lastInView ?? passed)?.id ?? "");
    };
    spy();
    addEventListener("scroll", spy, { passive: true }); addEventListener("hashchange", spy);
    return () => { removeEventListener("scroll", spy); removeEventListener("hashchange", spy); };
  }, [items]);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); btn.current?.focus(); return; }
      if (e.key !== "Tab") return;
      const f = [...document.querySelectorAll<HTMLElement>("#web-drawer a, #web-drawer button")];
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    };
    addEventListener("keydown", k); document.documentElement.style.overflow = "hidden";
    return () => { removeEventListener("keydown", k); document.documentElement.style.overflow = ""; };
  }, [open]);
  const list = (onClick?: () => void) => (
    <ul className="flex flex-col border-t border-[var(--ink)]">
      {items.map(([p, name], i) => (
        <li key={p}><a href={`/${l}${p}`} onClick={onClick} aria-current={active && p.endsWith(`#${active}`) ? "location" : undefined}
          className="flex items-baseline gap-3 border-b border-[var(--line)] py-3.5 text-[15.5px] transition-colors hover:text-[var(--or-ink)] aria-[current=location]:font-semibold aria-[current=location]:text-[var(--ink)]">
          <span className="idx w-6">{String(i + 1).padStart(2, "0")}</span>{name}
        </a></li>
      ))}
    </ul>
  );
  return (
    <>
      <aside aria-label={label} className="hidden lg:col-span-3 lg:block">
        <nav aria-label={label} className="sticky top-24" data-testid="web-sidebar">
          <p className="idx mb-3">{label}</p>
          {list()}
        </nav>
      </aside>
      <div className="lg:hidden">
        <button ref={btn} type="button" onClick={() => setOpen(true)} aria-expanded={open} aria-controls="web-drawer" data-testid="web-drawer-btn"
          className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-[15px] font-medium ring-1 ring-[var(--line-2)]">
          <svg viewBox="0 0 24 24" aria-hidden className="size-5 stroke-current stroke-[1.6]"><path d="M4 7h16M4 12h10M4 17h16" /></svg>{label}
        </button>
        {open && (
          <div className="fixed inset-0 z-[60]">
            <button type="button" aria-hidden tabIndex={-1} onClick={() => setOpen(false)} className="absolute inset-0 bg-black/30" />
            <nav id="web-drawer" role="dialog" aria-modal="true" aria-label={label} className="absolute inset-y-0 left-0 flex w-[min(86vw,340px)] flex-col bg-white px-5 pt-4 shadow-2xl">
              <div className="mb-6 flex h-12 items-center justify-between">
                <p className="idx">{label}</p>
                <button type="button" onClick={() => { setOpen(false); btn.current?.focus(); }} autoFocus className="grid size-11 place-items-center rounded-full ring-1 ring-[var(--line-2)]">
                  <span className="sr-only">{closeLabel}</span>
                  <svg viewBox="0 0 24 24" aria-hidden className="size-5 stroke-current stroke-[1.6]"><path d="M6 6l12 12M18 6 6 18" /></svg>
                </button>
              </div>
              {list(() => setOpen(false))}
            </nav>
          </div>
        )}
      </div>
    </>
  );
}
