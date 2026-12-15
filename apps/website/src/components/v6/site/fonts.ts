import { Be_Vietnam_Pro, Bricolage_Grotesque } from "next/font/google";
import localFont from "next/font/local";
// V6 type system (Founder decision 2026-12-15: option C). Only the variants the site uses are downloaded.
// Bricolage Grotesque: display + headings. Variable wght with the opsz axis (no wdth axis: saves weight).
export const vDisplay = Bricolage_Grotesque({ subsets: ["latin", "vietnamese"], axes: ["opsz"], variable: "--f-d", display: "swap" });
// Be Vietnam Pro: reading text. Static 400/500/600 only (no 700+: the brief asks for lighter type).
export const vBody = Be_Vietnam_Pro({ subsets: ["latin", "vietnamese"], weight: ["400", "500", "600"], variable: "--f-b", display: "swap" });
// Fraunces italic for one accent phrase: static instance subset to the Vietnamese alphabet (16 KB, OFL; see font/README.md).
export const vAccent = localFont({ src: "./font/fraunces-italic-vi.woff2", style: "italic", weight: "400", variable: "--f-acc", display: "swap", preload: false });
