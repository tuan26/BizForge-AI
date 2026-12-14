import type { Dictionary } from "@/lib/i18n";

/** Copper sparks: pure CSS, decorative, disabled under reduced motion. */
const sparks = Array.from({ length: 14 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  delay: `${(i * 0.73) % 6}s`,
  dur: `${5 + ((i * 1.3) % 4)}s`,
  size: 2 + (i % 3),
}));

export function Hero({ dict }: { dict: Dictionary }) {
  const h = dict.hero;
  return (
    <section id="top" className="relative isolate flex min-h-[100svh] items-end overflow-hidden pt-28 pb-16 md:pb-24">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -bottom-1/3 left-1/2 h-[70vmax] w-[70vmax] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(226,122,63,0.28),rgba(201,162,122,0.08)_40%,transparent_68%)] motion-safe:animate-[breathe_7s_ease-in-out_infinite]" />
        {sparks.map((s, i) => (
          <span key={i} className="spark absolute bottom-0 block bg-ember" style={{ left: s.left, width: s.size, height: s.size, animationDelay: s.delay, animationDuration: s.dur }} />
        ))}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-soot to-transparent" />
      </div>
      <div className="mx-auto w-full max-w-[1360px] px-5 md:px-10">
        <p className="eyebrow">{h.eyebrow}</p>
        <h1 className="display mt-8 text-[clamp(3.2rem,11vw,10.5rem)]">
          <span className="block">{h.line1}</span>
          <span className="block italic text-ember [font-variation-settings:'opsz'_144,'SOFT'_100]">{h.line2}</span>
        </h1>
        <div className="mt-12 grid gap-10 md:grid-cols-12 md:items-end">
          <p className="max-w-xl text-lg leading-relaxed text-bone/75 md:col-span-6 md:text-xl">{h.lead}</p>
          <div className="flex flex-col gap-4 md:col-span-6 md:items-end">
            <p className="text-lg font-medium text-bone md:text-right"><span aria-hidden className="mr-2 text-ember">◆</span>{h.sales}</p>
            <div className="flex flex-wrap gap-3">
              <a href="#contact" className="group inline-flex items-center gap-3 bg-ember px-6 py-4 font-medium text-soot transition-colors hover:bg-ember-soft">
                {h.ctaPrimary}<span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
              </a>
              <a href="#pricing" className="inline-flex items-center border border-bone/25 px-6 py-4 transition-colors hover:border-bone">{h.ctaSecondary}</a>
            </div>
            <p className="font-mono text-xs text-ash">{h.note}</p>
          </div>
        </div>
        <div className="heat-line mt-16" aria-hidden />
      </div>
    </section>
  );
}
