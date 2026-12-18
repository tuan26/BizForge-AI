"use client";
import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { feels, industries, levels, live, match } from "@/content/showroom";
import { Frame } from "@/components/v4/Frame";
import { IconOpen } from "@/components/v4/icons";
import { registerInterest } from "@/components/v4/interest";

const ease = [0.16, 1, 0.3, 1] as const;
const goals = ["Đặt lịch hẹn", "Đặt bàn", "Bán sản phẩm online", "Nhận báo giá", "Giới thiệu dịch vụ", "Song ngữ"];
const main = industries.slice(0, 10);
const rest = industries.slice(10);

function Chips({ label, options, value, onPick, dark = true }: { label: string; options: string[]; value: string; onPick: (v: string) => void; dark?: boolean }) {
  return (
    <fieldset>
      <legend className="text-[15px] text-white/60">{label}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((o) => (
          <button key={o} type="button" aria-pressed={o === value} onClick={() => onPick(o)}
            className={`min-h-12 rounded-full px-5 text-[16px] transition-colors duration-150 ${o === value ? "bg-[var(--or)] font-medium text-[var(--ink)]" : dark ? "bg-white/[.08] text-white hover:bg-white/[.16]" : ""}`}>{o}</button>
        ))}
      </div>
    </fieldset>
  );
}

/**
 * BizForge Smart Match. Rule-based (industry 6, goal 3, feel 2 points), not AI: the page says so.
 * Shows why a sample matches, what does not match, and the nearest alternatives.
 */
