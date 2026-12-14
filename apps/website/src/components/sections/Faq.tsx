import type { Dictionary } from "@/lib/i18n";
import { Section } from "@/components/ui/Section";

export function Faq({ dict }: { dict: Dictionary }) {
  return (
    <Section id="faq" eyebrow={dict.faq.eyebrow} title={dict.faq.title}>
      <div className="border-t border-bone/15">
        {dict.faq.items.map((f) => (
          <details key={f.q} className="group border-b border-bone/15">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg [&::-webkit-details-marker]:hidden">
              {f.q}<span aria-hidden className="font-mono text-ember transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="max-w-3xl pb-6 leading-relaxed text-bone/70">{f.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
