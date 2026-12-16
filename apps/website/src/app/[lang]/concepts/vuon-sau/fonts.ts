import { Crimson_Pro, Encode_Sans } from "next/font/google";

// Own module so this page preloads only its own fonts. farm-journal serif + sturdy sans
export const vsDisplay = Crimson_Pro({ subsets: ["latin", "vietnamese"], weight: ["500", "700"], style: ["normal", "italic"], variable: "--f-vs-d", display: "swap" });
export const vsSans = Encode_Sans({ subsets: ["latin", "vietnamese"], weight: ["400", "500", "600"], variable: "--f-vs-s", display: "swap" });
