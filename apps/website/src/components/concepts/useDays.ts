"use client";
import { useSyncExternalStore } from "react";

const cache = new Map<string, Date[]>();
const EMPTY: Date[] = [];
/** Next `count` days from tomorrow (optionally skipping a weekday). Client-only snapshot → no hydration mismatch, no prerender clock read. */
export function useDays(count: number, skipDow?: number) {
  return useSyncExternalStore(
    () => () => {},
    () => {
      const today = new Date();
      const key = `${today.toDateString()}|${count}|${skipDow}`;
      if (!cache.has(key)) {
        const out: Date[] = []; const d = new Date(today);
        while (out.length < count) { d.setDate(d.getDate() + 1); if (d.getDay() !== skipDow) out.push(new Date(d)); }
        cache.set(key, out);
      }
      return cache.get(key)!;
    },
    () => EMPTY,
  );
}
