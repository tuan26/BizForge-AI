"use client";

import { useState } from "react";
import { pricing, type ModelId } from "@/config/pricing";
import { quote } from "@/lib/price-calc";

const models: { id: ModelId; t: string; d: string }[] = [
  { id: "A", t: "Mua, BizForge vận hành", d: "Trả phí thiết kế một lần. Năm đầu đã gồm hosting và bảo trì." },
  { id: "B", t: "Thuê theo tháng", d: "Chi phí ban đầu thấp. Thuê tối thiểu 12 tháng, có thể mua lại." },
  { id: "C", t: "Mua đứt, tự vận hành", d: "Nhận toàn bộ mã nguồn, tự thuê máy chủ." },
];

/** Comparison as rows (not identical cards). `accent` lets each direction pick its highlight. */
export function PriceExplorer({ accent = "ink" }: { accent?: "ink" | "accent" }) {
  const [model, setModel] = useState<ModelId>("A");
  const [dur, setDur] = useState(pricing.durations[0]);
  const on = accent === "accent" ? "bg-accent-ink text-white" : "bg-ink text-white";
  return (
    <div>
      {!pricing.approved && (
        <p role="note" className="mb-8 rounded-[var(--radius-control)] bg-accent-wash px-4 py-3 text-sm text-accent-deep">
          Bảng giá đề xuất, đang chờ duyệt. Chưa phải báo giá chính thức.
        </p>
      )}
      <div className="grid gap-3 md:grid-cols-3" role="radiogroup" aria-label="Mô hình">
        {models.map((m) => (
          <button key={m.id} role="radio" aria-checked={model === m.id} onClick={() => setModel(m.id)}
            className={`rounded-[var(--radius-control)] border p-4 text-left transition-colors duration-150 ${model === m.id ? "border-ink bg-paper shadow-[var(--shadow-float)]" : "border-line bg-paper-2 hover:border-line-strong"}`}>
            <span className="block text-[15px] font-semibold">{m.t}</span>
            <span className="mt-1 block text-sm leading-snug text-muted">{m.d}</span>
          </button>
        ))}
      </div>
      {model !== "C" && (
        <div className="mt-5 flex flex-wrap items-center gap-2 text-sm" role="radiogroup" aria-label="Thời hạn">
          <span className="mr-1 text-muted">Thời hạn</span>
          {pricing.durations.map((d) => (
            <button key={d.id} role="radio" aria-checked={dur.id === d.id} onClick={() => setDur(d)}
              className={`rounded-full px-3.5 py-2 transition-colors duration-150 ${dur.id === d.id ? on : "bg-cloud text-ink-2 hover:bg-line"}`}>
              {d.years} năm{d.discount ? `, giảm ${Math.round(d.discount * 100)}%` : ""}
            </button>
          ))}
        </div>
      )}
      <div className="mt-8 divide-y divide-line border-y border-line" aria-live="polite">
        {pricing.levels.map((lv) => {
          const q = quote(lv, model, dur.years, dur.discount);
          return (
            <div key={lv.id} className="grid gap-x-8 gap-y-2 py-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.3fr)_minmax(0,1fr)] md:items-baseline">
              <div>
                <p className="text-[17px] font-semibold">{lv.name} <span className="ml-1 text-sm font-normal text-muted">{lv.code}</span></p>
                <p className="mt-1 text-sm text-muted">{lv.pages === lv.delivery ? lv.pages : `${lv.pages}, ${lv.delivery}`}</p>
              </div>
              <p className="text-[15px] leading-relaxed text-ink-2">{lv.summary} <span className="text-muted">Hợp với: {lv.bestFor.toLowerCase()}.</span></p>
              <div className="md:text-right">
                <p className="tnum text-[22px] font-semibold tracking-[-0.01em]">{q.main} <span className="text-sm font-normal text-muted">{q.unit}</span></p>
                {q.lines.map((l) => <p key={l} className="tnum text-[13px] text-muted">{l}</p>)}
              </div>
            </div>
          );
        })}
      </div>
      <p className="mt-4 text-[13px] text-muted">Giảm giá nhiều năm chỉ áp dụng cho phí vận hành và phí thuê. Giá chưa gồm VAT (nếu có), tên miền và dịch vụ bên thứ ba.</p>
    </div>
  );
}
