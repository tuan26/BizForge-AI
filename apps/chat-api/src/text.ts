// Text rules shared with the website demo engine (one source for normalization, guard lists and wording).
import { normalize as norm, has as hasKey, lists as L, texts as TX } from "../../website/src/lib/chat/engine.mjs";

export type Locale = "vi" | "en" | "ja";
export const normalize: (s: string) => string = norm;
export const has: (text: string, key: string) => boolean = hasKey;
export const lists = L as { GREET: string[]; THANKS: string[]; INJECT: string[]; HUMAN: string[]; SENSITIVE: Record<string, string[]>; STOP: Set<string> };
type Say = (name?: string) => string;
export const texts = TX as Record<"handoff" | "human" | "refuse" | "thanks" | "empty", Record<Locale, Say>>;
export const asLocale = (l: unknown): Locale => (l === "en" || l === "ja" ? l : "vi");

/** Numbers as a customer would read them: "1.250.000đ", "1,250,000 VND", "90 phút" → "1250000", "90". */
export function numbersIn(s: string): string[] {
  return (s.match(/\d[\d.,]*/g) ?? []).map((x) => x.replace(/[.,](?=\d{3}(\D|$))/g, "").replace(/[.,]$/, "")).filter((x) => x.length > 0);
}
