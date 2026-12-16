import type { ReactNode } from "react";

/** Eyebrow + heading + optional lead. Heading level is chosen by the page to keep the outline valid. */
export function SectionHeading({ eyebrow, title, lead, as: H = "h2", className = "" }: { eyebrow?: string; title: ReactNode; lead?: ReactNode; as?: "h1" | "h2" | "h3"; className?: string }) {
  return (
    <div className={className}>
      {eyebrow && <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-[var(--cx-muted,#666)]">{eyebrow}</p>}
      <H className="serif mt-3 text-[clamp(1.8rem,3.4vw,2.8rem)] leading-[1.1]">{title}</H>
      {lead && <p className="mt-4 max-w-prose text-[16px] leading-relaxed text-[var(--cx-muted,#555)]">{lead}</p>}
    </div>
  );
}

export type PriceItem = { name: string; note?: string; price: string };
/** Menu / service price list. `price` is display text so "Liên hệ", "từ 350.000đ" etc. work. */
export function PriceList({ items, className = "" }: { items: PriceItem[]; className?: string }) {
  return (
    <ul className={`divide-y divide-[var(--cx-line,rgba(0,0,0,.12))] border-y border-[var(--cx-line,rgba(0,0,0,.12))] ${className}`}>
      {items.map((it) => (
        <li key={it.name} className="flex items-baseline justify-between gap-6 py-4">
          <div><p className="text-[17px]">{it.name}</p>{it.note && <p className="mt-1 text-[13px] text-[var(--cx-muted,#666)]">{it.note}</p>}</div>
          <p className="tnum shrink-0 text-[16px]">{it.price}</p>
        </li>
      ))}
    </ul>
  );
}

/** FAQ with native <details>: works without JS, keyboard and screen-reader friendly. */
export function Faq({ items, className = "" }: { items: { q: string; a: ReactNode }[]; className?: string }) {
  return (
    <div className={`divide-y divide-[var(--cx-line,rgba(0,0,0,.12))] border-y border-[var(--cx-line,rgba(0,0,0,.12))] ${className}`}>
      {items.map((it) => (
        <details key={it.q} className="group py-4">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[17px] [&::-webkit-details-marker]:hidden">
            {it.q}<span aria-hidden className="text-[22px] leading-none text-[var(--cx-accent,#111)] transition-transform group-open:rotate-45">+</span>
          </summary>
          <div className="mt-3 max-w-prose text-[15px] leading-relaxed text-[var(--cx-muted,#555)]">{it.a}</div>
        </details>
      ))}
    </div>
  );
}

/** Polite status line for forms; demo pages say plainly that nothing was sent. */
export function FormStatus({ children, tone = "info" }: { children: ReactNode; tone?: "info" | "ok" | "error" }) {
  const c = tone === "error" ? "border-red-700 text-red-800" : tone === "ok" ? "border-[var(--cx-accent,#111)]" : "border-[var(--cx-line,rgba(0,0,0,.2))]";
  return <p role="status" aria-live="polite" className={`mt-4 border-l-2 pl-3 text-[14px] ${c}`}>{children}</p>;
}
