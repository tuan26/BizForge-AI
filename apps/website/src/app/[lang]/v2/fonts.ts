import { Geist, Bricolage_Grotesque, Be_Vietnam_Pro, Mona_Sans } from "next/font/google";

// A · Minimal Premium — one precise family
export const geist = Geist({ subsets: ["latin", "vietnamese"], variable: "--f-geist", display: "swap" });
// B · Creative Editorial — characterful display + Vietnamese-native text face
export const bricolage = Bricolage_Grotesque({ subsets: ["latin", "vietnamese"], axes: ["opsz", "wdth"], variable: "--f-bricolage", display: "swap" });
export const bvp = Be_Vietnam_Pro({ subsets: ["latin", "vietnamese"], weight: ["400", "500", "600"], variable: "--f-bvp2", display: "swap" });
// C · Interactive Studio — variable width family
export const mona = Mona_Sans({ subsets: ["latin", "vietnamese"], axes: ["wdth"], variable: "--f-mona", display: "swap" });
