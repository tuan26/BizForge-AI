/** Hand-authored SVG bottle; label colour follows the flavour. No photo assets needed. */
export function Bottle({ label, ink, liquid, className = "" }: { label: string; ink: string; liquid: string; className?: string }) {
  return (
    <svg viewBox="0 0 200 520" className={className} role="img" aria-label="Chai nước mía Mía Mía (minh hoạ)">
      <defs>
        <linearGradient id="glass" x1="0" x2="1"><stop offset="0" stopColor="#fff" stopOpacity=".55" /><stop offset=".25" stopColor="#fff" stopOpacity=".1" /><stop offset=".8" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#fff" stopOpacity=".35" /></linearGradient>
      </defs>
      <rect x="70" y="8" width="60" height="44" rx="10" fill={ink} />
      <path d="M78 52h44v40c0 18 38 34 38 74v300c0 24-16 40-40 40H80c-24 0-40-16-40-40V166c0-40 38-56 38-74z" fill={liquid} />
      <path d="M78 52h44v40c0 18 38 34 38 74v300c0 24-16 40-40 40H80c-24 0-40-16-40-40V166c0-40 38-56 38-74z" fill="url(#glass)" />
      <rect x="40" y="250" width="120" height="170" fill={label} />
      <text x="100" y="318" textAnchor="middle" fontFamily="var(--f-mia-d)" fontWeight="900" fontSize="34" fill={ink}>mía</text>
      <text x="100" y="356" textAnchor="middle" fontFamily="var(--f-mia-d)" fontWeight="900" fontSize="34" fill={ink}>mía</text>
      <text x="100" y="396" textAnchor="middle" fontFamily="var(--f-mia-s)" fontWeight="800" fontSize="11" letterSpacing="2" fill={ink}>ÉP LẠNH · 330ML</text>
      <path d="M58 120c-6 30-8 60-6 110" stroke="#fff" strokeOpacity=".7" strokeWidth="6" strokeLinecap="round" fill="none" />
    </svg>
  );
}
