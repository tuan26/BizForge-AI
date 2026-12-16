/** Client-safe helpers for the V6 dictionaries (no dictionary data imported here). */
import type { V6Dict } from "./vi";
export type { V6Dict };

/** Fill {placeholders}: fmt("{n} mẫu", { n: 10 }). */
export const fmt = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (m, k) => (k in v ? String(v[k]) : m));
/** Catalog vocabulary (industry, feeling, function) in the page language; the Vietnamese key is the fallback. */
export const tr = (t: Pick<V6Dict, "vocab">, s: string) => t.vocab[s] ?? s;
/** Lower-case only where the language has case (in-sentence use of a label). */
export const lower = (t: Pick<V6Dict, "locale">, s: string) => (t.locale === "ja" ? s : s.toLowerCase());
