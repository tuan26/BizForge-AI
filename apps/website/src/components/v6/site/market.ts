"use client";
import { useSyncExternalStore } from "react";
import { MARKETS, defaultMarket, type MarketId } from "@/lib/pricing";

/**
 * Price market shared by every price on the page (pricing, level groups, showroom cards, sample detail).
 * Order: ?market= in the URL, then the visitor's last choice, then the page language (ja → JPY, en → USD, vi → VND).
 * Language never forces the currency: the visitor can switch. No FX conversion anywhere.
 */
const KEY = "bf:market";
const EVT = "bf:market";
const ok = (x: string | null): x is MarketId => !!x && (MARKETS as string[]).includes(x);

function read(lang: string): MarketId {
  try {
    const q = new URLSearchParams(location.search).get("market");
    if (ok(q)) return q;
    const s = localStorage.getItem(KEY);
    if (ok(s)) return s;
  } catch { /* storage blocked: fall back to the language */ }
  return defaultMarket(lang);
}

const subscribe = (cb: () => void) => { addEventListener(EVT, cb); addEventListener("storage", cb); return () => { removeEventListener(EVT, cb); removeEventListener("storage", cb); }; };

export function useMarket(lang: string): [MarketId, (m: MarketId) => void] {
  // Server render and hydration use the language default, so the HTML is stable; the stored choice applies right after.
  const m = useSyncExternalStore(subscribe, () => read(lang), () => defaultMarket(lang));
  const set = (x: MarketId) => {
    try { localStorage.setItem(KEY, x); } catch { /* ignore */ }
    const u = new URL(location.href);
    if (x === defaultMarket(lang)) u.searchParams.delete("market"); else u.searchParams.set("market", x);
    history.replaceState(history.state, "", u);
    dispatchEvent(new Event(EVT));
  };
  return [m, set];
}
