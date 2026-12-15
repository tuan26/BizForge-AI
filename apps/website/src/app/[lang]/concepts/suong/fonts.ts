import { Cormorant_Garamond, Hanken_Grotesk } from "next/font/google";

// Own module: next/font preloads every font declared in an imported module, so each concept declares only its own.
// Sương skincare — refined Garamond (matches the bottle label) + clean grotesk
export const suongSerif = Cormorant_Garamond({ subsets: ["latin", "vietnamese"], weight: ["300", "400", "500"], style: ["normal", "italic"], variable: "--f-suong-serif", display: "swap" });
export const suongSans = Hanken_Grotesk({ subsets: ["latin", "vietnamese"], variable: "--f-suong-sans", display: "swap" });
