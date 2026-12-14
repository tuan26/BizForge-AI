import type { Dictionary } from "@/lib/i18n";
import { pricing } from "@/config/pricing";
import { Section } from "@/components/ui/Section";

/** Visual intensity meter: how much motion/3D each level uses. */
function Meter({ n }: { n: number }) {
  return (
    <span aria-hidden className="flex gap-1">
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={`h-1.5 w-5 ${i < n ? "bg-ember" : "bg-bone/15"}`} />
      ))}
    </span>
  );
}

export function Levels({ dict }: { dict: Dictionary }) {
  const l = dict.levels;
  return (
    <Section id="levels" eyebrow={l.eyebrow} title={l.title} lead={l.lead}>
      <div className="-mx-5 overflow-x-auto px-5 md:mx-0 md:px-0">
        <div className="grid min-w-[880px] grid-cols-5 border-l border-bone/15">
          {pricing.levels.map((lv, i) => (
            <article key={lv.id} className="reveal flex flex-col border-r border-y border-bone/15 p-6 transition-colors hover:bg-iron">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-brass">{lv.code}</span>
                <Meter n={i + 1} />
              </div>
              <h3 className="display mt-8 text-2xl">{lv.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-bone/70">{lv.summary}</p>
              <ul className="mt-6 space-y-2 text-sm text-bone/80">
                {lv.includes.map((x) => (
                  <li key={x} className="flex gap-2"><span aria-hidden className="text-ember">—</span>{x}</li>
                ))}
              </ul>
              <dl className="mt-auto space-y-1 pt-8 font-mono text-xs text-ash">
                <div><dt className="inline">{l.pages}: </dt><dd className="inline text-bone/80">{lv.pages}</dd></div>
                <div><dt className="inline">{l.delivery}: </dt><dd className="inline text-bone/80">{lv.delivery}</dd></div>
                <div><dt className="inline">{l.bestFor}: </dt><dd className="inline text-bone/80">{lv.bestFor}</dd></div>
              </dl>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}
