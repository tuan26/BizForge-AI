import { Barlow_Condensed, Bitter } from "next/font/google";

// Own module so this page preloads only its own fonts.
// BF-TRAVEL-001 Lối Mòn: signage-like condensed display + sturdy slab-ish serif
export const lmDisplay = Barlow_Condensed({ subsets: ["latin", "vietnamese"], weight: ["500", "700", "800"], variable: "--f-lm-d", display: "swap" });
export const lmSerif = Bitter({ subsets: ["latin", "vietnamese"], variable: "--f-lm-s", display: "swap" });
