import type { Dictionary } from "@/lib/i18n";
import { Section } from "@/components/ui/Section";
import { ContactForm } from "./ContactForm";

export function Contact({ dict }: { dict: Dictionary }) {
  const c = dict.contact;
  return (
    <Section id="contact" eyebrow={c.eyebrow} title={c.title} lead={c.lead}>
      <ContactForm t={c} />
    </Section>
  );
}
