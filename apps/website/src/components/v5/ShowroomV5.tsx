"use client";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { kinds, levels, live, type Level, type Sample } from "@/content/showroom";
import { IconChevron, IconDesktop, IconOpen, IconPhone, IconSearch } from "@/components/v4/icons";
import { registerInterest } from "@/components/v4/interest";
import { LivePreviewDialog } from "./LivePreview";

const PAGE = 12;
const fold = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/gi, "d").toLowerCase();
const uniq = (a: string[]) => [...new Set(a)].sort((x, y) => x.localeCompare(y, "vi"));
// Editorial rhythm on a 12-col grid: wide + narrow, three equal, narrow + wide, three equal…
const RHYTHM = [7, 5, 4, 4, 4, 5, 7, 4, 4, 4];
const span: Record<number, string> = { 4: "lg:col-span-4", 5: "lg:col-span-5", 6: "lg:col-span-6", 7: "lg:col-span-7", 8: "lg:col-span-8", 12: "lg:col-span-12" };
/** Widths for n items; a short last row is closed by widening its items so no sample is left alone with an empty gap. */
function widths(n: number) {
  const w = Array.from({ length: n }, (_, i) => RHYTHM[i % RHYTHM.length]);
  let start = 0, sum = 0;
  w.forEach((x, i) => { if (sum + x > 12) { start = i; sum = 0; } sum += x; });
  const tail = w.length - start;
  if (sum < 12 && tail > 0) { const even = tail === 1 ? [12] : tail === 2 ? [7, 5] : [4, 4, 4]; even.forEach((x, k) => { w[start + k] = x; }); }
  return w;
}
const badge = (s: Sample) => (s.kind === "client" ? "Dự án khách hàng" : s.kind === "licensed-template" ? "Template tuỳ biến" : "Concept");

function Select({ label, value, options, onChange, render = (v: string) => v }: { label: string; value: string; options: string[]; onChange: (v: string) => void; render?: (v: string) => string }) {
  return (
    <label className="relative block min-w-0">
      <span className="sr-only">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)}
        className={`h-12 w-full appearance-none truncate rounded-full border bg-white pl-5 pr-10 text-[15px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--or)] ${value ? "border-[var(--ink)]" : "border-[var(--line-2)] text-[var(--muted)]"}`}>
        <option value="">{label}: tất cả</option>
        {options.map((o) => <option key={o} value={o}>{render(o)}</option>)}
      </select>
      <IconChevron className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-[var(--muted)]" />
    </label>
  );
}

