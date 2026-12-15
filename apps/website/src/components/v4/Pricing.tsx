"use client";

import { useState } from "react";
import { pricing, type ModelId } from "@/config/pricing";
import { quote } from "@/lib/price-calc";
import { live } from "@/content/showroom";

/** Same three models, durations and numbers as V3 (src/config/pricing.ts, unchanged). Only the presentation is new. */
const models: { id: ModelId; t: string; d: string }[] = [
  { id: "A", t: "Mua, BizForge vận hành", d: "Trả phí thiết kế một lần. Năm đầu đã gồm hosting và bảo trì." },
  { id: "B", t: "Thuê theo tháng", d: "Chi phí ban đầu thấp. Thuê tối thiểu 12 tháng, có thể mua lại." },
  { id: "C", t: "Mua đứt, tự vận hành", d: "Nhận toàn bộ mã nguồn, tự thuê máy chủ." },
];

export function PricingV4({ l, home = "v4" }: { l: string; home?: string }) {
  const [model, setModel] = useState<ModelId>("A");
  const [dur, setDur] = useState(pricing.durations[0]);
  const current = models.find((m) => m.id === model)!;
  return (
    <div>
      {!pricing.approved && (
        <p role="note" className="mb-10 inline-block rounded-full bg-[#FFE9DF] px-4 py-2 text-[14px] text-[#9A2E06]">Bảng giá đề xuất, đang chờ duyệt. Chưa phải báo giá chính thức.</p>
      )}

      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="inline-flex w-full flex-col rounded-2xl bg-[#F0EFEA] p-1 sm:w-auto sm:flex-row sm:rounded-full" role="radiogroup" aria-label="Mô hình">
          {models.map((m) => (
            <button key={m.id} role="radio" aria-checked={model === m.id} onClick={() => setModel(m.id)}
              className={`rounded-full px-5 py-2.5 text-[14px] font-medium transition-colors ${model === m.id ? "bg-[#0E0E0C] text-white" : "text-[#3A3A36] hover:text-[#0E0E0C]"}`}>{m.t}</button>
          ))}
        </div>
        {model !== "C" && (
          <div className="flex flex-wrap items-center gap-2 text-[14px]" role="radiogroup" aria-label="Thời hạn">
            <span className="mr-1 text-[#5E5E58]">Thời hạn</span>
            {pricing.durations.map((d) => (
              <button key={d.id} role="radio" aria-checked={dur.id === d.id} onClick={() => setDur(d)}
                className={`rounded-full px-3.5 py-2 ring-1 transition-colors ${dur.id === d.id ? "bg-[#FF5B1F] text-[#0E0E0C] ring-[#FF5B1F]" : "ring-[#CFCEC7] hover:bg-[#F6F6F3]"}`}>
                {d.years} năm{d.discount ? `, giảm ${Math.round(d.discount * 100)}%` : ""}
              </button>
            ))}
          </div>
        )}
      </div>
      <p className="mt-4 text-[15px] text-[#5E5E58]">{current.d}</p>

      <div className="mt-10 border-b border-[#CFCEC7]" aria-live="polite">
        {pricing.levels.map((lv) => {
          const q = quote(lv, model, dur.years, dur.discount);
          const ex = live.filter((s) => s.level === lv.id);
          return (
            <div key={lv.id} className="grid gap-x-10 gap-y-5 border-t border-[#CFCEC7] py-9 lg:grid-cols-12">
              <div className="lg:col-span-3">
                <p className="text-[14px] text-[#5E5E58]">{lv.code}</p>
                <h3 className="mt-1 text-[clamp(1.6rem,2.4vw,2.1rem)] font-semibold leading-none tracking-[-0.03em]">{lv.name}</h3>
                <p className="mt-3 text-[14px] text-[#5E5E58]">{lv.pages === lv.delivery ? lv.pages : `${lv.pages} · ${lv.delivery}`}</p>
              </div>
              <div className="lg:col-span-5">
                <p className="text-[16px] leading-relaxed">{lv.summary}</p>
                <p className="mt-1 text-[14px] text-[#5E5E58]">Hợp với: {lv.bestFor.toLowerCase()}.</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {lv.includes.map((x) => <li key={x} className="rounded-full bg-[#F6F6F3] px-3 py-1.5 text-[13px] text-[#3A3A36]">{x}</li>)}
                </ul>
                {ex.length > 0 && (
                  <p className="mt-4 text-[14px] text-[#5E5E58]">Mẫu cùng mức:{" "}
                    {ex.map((s, i) => <span key={s.code}>{i > 0 && ", "}<a href={`/${l}/${home}/mau/${s.code}`} className="font-medium text-[#CF3E08] underline-offset-4 hover:underline">{s.name}</a></span>)}
                  </p>
                )}
              </div>
              <div className="lg:col-span-4 lg:text-right">
                <p className="tnum text-[clamp(1.75rem,2.6vw,2.4rem)] font-semibold leading-none tracking-[-0.03em]">{q.main}</p>
                {q.unit && <p className="mt-1.5 text-[14px] text-[#5E5E58]">{q.unit}</p>}
                <div className="mt-3 space-y-0.5">{q.lines.map((x) => <p key={x} className="tnum text-[13px] text-[#5E5E58]">{x}</p>)}</div>
              </div>
            </div>
          );
        })}
      </div>
      <p className="mt-5 text-[13px] text-[#5E5E58]">Giảm giá nhiều năm chỉ áp dụng cho phí vận hành và phí thuê. Giá chưa gồm VAT (nếu có), tên miền và dịch vụ bên thứ ba.</p>
    </div>
  );
}
