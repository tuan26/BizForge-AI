/** Squirrel mark + wordmark (brand option A, see /brand/brand-proposal.md). Final pick pending Founder. */
export function SquirrelMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={className}>
      <path d="M27 58C11 58 3 44 7 31 11 18 26 13 33 22c5 7 0 16-8 14-6-1-6-9-1-10-9 4-10 17-1 22 4 2 8 3 11 3z" className="fill-ember" />
      <path d="M30 59c-3-9 0-21 8-26 4-3 10-2 13 2 4 6 3 16-2 22-2 2-5 2-8 2z" className="fill-bone" />
      <path d="M38 33c-2-7 2-14 9-15l2-6 4 6c4 2 6 6 5 10-1 5-6 8-11 8-4 0-7-1-9-3z" className="fill-bone" />
      <circle cx="50" cy="24" r="1.8" className="fill-soot" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 font-sans text-xl font-bold tracking-[-0.04em] ${className}`}>
      <SquirrelMark className="h-8 w-8" />
      <span>
        Biz<span className="text-ember">Forge</span>
      </span>
    </span>
  );
}
