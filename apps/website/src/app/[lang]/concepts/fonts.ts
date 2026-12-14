import { Newsreader, Be_Vietnam_Pro, Noto_Serif_Display, Archivo, Cormorant_Garamond, Hanken_Grotesk } from "next/font/google";

// Each fictional brand gets its own type pairing (all OFL, all with Vietnamese glyphs).
// Lặng spa — calm literary serif + Vietnamese-native sans
export const langSerif = Newsreader({ subsets: ["latin", "vietnamese"], axes: ["opsz"], style: ["normal", "italic"], variable: "--f-lang-serif", display: "swap" });
export const langSans = Be_Vietnam_Pro({ subsets: ["latin", "vietnamese"], weight: ["300", "400", "500"], variable: "--f-lang-sans", display: "swap" });
// Mộc restaurant — high-contrast display serif + width-axis grotesk for menu labels
export const mocSerif = Noto_Serif_Display({ subsets: ["latin", "vietnamese"], style: ["normal", "italic"], axes: ["wdth"], variable: "--f-moc-serif", display: "swap" });
export const mocSans = Archivo({ subsets: ["latin", "vietnamese"], axes: ["wdth"], variable: "--f-moc-sans", display: "swap" });
// Sương skincare — refined Garamond (matches the bottle label) + clean grotesk
export const suongSerif = Cormorant_Garamond({ subsets: ["latin", "vietnamese"], weight: ["300", "400", "500"], style: ["normal", "italic"], variable: "--f-suong-serif", display: "swap" });
export const suongSans = Hanken_Grotesk({ subsets: ["latin", "vietnamese"], variable: "--f-suong-sans", display: "swap" });
