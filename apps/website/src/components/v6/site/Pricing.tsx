"use client";
import { useState } from "react";
import { pricing, type ModelId } from "@/config/pricing";
import { quote } from "@/lib/price-calc";
import { live } from "@/content/showroom";

/** Same models, durations and numbers as V3–V5 (src/config/pricing.ts and quote(), unchanged). New: reading order "who is it for" → "what you get" → price. */
const models: { id: ModelId; t: string; d: string }[] = [
  { id: "A", t: "Mua, BizForge vận hành", d: "Trả phí thiết kế một lần. Năm đầu đã gồm hosting và bảo trì." },
  { id: "B", t: "Thuê theo tháng", d: "Chi phí ban đầu thấp. Thuê tối thiểu 12 tháng, có thể mua lại." },
  { id: "C", t: "Mua đứt, tự vận hành", d: "Nhận toàn bộ mã nguồn, tự thuê máy chủ." },
];

export function PricingV6({ l }: { l: string }) {
  const [model, setModel] = useState<ModelId>("A");
  const [dur, setDur] = useState(pricing.durations[0]);
  const current = models.find((m) => m.id === model)!;
  return (
    <div>
      <div className="grid gap-6 border-b border-[var(--line-2)] lg:grid-cols-12 lg:items-end">
        <div className="flex flex-wrap gap-x-7 lg:col-span-7" role="radiogroup" aria-label="Cách thanh toán">
          {models.map((m) => (
            <button key={m.id} role="radio" aria-checked={model === m.id} onClick={() => setModel(m.id)}
              className={`-mb-px min-h-12 border-b-2 text-[15px] transition-colors ${model === m.id ? "border-[var(--ink)] font-medium text-[var(--ink)]" : "border-transparent text-[var(--muted)] hover:text-[var(--ink)]"}`}>{m.t}</button>
          ))}
        </div>
        {model !== "C" && (
          <div className="flex flex-wrap items-center gap-1.5 pb-3 text-[14px] lg:col-span-5 lg:justify-end" role="radiogroup" aria-label="Thời hạn">
            <span className="mr-1 text-[var(--muted)]">Thời hạn</span>
            {pricing.durations.map((d) => (
              <button key={d.id} role="radio" aria-checked={dur.id === d.id} onClick={() => setDur(d)}
                className={`min-h-10 rounded-full px-3 transition-colors ${dur.id === d.id ? "bg-[var(--ink)] text-white" : "ring-1 ring-[var(--line-2)] hover:ring-[var(--ink)]"}`}>
                {d.years} năm{d.discount ? ` · −${Math.round(d.discount * 100)}%` : ""}
              </button>
            ))}
          </div>
        )}
      </div>
      <p className="mt-4 text-[15px] text-[var(--muted)]">{current.d}</p>

      <div className="mt-8 border-b border-[var(--line-2)]" aria-live="polite">
        {pricing.levels.map((lv) => {
          const q = quote(lv, model, dur.years, dur.discount);
          const ex = live.filter((s) => s.level === lv.id);
          return (
            <div key={lv.id} className="grid gap-x-8 gap-y-4 border-t border-[var(--line-2)] py-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="idx">{lv.code} · {lv.pages === lv.delivery ? lv.pages : `${lv.pages} · ${lv.delivery}`}</p>
                <h3 className="h-sub mt-2">{lv.name}</h3>
                <p className="mt-3 text-[15px] text-[var(--ink)]"><span className="text-[var(--muted)]">Hợp với </span>{lv.bestFor.toLowerCase()}</p>
              </div>
              <div className="lg:col-span-5">
                <p className="text-[16px]">{lv.summary}</p>
                <ul className="mt-3 grid gap-x-6 text-[14.5px] text-[var(--ink-2)] sm:grid-cols-2">
                  {lv.includes.map((x) => <li key={x} className="flex gap-2 border-t border-[var(--line)] py-2"><span aria-hidden className="text-[var(--muted)]">+</span>{x}</li>)}
                </ul>
                {ex.length > 0 && (
                  <p className="mt-3 text-[14px] text-[var(--muted)]">Mẫu cùng gói:{" "}
                    {ex.map((s, i) => <span key={s.code}>{i > 0 && ", "}<a href={`/${l}/v6/mau/${s.code}`} className="font-medium text-[var(--ink)] underline decoration-[var(--or)] decoration-2 underline-offset-4 hover:decoration-[var(--ink)]">{s.name}</a></span>)}
                  </p>
                )}
              </div>
              <div className="lg:col-span-3 lg:text-right">
                <p className="font-[family-name:var(--f-d)] text-[clamp(1.6rem,2.3vw,2.1rem)] font-[450] leading-none tracking-[-0.02em] tabular-nums">{q.main}</p>
                {q.unit && <p className="mt-1.5 text-[14px] text-[var(--muted)]">{q.unit}</p>}
                <div className="mt-3 space-y-0.5">{q.lines.map((x) => <p key={x} className="text-[13.5px] tabular-nums text-[var(--muted)]">{x}</p>)}</div>
              </div>
            </div>
          );
        })}
      </div>
      <p className="mt-5 text-[13.5px] text-[var(--muted)]">Giảm giá nhiều năm chỉ áp dụng cho phí vận hành và phí thuê. Giá chưa gồm VAT (nếu có), tên miền và dịch vụ bên thứ ba.</p>
    </div>
  );
}
