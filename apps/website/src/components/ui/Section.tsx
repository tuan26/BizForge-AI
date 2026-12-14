import type { ReactNode } from "react";

export function Section({ id, eyebrow, title, lead, children, className = "" }: {
  id: string; eyebrow: string; title: string; lead?: string; children: ReactNode; className?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`relative mx-auto max-w-[1360px] px-5 py-24 md:px-10 md:py-36 ${className}`}>
      <div className="grid gap-10 md:grid-cols-12">
        <header className="md:col-span-4">
          <p className="eyebrow">{eyebrow}</p>
          <div className="heat-line mt-5 w-24" aria-hidden />
        </header>
        <div className="md:col-span-8">
          <h2 id={`${id}-title`} className="display reveal text-balance text-4xl md:text-6xl">{title}</h2>
          {lead ? <p className="reveal mt-6 max-w-2xl text-lg leading-relaxed text-bone/70">{lead}</p> : null}
        </div>
      </div>
      <div className="mt-14 md:mt-20">{children}</div>
    </section>
  );
}
