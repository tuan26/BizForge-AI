import type { Sample } from "@/content/showroom";
/** Browser frame + optional phone. Screenshots are real captures of running concept sites. */
/** `alt` overrides the Vietnamese default (V6 passes the page language); the phone shot then becomes decorative. */
export function Frame({ s, phone = true, priority = false, className = "", alt }: { s: Sample; phone?: boolean; priority?: boolean; className?: string; alt?: string }) {
  return (
    <div className={`relative ${phone ? "pb-[9%] pr-[9%]" : ""} ${className}`}>
      <div className="overflow-hidden rounded-[10px] bg-white shadow-[0_32px_64px_-32px_rgba(14,14,12,.45),0_2px_6px_-2px_rgba(14,14,12,.12)] ring-1 ring-black/[.06]">
        <div className="flex items-center gap-1.5 border-b border-[#EEEDE8] px-3 py-2" aria-hidden>{[0, 1, 2].map((d) => <i key={d} className="size-[7px] rounded-full bg-[#DEDDD7]" />)}</div>
        {/* eslint-disable-next-line @next/next/no-img-element -- static preview export, images pre-sized webp */}
        <img src={s.shots.desktop} alt={alt ?? `Website concept ${s.name}, ngành ${s.industry}, phiên bản máy tính`} className="aspect-[16/10] w-full object-cover object-top" loading={priority ? "eager" : "lazy"} decoding="async" />
      </div>
      {phone && (
        <div className="absolute bottom-0 right-0 w-[24%] overflow-hidden rounded-[16px] bg-[#0E0E0C] p-[5px] shadow-[0_24px_40px_-16px_rgba(14,14,12,.5)]">
          {/* eslint-disable-next-line @next/next/no-img-element -- see above */}
          <img src={s.shots.mobile} alt={alt !== undefined ? "" : `Website concept ${s.name}, phiên bản điện thoại`} className="aspect-[520/1125] w-full rounded-[12px] object-cover object-top" loading={priority ? "eager" : "lazy"} decoding="async" />
        </div>
      )}
    </div>
  );
}
