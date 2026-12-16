import "server-only";
import { notFound } from "next/navigation";
import { site, type Locale } from "@/config/site";

const dictionaries = {
  vi: () => import("@/dictionaries/vi.json").then((m) => m.default),
};

export type Dictionary = Awaited<ReturnType<(typeof dictionaries)["vi"]>>;

export const hasLocale = (value: string): value is Locale =>
  (site.locales as readonly string[]).includes(value);

/** V3 dictionary: Vietnamese only (V6 uses src/i18n/v6). */
export async function getDictionary(locale: string): Promise<Dictionary> {
  if (locale !== "vi") notFound();
  return dictionaries.vi();
}
