"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { kinds, levels, live, type Level, type Sample } from "@/content/showroom";
import { IconChevron, IconDesktop, IconOpen, IconPhone, IconSearch } from "@/components/v4/icons";
import { registerInterest } from "@/components/v4/interest";
import { LivePreviewDialog } from "@/components/v5/LivePreview";
import { Curl } from "./Curl";

const PAGE = 12;
/** Cards in the first rows load immediately (no grey boxes on first view); the rest load lazily. */
const EAGER = 4;
const fold = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/gi, "d").toLowerCase();
const uniq = (a: string[]) => [...new Set(a)].sort((x, y) => x.localeCompare(y, "vi"));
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
const badge = (s: Sample) => (s.kind === "client" ? "Dự án khách hàng" : s.kind === "licensed-template" ? "Template tuỳ biến" : "Concept");

/** Screenshot with a branded placeholder: the sample's own colours + name, a quiet loader, and a fallback if the image fails. */
export function Shot({ s, view = "desktop", eager, className = "" }: { s: Sample; view?: "desktop" | "mobile"; eager: boolean; className?: string }) {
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
              ? <p className="mt-1 text-[14px] opacity-80">Ảnh xem trước chưa tải được. Mở bản chạy thật để xem mẫu.</p>
              : <Curl fill={ac} className="loading-curl mt-3 size-5" />}
          </div>
        </div>
      )}
      {view === "desktop" ? (
        // eslint-disable-next-line @next/next/no-img-element -- static preview export, pre-sized webp
        <img ref={img} src={s.shots.desktop} alt={`Website concept ${s.name}, phiên bản máy tính`} loading={eager ? "eager" : "lazy"} fetchPriority="low" decoding="async"
          onLoad={() => setState("ok")} onError={() => setState("err")}
          className={`h-full w-full object-cover object-top transition-[opacity,transform] duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.025] ${state === "ok" ? "opacity-100" : "opacity-0"} ${state === "err" ? "hidden" : ""}`} />
      ) : (
        <div className={`flex h-full items-end justify-center px-6 pt-6 ${state === "err" ? "hidden" : ""}`}>
          {/* eslint-disable-next-line @next/next/no-img-element -- static preview export */}
          <img ref={img} src={s.shots.mobile} alt={`Website concept ${s.name}, phiên bản điện thoại`} loading={eager ? "eager" : "lazy"} decoding="async" onLoad={() => setState("ok")} onError={() => setState("err")}
            className={`h-full w-auto rounded-t-[18px] object-cover object-top shadow-[0_20px_40px_-16px_rgba(14,14,12,.45)] transition-[opacity,transform] duration-700 group-hover:-translate-y-2 ${state === "ok" ? "opacity-100" : "opacity-0"}`} />
        </div>
      )}
    </div>
  );
}

function Select({ label, value, options, onChange, render = (v: string) => v }: { label: string; value: string; options: string[]; onChange: (v: string) => void; render?: (v: string) => string }) {
  return (
    <label className="relative block min-w-0">
      <span className="sr-only">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)}
        className={`h-12 w-full appearance-none truncate border-b bg-transparent pr-8 text-[15px] focus:outline-none focus-visible:border-[var(--ink)] ${value ? "border-[var(--ink)] text-[var(--ink)]" : "border-[var(--line-2)] text-[var(--ink-2)]"}`}>
        <option value="">{label}: tất cả</option>
        {options.map((o) => <option key={o} value={o}>{render(o)}</option>)}
      </select>
      <IconChevron className="pointer-events-none absolute right-1 top-1/2 size-4 -translate-y-1/2 text-[var(--muted)]" />
    </label>
  );
}

