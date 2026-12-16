import { Lora, Quicksand } from "next/font/google";

// Own module so this page preloads only its own fonts. bookish serif + soft rounded sans
export const hnDisplay = Lora({ subsets: ["latin", "vietnamese"], weight: ["500", "600"], style: ["normal", "italic"], variable: "--f-hn-d", display: "swap" });
export const hnSans = Quicksand({ subsets: ["latin", "vietnamese"], weight: ["400", "500", "600"], variable: "--f-hn-s", display: "swap" });
