import { Oswald, Pathway_Extreme } from "next/font/google";

// Own module so this page preloads only its own fonts.
// BF-FIT-001 Nhịp: tall condensed display for schedules + wide friendly sans
export const nhDisplay = Oswald({ subsets: ["latin", "vietnamese"], weight: ["500", "700"], variable: "--f-nh-d", display: "swap" });
export const nhSans = Pathway_Extreme({ subsets: ["latin", "vietnamese"], variable: "--f-nh-s", display: "swap" });
