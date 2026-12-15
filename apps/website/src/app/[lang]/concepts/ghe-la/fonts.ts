import { Literata, Plus_Jakarta_Sans } from "next/font/google";

// Own module: next/font preloads every font declared in an imported module, so each concept declares only its own.
// BF-3D-001 Ghế Lá: crisp product sans + bookish serif
export const geSans = Plus_Jakarta_Sans({ subsets: ["latin", "vietnamese"], variable: "--f-ge-s", display: "swap" });
export const geSerif = Literata({ subsets: ["latin", "vietnamese"], style: ["normal", "italic"], variable: "--f-ge-r", display: "swap" });
