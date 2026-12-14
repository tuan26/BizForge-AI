import type { Item } from "./data";
/** Typographic placeholder for a planned (not yet built) sample. Never presented as a finished site. */
export function Poster({ it, className = "" }: { it: Item; className?: string }) {
  return (
    <div className={`relative flex flex-col justify-between overflow-hidden p-[6%] ${className}`} style={{ background: it.bg, color: it.ink }}>
      <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.18em] opacity-80"><span>{it.industry}</span><span>{it.style}</span></div>
      <p className="whitespace-pre-line text-[clamp(1.4rem,3.2vw,3rem)] font-semibold leading-[0.95] tracking-[-0.03em]">{it.line}</p>
      <span className="self-start rounded-full px-2.5 py-1 text-[10px] font-medium" style={{ background: it.accent, color: it.bg }}>Đang thực hiện</span>
    </div>
  );
}
