import "server-only";
import { notFound } from "next/navigation";
import { vi, type V6Dict } from "./vi";
import { en } from "./en";
import { ja } from "./ja";

/** V6 languages. URL prefix = key. Vietnamese is the default market. */
export const v6Locales = ["vi", "en", "ja"] as const;
export type V6Locale = (typeof v6Locales)[number];
const dicts: Record<V6Locale, V6Dict> = { vi, en, ja };

export function getV6(locale: string): V6Dict {
  if (!(v6Locales as readonly string[]).includes(locale)) notFound();
  return dicts[locale as V6Locale];
}

/** hreflang map for a V6 path ("" = homepage, "/mau/BF-…" = detail). x-default → English for visitors outside VN/JP. */
export function v6Alternates(locale: string, path = "") {
  const languages = Object.fromEntries(v6Locales.map((l) => [l, `/${l}/v6${path}`])) as Record<string, string>;
  languages["x-default"] = `/en/v6${path}`;
  return { canonical: `/${locale}/v6${path}`, languages };
}

/** Language switch entries (code, short label, own name). */
export const v6Langs = v6Locales.map((code) => ({ code, short: dicts[code].short, name: dicts[code].name }));
