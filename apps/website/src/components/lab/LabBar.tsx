const links = [["a", "A", "Showroom"], ["b", "B", "Chọn mẫu"], ["c", "C", "Playground"], ["3d", "3D", ""]] as const;
/** Floating switcher so the Founder can compare directions; plainly marked as not approved. */
export function LabBar() {
  return (
    <nav aria-label="Phương án V4" className="fixed bottom-3 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-1 rounded-full bg-neutral-950/90 p-1 text-[12px] text-white shadow-2xl backdrop-blur">
      <span className="hidden px-3 text-white/60 sm:inline">V4 lab · chưa duyệt</span>
      {links.map(([k, t, d]) => <a key={k} href={`/vi/v4-lab/${k}`} className="whitespace-nowrap rounded-full px-3 py-1.5 hover:bg-white/15">{t}{d && <span className="hidden sm:inline"> · {d}</span>}</a>)}
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- plain link: static preview has no RSC payloads to prefetch */}
      <a href="/vi/v4" className="rounded-full bg-[#FF5B1F] px-3 py-1.5 font-semibold text-neutral-950">Homepage V4</a>
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- plain link: static preview has no RSC payloads to prefetch */}
      <a href="/vi/v3" className="rounded-full px-3 py-1.5 text-white/60 hover:bg-white/15">V3</a>
    </nav>
  );
}
