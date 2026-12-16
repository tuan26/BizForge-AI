"use client";
import { useId, useRef, useState, type ReactNode } from "react";

/** Accessible tabs (WAI-ARIA tabs pattern): arrow keys, Home/End, roving tabindex. Themed by --cx-* vars. */
export function Tabs({ label, tabs, initial = 0, className = "" }: { label: string; tabs: { label: string; content: ReactNode }[]; initial?: number; className?: string }) {
  const [i, setI] = useState(initial); const id = useId(); const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const go = (n: number) => { const k = (n + tabs.length) % tabs.length; setI(k); refs.current[k]?.focus(); };
  return (
    <div className={className}>
      <div role="tablist" aria-label={label} className="flex flex-wrap gap-2"
           onKeyDown={(e) => { const m = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 } as Record<string, number>; if (e.key in m) { e.preventDefault(); go(m[e.key]); } }}>
        {tabs.map((t, k) => (
          <button key={t.label} ref={(el) => { refs.current[k] = el; }} role="tab" type="button" id={`${id}-t${k}`} aria-selected={k === i} aria-controls={`${id}-p${k}`} tabIndex={k === i ? 0 : -1}
                  onClick={() => setI(k)}
                  className={`min-h-11 rounded-full px-4 text-[14px] font-medium transition-colors ${k === i ? "bg-[var(--cx-ink,#111)] text-[var(--cx-bg,#fff)]" : "ring-1 ring-inset ring-[var(--cx-line,rgba(0,0,0,.15))] hover:bg-black/5"}`}>
            {t.label}
          </button>
        ))}
      </div>
      {tabs.map((t, k) => (
        <div key={t.label} role="tabpanel" id={`${id}-p${k}`} aria-labelledby={`${id}-t${k}`} hidden={k !== i} tabIndex={0} className="mt-6 focus-visible:outline-2">{t.content}</div>
      ))}
    </div>
  );
}
