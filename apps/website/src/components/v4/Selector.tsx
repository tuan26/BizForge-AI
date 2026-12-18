"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { feels, industries, levels, live, match, needs } from "@/content/showroom";
import { Frame } from "./Frame";
import { IconChevron, IconOpen } from "./icons";
import { registerInterest } from "./interest";

const ease = [0.16, 1, 0.3, 1] as const;

function Pick({ label, value, options, onPick }: { label: string; value: string; options: string[]; onPick: (v: string) => void }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!open) return;
    const off = (e: Event) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); ref.current?.querySelector("button")?.focus(); } };
    addEventListener("pointerdown", off); addEventListener("keydown", esc);
    return () => { removeEventListener("pointerdown", off); removeEventListener("keydown", esc); };
  }, [open]);
  return (
    <span ref={ref} className="relative inline-block">
      <button type="button" aria-haspopup="listbox" aria-expanded={open} aria-label={`${label}: ${value}`} onClick={() => setOpen(!open)}
        className="inline-flex items-baseline gap-1 rounded-[0.2em] text-[#FF5B1F] underline decoration-[#FF5B1F]/40 decoration-[0.06em] underline-offset-[0.16em] transition-colors hover:decoration-[#FF5B1F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5B1F]">
        {value.toLowerCase()}<IconChevron className="size-[0.5em] translate-y-[-0.05em]" />
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul role="listbox" aria-label={label} initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.18 }}
            className="absolute left-0 top-full z-30 mt-3 max-h-[46vh] w-max min-w-[16rem] max-w-[80vw] overflow-auto rounded-xl bg-white p-1.5 text-[15px] font-normal leading-snug tracking-normal text-[#0E0E0C] shadow-[0_24px_48px_-12px_rgba(0,0,0,.5)]">
            {options.map((o) => (
              <li key={o}><button type="button" role="option" aria-selected={o === value} onClick={() => { onPick(o); setOpen(false); }}
                className="w-full rounded-lg px-3 py-2 text-left hover:bg-[#F3F3F0] aria-selected:font-medium aria-selected:text-[#CF3E08]">{o}</button></li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </span>
  );
}

/** Interactive Website Selector (direction B): three choices in one sentence → best running sample + matching package. */
export function Selector() {
  const [industry, setIndustry] = useState("Nhà hàng");
  const [feel, setFeel] = useState("Ấm áp, gần gũi");
  const [need, setNeed] = useState("Đặt bàn");
  const ranked = useMemo(() => live.map((s) => ({ s, ...match(s, { industry, feel, need }) })).sort((a, b) => b.score - a.score), [industry, feel, need]);
  const best = ranked[0]; const sameIndustry = best.s.industry === industry;
  return (
    <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-6">
        <p className="text-[clamp(1.9rem,3.4vw,3.1rem)] font-medium leading-[1.22] tracking-[-0.03em] text-white">
          Tôi kinh doanh <Pick label="Ngành" value={industry} options={industries} onPick={setIndustry} />, muốn khách thấy{" "}
          <Pick label="Cảm giác" value={feel} options={feels} onPick={setFeel} /> và cần website để{" "}
          <Pick label="Chức năng" value={need} options={needs} onPick={setNeed} />.
        </p>
        <div aria-live="polite" className="mt-12 border-t border-white/15 pt-8">
          <AnimatePresence mode="wait">
            <motion.div key={best.s.slug + sameIndustry} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.35, ease }}>
              <p className="text-[15px] text-white/65">{sameIndustry ? "Mẫu phù hợp nhất" : `Chưa có mẫu chạy thật cho ngành ${industry.toLowerCase()}. Mẫu gần nhất`}</p>
              <p className="mt-2 text-[28px] font-medium tracking-[-0.02em] text-white">{best.s.name} <span className="text-white/50">· {best.s.industry}</span></p>
              <p className="mt-2 max-w-[34rem] text-[16px] leading-relaxed text-white/75">{best.s.summary}{best.why.length > 0 && ` Phù hợp vì ${best.why.join(", ")}.`}</p>
              <dl className="mt-6 grid max-w-[34rem] grid-cols-2 gap-6 text-[14px]">
                <div><dt className="text-white/55">Gói gợi ý</dt><dd className="mt-1"><a href="#bang-gia" className="text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">{levels[best.s.level].name}</a></dd></div>
                <div><dt className="text-white/55">Phong cách</dt><dd className="mt-1 text-white">{best.s.style}</dd></div>
              </dl>
              <div className="mt-8 flex flex-wrap gap-3">
                <button type="button" onClick={() => registerInterest(sameIndustry ? `Mẫu tương tự ${best.s.name}` : `Mẫu riêng ngành ${industry}`)}
                  className="rounded-full bg-[#FF5B1F] px-6 py-3.5 text-[15px] font-semibold text-[#0E0E0C] transition-[transform,background] hover:-translate-y-0.5 hover:bg-[#FF7440]">
                  {sameIndustry ? "Đăng ký thiết kế tương tự" : "Nhận thiết kế mẫu cho ngành của tôi"}
                </button>
                <a href={best.s.href} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 rounded-full px-5 py-3.5 text-[15px] text-white ring-1 ring-white/30 transition-colors hover:bg-white/10">Mở {best.s.name}<IconOpen /></a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <div className="lg:col-span-6 lg:pl-6">
        <AnimatePresence mode="wait">
          <motion.div key={best.s.slug} initial={{ opacity: 0, y: 24, rotate: -1.2 }} animate={{ opacity: 1, y: 0, rotate: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.55, ease }}>
            <Frame s={best.s} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
