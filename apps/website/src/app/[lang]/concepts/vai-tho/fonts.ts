import { Bricolage_Grotesque, Mulish } from "next/font/google";

// Own module so this page preloads only its own fonts.
// BF-FASHION-001 Vải Thô: loud condensed-feel display + quiet humanist text
export const vtDisplay = Bricolage_Grotesque({ subsets: ["latin", "vietnamese"], weight: ["400", "700", "800"], variable: "--f-vt-d", display: "swap" });
export const vtSans = Mulish({ subsets: ["latin", "vietnamese"], variable: "--f-vt-s", display: "swap" });
