/** Wordmark (option C "Ember Dot") — final logo pending Founder choice, see /brand. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`relative inline-flex items-baseline font-sans text-xl font-bold tracking-[-0.06em] ${className}`}>
      b<span className="relative">ı<svg aria-hidden viewBox="0 0 10 14" className="absolute -top-[0.28em] left-1/2 h-[0.42em] -translate-x-1/2 fill-ember"><path d="M5 0l5 7-5 7-5-7z" /></svg></span>zforge
      <span className="ml-2 border border-brass/60 px-1 py-px font-mono text-[0.55em] font-normal tracking-normal text-brass">AI</span>
    </span>
  );
}
