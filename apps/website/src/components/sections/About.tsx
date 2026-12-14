import type { Dictionary } from "@/lib/i18n";
import { Section } from "@/components/ui/Section";

export function About({ dict }: { dict: Dictionary }) {
  const a = dict.about;
  return (
    <Section id="about" eyebrow={a.eyebrow} title={a.title} lead={a.body}>
      <dl className="grid border-t border-bone/15 md:grid-cols-3">
        {a.points.map((p, i) => (
          <div key={p.k} className="reveal border-b border-bone/15 py-8 md:border-b-0 md:border-r md:px-8 md:last:border-r-0 md:first:pl-0">
            <dt className="font-mono text-xs text-brass">0{i + 1} / {p.k}</dt>
            <dd className="mt-4 text-lg leading-relaxed text-bone/80">{p.v}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
