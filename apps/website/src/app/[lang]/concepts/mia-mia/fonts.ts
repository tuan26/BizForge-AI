import { Nunito, Unbounded } from "next/font/google";

// Own module: next/font preloads every font declared in an imported module, so each concept declares only its own.
// BF-DRINK-001 Mía Mía: wide heavy display + friendly rounded body
export const miaDisplay = Unbounded({ subsets: ["latin", "vietnamese"], variable: "--f-mia-d", display: "swap" });
export const miaSans = Nunito({ subsets: ["latin", "vietnamese"], variable: "--f-mia-s", display: "swap" });
