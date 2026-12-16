/**
 * Site-wide configuration. Values that the Founder has not provided yet are `null`
 * and are hidden in the UI — never replace them with invented data (Constitution II).
 */
export const site = {
  brand: "BizForge",
  shortName: "BizForge",
  /** Planned domain: bizforge.io.vn (not purchased/deployed yet — Founder confirms). */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  /** Set to true only after the Founder confirms production launch. */
  indexable: process.env.NEXT_PUBLIC_INDEXABLE === "true",
  slogan: { intl: "Build Fast. Grow Smart.", vi: "Website khác biệt. Kinh doanh bứt phá.", sales: "Trải nghiệm trước. Quyết định sau." },
  /** URL languages. Only V6 has EN/JA; older previews and concepts are Vietnamese-only (src/lib/vi-only.ts). */
  locales: ["vi", "en", "ja"] as const,
  defaultLocale: "vi" as const,
  contact: {
    zalo: null as string | null,
    phone: null as string | null,
    email: null as string | null,
  },
  legal: {
    entityName: null as string | null,
    taxCode: null as string | null,
    address: null as string | null,
  },
} as const;

export type Locale = (typeof site.locales)[number];
