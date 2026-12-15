"use client";
import { useState } from "react";
import { live } from "@/content/showroom";
import { brand } from "@/components/v2/content";

/** Concept C · Interactive Showroom: a tilted wall of running samples drifting in columns; industry chips spotlight matches. */
export function HeroC({ l }: { l: string }) {
  const [ind, setInd] = useState("");
  const tiles = [...live, ...live];
  const cols = [0, 1, 2, 3].map((c) => tiles.filter((_, i) => i % 4 === c));
  const inds = [...new Set(live.map((s) => s.industry))];
  return (
    <section className="v5-wall relative h-[calc(100dvh-4rem)] min-h-[600px] overflow-hidden bg-[var(--stage)]">
      <div className="absolute -inset-x-[20%] -top-[30%] bottom-[-30%] flex gap-5 [transform:perspective(1800px)_rotateX(18deg)_rotateZ(-8deg)]">
        {cols.map((col, c) => (
          <div key={c} className="flex-1 overflow-hidden">
            <div className={c % 2 ? "v5-col-down" : "v5-col-up"} style={{ ["--dur" as string]: `${50 + c * 9}s` }}>
              {[...col, ...col].map((s, i) => (
                <a key={`${s.code}-${i}`} href={`/${l}/v5/mau/${s.code}`} tabIndex={i < col.length ? 0 : -1} aria-hidden={i >= col.length}
                  className={`mb-5 block overflow-hidden rounded-[6px] bg-white shadow-[0_20px_40px_-24px_rgba(14,14,12,.5)] transition-[opacity,transform] duration-500 hover:scale-[1.02] ${ind && s.industry !== ind ? "opacity-20" : "opacity-100"}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
                  <img src={i % 3 === 1 ? s.shots.mobile : s.shots.desktop} alt={i < col.length ? `Website concept ${s.name}` : ""} loading="lazy" className={`w-full object-cover object-top ${i % 3 === 1 ? "aspect-[3/4]" : "aspect-[16/10]"}`} />
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="absolute bottom-6 left-5 right-5 max-w-[560px] bg-white p-7 shadow-[0_30px_80px_-30px_rgba(14,14,12,.5)] md:bottom-10 md:left-10 md:p-10">
        <h1 className="fd text-[clamp(2.2rem,4.4vw,4rem)] font-semibold leading-[0.95] tracking-[-0.045em]">{brand.h1}</h1>
        <p className="mt-4 text-[16px] text-[var(--ink-2)]">{live.length} website chạy thật đang trôi phía sau. Chọn ngành để làm nổi mẫu phù hợp, bấm để mở.</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {["", ...inds].map((o) => <button key={o || "all"} type="button" aria-pressed={ind === o} onClick={() => setInd(o)} className={`min-h-11 rounded-full px-4 text-[14px] ${ind === o ? "bg-[var(--ink)] text-white" : "bg-[var(--paper-2)] hover:bg-[var(--line)]"}`}>{o || "Tất cả"}</button>)}
        </div>
      </div>
    </section>
  );
}
