// Typography Lab options (shared by server pages and the client lab).
export type OptId = "a" | "b" | "c" | "d" | "e";
export const OPTS: { id: OptId; name: string; pair: string; idea: string; proposed?: boolean }[] = [
  { id: "a", name: "A · Modern Vietnamese", pair: "Be Vietnam Pro + Inter", idea: "Chữ Việt sinh ra cho tiếng Việt, dấu đặt chuẩn. Rõ, an toàn; cần bố cục tốt để không đại trà." },
  { id: "b", name: "B · Creative Studio", pair: "Manrope + Be Vietnam Pro", idea: "Hình học, sáng, có chất công nghệ. Weight 500–600 nhìn gọn, nhưng ít cá tính ở cỡ lớn." },
  { id: "c", name: "C · Expressive Agency", pair: "Bricolage Grotesque + Be Vietnam Pro", idea: "Có trục độ rộng (wdth): cùng một họ chữ cho tiêu đề rộng, số hẹp. Cá tính nhất trong nhóm sans." },
  { id: "d", name: "D · Human Editorial", pair: "Be Vietnam Pro + Fraunces (accent)", idea: "Sans Việt làm khung, serif mềm (trục SOFT) cho cả cụm câu cảm xúc và chữ số trang trí." },
  { id: "e", name: "E · Đề xuất thêm: C × D", pair: "Bricolage Grotesque + Fraunces + Be Vietnam Pro", idea: "Gộp hai hướng anh ưu tiên: Bricolage cho tiêu đề, Fraunces cho câu triết lý và số, Be Vietnam Pro để đọc.", proposed: true },
];
