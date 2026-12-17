/* Ghế Lá stills: rendered by BizForge from the same 3D kit the L3/L4 pages use (no third-party photos). */
const W: Record<string, number[]> = { front: [600, 1200] };
export type PicName = "s-hero" | "s-set" | "s-side" | "s-arm" | "s-pipe" | "s-explode" | "s-ott" | "s-front-boucle" | "s-front-la" | "s-front-dat" | "s-front-than" | "r-0" | "r-1" | "r-4" | "r-5";
export function src(name: PicName, w = 1600) { return `/concepts/ghela/photos/${name}-${w}.webp`; }
export function Pic({ name, alt, className = "", sizes = "100vw", priority = false }: { name: PicName; alt: string; className?: string; sizes?: string; priority?: boolean }) {
  const ws = name.startsWith("s-front") ? W.front : [800, 1600, 2400];
  return <img src={src(name, ws[1])} srcSet={ws.map((w) => `${src(name, w)} ${w}w`).join(", ")} sizes={sizes} alt={alt} className={className} loading={priority ? "eager" : "lazy"} decoding="async" fetchPriority={priority ? "high" : "auto"} />;
}
export const BRAND = {
  name: "Ghế Lá", product: "Ghế Lá N°1", price: 12900000, ottoman: 4200000, walnut: 1800000,
  fabrics: [{ k: "boucle", n: "Bouclé kem", c: "#D6C9B2" }, { k: "la", n: "Lá non", c: "#7A8656" }, { k: "dat", n: "Đất nung", c: "#B0623E" }, { k: "than", n: "Than chì", c: "#3A3B3D" }] as const,
  steps: [["Ngày 1–6", "Chọn gỗ, uốn hơi nước, để khô."], ["Ngày 7–12", "Ghép mộng, chà nhám, lau dầu ba lớp."], ["Ngày 13–18", "Cắt vải, may viền, nhồi đệm."], ["Ngày 19–21", "Lắp, kiểm tra, giao và đặt ghế tận phòng."]] as const,
};
export const vnd = (n: number) => n.toLocaleString("vi-VN") + "đ";
export const NOTE = "Ghế Lá là thương hiệu giả định trong bản mẫu của BizForge. Giá, địa chỉ và giờ mở cửa là minh hoạ. Ảnh sản phẩm do BizForge dựng bằng 3D, không phải ảnh chụp.";