export function SmartMatch({ l }: { l: string }) {
  const reduce = useReducedMotion();
  const [industry, setIndustry] = useState(live[0].industry);
  const [feel, setFeel] = useState(live[0].feel[0] ?? feels[0]);
  const [goal, setGoal] = useState(goals.find((g) => live[0].functions.includes(g)) ?? goals[0]);
  const ranked = useMemo(() => live.map((s) => ({ s, ...match(s, { industry, feel, need: goal }) })).sort((a, b) => b.score - a.score), [industry, feel, goal]);
  const best = ranked[0];
  const exact = best.s.industry === industry;
  const checks: [string, boolean][] = [
    [`Ngành ${industry.toLowerCase()}`, best.s.industry === industry],
    [`Cảm giác ${feel.toLowerCase()}`, best.s.feel.includes(feel)],
    [`Chức năng ${goal.toLowerCase()}`, best.s.functions.includes(goal)],
  ];
  const key = `${best.s.code}-${industry}-${feel}-${goal}`;
  return (
    <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
      <div className="space-y-9 lg:col-span-5">
        <div>
          <Chips label="Tôi đang kinh doanh" options={main} value={industry} onPick={setIndustry} />
          {rest.length > 0 && (
            <label className="mt-3 inline-flex items-center gap-3 text-[15px] text-white/60">Ngành khác
              <select value={rest.includes(industry) ? industry : ""} onChange={(e) => e.target.value && setIndustry(e.target.value)}
                className="min-h-12 rounded-full bg-white/[.08] px-4 text-[16px] text-white [&>option]:text-[var(--ink)]">
                <option value="">Chọn ngành</option>{rest.map((r) => <option key={r}>{r}</option>)}
              </select>
            </label>
          )}
        </div>
        <Chips label="Khách hàng nên cảm thấy" options={feels} value={feel} onPick={setFeel} />
        <Chips label="Website cần giúp tôi" options={goals} value={goal} onPick={setGoal} />
        <a href="#sm-result" className="sticky bottom-3 z-10 flex items-center gap-3 rounded-full bg-white py-2 pl-2 pr-5 text-[var(--ink)] shadow-[0_20px_40px_-12px_rgba(0,0,0,.6)] lg:hidden">
          {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
          <img src={best.s.shots.desktop} alt="" className="h-10 w-16 rounded-full object-cover object-top" />
          <span className="min-w-0 flex-1 truncate text-[15px]"><span className="text-[var(--muted)]">Phù hợp nhất: </span><b className="font-semibold">{best.s.name}</b></span>
          <svg viewBox="0 0 24 24" aria-hidden className="size-5 fill-none stroke-current stroke-2"><path d="M12 5v14m-6-6 6 6 6-6" /></svg>
        </a>
        <p className="text-[14px] leading-relaxed text-white/50">So khớp theo quy tắc với {live.length} mẫu đang có trong showroom: ngành, cảm giác và chức năng. Không dùng dữ liệu của bạn, không gửi đi đâu.</p>
      </div>

      <div id="sm-result" className="scroll-mt-20 lg:col-span-7" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={key} initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12, filter: "blur(4px)" }} transition={{ duration: reduce ? 0.1 : 0.5, ease }}>
            <a href={`/${l}/v5/mau/${best.s.code}`} aria-label={`Xem chi tiết mẫu ${best.s.name}`} className="block"><Frame s={best.s} /></a>
            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              <div>
                <p className="text-[14px] text-white/55">{exact ? "Mẫu phù hợp nhất" : `Chưa có mẫu ngành ${industry.toLowerCase()}. Mẫu gần nhất`}</p>
                <p className="fd mt-1 text-[clamp(2rem,3.4vw,3rem)] font-semibold leading-none tracking-[-0.03em]">{best.s.name}</p>
                <p className="mt-2 text-[15px] text-white/70">{best.s.industry} · {best.s.style}</p>
                <p className="mt-4 text-[15px] text-white/70">Gói gợi ý: <a href="#bang-gia" className="text-white underline decoration-[var(--or)] decoration-2 underline-offset-4">{levels[best.s.level].name}</a></p>
              </div>
              <ul className="space-y-2.5">
                {checks.map(([t, ok], i) => (
                  <motion.li key={t} initial={reduce ? false : { opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: reduce ? 0 : 0.15 + i * 0.09, duration: 0.35, ease }}
                    className="flex items-start gap-3 text-[15px]">
                    <span className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${ok ? "bg-[var(--or)] text-[var(--ink)]" : "ring-1 ring-white/30 text-white/50"}`} aria-hidden>
                      <svg viewBox="0 0 24 24" className="size-3 fill-none stroke-current stroke-[3]"><path d={ok ? "m5 12 5 5 9-10" : "M7 12h10"} /></svg>
                    </span>
                    <span className={ok ? "text-white" : "text-white/55"}>{t}<span className="sr-only">{ok ? ": khớp" : ": chưa khớp"}</span></span>
                  </motion.li>
                ))}
                {!exact && <li className="pt-1 text-[14px] leading-relaxed text-white/55">BizForge sẽ thiết kế riêng cho ngành của bạn. Mẫu này để bạn hình dung phong cách.</li>}
              </ul>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <button type="button" onClick={() => registerInterest(best.s.name)} className="min-h-12 rounded-full bg-[var(--or)] px-6 text-[15px] font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--or-hover)]">Đăng ký thiết kế tương tự</button>
              <a href={best.s.href} target="_blank" rel="noopener" className="inline-flex min-h-12 items-center gap-1.5 rounded-full px-6 text-[15px] font-medium text-white ring-1 ring-white/30 transition-colors hover:bg-white/10">Mở bản chạy thật<IconOpen /></a>
            </div>
          </motion.div>
        </AnimatePresence>
        <div className="mt-10 border-t border-white/12 pt-6">
          <p className="text-[14px] text-white/55">Mẫu gần tiếp theo</p>
          <div className="mt-4 grid grid-cols-2 gap-4">
            {ranked.slice(1, 3).map(({ s }) => (
              <a key={s.code} href={`/${l}/v5/mau/${s.code}`} className="group">
                {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
                <img src={s.shots.desktop} alt="" loading="lazy" className="aspect-[16/10] w-full rounded-md object-cover object-top opacity-80 transition-opacity group-hover:opacity-100" />
                <p className="mt-2 text-[15px] text-white">{s.name} <span className="text-white/50">· {s.industry}</span></p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
