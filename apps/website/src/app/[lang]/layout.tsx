import type { Metadata, Viewport } from "next";
import "../globals.css";
import { display, sans, mono } from "../fonts";
import { lang } from "@/lib/root-lang";
import { site } from "@/config/site";
import { getDictionary } from "@/lib/i18n";
import { getV6 } from "@/i18n/v6";

export async function generateStaticParams() {
  return site.locales.filter((l) => l !== "ja").map((l) => ({ lang: l })); // /ja has its own root layout (src/app/ja)
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await lang();
  // Vietnamese keeps the V3 copy; EN/JA only exist for V6, whose pages set their own title, canonical and hreflang.
  const m = locale === "vi" ? (await getDictionary(locale)).meta : getV6(locale).meta;
  return {
    metadataBase: new URL(site.url),
    title: m.title,
    description: m.description,
    ...(locale === "vi" ? { alternates: { canonical: `/${locale}`, languages: { vi: "/vi" } } } : {}),
    openGraph: {
      type: "website",
      siteName: site.brand,
      title: m.title,
      description: m.description,
      locale: locale === "vi" ? "vi_VN" : getV6(locale).ogLocale,
      url: `/${locale}`,
    },
    robots: site.indexable ? { index: true, follow: true } : { index: false, follow: false },
  };
}

export const viewport: Viewport = { themeColor: "#19191b", colorScheme: "dark" };

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  return (
    <html lang={await lang()} className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body className="grain antialiased">{children}</body>
    </html>
  );
}
