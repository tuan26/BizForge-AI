/** Shared Hekura constants, kept free of three.js so the page bundle stays small. */
export type PKey = { pos: [number, number, number]; target: [number, number, number]; cut?: number; explode?: number; tol?: number; probe?: number };
export const MATERIALS = {
  sus304: { n: "Inox SUS304", color: "#C9CDD2", metalness: 0.92, rough: [0.4, 0.58] },
  al6061: { n: "Nhôm 6061 anod xanh", color: "#3D5FD9", metalness: 0.85, rough: [0.28, 0.5] },
  c3604: { n: "Đồng thau C3604", color: "#C9A25A", metalness: 0.95, rough: [0.34, 0.5] },
  ti: { n: "Titan Gr5", color: "#8E8A86", metalness: 0.92, rough: [0.36, 0.55] },
} as const;
export type MatKey = keyof typeof MATERIALS;
export const LIFT = 0.95; // assembly sits on its shaft end, clear of the floor
