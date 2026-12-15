/** Axonometric line drawings of small buildings, drawn in code (no photos). Each is a stack of boxes with a roof. */
type Box = { x: number; y: number; w: number; d: number; h: number; roof?: "flat" | "gable" | "mono" };
const iso = (x: number, y: number, z: number) => [200 + (x - y) * 0.866 * 10, 190 + (x + y) * 0.5 * 10 - z * 10] as const;
const P = (pts: (readonly [number, number])[]) => pts.map((p) => p.map((v) => v.toFixed(1)).join(",")).join(" ");

function block(b: Box, i: number, tone: { roof: string; left: string; right: string; line: string }) {
  const { x, y, w, d, h } = b; const ridge = b.roof === "gable" ? 2.2 : b.roof === "mono" ? 1.6 : 0;
  const A = iso(x, y + d, 0), B = iso(x + w, y + d, 0), C = iso(x + w, y, 0);
  const At = iso(x, y + d, h), Bt = iso(x + w, y + d, h), Ct = iso(x + w, y, h), Dt = iso(x, y, h);
  const out = [
    <polygon key="l" points={P([A, B, Bt, At])} fill={tone.left} stroke={tone.line} strokeWidth="1" />,
    <polygon key="r" points={P([B, C, Ct, Bt])} fill={tone.right} stroke={tone.line} strokeWidth="1" />,
  ];
  if (b.roof === "gable") {
    const R1 = iso(x, y + d / 2, h + ridge), R2 = iso(x + w, y + d / 2, h + ridge);
    // back slope first, then gable end and front slope on top (painter's order)
    out.push(<polygon key="g3" points={P([R1, R2, Ct, Dt])} fill={tone.right} stroke={tone.line} strokeWidth="1" />,
      <polygon key="g2" points={P([Bt, Ct, R2])} fill={tone.right} stroke={tone.line} strokeWidth="1" />,
      <polygon key="g1" points={P([At, Bt, R2, R1])} fill={tone.roof} stroke={tone.line} strokeWidth="1" />);
  } else if (b.roof === "mono") {
    const Dh = iso(x, y, h + ridge), Ch = iso(x + w, y, h + ridge);
    out.push(<polygon key="m" points={P([At, Bt, Ch, Dh])} fill={tone.roof} stroke={tone.line} strokeWidth="1" />,
      <polygon key="m2" points={P([Bt, Ct, Ch])} fill={tone.right} stroke={tone.line} strokeWidth="1" />);
  } else out.push(<polygon key="t" points={P([At, Bt, Ct, Dt])} fill={tone.roof} stroke={tone.line} strokeWidth="1" />);
  // windows on the left face
  const n = Math.max(1, Math.floor(w / 2.2));
  for (let k = 0; k < n; k++) for (let f = 0; f < Math.floor(h / 3); f++) {
    const wx = x + 0.6 + k * (w - 1.2) / n, wz = 1 + f * 3;
    out.push(<polygon key={`w${k}-${f}`} points={P([iso(wx, y + d, wz), iso(wx + 0.9, y + d, wz), iso(wx + 0.9, y + d, wz + 1.6), iso(wx, y + d, wz + 1.6)])} fill={tone.line} opacity=".75" />);
  }
  return <g key={i}>{out}</g>;
}

export const projects: Record<string, Box[]> = {
  nhaong: [{ x: 0, y: 0, w: 4, d: 12, h: 9, roof: "gable" }, { x: 4, y: 3, w: 5, d: 6, h: 4, roof: "flat" }],
  cafe: [{ x: 0, y: 0, w: 9, d: 6, h: 3, roof: "mono" }, { x: 2, y: 6, w: 5, d: 3, h: 2, roof: "flat" }],
  homestay: [{ x: 0, y: 0, w: 4, d: 4, h: 3, roof: "gable" }, { x: 5, y: 0, w: 4, d: 4, h: 3, roof: "gable" }, { x: 0, y: 5, w: 9, d: 4, h: 3, roof: "mono" }],
  vanphong: [{ x: 0, y: 0, w: 7, d: 7, h: 6, roof: "flat" }, { x: 1, y: 1, w: 5, d: 5, h: 12, roof: "flat" }],
};
export function Axo({ p, label, tone = { roof: "#F2F1EC", left: "#FFFFFF", right: "#E4E2DA", line: "#1A1A18" }, className = "" }: { p: Box[]; label: string; tone?: { roof: string; left: string; right: string; line: string }; className?: string }) {
  const sorted = [...p].sort((a, b) => a.x + a.y - (b.x + b.y));
  // fit the viewBox to the drawing so every project fills its frame
  const pts = p.flatMap((b) => [0, b.h + 2.4].flatMap((z) => [[b.x, b.y], [b.x + b.w, b.y], [b.x, b.y + b.d], [b.x + b.w, b.y + b.d]].map(([x, y]) => iso(x, y, z))));
  const xs = pts.map((q) => q[0]), ys = pts.map((q) => q[1]), pad = 14;
  const vb = [Math.min(...xs) - pad, Math.min(...ys) - pad, Math.max(...xs) - Math.min(...xs) + pad * 2, Math.max(...ys) - Math.min(...ys) + pad * 2];
  return <svg viewBox={vb.map((v) => v.toFixed(0)).join(" ")} role="img" aria-label={label} className={className}>{sorted.map((b, i) => block(b, i, tone))}</svg>;
}
