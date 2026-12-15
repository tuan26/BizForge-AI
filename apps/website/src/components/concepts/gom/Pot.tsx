/** Hand-drawn-looking pottery from a profile: [height 0→1, radius 0→1] pairs, mirrored. No photos needed. */
export type Glaze = { body: string; glaze: string; line?: string };
export function Pot({ profile, g, dip = 0.62, className = "", label }: { profile: [number, number][]; g: Glaze; dip?: number; className?: string; label: string }) {
  const hf = heights.get(profile) ?? 1; // bowls and plates are low, vases tall
  const W = 200, H = Math.round(40 + 200 * hf), cx = W / 2, top = 16, base = H - 14, h = base - top;
  const pts = profile.map(([y, r]) => [cx + r * 82, top + y * h] as const);
  // smooth right side (Catmull-Rom → Bézier), then mirror for the left side
  const side = (p: readonly (readonly [number, number])[]) => p.slice(1).map((q, i) => {
    const p0 = p[Math.max(0, i - 1)], p1 = p[i], p2 = q, p3 = p[Math.min(p.length - 1, i + 2)];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    return `C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }).join(" ");
  const mirror = pts.map(([x, y]) => [2 * cx - x, y] as const).reverse();
  const d = `M${pts[0][0]} ${pts[0][1]} ${side(pts)} L${mirror[0][0]} ${mirror[0][1]} ${side(mirror)} Z`;
  const id = label.replace(/\W/g, "") + profile.length;
  const dipY = top + dip * h;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} className={className}>
      <defs>
        <clipPath id={`c${id}`}><path d={d} /></clipPath>
        <linearGradient id={`s${id}`} x1="0" x2="1"><stop offset="0" stopColor="#000" stopOpacity=".18" /><stop offset=".45" stopColor="#fff" stopOpacity=".16" /><stop offset="1" stopColor="#000" stopOpacity=".28" /></linearGradient>
      </defs>
      <ellipse cx={cx} cy={base + 4} rx={pts[pts.length - 1][0] - cx + 18} ry="7" fill="#000" opacity=".08" />
      <g clipPath={`url(#c${id})`}>
        <rect width={W} height={H} fill={g.body} />
        {/* glaze poured from the top, with a soft uneven drip edge */}
        <path d={`M0 0 H${W} V${dipY} q-18 10 -30 2 t-34 8 t-36 -4 t-40 10 t-34 -6 t-26 4 V0 Z`} fill={g.glaze} />
        {g.line && Array.from({ length: 5 }, (_, i) => <path key={i} d={`M0 ${top + 22 + i * 9} H${W}`} stroke={g.line} strokeWidth="1.2" opacity=".55" />)}
        <rect width={W} height={H} fill={`url(#s${id})`} />
      </g>
      <ellipse cx={cx} cy={pts[0][1]} rx={pts[0][0] - cx} ry="4" fill="#000" opacity=".22" />
    </svg>
  );
}

export const shapes: Record<string, [number, number][]> = {
  binh: [[0, .22], [.12, .2], [.3, .48], [.62, .62], [.86, .46], [1, .3]],
  chen: [[0, .78], [.35, .72], [.75, .48], [1, .3]],
  lo: [[0, .3], [.08, .34], [.4, .7], [.75, .7], [1, .45]],
  coc: [[0, .5], [.5, .48], [1, .42]],
  dia: [[0, .98], [.6, .8], [1, .5]],
  am: [[0, .26], [.15, .3], [.45, .62], [.8, .6], [1, .38]],
};
const heights = new Map<[number, number][], number>([[shapes.chen, 0.42], [shapes.dia, 0.16], [shapes.coc, 0.62], [shapes.lo, 0.85]]);
export const glazes = {
  lam: { body: "#C9B9A3", glaze: "#2C4A7A", line: "#1E355B" },
  ngoc: { body: "#CDBDA6", glaze: "#9DB8A0" },
  tro: { body: "#B5633A", glaze: "#E9E2D3" },
  nau: { body: "#D8C7AE", glaze: "#6B3A22", line: "#4E2816" },
  trang: { body: "#B5633A", glaze: "#F4EFE6", line: "#2C4A7A" },
} satisfies Record<string, Glaze>;
