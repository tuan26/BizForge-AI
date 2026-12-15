import { Archivo, Noto_Serif_Display } from "next/font/google";

// Own module: next/font preloads every font declared in an imported module, so each concept declares only its own.
// Mộc restaurant — high-contrast display serif + width-axis grotesk for menu labels
export const mocSerif = Noto_Serif_Display({ subsets: ["latin", "vietnamese"], style: ["normal", "italic"], axes: ["wdth"], variable: "--f-moc-serif", display: "swap" });
export const mocSans = Archivo({ subsets: ["latin", "vietnamese"], axes: ["wdth"], variable: "--f-moc-sans", display: "swap" });
