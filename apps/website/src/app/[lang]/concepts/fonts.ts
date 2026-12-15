import { Newsreader, Be_Vietnam_Pro, Noto_Serif_Display, Archivo, Cormorant_Garamond, Hanken_Grotesk } from "next/font/google";
import { Unbounded, Nunito, Space_Grotesk, JetBrains_Mono, Shippori_Mincho_B1, Zen_Kaku_Gothic_New, Lexend, Patrick_Hand, Plus_Jakarta_Sans, Literata } from "next/font/google";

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
// BF-DRINK-001 Mía Mía: wide heavy display + friendly rounded body
export const miaDisplay = Unbounded({ subsets: ["latin", "vietnamese"], variable: "--f-mia-d", display: "swap" });
export const miaSans = Nunito({ subsets: ["latin", "vietnamese"], variable: "--f-mia-s", display: "swap" });
// BF-CORP-001 Hekura: engineered grotesk + mono for measurements only
export const hekSans = Space_Grotesk({ subsets: ["latin", "vietnamese"], variable: "--f-hek-s", display: "swap" });
export const hekMono = JetBrains_Mono({ subsets: ["latin", "vietnamese"], variable: "--f-hek-m", display: "swap" });
// BF-JAPAN-001 TSUGU: mincho display + kaku gothic body (Japanese glyphs load by unicode-range, not preloaded)
export const tsuMincho = Shippori_Mincho_B1({ subsets: ["latin"], weight: ["500", "800"], variable: "--f-tsu-m", display: "swap", preload: false });
export const tsuGothic = Zen_Kaku_Gothic_New({ subsets: ["latin"], weight: ["400", "700"], variable: "--f-tsu-g", display: "swap", preload: false });
// BF-EDU-001 Hạt Chữ: dyslexia-friendly Lexend + handwritten accents
export const hatSans = Lexend({ subsets: ["latin", "vietnamese"], variable: "--f-hat-s", display: "swap" });
export const hatHand = Patrick_Hand({ subsets: ["latin", "vietnamese"], weight: "400", variable: "--f-hat-h", display: "swap" });
// BF-3D-001 Ghế Lá: crisp product sans + bookish serif
export const geSans = Plus_Jakarta_Sans({ subsets: ["latin", "vietnamese"], variable: "--f-ge-s", display: "swap" });
export const geSerif = Literata({ subsets: ["latin", "vietnamese"], style: ["normal", "italic"], variable: "--f-ge-r", display: "swap" });
