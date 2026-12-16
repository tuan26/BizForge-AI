"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { levels, live, type Level, type Sample } from "@/content/showroom";
import { IconChevron, IconDesktop, IconOpen, IconPhone, IconSearch } from "@/components/v4/icons";
import { registerInterest } from "@/components/v4/interest";
import { LivePreviewDialog } from "@/components/v5/LivePreview";
import { Curl } from "./Curl";
import { fmt, tr, type V6Dict } from "@/i18n/v6/util";

export type ShowT = Pick<V6Dict, "showroom" | "preview" | "vocab" | "levelNames" | "locale" | "samples">;

const PAGE = 12;
/** Phones: a compact two-column grid that starts with 6 samples (V6.1: the showroom was 5,000 px tall on mobile). */
const MPAGE = 6;
/** Cards in the first rows load immediately (no grey boxes on first view); the rest load lazily. */
const EAGER = 4;
const fold = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/gi, "d").toLowerCase();
const uniq = (a: string[]) => [...new Set(a)];
const RHYTHM = [8, 4, 4, 4, 4, 6, 6, 4, 4, 4];
const span: Record<number, string> = { 3: "lg:col-span-3", 4: "lg:col-span-4", 6: "lg:col-span-6", 8: "lg:col-span-8", 12: "lg:col-span-12" };
function widths(n: number) {
  const w = Array.from({ length: n }, (_, i) => RHYTHM[i % RHYTHM.length]);
  let start = 0, sum = 0;
  w.forEach((x, i) => { if (sum + x > 12) { start = i; sum = 0; } sum += x; });
  const tail = w.length - start;
  if (sum < 12 && tail > 0) {
    // A lone last item joins the row before it (2 → 3 × 4) instead of stretching across the page.
    let prev = start - 1; let k = 0; for (let acc = 0; prev >= 0 && acc < 12; prev--) { acc += w[prev]; k++; }
    if (tail === 1 && (k === 2 || k === 3)) for (let j = start - k; j <= start; j++) w[j] = 12 / (k + 1);
    else (tail === 2 ? [6, 6] : tail === 3 ? [4, 4, 4] : [12]).forEach((x, i) => { if (start + i < w.length) w[start + i] = x; });
  }
  return w;
}
/** Relative luminance (WCAG) of a #RRGGBB colour. */
function lum(hex: string) {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}

/** Screenshot with a branded placeholder: the sample's own colours + name, a quiet loader, and a fallback if the image fails. */
export function Shot({ s, view = "desktop", eager, className = "", t }: { s: Sample; view?: "desktop" | "mobile"; eager: boolean; className?: string; t: Pick<V6Dict, "showroom"> }) {
  const [state, setState] = useState<"load" | "ok" | "err">("load");
  const img = useRef<HTMLImageElement>(null);
  // An image that finished before hydration fires no onLoad: read its state once mounted.
  useEffect(() => { const el = img.current; if (el?.complete) setState(el.naturalWidth ? "ok" : "err"); }, [view]);
  const bg = s.palette[0] ?? "#F4F3EF";
  const fg = lum(bg) > 0.4 ? "#0E0E0C" : "#FFFFFF"; // text always readable on the sample's own colour
  const ac = s.palette.find((c) => Math.abs(lum(c) - lum(bg)) > 0.25) ?? fg;
  return (
    <div className={`relative h-full w-full overflow-hidden ${className}`} style={{ background: bg }}>
      {state !== "ok" && (
        <div className="absolute inset-0 flex flex-col justify-between p-5" style={{ color: fg }} aria-hidden={state === "load"}>
          <div className="flex justify-end gap-1.5">{s.palette.slice(0, 5).map((c) => <i key={c} className="h-1.5 w-7 rounded-full" style={{ background: c, boxShadow: "0 0 0 1px rgba(0,0,0,.08)" }} />)}</div>
          <div>
            <p className="h-sub !text-[clamp(1.4rem,2.4vw,2.2rem)]" style={{ color: fg }}>{s.name}</p>
            {state === "err"
              ? <p className="mt-1 text-[14px] opacity-80">{t.showroom.imgErr}</p>
              : <Curl fill={ac} className="loading-curl mt-3 size-5" />}
          </div>
        </div>
      )}
      {view === "desktop" ? (
        // eslint-disable-next-line @next/next/no-img-element -- static preview export, pre-sized webp
        <img ref={img} src={s.shots.desktop} alt={fmt(t.showroom.altDesktop, { name: s.name })} loading={eager ? "eager" : "lazy"} fetchPriority="low" decoding="async"
          onLoad={() => setState("ok")} onError={() => setState("err")}
          className={`h-full w-full object-cover object-top transition-[opacity,transform] duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.025] ${state === "ok" ? "opacity-100" : "opacity-0"} ${state === "err" ? "hidden" : ""}`} />
      ) : (
        <div className={`flex h-full items-end justify-center px-6 pt-6 ${state === "err" ? "hidden" : ""}`}>
          {/* eslint-disable-next-line @next/next/no-img-element -- static preview export */}
          <img ref={img} src={s.shots.mobile} alt={fmt(t.showroom.altMobile, { name: s.name })} loading={eager ? "eager" : "lazy"} decoding="async" onLoad={() => setState("ok")} onError={() => setState("err")}
            className={`h-full w-auto rounded-t-[18px] object-cover object-top shadow-[0_20px_40px_-16px_rgba(14,14,12,.45)] transition-[opacity,transform] duration-700 group-hover:-translate-y-2 ${state === "ok" ? "opacity-100" : "opacity-0"}`} />
        </div>
      )}
    </div>
  );
}

