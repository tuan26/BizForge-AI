import type { ReactNode } from "react";

/** Minimal browser chrome. Children are rendered in a container-query box (sizes in cqi). */
export function BrowserFrame({ url, children, className = "", interactive = false }: { url: string; children: ReactNode; className?: string; interactive?: boolean }) {
  return (
    <figure aria-label={`Hình minh họa website ${url}`} className={`overflow-hidden rounded-[var(--radius-frame)] bg-paper shadow-[var(--shadow-device)] ring-1 ring-ink/8 ${className}`}>
      <div className="flex h-8 items-center gap-3 border-b border-line bg-paper-2 px-3.5" aria-hidden>
        <span className="flex gap-1.5">
          <i className="block size-2.5 rounded-full bg-line-strong" />
          <i className="block size-2.5 rounded-full bg-line-strong" />
          <i className="block size-2.5 rounded-full bg-line-strong" />
        </span>
        <span className="mx-auto w-full max-w-[16rem] truncate rounded-md bg-paper px-3 py-0.5 text-center text-[11px] text-muted ring-1 ring-line">
          {url}
        </span>
        <span className="w-[42px]" />
      </div>
      <div aria-hidden={interactive ? undefined : true} className="cq relative aspect-[16/10] overflow-hidden">{children}</div>
    </figure>
  );
}

/** Phone with a thin bezel; content area ~9:19.5. */
export function PhoneFrame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <figure className={`rounded-[var(--radius-device)] bg-ink p-[3.2%] shadow-[var(--shadow-device)] ${className}`}>
      <div aria-hidden className="cq relative aspect-[9/19.5] overflow-hidden rounded-[calc(var(--radius-device)-6px)] bg-paper">
        <span aria-hidden className="absolute left-1/2 top-[1.6%] z-10 h-[2.6%] w-[30%] -translate-x-1/2 rounded-full bg-ink" />
        {children}
      </div>
    </figure>
  );
}

/** Honest label on every concept (Constitution II: no fake clients). */
export function ConceptTag({ children = "Concept" }: { children?: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-paper px-2.5 py-1 text-[11px] font-medium text-ink-2 ring-1 ring-line">
      <i aria-hidden className="block size-1.5 rounded-full bg-accent" />
      {children}
    </span>
  );
}
