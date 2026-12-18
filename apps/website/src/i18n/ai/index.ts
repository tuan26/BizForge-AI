import { notFound } from "next/navigation";
import { vi, type AiDict } from "./vi";
import { en } from "./en";
import { ja } from "./ja";

export type { AiDict };
export const aiLocales = ["vi", "en", "ja"] as const;
const dicts: Record<string, AiDict> = { vi, en, ja };

export function getAi(l: string): AiDict {
  const d = dicts[l];
  if (!d) notFound();
  return d;
}

/** hreflang map for an AI-site page ("home-ai", "demo", …). x-default → English. */
export function aiAlternates(l: string, page: string) {
  const languages: Record<string, string> = Object.fromEntries(aiLocales.map((x) => [x, `/${x}/${page}`]));
  languages["x-default"] = `/en/${page}`;
  return { canonical: `/${l}/${page}`, languages };
}

export const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ""));
