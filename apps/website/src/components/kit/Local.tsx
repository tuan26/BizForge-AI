"use client";
import { useSyncExternalStore } from "react";

export type Hours = { days: number[]; open: string; close: string }[]; // days: 0 = Chủ nhật … 6 = Thứ bảy
const NAMES = ["Chủ nhật", "Thứ hai", "Thứ ba", "Thứ tư", "Thứ năm", "Thứ sáu", "Thứ bảy"];
const ORDER = [1, 2, 3, 4, 5, 6, 0];
const useToday = () => useSyncExternalStore(() => () => {}, () => new Date().getDay(), () => -1);

/** Opening hours table; today's row is highlighted on the client only (no hydration mismatch). */
export function HoursTable({ hours, className = "" }: { hours: Hours; className?: string }) {
  const t = useToday();
  return (
    <table className={`w-full text-[15px] ${className}`}>
      <caption className="sr-only">Giờ mở cửa</caption>
      <tbody>
        {ORDER.map((d) => { const h = hours.filter((x) => x.days.includes(d)); return (
          <tr key={d} className={`border-b border-[var(--cx-line,rgba(0,0,0,.12))] ${d === t ? "font-semibold" : ""}`}>
            <th scope="row" className="py-2.5 text-left font-normal">{NAMES[d]}{d === t && <span className="ml-2 text-[12px] text-[var(--cx-accent,#111)]">hôm nay</span>}</th>
            <td className="tnum py-2.5 text-right">{h.length ? h.map((x) => `${x.open}–${x.close}`).join(", ") : "Nghỉ"}</td>
          </tr>); })}
      </tbody>
    </table>
  );
}

/** Mobile-first sticky contact bar: call, Zalo, directions. Only renders the channels it is given. */
export function ContactBar({ phone, zalo, mapQuery, className = "" }: { phone?: string; zalo?: string; mapQuery?: string; className?: string }) {
  const tel = phone?.replace(/[^\d+]/g, ""); const z = zalo?.replace(/\D/g, "");
  const items = [tel && { href: `tel:${tel}`, label: "Gọi" }, z && { href: `https://zalo.me/${z}`, label: "Zalo" },
    mapQuery && { href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`, label: "Chỉ đường" }].filter(Boolean) as { href: string; label: string }[];
  if (!items.length) return null;
  return (
    <nav aria-label="Liên hệ nhanh" className={`fixed inset-x-3 bottom-3 z-40 grid gap-2 rounded-2xl bg-[var(--cx-ink,#111)] p-2 shadow-lg md:hidden ${className}`} style={{ gridTemplateColumns: `repeat(${items.length},1fr)` }}>
      {items.map((it) => <a key={it.label} href={it.href} {...(it.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="flex min-h-11 items-center justify-center rounded-xl text-[15px] font-semibold text-[var(--cx-bg,#fff)] hover:bg-white/10">{it.label}</a>)}
    </nav>
  );
}
