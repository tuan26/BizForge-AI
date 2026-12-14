import { nav } from "./content";

/** No-JS disclosure menu for small screens. */
export function MobileMenu() {
  return (
    <details className="group relative md:hidden">
      <summary aria-label="Mở menu" className="grid size-11 cursor-pointer list-none place-items-center rounded-full ring-1 ring-line-strong [&::-webkit-details-marker]:hidden">
        <svg viewBox="0 0 20 20" className="size-4" aria-hidden><path d="M3 7h14M3 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="origin-center transition-transform" /></svg>
      </summary>
      <nav aria-label="Di động" className="absolute right-0 mt-2 w-56 rounded-2xl bg-paper p-2 shadow-[var(--shadow-float)] ring-1 ring-line">
        {nav.map((n) => <a key={n.href} href={n.href} className="block rounded-xl px-3.5 py-3 text-[15px] hover:bg-paper-2">{n.label}</a>)}
      </nav>
    </details>
  );
}