function Select({ label, all, value, options, onChange, render = (v: string) => v }: { label: string; all: string; value: string; options: string[]; onChange: (v: string) => void; render?: (v: string) => string }) {
  return (
    <label className="relative block min-w-0">
      <span className="sr-only">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)}
        className={`h-12 w-full appearance-none truncate border-b bg-transparent pr-8 text-[15px] focus:outline-none focus-visible:border-[var(--ink)] ${value ? "border-[var(--ink)] text-[var(--ink)]" : "border-[var(--line-2)] text-[var(--ink-2)]"}`}>
        <option value="">{all}</option>
        {options.map((o) => <option key={o} value={o}>{render(o)}</option>)}
      </select>
      <IconChevron className="pointer-events-none absolute right-1 top-1/2 size-4 -translate-y-1/2 text-[var(--muted)]" />
    </label>
  );
}

function Card({ s, w, i, view, l, onPreview, t, mHidden }: { s: Sample; w: number; i: number; view: "desktop" | "mobile"; l: string; onPreview: () => void; t: ShowT; mHidden: boolean }) {
  const lead = w >= 8, S = t.showroom;
  return (
    <article className={`group ${span[w]} ${mHidden ? "max-md:hidden" : ""}`}>
      <div className={`relative overflow-hidden rounded-[4px] ring-1 ring-black/[.06] max-md:!aspect-[4/3.2] ${w === 12 ? "aspect-[16/10] lg:aspect-[21/9]" : lead ? "aspect-[16/10]" : w === 6 ? "aspect-[16/10.5]" : "aspect-[4/3.1]"}`}>
        <Shot s={s} view={view} eager={i < EAGER} t={t} />
        <span className="absolute left-2 top-2 rounded-full bg-white/95 px-2 py-0.5 text-[11.5px] font-medium md:left-3 md:top-3 md:px-2.5 md:py-1 md:text-[12.5px]">{S.badge[s.kind]}</span>
        <div className="absolute inset-x-3 bottom-3 hidden translate-y-2 gap-2 opacity-0 transition-[opacity,transform] duration-300 group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 lg:flex">
          <button type="button" onClick={onPreview} className="min-h-11 rounded-full bg-[var(--ink)] px-4 text-[14px] font-medium text-white">{S.live}</button>
          <a href={s.href} className="inline-flex min-h-11 items-center gap-1 rounded-full bg-white px-4 text-[14px] font-medium">{S.open}<IconOpen /></a>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-[1fr_auto] items-baseline gap-x-4 border-t border-[var(--ink)] pt-2.5 md:mt-4 md:pt-3">
        <h3 className={`${lead ? "h-sub" : "h-card"} max-md:!text-[16px] max-md:!leading-tight`}><a href={`/${l}/v6/mau/${s.code}`} className="underline-offset-[5px] hover:underline hover:decoration-[var(--or)] hover:decoration-2">{s.name}</a></h3>
        <span className="idx max-md:hidden">{s.code}</span>
        <p className="col-span-2 mt-1 text-[13px] text-[var(--ink-2)] md:text-[14.5px]">{tr(t, s.industry)}<span className="max-md:hidden"> · {s.style} · {t.levelNames[s.level]}</span></p>
        {lead && <p className="col-span-2 mt-2 max-md:hidden max-w-[56ch] text-[15px] text-[var(--muted)]">{t.samples[s.code]?.summary ?? s.summary}</p>}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 max-md:hidden">
        <button type="button" onClick={onPreview} className="min-h-11 text-[14.5px] font-medium underline underline-offset-4 lg:hidden">{S.live}</button>
        <a href={s.href} className="inline-flex min-h-11 items-center gap-1 text-[14.5px] font-medium underline underline-offset-4 lg:hidden">{S.open}<IconOpen /></a>
        <button type="button" onClick={() => registerInterest(fmt(S.similarInterest, { name: s.name }))} className="group/b inline-flex min-h-11 items-center gap-1.5 text-[14.5px] font-medium">
          <span className="underline decoration-[var(--or)] decoration-2 underline-offset-[5px] group-hover/b:decoration-[var(--ink)]">{S.request}</span>
        </button>
      </div>
    </article>
  );
}

