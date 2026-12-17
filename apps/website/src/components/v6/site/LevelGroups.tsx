"use client";
import { LEVELS, type LevelId } from "@/lib/pricing";
import { fmt, type V6Dict } from "@/i18n/v6/util";
import { Shot } from "./Showroom";
import { useMarket } from "./market";
import { byLevel, startingAt } from "./price";

export type GroupsT = Pick<V6Dict, "pkg" | "levelNames" | "showroom">;


/**
 * Clickable package groups (brief §13): the whole card is one link to the showroom pre-filtered by level
 * (`/[lang]/v6/mau?level=l1`). A level without samples links to its package page instead and says so plainly.
 * `current` marks the level being viewed (package and sample pages).
 */
export function LevelGroups({ l, t, current, compact = false }: { l: string; t: GroupsT; current?: LevelId; compact?: boolean }) {
  const P = t.pkg;
  const [market] = useMarket(l);
  return (
    <ul className="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 lg:grid-cols-5" aria-label={P.groups.title}>
      {LEVELS.map((lv, i) => {
        const list = byLevel(lv), top = list[0], n = list.length, here = current === lv;
        const href = n ? `/${l}/v6/mau?level=${lv}` : `/${l}/v6/goi/${lv}`;
        return (
          <li key={lv} className="w-[74%] shrink-0 snap-start sm:w-[44%] md:w-auto">
            <a href={href} aria-current={here ? "page" : undefined} data-level={lv}
              className={`group flex h-full flex-col rounded-[6px] p-3 ring-1 transition-[box-shadow,background-color] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)] ${here ? "bg-[var(--paper-2)] ring-[var(--ink)]" : "ring-[var(--line-2)] hover:ring-[var(--ink)]"}`}>
              {!compact && (
                <div className="aspect-[16/10] overflow-hidden rounded-[3px] bg-[var(--paper-2)]">
                  {top ? <Shot s={top} eager={false} t={t} /> : (
                    <div className="grid h-full place-items-center bg-[repeating-linear-gradient(135deg,var(--paper-2)_0_10px,#ECEBE5_10px_20px)] px-4 text-center text-[13.5px] text-[var(--ink-2)]">{P.btn.none}</div>
                  )}
                </div>
              )}
              <p className={`idx ${compact ? "" : "mt-3"}`}><span className="tabular-nums">{String(i + 1).padStart(2, "0")}</span>{here && <span className="ml-2 rounded-full bg-[var(--ink)] px-2 py-0.5 text-[11px] normal-case tracking-normal text-white">{P.groups.current}</span>}</p>
              <p className="h-card mt-1 !text-[1.05rem] !leading-snug">{t.levelNames[lv]}</p>
              {!compact && <p className="mt-1.5 text-[14px] leading-snug text-[var(--ink-2)]">{P.levels[lv].tag}</p>}
              <p className="mt-auto pt-3 text-[14.5px]"><span className="font-medium tabular-nums">{startingAt(P, market, lv)}</span> <span className="text-[var(--muted)]">{P.firstYear}</span></p>
              <p className="mt-1 flex items-center justify-between gap-2 text-[13.5px] text-[var(--muted)]">
                <span>{n ? fmt(P.groups.count, { n }) : P.btn.quoteProject}</span>
                <span className="font-medium text-[var(--ink)] underline decoration-[var(--or)] decoration-2 underline-offset-4 group-hover:decoration-[var(--ink)]">{n ? fmt(P.btn.all, { n }) : P.btn.detail}</span>
              </p>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
