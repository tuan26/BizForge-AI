"use client";
import { useDays } from "@/components/concepts/useDays";

const box = "min-h-11 border px-3 text-[14px] transition-colors";
const on = "border-[var(--cx-ink,#111)] bg-[var(--cx-ink,#111)] text-[var(--cx-bg,#fff)]";
const off = "border-[var(--cx-line,rgba(0,0,0,.15))] hover:border-[var(--cx-ink,#111)]";

/** Single choice as a row of buttons (time slots, seating, sizes). Controlled. */
export function Segmented<T extends string>({ legend, options, value, onChange, disabled = [] }: { legend: string; options: readonly T[]; value: T; onChange: (v: T) => void; disabled?: readonly T[] }) {
  return (
    <fieldset className="min-w-0">
      <legend className="text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--cx-muted,#666)]">{legend}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((o) => (
          <button key={o} type="button" aria-pressed={value === o} disabled={disabled.includes(o)} onClick={() => onChange(o)}
                  className={`${box} ${value === o ? on : off} disabled:cursor-not-allowed disabled:opacity-35`}>{o}</button>
        ))}
      </div>
    </fieldset>
  );
}

/** − n + counter (guests, quantity). */
export function Stepper({ legend, value, onChange, min = 1, max = 20, unit = "" }: { legend: string; value: number; onChange: (n: number) => void; min?: number; max?: number; unit?: string }) {
  return (
    <fieldset className="min-w-0">
      <legend className="text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--cx-muted,#666)]">{legend}</legend>
      <div className="mt-3 inline-flex items-center border border-[var(--cx-line,rgba(0,0,0,.15))]">
        <button type="button" className="size-11 text-[18px] disabled:opacity-30" aria-label={`Giảm ${legend.toLowerCase()}`} disabled={value <= min} onClick={() => onChange(value - 1)}>−</button>
        <output className="tnum w-14 text-center text-[18px]" aria-live="polite">{value}{unit && <span className="sr-only"> {unit}</span>}</output>
        <button type="button" className="size-11 text-[18px] disabled:opacity-30" aria-label={`Tăng ${legend.toLowerCase()}`} disabled={value >= max} onClick={() => onChange(value + 1)}>+</button>
      </div>
    </fieldset>
  );
}

const DOW = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
/** Next `count` days from tomorrow as day buttons (client-only dates, no hydration mismatch). */
export function DayPicker({ legend, count = 8, skipDow, value, onChange }: { legend: string; count?: number; skipDow?: number; value: number; onChange: (i: number, d: Date) => void }) {
  const days = useDays(count, skipDow);
  return (
    <fieldset className="min-w-0">
      <legend className="text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--cx-muted,#666)]">{legend}</legend>
      <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
        {days.length === 0 && <span className="h-14 text-[14px] text-[var(--cx-muted,#666)]">Đang tải lịch…</span>}
        {days.map((d, i) => (
          <button key={d.toDateString()} type="button" aria-pressed={i === value} onClick={() => onChange(i, d)}
                  className={`relative flex min-w-14 shrink-0 flex-col items-center border px-2 py-2 ${i === value ? on : off}`}>
            <span aria-hidden className="text-[10px] font-semibold tracking-wider">{DOW[d.getDay()]}</span>
            <span aria-hidden className="tnum text-[20px] leading-tight">{d.getDate()}</span>
            <span className="sr-only">{d.toLocaleDateString("vi-VN", { weekday: "long", day: "numeric", month: "numeric" })}</span>
          </button>
        ))}
      </div>
    </fieldset>
  );
}
