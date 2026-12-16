import { Alegreya, Dancing_Script } from "next/font/google";

// Own module so this page preloads only its own fonts.
// BF-BAKERY-001 Bột & Bơ: bookish warm serif + handwriting used only for the cake message
export const bbSerif = Alegreya({ subsets: ["latin", "vietnamese"], style: ["normal", "italic"], variable: "--f-bb-r", display: "swap" });
export const bbHand = Dancing_Script({ subsets: ["latin", "vietnamese"], weight: ["600"], variable: "--f-bb-h", display: "swap" });
