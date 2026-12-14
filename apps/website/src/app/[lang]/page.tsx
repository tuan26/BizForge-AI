import { lang } from "next/root-params";
import { site } from "@/config/site";
import { getDictionary } from "@/lib/i18n";
import { Section } from "@/components/ui/Section";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Levels } from "@/components/sections/Levels";
import { Work } from "@/components/sections/Work";
import { PricingTable } from "@/components/sections/Pricing";
import { Models } from "@/components/sections/Models";
import { Process } from "@/components/sections/Process";
import { Warranty } from "@/components/sections/Warranty";
import { Faq } from "@/components/sections/Faq";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export default async function Home() {
  const locale = await lang();
  const dict = await getDictionary(locale);
  const pageUrl = `${site.url}/${locale}`;

  // Structured data: only facts that are true today (no ratings, reviews, address or phone yet).
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${site.url}/#org`,
        name: site.brand,
        url: site.url,
        slogan: site.slogan.vi,
        ...(site.contact.email ? { email: site.contact.email } : {}),
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.brand,
        inLanguage: locale,
        publisher: { "@id": `${site.url}/#org` },
      },
      {
        "@type": "Service",
        name: dict.meta.title,
        description: dict.meta.description,
        serviceType: "Website design",
        provider: { "@id": `${site.url}/#org` },
        areaServed: "VN",
        url: pageUrl,
      },
      {
        "@type": "FAQPage",
        mainEntity: dict.faq.items.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-ember focus:px-4 focus:py-2 focus:text-soot">
        Bỏ qua đến nội dung
      </a>
      <Header dict={dict} />
      <main id="main">
        <Hero dict={dict} />
        <About dict={dict} />
        <Services dict={dict} />
        <Levels dict={dict} />
        <Work dict={dict} />
        <Section id="pricing" eyebrow={dict.pricing.eyebrow} title={dict.pricing.title}>
          <PricingTable t={dict.pricing} />
        </Section>
        <Models dict={dict} />
        <Process dict={dict} />
        <Warranty dict={dict} />
        <Faq dict={dict} />
        <Contact dict={dict} />
      </main>
      <Footer dict={dict} />
    </>
  );
}
