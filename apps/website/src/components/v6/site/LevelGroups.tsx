"use client";
import { LEVELS, type LevelId } from "@/lib/pricing";
import { live } from "@/content/showroom";
import { fmt, type V6Dict } from "@/i18n/v6/util";
import { Shot } from "./Showroom";
import { useMarket } from "./market";
import { byLevel, startingAt } from "./price";
import { PreviewVideo } from "./PreviewVideo";

export type GroupsT = Pick<V6Dict, "pkg" | "levelNames" | "showroom">;

/** The representative of a level: the Ghế Lá comparison-set sample when there is one (same brand at every level), else the best sample. */
const rep = (lv: LevelId) => live.find((s) => s.set === "ghe-la" && s.level === lv) ?? byLevel(lv)[0];

/**
 * Level groups (brief §9): each card shows a representative (a short video for L2–L4, loaded only on screen), the level, its
 * starting price, the real sample count, what the customer gets and how it differs from the level below.
 * The whole card links to the showroom filtered by level; "full screen" opens the representative sample itself.
 * `compact` keeps the old one-line strip used on package and sample pages.
 */
export function LevelGroups({ l, t, current, compact = false }: { l: string; t: GroupsT; current?: LevelId; compact?: boolean }) {
  const P = t.pkg;
  const [market] = useMarket(l);
  return (
    <div>
      <ul className={`-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:overflow-visible md:px-0 ${compact ? "md:grid-cols-3 lg:grid-cols-5" : "md:grid-cols-2 xl:grid-cols-5"}`} aria-label={P.groups.title}>
        {LEVELS.map((lv, i) => {
          const list = byLevel(lv), top = rep(lv), n = list.length, here = current === lv;
          const href = n ? `/${l}/v6/mau?level=${lv}` : `/${l}/v6/goi/${lv}`;
          const lp = P.levels[lv];
          return (
            <li key={lv} className={`shrink-0 snap-start md:w-auto ${compact ? "w-[74%] sm:w-[44%]" : "w-[84%] sm:w-[48%]"}`}>
              <div data-level={lv} className={`group relative flex h-full flex-col rounded-[6px] p-3 ring-1 transition-[box-shadow,background-color] focus-within:ring-2 focus-within:ring-[var(--ink)] ${here ? "bg-[var(--paper-2)] ring-[var(--ink)]" : "ring-[var(--line-2)] hover:ring-[var(--ink)]"}`}>
                {!compact && (
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[3px] bg-[var(--paper-2)]">
                    {top?.preview ? <PreviewVideo src={top.preview} poster={top.shots.desktop} alt={`${t.levelNames[lv]}: ${top.name}`} className="h-full w-full object-cover" />
                      : top ? <Shot s={top} eager={false} t={t} /> : (
                        <div className="grid h-full place-items-center bg-[repeating-linear-gradient(135deg,var(--paper-2)_0_10px,#ECEBE5_10px_20px)] px-4 text-center text-[13.5px] text-[var(--ink-2)]">{P.btn.none}</div>)}
                    {top?.set === "ghe-la" && <span className="pointer-events-none absolute left-2 top-2 rounded-full bg-white/90 px-2 py-0.5 text-[11.5px] text-[#0E0E0C]">{P.groups.sameBrand}</span>}
                  </div>
                )}
                <p className={`idx ${compact ? "" : "mt-3"}`}><span className="tabular-nums">{String(i + 1).padStart(2, "0")}</span>{here && <span className="ml-2 rounded-full bg-[var(--ink)] px-2 py-0.5 text-[11px] normal-case tracking-normal text-white">{P.groups.current}</span>}</p>
                {/* the level name is the card's main link; its ::after covers the whole card */}
                <a href={href} aria-current={here ? "page" : undefined} className="h-card mt-1 !text-[1.05rem] !leading-snug after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">{t.levelNames[lv]}</a>
                {!compact && <>
                  <p className="mt-1.5 text-[14px] leading-snug text-[var(--ink-2)]">{lp.tag}</p>
                  <ul className="mt-3 space-y-1.5 border-t border-[var(--line-2)] pt-3 text-[13.5px] leading-snug text-[var(--ink-2)]">
                    {lp.diff.map((d) => <li key={d} className="flex gap-2"><span aria-hidden className="mt-[0.45em] size-1.5 shrink-0 rounded-full bg-[var(--or)]" />{d}</li>)}
                  </ul>
                </>}
                <p className="mt-auto pt-3 text-[14.5px]"><span className="font-medium tabular-nums">{startingAt(P, market, lv)}</span> <span className="text-[var(--muted)]">{P.firstYear}</span></p>
                <p className="mt-1 flex items-center justify-between gap-2 text-[13.5px] text-[var(--muted)]">
                  <span>{n ? fmt(P.groups.count, { n }) : P.btn.quoteProject}</span>
                  <span className="font-medium text-[var(--ink)] underline decoration-[var(--or)] decoration-2 underline-offset-4 group-hover:decoration-[var(--ink)]">{n ? fmt(P.btn.all, { n }) : P.btn.detail}</span>
                </p>
                {!compact && top && (
                  <a href={top.href} target="_blank" rel="noopener" className="relative z-10 mt-3 inline-flex items-center justify-center gap-1.5 rounded-full px-3 py-2 text-[13.5px] font-medium ring-1 ring-[var(--line-2)] hover:ring-[var(--ink)]">
                    {P.groups.full} <span aria-hidden>↗</span></a>
                )}
              </div>
            </li>
          );
        })}
      </ul>
      {!compact && <p className="mt-5"><a href={`/${l}/v6/so-sanh`} className="text-[15px] font-medium underline decoration-[var(--or)] decoration-2 underline-offset-4 hover:decoration-[var(--ink)]">{P.groups.compare} →</a></p>}
    </div>
  );
}
