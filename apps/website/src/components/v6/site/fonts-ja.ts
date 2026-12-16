import { Noto_Sans_JP } from "next/font/google";
// Japanese text on /ja/v6 only. Imported only by src/app/ja (own root layout), so /vi and /en never load its CSS.
// Variable weight, split by Google into unicode-range slices: the browser downloads only the slices for glyphs on the page.
export const vJa = Noto_Sans_JP({ subsets: ["latin"], variable: "--f-ja", display: "swap", preload: false });
