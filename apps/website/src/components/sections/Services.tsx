import type { Dictionary } from "@/lib/i18n";
import { Section } from "@/components/ui/Section";

export function Services({ dict }: { dict: Dictionary }) {
  const s = dict.services;
  return (
    <Section id="services" eyebrow={s.eyebrow} title={s.title}>
      <ol className="divide-y divide-bone/15 border-y border-bone/15">
        {s.items.map((it, i) => (
          <li key={it.t} className="reveal group grid items-baseline gap-2 py-7 md:grid-cols-12 md:gap-6">
            <span className="font-mono text-sm text-ash md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="display text-3xl transition-colors group-hover:text-ember md:col-span-5 md:text-4xl">{it.t}</h3>
            <p className="text-bone/70 md:col-span-6">{it.d}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
