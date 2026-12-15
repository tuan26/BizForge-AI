import { Inter_Tight, IBM_Plex_Mono } from "next/font/google";

// Own module so this page preloads only its own fonts.
// BF-ARCH-001 Mái Studio (layout from HTML5 UP "Paradigm Shift", CC BY 3.0): tight grotesk + mono for drawing labels
export const maiSans = Inter_Tight({ subsets: ["latin", "vietnamese"], variable: "--f-mai-s", display: "swap" });
export const maiMono = IBM_Plex_Mono({ subsets: ["latin", "vietnamese"], weight: ["400", "500"], variable: "--f-mai-m", display: "swap" });