function Item({ s, w, view, l, onPreview, lead }: { s: Sample; w: number; view: "desktop" | "mobile"; l: string; onPreview: () => void; lead: boolean }) {
  const detail = `/${l}/v5/mau/${s.code}`;
  return (
    <motion.article layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }} className={`group ${span[w]}`}>
      <div className={`relative overflow-hidden rounded-[6px] bg-[var(--stage)] ${w === 12 ? "aspect-[16/10.5] lg:aspect-[21/9]" : w === 7 ? "aspect-[16/10.5]" : w === 5 ? "aspect-[4/3.75] lg:aspect-[16/10.5]" : "aspect-[16/11]"}`}>
        {view === "desktop" ? (
          // eslint-disable-next-line @next/next/no-img-element -- static preview export
          <img src={s.shots.desktop} alt={`Website concept ${s.name}, phiên bản máy tính`} loading="lazy" decoding="async" className="h-full w-full object-cover object-top transition-transform duration-[900ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.03]" />
        ) : (
          <div className="flex h-full items-end justify-center px-6 pt-6">
            {/* eslint-disable-next-line @next/next/no-img-element -- static preview export */}
            <img src={s.shots.mobile} alt={`Website concept ${s.name}, phiên bản điện thoại`} loading="lazy" decoding="async" className="h-full w-auto rounded-t-[18px] object-cover object-top shadow-[0_20px_40px_-16px_rgba(14,14,12,.45)] transition-transform duration-700 group-hover:-translate-y-2" />
          </div>
        )}
        <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-[13px] font-medium">{badge(s)}</span>
        <div className="absolute inset-x-4 bottom-4 hidden translate-y-2 gap-2 opacity-0 transition-[opacity,transform] duration-300 group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 lg:flex">
          <button type="button" onClick={onPreview} className="min-h-11 rounded-full bg-[var(--ink)] px-4 text-[14px] font-medium text-white">Xem trực tiếp</button>
          <a href={s.href} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-1 rounded-full bg-white px-4 text-[14px] font-medium">Mở website<IconOpen /></a>
        </div>
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className={`fd font-semibold tracking-[-0.03em] ${lead ? "text-[clamp(1.6rem,2.4vw,2.2rem)]" : "text-[1.45rem]"}`}><a href={detail} className="decoration-[var(--or)] decoration-2 underline-offset-[6px] hover:underline">{s.name}</a></h3>
        <span className="tnum shrink-0 text-[13px] text-[var(--muted)]">{s.code}</span>
      </div>
      <p className="mt-1 text-[15px] text-[var(--ink-2)]">{s.industry} · {s.style} · {levels[s.level].name}</p>
      {lead && <p className="mt-3 max-w-[52ch] text-[15px] leading-relaxed text-[var(--muted)]">{s.summary}</p>}
      <div className="mt-4 flex flex-wrap gap-2 lg:hidden">
        <button type="button" onClick={onPreview} className="min-h-11 rounded-full bg-[var(--ink)] px-4 text-[14px] font-medium text-white">Xem trực tiếp</button>
        <a href={s.href} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-1 rounded-full px-4 text-[14px] font-medium ring-1 ring-[var(--line-2)]">Mở website<IconOpen /></a>
      </div>
      <button type="button" onClick={() => registerInterest(`Mẫu tương tự ${s.name}`)} className="mt-3 min-h-11 text-[15px] font-medium text-[var(--or-ink)] underline decoration-[var(--or-ink)]/30 decoration-2 underline-offset-[5px] hover:decoration-[var(--or-ink)]">Đăng ký thiết kế tương tự</button>
    </motion.article>
  );
}

