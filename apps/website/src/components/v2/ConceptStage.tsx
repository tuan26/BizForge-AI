"use client";

import { useRef, useState } from "react";
import { BrowserFrame, PhoneFrame, ConceptTag } from "./Frames";
import { concepts, conceptViews, type ConceptId } from "./Concepts";

/**
 * Signature interaction of Direction C: the visitor switches concepts themselves
 * ("Trải nghiệm trước"). Motion only answers input: a clip-path wipe on switch and a
 * ≤3° pointer tilt on fine pointers. Both disappear under prefers-reduced-motion.
 */
export function ConceptStage() {
  const [id, setId] = useState<ConceptId>("spa");
  const [switched, setSwitched] = useState(false); // animate only after a user switch; first paint is final state
  const ref = useRef<HTMLDivElement>(null);
  const c = concepts.find((x) => x.id === id)!;
  const V = conceptViews[id];

  function onMove(e: React.PointerEvent) {
    if (e.pointerType !== "mouse" || !ref.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.setProperty("--ry", `${(x * 5).toFixed(2)}deg`);
    ref.current.style.setProperty("--rx", `${(-y * 4).toFixed(2)}deg`);
  }
  function onLeave() { ref.current?.style.setProperty("--ry", "0deg"); ref.current?.style.setProperty("--rx", "0deg"); }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div role="tablist" aria-label="Chọn mẫu website" className="inline-flex rounded-full bg-cloud p-1">
          {concepts.map((x) => (
            <button key={x.id} role="tab" aria-selected={id === x.id} aria-controls="stage" onClick={() => { setId(x.id); setSwitched(true); }}
              className={`rounded-full px-4 py-2 text-[14px] font-medium transition-[background,color,box-shadow] duration-200 ${id === x.id ? "bg-paper text-ink shadow-[var(--shadow-float)]" : "text-muted-strong hover:text-ink"}`}>
              {x.industry.split(" ")[0] === "Spa" ? "Spa" : x.industry}
            </button>
          ))}
        </div>
        <p className="flex items-center gap-3 text-[13px] text-muted"><ConceptTag />{c.name}: thương hiệu giả định</p>
      </div>

      <div ref={ref} id="stage" role="tabpanel" onPointerMove={onMove} onPointerLeave={onLeave}
        className="relative mt-6 [perspective:1600px]">
        <div className="transition-transform duration-500 ease-[var(--ease-out-expo)] [transform:rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] [transform-style:preserve-3d]">
          <BrowserFrame url={c.url} className="hidden w-full md:block md:w-[84%]"><div key={id} className={`${switched ? "v2-wipe" : ""} absolute inset-0`}><V.Desktop /></div></BrowserFrame>
          <PhoneFrame className="relative mx-auto w-[64%] max-w-[260px] md:absolute md:-bottom-6 md:right-[3%] md:mx-0 md:w-[20%] md:[transform:translateZ(60px)]">
            <div key={id} className={`${switched ? "v2-wipe [animation-delay:120ms]" : ""} absolute inset-0`}><V.Mobile /></div>
          </PhoneFrame>
        </div>
      </div>
      <p className="mt-12 max-w-[60ch] text-[15px] leading-relaxed text-ink-2" aria-live="polite"><strong className="font-semibold">{c.industry}.</strong> {c.goal}</p>
    </div>
  );
}
