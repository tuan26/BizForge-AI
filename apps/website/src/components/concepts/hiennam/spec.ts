// BF-REAL-003 Hiên Nam: shared data for the page and the 3D scene (kept apart so three.js stays out of the page bundle).
// All numbers are illustrative for a fictional project.
export const FLOORS = 14; // floor 1 = lobby and shops
export const FH = 0.34; // floor height in world units
export const W = 7.2, D = 3.2; // building footprint (x, z); the river is to the south (+z)
export type Unit = { id: string; x0: number; x1: number; side: "S" | "N"; type: string; beds: number; area: number; face: string; sun: string; color: string };
export const UNITS: Unit[] = [
  { id: "A", x0: -3.6, x1: -1.2, side: "S", type: "3PN góc", beds: 3, area: 98, face: "Nam + Tây, nhìn sông", sun: "Nắng chiều từ 14 giờ vào phòng khách", color: "#C9A46C" },
  { id: "B", x0: -1.2, x1: 1.2, side: "S", type: "2PN", beds: 2, area: 74, face: "Nam, nhìn sông", sun: "Nắng xiên nhẹ buổi trưa, mát cả ngày", color: "#9FB7A8" },
  { id: "C", x0: 1.2, x1: 3.6, side: "S", type: "3PN góc", beds: 3, area: 98, face: "Nam + Đông, nhìn sông", sun: "Nắng sáng 6–10 giờ, chiều mát", color: "#C9A46C" },
  { id: "D", x0: -3.6, x1: -1.2, side: "N", type: "2PN", beds: 2, area: 72, face: "Bắc + Tây, nhìn phố", sun: "Nắng chiều muộn ở phòng ngủ phụ", color: "#9FB7A8" },
  { id: "E", x0: -1.2, x1: 1.2, side: "N", type: "1PN", beds: 1, area: 52, face: "Bắc, nhìn vườn nội khu", sun: "Ánh sáng tán xạ, không nắng gắt", color: "#B9AFC9" },
  { id: "F", x0: 1.2, x1: 3.6, side: "N", type: "2PN", beds: 2, area: 72, face: "Bắc + Đông, nhìn phố", sun: "Nắng sáng sớm ở phòng ngủ chính", color: "#9FB7A8" },
];
/** Illustrative price: a base per m² that rises with the floor, river-facing units a little higher. */
export const priceOf = (u: Unit, floor: number) => Math.round((u.area * (52 + floor * 0.45) * (u.side === "S" ? 1.06 : 1)) / 10) * 10; // triệu đồng
export const unitCenter = (u: Unit): [number, number] => [(u.x0 + u.x1) / 2, u.side === "S" ? D / 4 + 0.15 : -D / 4 - 0.15];
