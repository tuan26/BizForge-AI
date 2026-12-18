import { Alegreya, Nunito_Sans } from "next/font/google";

// Own module so this page preloads only its own fonts.
// BF-SPA-002 Thuỷ Mộc: calligraphic book serif + soft humanist sans
export const tmSerif = Alegreya({ subsets: ["latin", "vietnamese"], style: ["normal", "italic"], variable: "--f-tm-r", display: "swap" });
export const tmSans = Nunito_Sans({ subsets: ["latin", "vietnamese"], variable: "--f-tm-s", display: "swap" });
