"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const items = [
  { n: "Rau má", v: "2%", t: "Chiết xuất rau má (Centella asiatica)", d: "Thành phần quen thuộc trong vườn nhà, thường dùng trong mỹ phẩm để làm dịu cảm giác căng rát sau nắng." },
  { n: "Niacinamide", v: "4%", t: "Vitamin B3", d: "Nồng độ vừa phải cho da nhạy cảm, hỗ trợ bề mặt da trông đều màu và mịn hơn khi dùng đều đặn." },
  { n: "Ceramide", v: "1%", t: "Ceramide NP, AP, EOP", d: "Lipid tương tự lớp màng tự nhiên của da, giúp giữ ẩm lâu hơn trong phòng máy lạnh." },
  { n: "Trà xanh", v: "1,5%", t: "Chiết xuất lá trà (Camellia sinensis)", d: "Lá trà từ cao nguyên, giàu polyphenol, cho cảm giác tươi mát khi xịt lên da." },
];

export function Ingredients() {
  const [i, setI] = useState(0);
  const it = items[i];
  return (
    <div className="grid gap-10 md:grid-cols-12">
      <ul className="md:col-span-5" role="tablist" aria-label="Thành phần">
        {items.map((x, k) => (
          <li key={x.n} role="none" className="border-b border-[var(--cx-line)]">
            <button role="tab" aria-selected={k === i} onClick={() => setI(k)} onMouseEnter={() => setI(k)}
              className={`flex w-full items-baseline justify-between py-5 text-left transition-colors ${k === i ? "" : "text-[var(--cx-muted)] hover:text-[var(--cx-ink)]"}`}>
              <span className="serif text-[clamp(1.6rem,2.4vw,2.1rem)]">{x.n}</span><span className="tnum text-[14px]">{x.v}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className="md:col-span-6 md:col-start-7" role="tabpanel" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div key={it.n} initial={{ opacity: 0, filter: "blur(6px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
            <p className="serif tnum text-[clamp(5rem,12vw,9.5rem)] font-light leading-[0.9] text-[var(--cx-brass)]">{it.v}</p>
            <p className="mt-6 text-[12px] uppercase tracking-[0.2em] text-[var(--cx-muted)]">{it.t}</p>
            <p className="mt-4 max-w-md text-[17px] leading-relaxed">{it.d}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
