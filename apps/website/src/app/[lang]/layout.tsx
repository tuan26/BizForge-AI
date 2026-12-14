import type { Metadata, Viewport } from "next";
import "@fontsource-variable/fraunces/opsz.css";
import "@fontsource/be-vietnam-pro/400.css";
import "@fontsource/be-vietnam-pro/500.css";
import "@fontsource/be-vietnam-pro/700.css";
import "@fontsource-variable/jetbrains-mono/wght.css";
import "../globals.css";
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

export const viewport: Viewport = { themeColor: "#12100e", colorScheme: "dark" };

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  return (
    <html lang={await lang()}>
      <body className="grain antialiased">{children}</body>
    </html>
  );
}