/** Index view: one row per sample, built for 100–200 entries (scan by name, industry, level). */
function IndexList({ list, l, onPreview, t }: { list: Sample[]; l: string; onPreview: (s: Sample) => void; t: ShowT }) {
  const c = t.showroom.cols;
  return (
    <div className="mt-8 border-t border-[var(--ink)]">
      <div className="idx hidden grid-cols-12 gap-4 border-b border-[var(--line)] py-3 md:grid"><span className="col-span-1">{c.code}</span><span className="col-span-3">{c.name}</span><span className="col-span-3">{c.industry}</span><span className="col-span-2">{c.style}</span><span className="col-span-2">{c.level}</span></div>
      <ul>
        {list.map((s) => (
          <li key={s.code} className="group grid grid-cols-[72px_1fr] items-center gap-x-4 gap-y-1 border-b border-[var(--line)] py-3 md:grid-cols-12">
            <div className="row-span-2 aspect-[4/3] w-[72px] overflow-hidden rounded-[3px] md:col-span-1 md:row-span-1 md:w-auto"><Shot s={s} eager={false} t={t} /></div>
            <a href={`/${l}/v6/mau/${s.code}`} className="h-card !text-[17px] hover:underline md:col-span-3">{s.name}<span className="idx ml-2 md:hidden">{s.code}</span></a>
            <span className="text-[14.5px] text-[var(--ink-2)] md:col-span-3">{tr(t, s.industry)}<span className="md:hidden"> · {t.levelNames[s.level]}</span></span>
            <span className="hidden text-[14.5px] text-[var(--ink-2)] md:col-span-2 md:block">{s.style}</span>
            <span className="hidden text-[14.5px] text-[var(--ink-2)] md:col-span-2 md:block">{t.levelNames[s.level]}</span>
            <button type="button" onClick={() => onPreview(s)} className="col-start-2 min-h-11 justify-self-start text-[14px] font-medium underline underline-offset-4 md:col-span-1 md:col-start-auto md:justify-self-end">{t.showroom.view}</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Showroom V6: Swiss filter bar, gallery grid or index list, branded placeholders. Every option derives from the catalog. */
export function ShowroomV6({ l, t }: { l: string; t: ShowT }) {
  const S = t.showroom, L = (x: string) => tr(t, x);
  const [ind, setInd] = useState(""); const [q, setQ] = useState(""); const [sty, setSty] = useState(""); const [lvl, setLvl] = useState(""); const [fn, setFn] = useState("");
  const [view, setView] = useState<"desktop" | "mobile">("desktop"); const [mode, setMode] = useState<"grid" | "index">("grid");
  const [shown, setShown] = useState(PAGE); const [mShown, setMShown] = useState(MPAGE); const [fOpen, setFOpen] = useState(false); const [preview, setPreview] = useState<Sample | null>(null);
  const opts = useMemo(() => {
    const byLabel = (a: string[]) => uniq(a).sort((x, y) => tr(t, x).localeCompare(tr(t, y), t.locale));
    return { ind: byLabel(live.map((s) => s.industry)), sty: byLabel(live.map((s) => s.style)), fn: byLabel(live.flatMap((s) => s.functions)), lvl: (Object.keys(levels) as Level[]).filter((x) => live.some((s) => s.level === x)) };
  }, [t]);
  const list = useMemo(() => {
    const k = fold(q.trim());
    const r = live.filter((s) => (!ind || s.industry === ind) && (!sty || s.style === sty) && (!lvl || s.level === lvl) && (!fn || s.functions.includes(fn))
      && (!k || fold([s.code, s.name, s.industry, L(s.industry), s.style, s.summary, t.samples[s.code]?.summary ?? "", ...s.functions, ...s.functions.map(L)].join(" ")).includes(k)));
    return [...r].sort((a, b) => (a.hero ?? 99) - (b.hero ?? 99) || b.added.localeCompare(a.added));
  }, [q, ind, sty, lvl, fn, t]); // eslint-disable-line react-hooks/exhaustive-deps
  const any = q || ind || sty || lvl || fn;
  const reset = () => { setQ(""); setInd(""); setSty(""); setLvl(""); setFn(""); setShown(PAGE); setMShown(MPAGE); };
  const nf = [sty, lvl, fn].filter(Boolean).length;
  const ws = widths(Math.min(shown, list.length));
  return (
    <div>
      <div className="-mx-5 overflow-x-auto px-5 md:mx-0 md:px-0" role="group" aria-label={S.byIndustry}>
        <div className="flex w-max gap-1.5 pb-1">
          {["", ...opts.ind].map((o) => (
            <button key={o || "all"} type="button" aria-pressed={ind === o} onClick={() => { setInd(o); setShown(PAGE); }}
              className={`min-h-11 rounded-full px-4 text-[15px] transition-colors ${ind === o ? "bg-[var(--ink)] text-white" : "text-[var(--ink-2)] ring-1 ring-[var(--line-2)] hover:ring-[var(--ink)]"}`}>
              {o ? L(o) : S.all} <span className="text-[12.5px] tabular-nums opacity-60">{o ? live.filter((s) => s.industry === o).length : live.length}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-x-5 gap-y-2 md:grid-cols-[minmax(0,1.5fr)_repeat(3,minmax(0,1fr))_auto]">
        <label className="relative col-span-2 block md:col-span-1">
          <span className="sr-only">{S.search}</span>
          <IconSearch className="pointer-events-none absolute left-0 top-1/2 size-4 -translate-y-1/2 text-[var(--muted)]" />
          <input type="search" value={q} onChange={(e) => { setQ(e.target.value); setShown(PAGE); }} placeholder={S.searchPh}
            className="h-12 w-full border-b border-[var(--line-2)] bg-transparent pl-7 pr-2 text-[15px] placeholder:text-[#76756E] focus:border-[var(--ink)] focus:outline-none" />
        </label>
        <button type="button" onClick={() => setFOpen((o) => !o)} aria-expanded={fOpen} aria-controls="sr-filters" className="col-span-2 flex min-h-11 items-center justify-between border-b border-[var(--line-2)] text-[15px] md:hidden">
          <span>{S.filters}{nf > 0 && <span className="ml-2 rounded-full bg-[var(--ink)] px-2 py-0.5 text-[12px] text-white">{nf}</span>}</span>
          <IconChevron className={`size-4 transition-transform ${fOpen ? "rotate-180" : ""}`} />
        </button>
        <div id="sr-filters" className={`col-span-2 grid-cols-2 gap-x-5 gap-y-2 md:contents ${fOpen ? "grid" : "hidden"}`}>
        <Select label={S.style} all={fmt(S.allOf, { label: S.style })} value={sty} options={opts.sty} onChange={(v) => { setSty(v); setShown(PAGE); }} />
        <Select label={S.level} all={fmt(S.allOf, { label: S.level })} value={lvl} options={opts.lvl} onChange={(v) => { setLvl(v); setShown(PAGE); }} render={(v) => t.levelNames[v]} />
        <Select label={S.fn} all={fmt(S.allOf, { label: S.fn })} value={fn} options={opts.fn} onChange={(v) => { setFn(v); setShown(PAGE); }} render={L} />
        <div className="col-span-2 flex gap-2 pt-2 md:col-span-1 md:pt-0">
          <div role="group" aria-label={S.display} className="flex h-11 rounded-full p-1 ring-1 ring-[var(--line-2)]">
            {(["grid", "index"] as const).map((m) => (
              <button key={m} type="button" aria-pressed={mode === m} onClick={() => setMode(m)} className={`rounded-full px-3 text-[13.5px] font-medium ${mode === m ? "bg-[var(--ink)] text-white" : "text-[var(--ink-2)]"}`}>{m === "grid" ? S.grid : S.list}</button>
            ))}
          </div>
          {mode === "grid" && (
            <div role="group" aria-label={S.viewOn} className="flex h-11 rounded-full p-1 ring-1 ring-[var(--line-2)]">
              {(["desktop", "mobile"] as const).map((v) => (
                <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)} aria-label={v === "desktop" ? S.viewDesktop : S.viewMobile}
                  className={`grid w-10 place-items-center rounded-full ${view === v ? "bg-[var(--ink)] text-white" : "text-[var(--muted)] hover:text-[var(--ink)]"}`}>{v === "desktop" ? <IconDesktop /> : <IconPhone />}</button>
              ))}
            </div>
          )}
        </div>
        </div>
      </div>
      <p className="mt-5 text-[14.5px] text-[var(--muted)]" aria-live="polite">
        {fmt(S.count, { n: list.length })} · {list.every((s) => s.kind === "concept") ? S.allConcept : fmt(S.mixed, { c: list.filter((s) => s.kind === "concept").length, t: list.filter((s) => s.kind === "licensed-template").length })}
        {any && <> · <button type="button" onClick={reset} className="underline underline-offset-4 hover:text-[var(--ink)]">{S.clear}</button></>}
      </p>
      {list.length === 0 ? (
        <div className="mt-8 border-y border-[var(--line-2)] px-2 py-16 text-center">
          <Curl className="mx-auto size-8" />
          <p className="h-sub mt-4">{S.none}</p>
          <p className="mx-auto mt-2 max-w-md text-[15px] text-[var(--muted)]">{S.noneLede}</p>
          <button type="button" onClick={() => registerInterest(fmt(S.customInterest, { x: [ind && L(ind), sty, fn && L(fn), q].filter(Boolean).join(", ") }))} className="mt-6 min-h-12 rounded-full bg-[var(--or)] px-6 text-[15px] font-semibold">{S.custom}</button>
        </div>
      ) : mode === "index" ? (
        <IndexList list={list} l={l} onPreview={setPreview} t={t} />
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 md:mt-8 md:gap-x-6 md:gap-y-14 lg:grid-cols-12">
          {list.slice(0, shown).map((s, i) => <Card key={s.code} s={s} w={ws[i]} i={i} view={view} l={l} onPreview={() => setPreview(s)} t={t} mHidden={i >= mShown} />)}
        </div>
      )}
      {mode === "grid" && list.length > mShown && (
        <div className="mt-10 text-center md:hidden"><button type="button" onClick={() => { setMShown((n) => n + MPAGE); setShown((n) => Math.max(n, mShown + MPAGE)); }} className="min-h-12 rounded-full px-7 text-[15px] font-medium ring-1 ring-[var(--ink)]">{fmt(S.more, { n: Math.min(MPAGE, list.length - mShown) })}</button></div>
      )}
      {mode === "grid" && list.length > shown && (
        <div className="mt-14 text-center max-md:hidden"><button type="button" onClick={() => setShown((n) => n + PAGE)} className="min-h-12 rounded-full px-7 text-[15px] font-medium ring-1 ring-[var(--ink)] hover:bg-[var(--ink)] hover:text-white">{fmt(S.more, { n: Math.min(PAGE, list.length - shown) })}</button></div>
      )}
      {preview && <LivePreviewDialog s={preview} l={l} home="v6" onClose={() => setPreview(null)} t={t.preview} />}
    </div>
  );
}
