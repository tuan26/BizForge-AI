/** V4 lab data. `real` = concept sites that exist and run; `planned` = directions not built yet (always labelled as such). */
export type Item = {
  key: string; name: string; industry: string; style: string; level: "Starter" | "L1" | "L2" | "L3" | "L4";
  href?: string; shot?: string; mobile?: string; bg: string; ink: string; accent: string; line?: string;
};
export const real: Item[] = [
  { key: "suong", name: "Sương", industry: "Mỹ phẩm", style: "Luxury Editorial", level: "L1", href: "/vi/concepts/suong", shot: "/v3/shots/suong-desktop.webp", mobile: "/v3/shots/suong-mobile.webp", bg: "#EEEDE8", ink: "#1F1D1A", accent: "#8C6B3F" },
  { key: "lang", name: "Lặng", industry: "Spa & Wellness", style: "Organic Premium", level: "L1", href: "/vi/concepts/lang-spa", shot: "/v3/shots/spa-desktop.webp", mobile: "/v3/shots/spa-mobile.webp", bg: "#F4EEE6", ink: "#221E1A", accent: "#8A5636" },
  { key: "moc", name: "Mộc", industry: "Nhà hàng", style: "Food Storytelling", level: "L1", href: "/vi/concepts/moc", shot: "/v3/shots/moc-desktop.webp", mobile: "/v3/shots/moc-mobile.webp", bg: "#F5F0E7", ink: "#1B1512", accent: "#7A1A14" },
];
export const planned: Item[] = [
  { key: "fashion", name: "Thời trang", industry: "Thời trang", style: "Bold Typography", level: "L2", bg: "#FFD400", ink: "#111111", accent: "#E5302B", line: "BOLD\nDROP 01" },
  { key: "interior", name: "Nội thất", industry: "Nội thất", style: "Selective 3D", level: "L3", bg: "#2E3A2F", ink: "#F1EEE6", accent: "#C9B48A", line: "Form\n& Light" },
  { key: "factory", name: "Sản xuất", industry: "Sản xuất · B2B", style: "Corporate", level: "L1", bg: "#1D3FE0", ink: "#FFFFFF", accent: "#FF5B1F", line: "Precision\nat scale" },
  { key: "creator", name: "Creator", industry: "KOL & Creator", style: "Creative Motion", level: "L2", bg: "#FF4FA3", ink: "#14002B", accent: "#14002B", line: "hi, i make\nthings ✦" },
  { key: "jp", name: "Nhật Bản", industry: "Doanh nghiệp Nhật", style: "Japanese Minimal", level: "L1", bg: "#E7E4DC", ink: "#1C1C1C", accent: "#B8352A", line: "静けさ\nと技術" },
];
export const all = [...real, ...planned];
