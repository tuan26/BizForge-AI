import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { live } from "@/content/showroom";

/**
 * Multilingual sitemap: every V6 page in VI / EN / JA with hreflang alternates (x-default → EN).
 * Only published once the Founder approves launch: robots.ts blocks crawling and V6 pages are noindex until then.
 * When V6 becomes the homepage, change `v6` below to "" so the URLs become /vi, /en, /ja.
 */
const v6 = "/v6";
const langs = ["vi", "en", "ja"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const entry = (path: string, priority: number): MetadataRoute.Sitemap =>
    langs.map((l) => ({
      url: `${site.url}/${l}${v6}${path}`,
      changeFrequency: "monthly",
      priority,
      alternates: { languages: { ...Object.fromEntries(langs.map((x) => [x, `${site.url}/${x}${v6}${path}`])), "x-default": `${site.url}/en${v6}${path}` } },
    }));
  return [...entry("", 1), ...live.flatMap((s) => entry(`/mau/${s.code}`, 0.6))];
}
