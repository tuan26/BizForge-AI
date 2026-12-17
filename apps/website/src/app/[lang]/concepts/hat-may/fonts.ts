import { Archivo, Unbounded } from "next/font/google";

// Own module: next/font preloads every font declared in an imported module, so each concept declares only its own.
// BF-DRINK-002 Hạt Mây: round wide display (wght follows the cursor) + grotesk body
export const hmDisplay = Unbounded({ subsets: ["latin", "vietnamese"], display: "swap", variable: "--f-hm-d" });
export const hmSans = Archivo({ subsets: ["latin", "vietnamese"], display: "swap", axes: ["wdth"], variable: "--f-hm-m" });
