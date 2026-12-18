"use client";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { levels, live, type Level, type Sample } from "@/content/showroom";
import { IconChevron, IconDesktop, IconOpen, IconPhone, IconSearch } from "./icons";
import { registerInterest } from "./interest";

const PAGE = 9;
const fold = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/gi, "d").toLowerCase();
const uniq = (a: string[]) => [...new Set(a)].sort((x, y) => x.localeCompare(y, "vi"));

function Filter({ label, value, options, onChange, render = (v: string) => v }: { label: string; value: string; options: string[]; onChange: (v: string) => void; render?: (v: string) => string }) {
  return (
    <label className="relative block">
      <span className="sr-only">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)}
        className={`h-11 w-full appearance-none truncate rounded-full border bg-white pl-4 pr-9 text-[14px] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5B1F] ${value ? "border-[#0E0E0C] text-[#0E0E0C]" : "border-[#DCDBD5] text-[#5E5E58]"}`}>
        <option value="">{label}: tất cả</option>
        {options.map((o) => <option key={o} value={o}>{render(o)}</option>)}
      </select>
      <IconChevron className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-[#5E5E58]" />
    </label>
  );
}

function Card({ s, view }: { s: Sample; view: "desktop" | "mobile" }) {
  return (
    <motion.article layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }} className="group">
      <a href={`/vi/v4/mau/${s.code}`} className={`relative block overflow-hidden rounded-[12px] bg-[#F3F3F0] ring-1 ring-black/[.05] ${view === "desktop" ? "aspect-[16/10]" : "aspect-[16/10] px-[30%] pt-5"}`}>
        {/* eslint-disable-next-line @next/next/no-img-element -- static preview export */}
        <img src={view === "desktop" ? s.shots.desktop : s.shots.mobile} alt={`Website concept ${s.name} trên ${view === "desktop" ? "máy tính" : "điện thoại"}`} loading="lazy" decoding="async"
          className={`h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.025] ${view === "mobile" ? "rounded-t-[14px] shadow-[0_12px_32px_-12px_rgba(14,14,12,.4)]" : ""}`} />
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[12px] font-medium text-[#0E0E0C]">{s.kind === "client" ? "Dự án khách hàng" : s.kind === "licensed-template" ? "Template tuỳ biến" : "Concept"}</span>
      </a>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-[20px] font-medium tracking-[-0.02em]"><a href={`/vi/v4/mau/${s.code}`} className="hover:underline hover:decoration-[#FF5B1F] hover:underline-offset-4">{s.name}</a> <span className="tnum align-middle text-[12px] font-normal text-[#76756E]">{s.code}</span></h3>
          <p className="mt-0.5 text-[14px] text-[#5E5E58]">{s.industry}, {s.style}</p>
        </div>
        <p className="shrink-0 rounded-full border border-[#DCDBD5] px-2.5 py-1 text-[12px] text-[#3A3A36]">{levels[s.level].name}</p>
      </div>
      <p className="mt-3 text-[14px] text-[#3A3A36]">{s.functions.join(", ")}</p>
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[14px] font-medium">
        <a href={`/vi/v4/mau/${s.code}`} className="underline decoration-[#DCDBD5] decoration-2 underline-offset-[5px] hover:decoration-[#FF5B1F]">Chi tiết</a>
        <a href={s.href} target="_blank" rel="noopener" className="inline-flex items-center gap-1 underline decoration-[#DCDBD5] decoration-2 underline-offset-[5px] transition-colors hover:decoration-[#FF5B1F]">Mở website<IconOpen /></a>
        <button type="button" onClick={() => registerInterest(`Mẫu tương tự ${s.name}`)} className="text-[#CF3E08] underline decoration-[#CF3E08]/30 decoration-2 underline-offset-[5px] hover:decoration-[#CF3E08]">Đăng ký thiết kế tương tự</button>
      </div>
    </motion.article>
  );
}

