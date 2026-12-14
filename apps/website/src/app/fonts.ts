import { Fraunces, Be_Vietnam_Pro, JetBrains_Mono } from "next/font/google";

// next/font self-hosts these OFL fonts at build time (no request to Google at runtime)
// and generates size-adjusted fallbacks, so swapping fonts does not shift the layout (CLS).
export const display = Fraunces({
  subsets: ["latin", "vietnamese"],
  axes: ["opsz", "SOFT"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});
export const sans = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "700"],
  variable: "--font-bvp",
  display: "swap",
});
export const mono = JetBrains_Mono({
  subsets: ["latin", "vietnamese"],
  variable: "--font-jbm",
  display: "swap",
  preload: false,
});
