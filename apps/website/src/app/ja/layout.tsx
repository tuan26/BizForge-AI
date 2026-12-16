import type { Metadata, Viewport } from "next";
import "../globals.css";
import { site } from "@/config/site";
import { getV6 } from "@/i18n/v6";

/**
 * Root layout for /ja. Japanese has its own route tree so the Japanese font CSS (≈95 KB) ships only with /ja pages,
 * never with /vi or /en. Page bodies are shared with /[lang] (src/components/v6/site/HomeV6.tsx, SampleV6.tsx).
 */
const t = getV6("ja");
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: t.meta.title,
  description: t.meta.description,
  openGraph: { type: "website", siteName: site.brand, title: t.meta.title, description: t.meta.description, locale: t.ogLocale, url: "/ja/v6" },
  robots: site.indexable ? { index: true, follow: true } : { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: "#19191b", colorScheme: "dark" };

export default function JaLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body className="grain antialiased">{children}</body>
    </html>
  );
}