/** Gallery-grade showroom. Every option derives from the catalog; layout rhythm gives hierarchy at any size (100–200+). */
export function ShowroomV5({ l }: { l: string }) {
  const [ind, setInd] = useState(""); const [q, setQ] = useState(""); const [sty, setSty] = useState(""); const [lvl, setLvl] = useState("");
  const [view, setView] = useState<"desktop" | "mobile">("desktop"); const [shown, setShown] = useState(PAGE);
  const [preview, setPreview] = useState<Sample | null>(null);
  const opts = useMemo(() => ({ ind: uniq(live.map((s) => s.industry)), sty: uniq(live.map((s) => s.style)), lvl: (Object.keys(levels) as Level[]).filter((x) => live.some((s) => s.level === x)) }), []);
  const list = useMemo(() => {
    const t = fold(q.trim());
    const r = live.filter((s) => (!ind || s.industry === ind) && (!sty || s.style === sty) && (!lvl || s.level === lvl)
      && (!t || fold([s.code, s.name, s.industry, s.style, s.summary, ...s.functions].join(" ")).includes(t)));
    return [...r].sort((a, b) => Number(!!b.featured) - Number(!!a.featured) || b.added.localeCompare(a.added));
  }, [q, ind, sty, lvl]);
  const any = q || ind || sty || lvl;
  return (
    <div>
      <div className="-mx-5 overflow-x-auto px-5 md:mx-0 md:px-0" role="group" aria-label="Lọc theo ngành">
        <div className="flex w-max gap-2 pb-1">
          {["", ...opts.ind].map((o) => (
            <button key={o || "all"} type="button" aria-pressed={ind === o} onClick={() => { setInd(o); setShown(PAGE); }}
              className={`min-h-12 rounded-full px-5 text-[16px] transition-colors ${ind === o ? "bg-[var(--ink)] text-white" : "bg-[var(--paper-2)] text-[var(--ink-2)] hover:bg-[var(--line)]"}`}>
              {o || "Tất cả"} <span className="tnum text-[13px] opacity-60">{o ? live.filter((s) => s.industry === o).length : live.length}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2.5 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,1fr)_auto] md:gap-3">
        <label className="relative col-span-2 block md:col-span-1">
          <span className="sr-only">Tìm mẫu</span>
          <IconSearch className="pointer-events-none absolute left-5 top-1/2 size-4 -translate-y-1/2 text-[var(--muted)]" />
          <input type="search" value={q} onChange={(e) => { setQ(e.target.value); setShown(PAGE); }} placeholder="Tìm theo tên, ngành, chức năng"
            className="h-12 w-full rounded-full border border-[var(--line-2)] bg-white pl-11 pr-4 text-[15px] placeholder:text-[#76756E] focus:border-[var(--ink)] focus:outline-none" />
        </label>
        <Select label="Phong cách" value={sty} options={opts.sty} onChange={setSty} />
        <Select label="Gói" value={lvl} options={opts.lvl} onChange={setLvl} render={(v) => levels[v as Level].name} />
        <div role="group" aria-label="Xem trên" className="col-span-2 flex h-12 w-max rounded-full border border-[var(--line-2)] p-1 md:col-span-1">
          {(["desktop", "mobile"] as const).map((v) => (
            <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)} aria-label={v === "desktop" ? "Xem bản máy tính" : "Xem bản điện thoại"}
              className={`grid w-12 place-items-center rounded-full transition-colors ${view === v ? "bg-[var(--ink)] text-white" : "text-[var(--muted)] hover:text-[var(--ink)]"}`}>
              {v === "desktop" ? <IconDesktop /> : <IconPhone />}
            </button>
          ))}
        </div>
      </div>
      <p className="mt-5 text-[15px] text-[var(--muted)]" aria-live="polite">
        {list.length} mẫu{list.every((s) => s.kind === "concept") && <> · {kinds.concept}</>}
        {any && <> · <button type="button" onClick={() => { setQ(""); setInd(""); setSty(""); setLvl(""); }} className="underline underline-offset-4 hover:text-[var(--ink)]">Xoá bộ lọc</button></>}
      </p>
      {list.length === 0 ? (
        <div className="mt-8 border-y border-[var(--line-2)] px-2 py-16 text-center">
          <p className="fd text-[1.6rem] font-semibold tracking-[-0.02em]">Chưa có mẫu khớp với lựa chọn này.</p>
          <p className="mx-auto mt-2 max-w-md text-[15px] text-[var(--muted)]">BizForge có thể dựng bản mẫu riêng cho doanh nghiệp của bạn để xem trước khi quyết định.</p>
          <button type="button" onClick={() => registerInterest(`Mẫu riêng: ${[ind, sty, q].filter(Boolean).join(", ")}`)} className="mt-6 min-h-12 rounded-full bg-[var(--or)] px-6 text-[15px] font-semibold">Nhận thiết kế mẫu riêng</button>
        </div>
      ) : (
        <div className="mt-10 grid gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-12">
          <AnimatePresence mode="popLayout">
            {(() => { const ws = widths(Math.min(shown, list.length)); return list.slice(0, shown).map((s, i) => { const w = ws[i]; return <Item key={s.code} s={s} w={w} view={view} l={l} lead={w >= 7} onPreview={() => setPreview(s)} />; }); })()}
          </AnimatePresence>
        </div>
      )}
      {list.length > shown && (
        <div className="mt-16 text-center"><button type="button" onClick={() => setShown((n) => n + PAGE)} className="min-h-12 rounded-full px-7 text-[15px] font-medium ring-1 ring-[var(--ink)] hover:bg-[var(--ink)] hover:text-white">Xem thêm {Math.min(PAGE, list.length - shown)} mẫu</button></div>
      )}
      {preview && <LivePreviewDialog s={preview} l={l} onClose={() => setPreview(null)} />}
    </div>
  );
}
