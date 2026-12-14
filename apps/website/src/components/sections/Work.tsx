import type { Dictionary } from "@/lib/i18n";
import { Section } from "@/components/ui/Section";

const tones = [
  "bg-[linear-gradient(160deg,#e9dccb,#c9a98c)] text-soot",
  "bg-[linear-gradient(160deg,#24201c,#3b2a21)] text-bone",
  "bg-[linear-gradient(160deg,#1b2a27,#4f7d72)] text-bone",
];

export function Work({ dict }: { dict: Dictionary }) {
  const w = dict.work;
  return (
    <Section id="work" eyebrow={w.eyebrow} title={w.title} lead={w.lead}>
      <div className="grid gap-6 md:grid-cols-12">
        {w.items.map((it, i) => (
          <article key={it.t} className={`reveal relative flex aspect-[4/5] flex-col justify-between p-6 ${tones[i]} ${i === 0 ? "md:col-span-5" : i === 1 ? "md:col-span-4 md:mt-24" : "md:col-span-3 md:mt-48"}`}>
            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-widest">
              <span className="border border-current px-2 py-1">{w.badge}</span>
              <span className="opacity-70">{w.soon}</span>
            </div>
            <div>
              <p className="font-mono text-xs opacity-70">{it.level}</p>
              <h3 className="display mt-3 text-3xl">{it.t}</h3>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
