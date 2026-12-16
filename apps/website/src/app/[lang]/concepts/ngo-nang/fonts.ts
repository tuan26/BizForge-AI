import { Epilogue, Fira_Sans } from "next/font/google";

// Own module so this page preloads only its own fonts.
// BF-REAL-001 Ngõ Nắng: confident geometric display + legible UI sans with tabular figures
export const nnDisplay = Epilogue({ subsets: ["latin", "vietnamese"], weight: ["500", "700", "800"], variable: "--f-nn-d", display: "swap" });
export const nnSans = Fira_Sans({ subsets: ["latin", "vietnamese"], weight: ["400", "500", "600"], variable: "--f-nn-s", display: "swap" });
