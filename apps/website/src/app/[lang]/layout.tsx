import type { Metadata, Viewport } from "next";
import "../globals.css";
import { display, sans, mono } from "../fonts";
import { lang } from "next/root-params";
import { site } from "@/config/site";
import { getDictionary } from "@/lib/i18n";

export async function generateStaticParams() {
  return site.locales.map((l) => ({ lang: l }));
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await lang();
  const dict = await getDictionary(locale);
  return {
    metadataBase: new URL(site.url),
    title: dict.meta.title,
    description: dict.meta.description,
    alternates: { canonical: `/${locale}`, languages: { vi: "/vi" } },
    openGraph: {
      type: "website",
      siteName: site.brand,
      title: dict.meta.title,
      description: dict.meta.description,
      locale: "vi_VN",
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
