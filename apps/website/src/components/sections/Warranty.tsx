import type { Dictionary } from "@/lib/i18n";
import { warranty } from "@/config/policies";
import { Section } from "@/components/ui/Section";

export function Warranty({ dict }: { dict: Dictionary }) {
  return (
    <Section id="warranty" eyebrow={dict.warranty.eyebrow} title={dict.warranty.title}>
      {warranty.status === "draft" && <p role="note" className="mb-8 font-mono text-xs text-ember-soft">{dict.warranty.draft}</p>}
      <div className="divide-y divide-bone/15 border-y border-bone/15">
        {warranty.items.map((w) => (
          <div key={w.title} className="reveal grid gap-2 py-6 md:grid-cols-12 md:gap-6">
            <h3 className="text-lg font-medium md:col-span-3">{w.title}</h3>
            <p className="text-bone/70 md:col-span-6">{w.body}</p>
            <p className="font-mono text-xs text-brass md:col-span-3 md:text-right">{w.included}</p>
          </div>
        ))}
      </div>
      <ul className="mt-8 space-y-2 text-sm text-ash">{warranty.notes.map((n) => <li key={n}>· {n}</li>)}</ul>
    </Section>
  );
}
