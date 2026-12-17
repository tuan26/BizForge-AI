/** Hand-authored SVG bottle; label colour follows the flavour. No photo assets needed. `level` (0–1) fills the liquid from the bottom. */
import { useId } from "react";
export function Bottle({ label, ink, liquid, className = "", level = 1, cap = 0 }: { label: string; ink: string; liquid: string; className?: string; level?: number; cap?: number }) {
  const id = useId().replace(/:/g, "");
  const top = 506 - 454 * level;
  return (
    <svg viewBox="0 0 200 520" className={className} role="img" aria-label="Chai nước mía Mía Mía (minh hoạ)">
      <defs>
        <clipPath id={`lv${id}`}><rect x="0" y={top} width="200" height={520 - top} /></clipPath>
        <linearGradient id="glass" x1="0" x2="1"><stop offset="0" stopColor="#fff" stopOpacity=".55" /><stop offset=".25" stopColor="#fff" stopOpacity=".1" /><stop offset=".8" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#fff" stopOpacity=".35" /></linearGradient>
      </defs>
      <rect x="70" y={8 - cap * 60} width="60" height="44" rx="10" fill={ink} opacity={1 - cap} />
      <path d="M78 52h44v40c0 18 38 34 38 74v300c0 24-16 40-40 40H80c-24 0-40-16-40-40V166c0-40 38-56 38-74z" fill="#fff" fillOpacity=".12" stroke={ink} strokeOpacity=".22" strokeWidth="3" />
      <path d="M78 52h44v40c0 18 38 34 38 74v300c0 24-16 40-40 40H80c-24 0-40-16-40-40V166c0-40 38-56 38-74z" fill={liquid} clipPath={`url(#lv${id})`} />
      {level > 0.02 && level < 0.98 && <rect x={top >= 170 ? 42 : 80} y={top - 2} width={top >= 170 ? 116 : 40} height="5" rx="2.5" fill="#fff" fillOpacity=".75" />}
      <path d="M78 52h44v40c0 18 38 34 38 74v300c0 24-16 40-40 40H80c-24 0-40-16-40-40V166c0-40 38-56 38-74z" fill="url(#glass)" />
      <rect x="40" y="250" width="120" height="170" fill={label} />
      <text x="100" y="318" textAnchor="middle" fontFamily="var(--f-mia-d)" fontWeight="900" fontSize="34" fill={ink}>mía</text>
      <text x="100" y="356" textAnchor="middle" fontFamily="var(--f-mia-d)" fontWeight="900" fontSize="34" fill={ink}>mía</text>
      <text x="100" y="396" textAnchor="middle" fontFamily="var(--f-mia-s)" fontWeight="800" fontSize="11" letterSpacing="2" fill={ink}>ÉP LẠNH · 330ML</text>
      <path d="M58 120c-6 30-8 60-6 110" stroke="#fff" strokeOpacity=".7" strokeWidth="6" strokeLinecap="round" fill="none" />
    </svg>
  );
}
