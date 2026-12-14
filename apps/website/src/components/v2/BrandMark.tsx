/** Logo V2 exploration marks (see brand/v2/logos). Ink = currentColor, tail = brand orange. */
export type MarkId = "a" | "b" | "c";

export function BrandMark({ id, className = "size-8", mono = false }: { id: MarkId; className?: string; mono?: boolean }) {
  const A = mono ? "currentColor" : "var(--color-accent)";
  const E = "var(--mark-eye, #fff)";
  return (
    <svg viewBox="0 0 48 48" aria-hidden className={className}>
      {id === "a" && (<>
        <path d="M17 33C8 33 3 26.5 3 19.5 3 11.5 9.5 5 17.5 5 24 5 28.5 9.8 28.5 15h-8a4 4 0 0 0-8 1.2c0 4.5 3.6 8 8.2 8.6z" fill={A} />
        <ellipse cx="27" cy="30" rx="10.5" ry="7" transform="rotate(-24 27 30)" fill="currentColor" />
        <circle cx="36.5" cy="21.5" r="6" fill="currentColor" /><circle cx="41.4" cy="22.5" r="3" fill="currentColor" />
        <path d="M32.6 17.3 33 11.2l4.6 4.9z" fill="currentColor" />
        <path d="M33 33.5l7 4.5M19.5 36l-6 6" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" fill="none" />
        <circle cx="38.2" cy="20.4" r="1.25" fill={E} />
      </>)}
      {id === "b" && (<g fill="none" strokeWidth="6.5">
        <path d="M13 41V8" stroke="currentColor" strokeLinecap="round" />
        <path d="M13 24.5h12.5a8.25 8.25 0 0 1 0 16.5H13" stroke="currentColor" strokeLinejoin="round" />
        <path d="M13 24.5h8.5c6 0 10-4 10-9.2S27.4 6 22.6 6c-3.8 0-6.3 2.6-6.3 5.6 0 2.6 1.9 4.3 4.2 4.3" stroke={A} strokeLinecap="round" strokeLinejoin="round" />
      </g>)}
      {id === "c" && (<>
        <path d="M4 42V20A16 16 0 0 1 36 20h-9a7 7 0 0 0-14 0v22z" fill={A} />
        <path d="M16 42a12 12 0 0 1 24 0z" fill="currentColor" /><circle cx="31" cy="27" r="6.5" fill="currentColor" />
        <circle cx="36.4" cy="28.6" r="3" fill="currentColor" /><path d="M26.5 22.6 27.5 16.6l4.4 5z" fill="currentColor" />
        <circle cx="32.8" cy="26" r="1.3" fill={E} />
      </>)}
    </svg>
  );
}

export function Lockup({ id, className = "" }: { id: MarkId; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 text-[19px] font-semibold tracking-[-0.02em] text-ink ${className}`}>
      <BrandMark id={id} className="size-8" />
      BizForge
    </span>
  );
}
