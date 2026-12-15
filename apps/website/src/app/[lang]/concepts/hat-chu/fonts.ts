import { Lexend, Patrick_Hand } from "next/font/google";

// Own module: next/font preloads every font declared in an imported module, so each concept declares only its own.
// BF-EDU-001 Hạt Chữ: dyslexia-friendly Lexend + handwritten accents
export const hatSans = Lexend({ subsets: ["latin", "vietnamese"], variable: "--f-hat-s", display: "swap" });
export const hatHand = Patrick_Hand({ subsets: ["latin", "vietnamese"], weight: "400", variable: "--f-hat-h", display: "swap" });
