import { Bricolage_Grotesque, Inter_Tight } from "next/font/google";
// V5 type system: Bricolage Grotesque (variable opsz/wdth/wght, Vietnamese) for display and the brand wordmark,
// Inter Tight for reading text. Japanese text in samples keeps its own faces (Shippori Mincho / Zen Kaku Gothic New).
export const display = Bricolage_Grotesque({ subsets: ["latin", "vietnamese"], axes: ["opsz"], variable: "--f-d", display: "swap" });
// Condensed cut (wdth axis) only for Hero concept B, so the homepage does not download it.
export const displayX = Bricolage_Grotesque({ subsets: ["latin", "vietnamese"], axes: ["opsz", "wdth"], variable: "--f-dx", display: "swap", preload: false });
export const body = Inter_Tight({ subsets: ["latin", "vietnamese"], variable: "--f-b", display: "swap" });
