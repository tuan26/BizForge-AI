"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useReducedMotion } from "motion/react";
import { featured } from "@/content/showroom";
import { brand } from "@/components/v2/content";

const Immersive3D = dynamic(() => import("./Immersive3D"), { ssr: false });

/** Concept A · Immersive 3D: dark WebGL room of curved screens. The first sample is a plain <img> until WebGL is ready. */
export function HeroA({ l }: { l: string }) {
  const reduce = useReducedMotion();
  const router = useRouter();
  const [i, setI] = useState(0);
  const [gl, setGl] = useState(false);
  useEffect(() => { if (reduce) return; const t = setTimeout(() => setGl(true), 200); return () => clearTimeout(t); }, [reduce]);
  const s = featured[i];
  return (
    <section className="relative h-[calc(100dvh-4rem)] min-h-[560px] overflow-hidden bg-[var(--ink)] text-white">
      <div className="absolute inset-0">
        {gl ? <Immersive3D items={featured} index={i} onIndex={setI} onOpen={(x) => router.push(`/${l}/v5/mau/${x.code}`)} /> : (
          // eslint-disable-next-line @next/next/no-img-element -- poster before WebGL
          <img src={s.shots.desktop} alt="" className="absolute left-1/2 top-1/2 w-[min(70vw,900px)] -translate-x-1/2 -translate-y-1/2 opacity-90" />
        )}
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-0 bg-gradient-to-b from-[var(--ink)] via-[var(--ink)]/70 to-transparent px-5 pb-24 pt-10 md:px-10">
        <h1 className="fd max-w-[14ch] text-[clamp(2.6rem,6.4vw,6rem)] font-semibold leading-[0.92] tracking-[-0.05em]">{brand.h1}</h1>
      </div>
      <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 bg-gradient-to-t from-[var(--ink)] to-transparent px-5 pb-8 pt-20 md:px-10">
        <div aria-live="polite"><p className="text-[14px] text-white/60">{s.industry} · Concept · kéo hoặc bấm để mở</p><p className="fd text-[2rem] font-semibold tracking-[-0.03em]">{s.name}</p></div>
        <div className="flex flex-wrap gap-2">{featured.map((x, n) => <button key={x.code} type="button" aria-pressed={n === i} onClick={() => setI(n)} className={`min-h-11 rounded-full px-4 text-[14px] ${n === i ? "bg-[var(--or)] text-[var(--ink)]" : "bg-white/10 hover:bg-white/20"}`}>{x.industry}</button>)}</div>
      </div>
    </section>
  );
}
