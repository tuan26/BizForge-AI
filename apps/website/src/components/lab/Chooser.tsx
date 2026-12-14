"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { all } from "./data";
import { Shot } from "./Shot";

const industries = [...new Set(all.map((i) => i.industry))];
const styles = [...new Set(all.map((i) => i.style))];

function Pick({ value, options, onPick, label, accent }: { value: string; options: string[]; onPick: (v: string) => void; label: string; accent: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!open) return;
    const off = (e: Event) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("pointerdown", off); addEventListener("keydown", esc);
    return () => { removeEventListener("pointerdown", off); removeEventListener("keydown", esc); };
  }, [open]);
  return (
    <span ref={ref} className="relative inline-block">
      <button aria-haspopup="listbox" aria-expanded={open} aria-label={label} onClick={() => setOpen(!open)}
        className="italic underline decoration-[0.06em] underline-offset-[0.14em] transition-colors" style={{ textDecorationColor: accent }}>
        {value.toLowerCase()}<span aria-hidden className="ml-1 inline-block translate-y-[-0.1em] text-[0.4em] not-italic" style={{ color: accent }}>▼</span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul role="listbox" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.2 }}
            className="absolute left-0 top-full z-30 mt-2 max-h-[50vh] min-w-[15rem] overflow-auto rounded-xl border border-[#DCD9D0] bg-white p-1.5 text-[15px] not-italic shadow-xl [font-family:var(--f-hk)]">
            {options.map((o) => (
              <li key={o}><button role="option" aria-selected={o === value} onClick={() => { onPick(o); setOpen(false); }}
                className="w-full rounded-lg px-3 py-2 text-left hover:bg-[#F2F0EA]" style={o === value ? { color: accent } : undefined}>{o}</button></li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </span>
  );
}

/** Interactive sentence: visitor picks industry + style, the matching sample appears instantly. */
export function Chooser({ accent }: { accent: string }) {
  const [ind, setInd] = useState(all[2].industry);
  const [sty, setSty] = useState(all[2].style);
  const it = all.find((i) => i.industry === ind && i.style === sty) ?? all.find((i) => i.industry === ind)!;
  const exact = it.style === sty;
  return (
    <div className="grid items-center gap-12 lg:grid-cols-12">
      <div className="lg:col-span-6">
        <h1 className="text-[clamp(2.3rem,4.6vw,4.4rem)] font-light leading-[1.12] tracking-[-0.02em] [font-family:var(--f-nsd)]">
          Tôi cần một website cho{" "}
          <Pick label="Chọn ngành" value={ind} options={industries} onPick={(v) => { setInd(v); setSty(all.find((i) => i.industry === v)!.style); }} accent={accent} />
          {" "}mang phong cách{" "}
          <Pick label="Chọn phong cách" value={sty} options={styles} onPick={setSty} accent={accent} />.
        </h1>
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#DCD9D0] pt-6 text-[14px]">
          <span className="text-[#6B675E]">{it.name} · {it.style} · {it.level}{!exact && " · gần nhất với lựa chọn của bạn"}</span>
          {it.href
            ? <a href={it.href} className="rounded-full px-5 py-2.5 text-white" style={{ background: accent }}>Mở bản chạy thật ↗</a>
            : <a href="#" className="rounded-full border border-[#161616] px-5 py-2.5">Mẫu đang thực hiện · Đặt mẫu riêng</a>}
        </div>
      </div>
      <div className="relative lg:col-span-6">
        <AnimatePresence mode="wait">
          <motion.div key={it.key} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }} className="relative pb-10 pr-10">
            <div className="overflow-hidden rounded-xl bg-white shadow-[0_40px_80px_-40px_rgba(0,0,0,.35)] ring-1 ring-black/5">
              <div className="flex gap-1.5 border-b border-neutral-100 px-3 py-2.5">{[0, 1, 2].map((d) => <i key={d} className="size-2 rounded-full bg-neutral-200" />)}</div>
              <Shot it={it} className="aspect-[16/10]" />
            </div>
            {it.mobile && <Shot it={it} mobile className="absolute bottom-0 right-0 w-[22%] rounded-[14px] shadow-2xl ring-[5px] ring-neutral-900 aspect-[520/1125]" />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
