import { TAIL, BODY, EYE, WORD } from "./logo-paths";

/** BizForge V3 mark: tail = brand orange, body = currentColor, eye = negative space. */
export function Mark({ className = "size-8", mono = false }: { className?: string; mono?: boolean }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={className}>
      <path d={TAIL} fill={mono ? "currentColor" : "#F97316"} /><path d={BODY} fill="currentColor" />
      <circle cx={EYE[0]} cy={EYE[1]} r={EYE[2]} fill="var(--mark-eye, #fff)" />
    </svg>
  );
}
export function LogoV3({ className = "h-8" }: { className?: string }) {
  return (
    <svg viewBox={`0 0 ${WORD.width} 64`} role="img" aria-label="BizForge" className={className}>
      <path d={TAIL} fill="#F97316" /><path d={BODY} fill="currentColor" />
      <circle cx={EYE[0]} cy={EYE[1]} r={EYE[2]} fill="var(--mark-eye, #fff)" />
      <path d={WORD.d} fill="currentColor" transform={`translate(72 45) scale(${WORD.scale})`} />
    </svg>
  );
}