function Card({ s, w, i, view, l, onPreview }: { s: Sample; w: number; i: number; view: "desktop" | "mobile"; l: string; onPreview: () => void }) {
  const lead = w >= 8;
  return (
    <article className={`group ${span[w]}`}>
      <div className={`relative overflow-hidden rounded-[4px] ring-1 ring-black/[.06] ${w === 12 ? "aspect-[16/10] lg:aspect-[21/9]" : lead ? "aspect-[16/10]" : w === 6 ? "aspect-[16/10.5]" : "aspect-[4/3.1]"}`}>
        <Shot s={s} view={view} eager={i < EAGER} />
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[12.5px] font-medium">{badge(s)}</span>
        <div className="absolute inset-x-3 bottom-3 hidden translate-y-2 gap-2 opacity-0 transition-[opacity,transform] duration-300 group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 lg:flex">
          <button type="button" onClick={onPreview} className="min-h-11 rounded-full bg-[var(--ink)] px-4 text-[14px] font-medium text-white">Xem trực tiếp</button>
          <a href={s.href} className="inline-flex min-h-11 items-center gap-1 rounded-full bg-white px-4 text-[14px] font-medium">Mở website<IconOpen /></a>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-[1fr_auto] items-baseline gap-x-4 border-t border-[var(--ink)] pt-3">
        <h3 className={lead ? "h-sub" : "h-card"}><a href={`/${l}/v6/mau/${s.code}`} className="underline-offset-[5px] hover:underline hover:decoration-[var(--or)] hover:decoration-2">{s.name}</a></h3>
        <span className="idx">{s.code}</span>
        <p className="col-span-2 mt-1 text-[14.5px] text-[var(--ink-2)]">{s.industry} · {s.style} · {levels[s.level].name}</p>
        {lead && <p className="col-span-2 mt-2 max-w-[56ch] text-[15px] text-[var(--muted)]">{s.summary}</p>}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1">
        <button type="button" onClick={onPreview} className="min-h-11 text-[14.5px] font-medium underline underline-offset-4 lg:hidden">Xem trực tiếp</button>
        <a href={s.href} className="inline-flex min-h-11 items-center gap-1 text-[14.5px] font-medium underline underline-offset-4 lg:hidden">Mở website<IconOpen /></a>
        <button type="button" onClick={() => registerInterest(`Mẫu tương tự ${s.name}`)} className="group/b inline-flex min-h-11 items-center gap-1.5 text-[14.5px] font-medium">
          <span className="underline decoration-[var(--or)] decoration-2 underline-offset-[5px] group-hover/b:decoration-[var(--ink)]">Yêu cầu thiết kế theo mẫu này</span>
        </button>
      </div>
    </article>
  );
}

