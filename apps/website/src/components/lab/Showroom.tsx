"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { all, type Item } from "./data";
import { Shot } from "./Shot";

const uniq = (k: keyof Item) => ["Tất cả", ...new Set(all.map((i) => String(i[k])))];
const groups = [["industry", "Ngành"], ["style", "Phong cách"], ["level", "Cấp độ"]] as const;

/** Showroom with filters by industry / style / level and a desktop-mobile toggle per card. */
export function Showroom({ accent = "#FF5B1F" }: { accent?: string }) {
  const [f, setF] = useState<Record<string, string>>({ industry: "Tất cả", style: "Tất cả", level: "Tất cả" });
  const [mob, setMob] = useState<Record<string, boolean>>({});
  const list = all.filter((i) => groups.every(([k]) => f[k] === "Tất cả" || String(i[k]) === f[k]));
  return (
    <div>
      <div className="flex flex-col gap-3">
        {groups.map(([k, label]) => (
          <div key={k} className="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none]" role="group" aria-label={label}>
            <span className="w-24 shrink-0 text-[12px] uppercase tracking-[0.14em] text-neutral-500">{label}</span>
            {uniq(k).map((v) => (
              <button key={v} onClick={() => setF({ ...f, [k]: v })} aria-pressed={f[k] === v}
                className="shrink-0 rounded-full border px-3.5 py-1.5 text-[13px] transition-colors"
                style={f[k] === v ? { background: "#111", color: "#fff", borderColor: "#111" } : { borderColor: "#e5e5e5" }}>{v}</button>
            ))}
          </div>
        ))}
      </div>
      <motion.ul layout className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((it) => (
            <motion.li layout key={it.key} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }} className="group">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-neutral-100 ring-1 ring-black/5">
                {it.shot && mob[it.key] ? (
                  <div className="flex size-full items-center justify-center" style={{ background: it.bg }}>
                    <Shot it={it} mobile className="h-[88%] aspect-[520/1125] rounded-[18px] shadow-xl ring-4 ring-neutral-900" />
                  </div>
                ) : <Shot it={it} className="size-full transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.03]" />}
              </div>
              <div className="mt-4 flex items-start justify-between gap-3">
                <div>
                  <p className="text-[19px] font-medium tracking-[-0.01em]">{it.name} <span className="text-neutral-400">· {it.industry}</span></p>
                  <p className="mt-1 text-[13px] text-neutral-500">{it.style} · {it.level}</p>
                </div>
                {it.href ? (
                  <div className="flex shrink-0 gap-1.5">
                    <button onClick={() => setMob({ ...mob, [it.key]: !mob[it.key] })} className="rounded-full border border-neutral-200 px-3 py-1.5 text-[12px] hover:border-neutral-900">{mob[it.key] ? "Desktop" : "Mobile"}</button>
                    <a href={it.href} className="rounded-full px-3 py-1.5 text-[12px] font-medium text-white" style={{ background: accent }}>Mở thử ↗</a>
                  </div>
                ) : <span className="shrink-0 rounded-full bg-neutral-100 px-3 py-1.5 text-[12px] text-neutral-500">Đang thực hiện</span>}
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      {list.length === 0 && <p className="mt-10 text-neutral-500">Chưa có mẫu cho bộ lọc này. BizForge có thể làm mẫu riêng cho bạn.</p>}
    </div>
  );
}
