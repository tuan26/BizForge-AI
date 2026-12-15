import { Be_Vietnam_Pro, Shippori_Mincho_B1, Zen_Kaku_Gothic_New } from "next/font/google";

// Own module: next/font preloads every font declared in an imported module, so each concept declares only its own.
// BF-JAPAN-001 TSUGU: mincho display + kaku gothic body (Japanese glyphs load by unicode-range, not preloaded)
export const tsuMincho = Shippori_Mincho_B1({ subsets: ["latin"], weight: ["500", "800"], variable: "--f-tsu-m", display: "swap", preload: false });
export const tsuGothic = Zen_Kaku_Gothic_New({ subsets: ["latin"], weight: ["400", "700"], variable: "--f-tsu-g", display: "swap", preload: false });
// Vietnamese body text (same pairing as Lặng)
export const langSans = Be_Vietnam_Pro({ subsets: ["latin", "vietnamese"], weight: ["300", "400", "500"], variable: "--f-lang-sans", display: "swap" });
