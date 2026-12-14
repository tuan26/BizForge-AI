import type { Item } from "./data";
import { Poster } from "./Poster";
/** A real concept screenshot (browser-framed) or a planned poster. */
export function Shot({ it, className = "", mobile = false }: { it: Item; className?: string; mobile?: boolean }) {
  if (!it.shot) return <Poster it={it} className={className} />;
  return (
    <div className={`relative overflow-hidden bg-white ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={mobile ? it.mobile : it.shot} alt={`Ảnh chụp website mẫu ${it.name} (${it.industry})`} className="size-full object-cover object-top" loading="lazy" decoding="async" />
      <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2 py-0.5 text-[10px] text-neutral-700 backdrop-blur">Concept · {it.industry}</span>
    </div>
  );
}
