import { Be_Vietnam_Pro, Newsreader } from "next/font/google";

// Own module: next/font preloads every font declared in an imported module, so each concept declares only its own.
// Lặng spa — calm literary serif + Vietnamese-native sans
export const langSerif = Newsreader({ subsets: ["latin", "vietnamese"], axes: ["opsz"], style: ["normal", "italic"], variable: "--f-lang-serif", display: "swap" });
export const langSans = Be_Vietnam_Pro({ subsets: ["latin", "vietnamese"], weight: ["300", "400", "500"], variable: "--f-lang-sans", display: "swap" });