/** Index view: one row per sample, built for 100–200 entries (scan by name, industry, level). */
function IndexList({ list, l, onPreview }: { list: Sample[]; l: string; onPreview: (s: Sample) => void }) {
  return (
    <div className="mt-8 border-t border-[var(--ink)]">
      <div className="idx hidden grid-cols-12 gap-4 border-b border-[var(--line)] py-3 md:grid"><span className="col-span-1">Mã</span><span className="col-span-3">Tên mẫu</span><span className="col-span-3">Ngành</span><span className="col-span-2">Phong cách</span><span className="col-span-2">Gói</span></div>
      <ul>
        {list.map((s) => (
          <li key={s.code} className="group grid grid-cols-[72px_1fr] items-center gap-x-4 gap-y-1 border-b border-[var(--line)] py-3 md:grid-cols-12">
            <div className="row-span-2 aspect-[4/3] w-[72px] overflow-hidden rounded-[3px] md:col-span-1 md:row-span-1 md:w-auto"><Shot s={s} eager={false} /></div>
            <a href={`/${l}/v6/mau/${s.code}`} className="h-card !text-[17px] hover:underline md:col-span-3">{s.name}<span className="idx ml-2 md:hidden">{s.code}</span></a>
            <span className="text-[14.5px] text-[var(--ink-2)] md:col-span-3">{s.industry}<span className="md:hidden"> · {levels[s.level].name}</span></span>
            <span className="hidden text-[14.5px] text-[var(--ink-2)] md:col-span-2 md:block">{s.style}</span>
            <span className="hidden text-[14.5px] text-[var(--ink-2)] md:col-span-2 md:block">{levels[s.level].name}</span>
            <button type="button" onClick={() => onPreview(s)} className="col-start-2 min-h-11 justify-self-start text-[14px] font-medium underline underline-offset-4 md:col-span-1 md:col-start-auto md:justify-self-end">Xem</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Showroom V6: Swiss filter bar, gallery grid or index list, branded placeholders. Every option derives from the catalog. */
export function ShowroomV6({ l }: { l: string }) {
  const [ind, setInd] = useState(""); const [q, setQ] = useState(""); const [sty, setSty] = useState(""); const [lvl, setLvl] = useState(""); const [fn, setFn] = useState("");
  const [view, setView] = useState<"desktop" | "mobile">("desktop"); const [mode, setMode] = useState<"grid" | "index">("grid");
  const [shown, setShown] = useState(PAGE); const [preview, setPreview] = useState<Sample | null>(null);
  const opts = useMemo(() => ({ ind: uniq(live.map((s) => s.industry)), sty: uniq(live.map((s) => s.style)), fn: uniq(live.flatMap((s) => s.functions)), lvl: (Object.keys(levels) as Level[]).filter((x) => live.some((s) => s.level === x)) }), []);
  const list = useMemo(() => {
    const t = fold(q.trim());
    const r = live.filter((s) => (!ind || s.industry === ind) && (!sty || s.style === sty) && (!lvl || s.level === lvl) && (!fn || s.functions.includes(fn))
      && (!t || fold([s.code, s.name, s.industry, s.style, s.summary, ...s.functions].join(" ")).includes(t)));
    return [...r].sort((a, b) => Number(!!b.featured) - Number(!!a.featured) || b.added.localeCompare(a.added));
  }, [q, ind, sty, lvl, fn]);
  const any = q || ind || sty || lvl || fn;
  const reset = () => { setQ(""); setInd(""); setSty(""); setLvl(""); setFn(""); setShown(PAGE); };
  const ws = widths(Math.min(shown, list.length));
  return (
    <div>
      <div className="-mx-5 overflow-x-auto px-5 md:mx-0 md:px-0" role="group" aria-label="Lọc theo ngành">
        <div className="flex w-max gap-1.5 pb-1">
          {["", ...opts.ind].map((o) => (
            <button key={o || "all"} type="button" aria-pressed={ind === o} onClick={() => { setInd(o); setShown(PAGE); }}
              className={`min-h-11 rounded-full px-4 text-[15px] transition-colors ${ind === o ? "bg-[var(--ink)] text-white" : "text-[var(--ink-2)] ring-1 ring-[var(--line-2)] hover:ring-[var(--ink)]"}`}>
              {o || "Tất cả"} <span className="text-[12.5px] tabular-nums opacity-60">{o ? live.filter((s) => s.industry === o).length : live.length}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-x-5 gap-y-2 md:grid-cols-[minmax(0,1.5fr)_repeat(3,minmax(0,1fr))_auto]">
        <label className="relative col-span-2 block md:col-span-1">
          <span className="sr-only">Tìm mẫu</span>
          <IconSearch className="pointer-events-none absolute left-0 top-1/2 size-4 -translate-y-1/2 text-[var(--muted)]" />
          <input type="search" value={q} onChange={(e) => { setQ(e.target.value); setShown(PAGE); }} placeholder="Tìm theo tên, ngành, chức năng"
            className="h-12 w-full border-b border-[var(--line-2)] bg-transparent pl-7 pr-2 text-[15px] placeholder:text-[#76756E] focus:border-[var(--ink)] focus:outline-none" />
        </label>
        <Select label="Phong cách" value={sty} options={opts.sty} onChange={(v) => { setSty(v); setShown(PAGE); }} />
        <Select label="Gói" value={lvl} options={opts.lvl} onChange={(v) => { setLvl(v); setShown(PAGE); }} render={(v) => levels[v as Level].name} />
        <Select label="Chức năng" value={fn} options={opts.fn} onChange={(v) => { setFn(v); setShown(PAGE); }} />
        <div className="col-span-2 flex gap-2 pt-2 md:col-span-1 md:pt-0">
          <div role="group" aria-label="Kiểu hiển thị" className="flex h-11 rounded-full p-1 ring-1 ring-[var(--line-2)]">
            {(["grid", "index"] as const).map((m) => (
              <button key={m} type="button" aria-pressed={mode === m} onClick={() => setMode(m)} className={`rounded-full px-3 text-[13.5px] font-medium ${mode === m ? "bg-[var(--ink)] text-white" : "text-[var(--ink-2)]"}`}>{m === "grid" ? "Lưới" : "Danh sách"}</button>
            ))}
          </div>
          {mode === "grid" && (
            <div role="group" aria-label="Xem trên" className="flex h-11 rounded-full p-1 ring-1 ring-[var(--line-2)]">
              {(["desktop", "mobile"] as const).map((v) => (
                <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)} aria-label={v === "desktop" ? "Xem bản máy tính" : "Xem bản điện thoại"}
                  className={`grid w-10 place-items-center rounded-full ${view === v ? "bg-[var(--ink)] text-white" : "text-[var(--muted)] hover:text-[var(--ink)]"}`}>{v === "desktop" ? <IconDesktop /> : <IconPhone />}</button>
              ))}
            </div>
          )}
        </div>
      </div>
      <p className="mt-5 text-[14.5px] text-[var(--muted)]" aria-live="polite">
        {list.length} mẫu{list.every((s) => s.kind === "concept") ? <> · {kinds.concept}</> : <> · {list.filter((s) => s.kind === "concept").length} concept, {list.filter((s) => s.kind === "licensed-template").length} template có giấy phép do BizForge tuỳ biến</>}
        {any && <> · <button type="button" onClick={reset} className="underline underline-offset-4 hover:text-[var(--ink)]">Xoá bộ lọc</button></>}
      </p>
      {list.length === 0 ? (
        <div className="mt-8 border-y border-[var(--line-2)] px-2 py-16 text-center">
          <Curl className="mx-auto size-8" />
          <p className="h-sub mt-4">Chưa có mẫu khớp với lựa chọn này.</p>
          <p className="mx-auto mt-2 max-w-md text-[15px] text-[var(--muted)]">BizForge có thể dựng bản mẫu riêng cho doanh nghiệp của bạn để bạn bấm thử trước khi quyết định.</p>
          <button type="button" onClick={() => registerInterest(`Mẫu riêng: ${[ind, sty, fn, q].filter(Boolean).join(", ")}`)} className="mt-6 min-h-12 rounded-full bg-[var(--or)] px-6 text-[15px] font-semibold">Nhận thiết kế mẫu riêng</button>
        </div>
      ) : mode === "index" ? (
        <IndexList list={list} l={l} onPreview={setPreview} />
      ) : (
        <div className="mt-8 grid gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-12">
          {list.slice(0, shown).map((s, i) => <Card key={s.code} s={s} w={ws[i]} i={i} view={view} l={l} onPreview={() => setPreview(s)} />)}
        </div>
      )}
      {mode === "grid" && list.length > shown && (
        <div className="mt-14 text-center"><button type="button" onClick={() => setShown((n) => n + PAGE)} className="min-h-12 rounded-full px-7 text-[15px] font-medium ring-1 ring-[var(--ink)] hover:bg-[var(--ink)] hover:text-white">Xem thêm {Math.min(PAGE, list.length - shown)} mẫu</button></div>
      )}
      {preview && <LivePreviewDialog s={preview} l={l} home="v6" onClose={() => setPreview(null)} />}
    </div>
  );
}
