import type { Dictionary } from "@/lib/i18n";
import { commercialModels } from "@/config/policies";
import { Section } from "@/components/ui/Section";

export function Models({ dict }: { dict: Dictionary }) {
  const m = dict.models;
  const rows = [["pay", m.pay], ["own", m.own], ["infra", m.infra], ["leave", m.leave]] as const;
  return (
    <Section id="models" eyebrow={m.eyebrow} title={m.title}>
      <div className="grid gap-px bg-bone/15 md:grid-cols-3">
        {commercialModels.map((c) => (
          <article key={c.id} className="reveal bg-soot p-7">
            <div className="flex items-baseline justify-between">
              <span className="display text-6xl text-ember">{c.id}</span>
              <span className="font-mono text-[11px] uppercase tracking-widest text-brass">{c.tag}</span>
            </div>
            <h3 className="mt-6 text-xl font-medium">{c.name}</h3>
            <dl className="mt-6 space-y-4 text-sm leading-relaxed">
              {rows.map(([k, label]) => (
                <div key={k}><dt className="font-mono text-xs text-ash">{label}</dt><dd className="mt-1 text-bone/80">{c[k]}</dd></div>
              ))}
            </dl>
          </article>
        ))}
      </div>
    </Section>
  );
}