/** Scalable showroom: every filter option is derived from the catalog; only live samples are listed. */
export function Showroom() {
  const [q, setQ] = useState(""); const [ind, setInd] = useState(""); const [sty, setSty] = useState(""); const [lvl, setLvl] = useState(""); const [fn, setFn] = useState("");
  const [view, setView] = useState<"desktop" | "mobile">("desktop"); const [shown, setShown] = useState(PAGE);
  const opts = useMemo(() => ({ ind: uniq(live.map((s) => s.industry)), sty: uniq(live.map((s) => s.style)), lvl: (Object.keys(levels) as Level[]).filter((l) => live.some((s) => s.level === l)), fn: uniq(live.flatMap((s) => s.functions)) }), []);
  const list = useMemo(() => {
    const t = fold(q.trim());
    return live.filter((s) => (!ind || s.industry === ind) && (!sty || s.style === sty) && (!lvl || s.level === lvl) && (!fn || s.functions.includes(fn))
      && (!t || fold([s.code, s.name, s.industry, s.style, s.summary, ...s.functions].join(" ")).includes(t)));
  }, [q, ind, sty, lvl, fn]);
  const any = q || ind || sty || lvl || fn;
  const reset = () => { setQ(""); setInd(""); setSty(""); setLvl(""); setFn(""); };
  return (
    <div>
      <div className="grid grid-cols-2 gap-2.5 md:grid-cols-[minmax(0,1.4fr)_repeat(4,minmax(0,1fr))_auto] md:gap-3">
        <label className="relative col-span-2 block md:col-span-1">
          <span className="sr-only">Tìm mẫu</span>
          <IconSearch className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-[#5E5E58]" />
          <input type="search" value={q} onChange={(e) => { setQ(e.target.value); setShown(PAGE); }} placeholder="Tìm theo ngành, chức năng…"
            className="h-11 w-full rounded-full border border-[#DCDBD5] bg-white pl-10 pr-4 text-[14px] placeholder:text-[#76756E] focus:border-[#0E0E0C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5B1F]" />
        </label>
        <Filter label="Ngành" value={ind} options={opts.ind} onChange={setInd} />
        <Filter label="Phong cách" value={sty} options={opts.sty} onChange={setSty} />
        <Filter label="Cấp độ" value={lvl} options={opts.lvl} onChange={setLvl} render={(v) => levels[v as Level].name} />
        <Filter label="Chức năng" value={fn} options={opts.fn} onChange={setFn} />
        <div role="group" aria-label="Xem trên" className="col-span-2 flex h-11 w-max rounded-full md:col-span-1 border border-[#DCDBD5] p-1">
          {(["desktop", "mobile"] as const).map((v) => (
            <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)} aria-label={v === "desktop" ? "Xem bản máy tính" : "Xem bản điện thoại"}
              className={`grid w-10 place-items-center rounded-full transition-colors ${view === v ? "bg-[#0E0E0C] text-white" : "text-[#5E5E58] hover:text-[#0E0E0C]"}`}>
              {v === "desktop" ? <IconDesktop /> : <IconPhone />}
            </button>
          ))}
        </div>
      </div>
      <p className="mt-5 text-[14px] text-[#5E5E58]" aria-live="polite">
        {list.length} mẫu{any && <> · <button type="button" onClick={reset} className="underline underline-offset-4 hover:text-[#0E0E0C]">Xoá bộ lọc</button></>}
      </p>
      {list.length === 0 ? (
        <div className="mt-8 rounded-[12px] border border-dashed border-[#DCDBD5] px-6 py-14 text-center">
          <p className="text-[18px] font-medium">Chưa có mẫu khớp với lựa chọn này.</p>
          <p className="mx-auto mt-2 max-w-md text-[15px] text-[#5E5E58]">BizForge có thể dựng bản mẫu riêng cho doanh nghiệp của bạn để xem trước khi quyết định.</p>
          <button type="button" onClick={() => registerInterest(`Mẫu riêng: ${[ind, sty, fn, q].filter(Boolean).join(", ")}`)} className="mt-6 rounded-full bg-[#FF5B1F] px-6 py-3 text-[15px] font-semibold text-[#0E0E0C] hover:bg-[#FF7440]">Nhận thiết kế mẫu riêng</button>
        </div>
      ) : (
        <div className="mt-8 grid gap-x-8 gap-y-14 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout">{list.slice(0, shown).map((s) => <Card key={s.slug} s={s} view={view} />)}</AnimatePresence>
        </div>
      )}
      {list.length > shown && (
        <div className="mt-14 text-center"><button type="button" onClick={() => setShown((n) => n + PAGE)} className="rounded-full px-6 py-3 text-[15px] font-medium ring-1 ring-[#0E0E0C] hover:bg-[#0E0E0C] hover:text-white">Xem thêm {Math.min(PAGE, list.length - shown)} mẫu</button></div>
      )}
    </div>
  );
}
