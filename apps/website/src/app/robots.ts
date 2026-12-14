import type { MetadataRoute } from "next";
import { site } from "@/config/site";

/** Blocks all crawling until the Founder approves launch (NEXT_PUBLIC_INDEXABLE=true). */
export default function robots(): MetadataRoute.Robots {
  if (!site.indexable) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${site.url}/sitemap.xml` };
}
