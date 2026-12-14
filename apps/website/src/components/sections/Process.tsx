import type { Dictionary } from "@/lib/i18n";
import { process } from "@/config/policies";
import { Section } from "@/components/ui/Section";

export function Process({ dict }: { dict: Dictionary }) {
  return (
    <Section id="process" eyebrow={dict.process.eyebrow} title={dict.process.title}>
      <ol className="grid gap-px bg-bone/15 md:grid-cols-5">
        {process.map((p) => (
          <li key={p.step} className="reveal bg-soot p-6">
            <span className="display text-5xl text-bone/20">{p.step}</span>
            <h3 className="mt-6 text-lg font-medium">{p.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-bone/70">{p.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
