import { Inter_Tight, Fraunces, Noto_Serif_Display, Hanken_Grotesk, Geologica } from "next/font/google";
// A · Showroom: precise grotesk + one expressive italic serif accent
export const interTight = Inter_Tight({ subsets: ["latin", "vietnamese"], variable: "--f-it", display: "swap" });
export const fraunces = Fraunces({ subsets: ["latin", "vietnamese"], style: ["italic"], axes: ["SOFT", "WONK", "opsz"], variable: "--f-fr", display: "swap" });
// B · Chọn mẫu: light high-contrast serif + quiet grotesk labels
export const notoSerif = Noto_Serif_Display({ subsets: ["latin", "vietnamese"], axes: ["wdth"], variable: "--f-nsd", display: "swap" });
export const hanken = Hanken_Grotesk({ subsets: ["latin", "vietnamese"], variable: "--f-hk", display: "swap" });
// C · Playground: characterful variable grotesk (sharpness axis)
export const geologica = Geologica({ subsets: ["latin", "vietnamese"], axes: ["SHRP", "CRSV"], variable: "--f-geo", display: "swap" });
