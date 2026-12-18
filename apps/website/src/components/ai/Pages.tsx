import { getAi, fill, type AiDict } from "@/i18n/ai";
import { getV6 } from "@/i18n/v6";
import { channels, plans, PRICING_PUBLIC } from "@/config/chat";
import { live } from "@/content/showroom";
import { ContactV5 } from "@/components/v5/ContactV5";
import { AiFrame, Mark2, grid, wrap } from "./Frame";
import { ChatDemo } from "./ChatDemo";
import { Compare } from "./Compare";
import { WebsiteNav } from "./WebsiteNav";
import { ShowroomV6 } from "@/components/v6/site/Showroom";
import { ConsultV6 } from "@/components/v6/site/Consult";
import { ProcessV6, ProcessHint, ServicesV6, FaqV6 } from "@/components/v6/site/Sections";
import { PricingV6 } from "@/components/v6/site/Pricing";
import { pricing } from "@/lib/pricing";

type P = { l: string; fontClass?: string };
const n = live.length;
const num = (l: string, x: number) => x.toLocaleString(l === "vi" ? "vi-VN" : l === "ja" ? "ja-JP" : "en-US");
const btnMain = "inline-flex min-h-12 items-center rounded-full bg-[var(--or)] px-6 text-[15px] font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--or-hover)]";
const btnGhost = "inline-flex min-h-12 items-center rounded-full px-5 text-[15px] font-medium ring-1 ring-[var(--line-2)] transition-colors hover:ring-[var(--ink)]";
const sec = "border-t border-[var(--line)] py-20 md:py-24";

/** Page head shared by the inner pages. */
function Head({ title, lede, children }: { title: string; lede: string; children?: React.ReactNode }) {
  return (
    <section className="pb-12 pt-14 md:pb-16 md:pt-20">
      <div className={grid}>
        <div className="lg:col-span-9">
          <h1 className="h-hero !text-[clamp(2.25rem,5vw,4.25rem)]">{title}</h1>
          <p className="lede mt-6 max-w-[56ch]">{lede}</p>
          {children}
        </div>
      </div>
    </section>
  );
}

// ---------- blocks ----------
function Channels({ t }: { t: AiDict }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4" data-testid="channels">
      {channels.map((c) => (
        <li key={c.key} className="flex min-h-28 flex-col justify-between rounded-[12px] p-5 ring-1 ring-[var(--line)]" data-status={c.status}>
          <p className="h-card !text-[19px]">{t.channel[c.key]}</p>
          <p className={`mt-4 w-fit rounded-full px-2.5 py-1 text-[13px] font-medium ${c.status === "available" ? "bg-[var(--ink)] text-white" : c.status === "building" ? "bg-[var(--or-wash)] text-[#A3300A]" : "bg-[var(--paper-2)] text-[var(--ink-2)]"}`}>{t.channel[c.status]}</p>
        </li>
      ))}
    </ul>
  );
}

/** Plans: scope only. A price is never rendered while PRICING_PUBLIC is false (and no price exists in code yet). */
function Plans({ t, l }: { t: AiDict; l: string }) {
  const P = t.plans;
  return (
    <>
      <ul className="grid gap-4 md:grid-cols-3" data-testid="plans">
        {plans.map((p, i) => (
          <li key={p.key} className={`flex flex-col rounded-[14px] p-6 ring-1 ${i === 1 ? "ring-[var(--ink)]" : "ring-[var(--line)]"}`}>
            <p className="h-card">{P.names[p.key]}</p>
            <p className="mt-3 text-[15px] font-medium text-[var(--or-ink)]" data-testid="price-soon">{PRICING_PUBLIC ? null : P.soon}</p>
            <p className="idx mt-6">{P.planned}</p>
            <ul className="mt-2 space-y-1.5 text-[15px] text-[var(--ink-2)]">
              <li>{fill(P.bots, { n: p.bots })}</li>
              <li>{fill(P.channels, { n: p.channels - 1 })}</li>
              <li>{fill(P.replies, { n: num(l, p.replies) })}</li>
              <li>{fill(P.seats, { n: p.seats })}</li>
            </ul>
            <a href={`/${l}/contact`} className={`${btnGhost} mt-8 justify-center`}>{P.ask}</a>
          </li>
        ))}
      </ul>
      <div className="mt-5 space-y-1 text-[14px] text-[var(--muted)]"><p>{P.setup}</p><p>{P.faq}</p></div>
    </>
  );
}

function Steps({ items }: { items: string[] }) {
  return (
    <ol className="grid gap-px overflow-hidden rounded-[12px] bg-[var(--line)] ring-1 ring-[var(--line)] sm:grid-cols-2 lg:grid-cols-4">
      {items.map((s, i) => (
        <li key={s} className="bg-white p-6"><p className="num text-[44px] text-[var(--or-ink)]">{String(i + 1).padStart(2, "0")}</p><p className="mt-4 text-[16px] leading-snug">{s}</p></li>
      ))}
    </ol>
  );
}

function Faq({ items }: { items: [string, string][] }) {
  return (
    <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
      {items.map(([q, a]) => (
        <details key={q} className="group py-1">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-medium [&::-webkit-details-marker]:hidden">{q}<span aria-hidden className="text-[22px] text-[var(--muted)] transition-transform group-open:rotate-45">+</span></summary>
          <p className="max-w-[64ch] pb-5 text-[16px] text-[var(--ink-2)]">{a}</p>
        </details>
      ))}
    </div>
  );
}

function Solutions({ t }: { t: AiDict }) {
  return (
    <ul className="grid gap-4 md:grid-cols-3">
      {t.solutions.map(([h, b], i) => (
        <li key={h} className="rounded-[12px] p-6 ring-1 ring-[var(--line)]"><p className="idx">{String(i + 1).padStart(2, "0")}</p><p className="h-card mt-3">{h}</p><p className="mt-2 text-[15.5px] text-[var(--ink-2)]">{b}</p></li>
      ))}
    </ul>
  );
}

function Contact({ l, t }: { l: string; t: AiDict }) {
  const v = getV6(l);
  return <ContactV5 initial={t.form.need} t={{ ...v.contact, interest: t.form.interest, message: t.form.message, submit: t.nav.cta }} lang={l} vocab={v.vocab} />;
}

function Feats({ t }: { t: AiDict }) {
  return (
    <ul className="divide-y divide-[var(--line)] border-y border-[var(--line)]" data-testid="features">
      {t.chatbot.feats.map(([h, b, s]) => (
        <li key={h} className="grid gap-2 py-5 md:grid-cols-12 md:items-baseline md:gap-6">
          <p className="h-card !text-[19px] md:col-span-5">{h}</p>
          <p className="text-[15.5px] text-[var(--ink-2)] md:col-span-5">{b}</p>
          <p className="md:col-span-2 md:text-right"><span className={`rounded-full px-2.5 py-1 text-[13px] font-medium ${s === "demo" ? "bg-[var(--or-wash)] text-[#A3300A]" : "bg-[var(--paper-2)] text-[var(--ink-2)]"}`}>{t.chatbot.st[s]}</span></p>
        </li>
      ))}
    </ul>
  );
}

// ---------- pages ----------
export function HomeAi({ l, fontClass }: P) {
  const t = getAi(l), H = t.home;
  const picks = ["BF-SPA-001", "BF-3D-001", "BF-CORP-001", "BF-REAL-003"].map((c) => live.find((s) => s.code === c)).filter((s) => !!s);
  const v6 = getV6(l);
  return (
    <AiFrame l={l} fontClass={fontClass}>
      {/* 1 Hero + live demo */}
      <section aria-labelledby="hero-title" className="pb-20 pt-10 md:pb-24 md:pt-14">
        <div className={`${grid} gap-y-10 lg:items-center`}>
          <div className="lg:col-span-6">
            <p className="text-[14px] font-medium text-[var(--ink-2)]">{t.craft}</p>
            <h1 id="hero-title" className="h-hero mt-6 !text-[clamp(2.25rem,4.6vw,4.25rem)]">{H.h1}</h1>
            <p className="lede mt-6 max-w-[48ch]">{H.sub}</p>
            <div className="mt-8 flex flex-wrap gap-2">
              <a href={`/${l}/contact`} className={btnMain}>{t.nav.cta}</a>
              <a href={`/${l}/demo`} className={btnGhost}>{H.cta2}</a>
            </div>
            <p className="cap mt-5">{H.status}</p>
          </div>
          <div className="lg:col-span-6"><ChatDemo l={l} t={t.demo} n={n} compact /></div>
        </div>
      </section>

      {/* 2 Problem → approach */}
      <section aria-labelledby="pb-title" className={`${sec} bg-[var(--paper-2)]`}>
        <div className={`${grid} gap-y-8`}>
          <Mark2 n="01" t={H.problem.mark} />
          <div className="lg:col-span-9">
            <h2 id="pb-title" className="h-sec max-w-[20ch]">{H.problem.title}</h2>
            <div className="mt-10 grid gap-3 md:grid-cols-3">
              {H.problem.rows.map(([a, b]) => (
                <div key={a} className="flex flex-col rounded-[12px] bg-white p-6 ring-1 ring-[var(--line)]">
                  <p className="idx">{H.problem.before}</p><p className="mt-2 text-[16px] text-[var(--ink-2)]">{a}</p>
                  <p className="idx mt-6 !text-[var(--or-ink)]">{H.problem.after}</p><p className="mt-2 text-[16px] font-medium">{b}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3 Your data */}
      <section aria-labelledby="dt-title" className={sec}>
        <div className={`${grid} gap-y-8`}>
          <Mark2 n="02" t={H.data.mark} />
          <div className="lg:col-span-9">
            <h2 id="dt-title" className="h-sec max-w-[20ch]">{H.data.title}</h2>
            <ol className="mt-8 grid gap-4 md:grid-cols-3">{H.data.steps.map((s, i) => <li key={s} className="border-t border-[var(--ink)] pt-4 text-[16px]"><span className="idx mr-2">{String(i + 1).padStart(2, "0")}</span>{s}</li>)}</ol>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {[[H.data.haveData, H.data.okQ, H.data.okA, H.data.okS], [H.data.noData, H.data.noQ, H.data.noA, t.demo.handoff]].map(([tag, q, a, s], i) => (
                <div key={tag} className="rounded-[12px] bg-[var(--paper-2)] p-5 ring-1 ring-[var(--line)]">
                  <p className={`w-fit rounded-full px-2.5 py-1 text-[13px] font-medium ${i ? "bg-[var(--or-wash)] text-[#A3300A]" : "bg-white ring-1 ring-[var(--line)]"}`}>{tag}</p>
                  <p className="ml-auto mt-4 w-fit max-w-[88%] rounded-[14px] bg-[var(--ink)] px-3.5 py-2.5 text-[15px] text-white">{q}</p>
                  <p className="mt-2 w-fit max-w-[88%] rounded-[14px] bg-white px-3.5 py-2.5 text-[15px] ring-1 ring-[var(--line)]">{a}</p>
                  <p className="mt-1.5 text-[13px] text-[var(--muted)]">{s}</p>
                </div>
              ))}
            </div>
            <p className="cap mt-3">{H.data.example}</p>
          </div>
        </div>
      </section>

      {/* 4 Channels */}
      <section aria-labelledby="ch-title" className={sec}>
        <div className={`${grid} gap-y-8`}>
          <Mark2 n="03" t={H.channels.mark} />
          <div className="lg:col-span-9">
            <h2 id="ch-title" className="h-sec max-w-[20ch]">{H.channels.title}</h2>
            <div className="mt-8"><Channels t={t} /></div>
            <p className="cap mt-4">{H.channels.note}</p>
          </div>
        </div>
      </section>

      {/* 5 Industry demos */}
      <section id="demo" aria-labelledby="in-title" className={`${sec} scroll-mt-16 bg-[var(--paper-2)]`}>
        <div className={`${grid} gap-y-8`}>
          <Mark2 n="04" t={H.industries.mark} />
          <div className="lg:col-span-9">
            <h2 id="in-title" className="h-sec max-w-[20ch]">{H.industries.title}</h2>
            <p className="lede mt-5 max-w-[56ch]">{H.industries.lede}</p>
            <a href={`/${l}/demo`} className={`${btnGhost} mt-6 bg-white`}>{t.nav.items.find(([k]) => k === "demo")?.[1]} →</a>
          </div>
        </div>
      </section>

      {/* 6 Inbox (planned) */}
      <section aria-labelledby="ib-title" className={sec}>
        <div className={`${grid} gap-y-8`}>
          <Mark2 n="05" t={H.inbox.mark} />
          <div className="lg:col-span-4">
            <h2 id="ib-title" className="h-sec">{H.inbox.title}</h2>
            <p className="mt-4 w-fit rounded-full bg-[var(--paper-2)] px-2.5 py-1 text-[13px] font-medium text-[var(--ink-2)]">{H.inbox.status}</p>
            <p className="lede mt-5">{H.inbox.lede}</p>
          </div>
          <figure className="lg:col-span-5">
            <div aria-hidden className="space-y-2 rounded-[14px] bg-[var(--paper-2)] p-4 ring-1 ring-[var(--line)]">
              {H.inbox.rows.map(([who, msg], i) => (
                <div key={i} className="flex items-start gap-3 rounded-[10px] bg-white p-3 ring-1 ring-[var(--line)]">
                  <span className={`shrink-0 rounded-full px-2 py-0.5 text-[12px] font-medium ${i === 4 ? "bg-[var(--ink)] text-white" : i % 2 ? "bg-[var(--or-wash)] text-[#A3300A]" : "bg-[var(--paper-2)]"}`}>{who}</span>
                  <span className="text-[14px]">{msg}</span>
                </div>
              ))}
            </div>
            <figcaption className="cap mt-2">{H.inbox.mock}</figcaption>
          </figure>
        </div>
      </section>

      {/* 7 Pricing (scope only) */}
      <section aria-labelledby="pr-title" className={`${sec} bg-[var(--paper-2)]`}>
        <div className={`${grid} gap-y-8`}>
          <Mark2 n="06" t={H.pricing.mark} />
          <div className="lg:col-span-9">
            <h2 id="pr-title" className="h-sec">{H.pricing.title}</h2>
            <p className="lede mt-5 max-w-[56ch]">{H.pricing.lede}</p>
            <div className="mt-8 [&_li.flex]:bg-white"><Plans t={t} l={l} /></div>
          </div>
        </div>
      </section>

      {/* 8 Process */}
      <section aria-labelledby="ps-title" className={sec}>
        <div className={`${grid} gap-y-8`}>
          <Mark2 n="07" t={H.process.mark} />
          <div className="lg:col-span-9">
            <h2 id="ps-title" className="h-sec">{H.process.title}</h2>
            <div className="mt-8"><Steps items={H.process.steps} /></div>
            <p className="cap mt-3">{H.process.note}</p>
          </div>
        </div>
      </section>

      {/* 9 Website design */}
      <section aria-labelledby="wb-title" className={sec}>
        <div className={`${grid} gap-y-8`}>
          <Mark2 n="08" t={H.web.mark} />
          <div className="lg:col-span-9">
            <h2 id="wb-title" className="h-sec max-w-[22ch]">{H.web.title}</h2>
            <p className="lede mt-5 max-w-[56ch]">{H.web.lede}</p>
            <div className="mt-8 grid gap-8 lg:grid-cols-9">
              <div className="lg:col-span-5"><Compare after="/v3/shots/spa-desktop.webp" alt={`${H.web.after}: Lặng`} t={H.web} /></div>
              <ul className="grid grid-cols-2 gap-3 lg:col-span-4">
                {picks.map((s) => (
                  <li key={s.code}>
                    <a href={s.href} target="_blank" rel="noopener" className="group block">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={s.shots.desktop} alt={s.name} loading="lazy" decoding="async" className="aspect-[4/3] w-full rounded-[10px] object-cover object-top ring-1 ring-[var(--line)] transition-transform group-hover:-translate-y-0.5" />
                      <p className="mt-2 text-[14.5px] font-medium">{s.name}</p>
                      <p className="text-[12.5px] text-[var(--muted)]">{v6.levelNames[s.level]} · {H.web.concept}</p>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              <a href={`/${l}/v6/mau`} className={btnGhost}>{fill(H.web.showroom, { n })}</a>
              <a href={`/${l}/v6/tinh-gia`} className={btnGhost}>{H.web.calc}</a>
              <a href={`/${l}/website`} className={btnGhost}>{H.web.more} →</a>
            </div>
          </div>
        </div>
      </section>

      {/* 10 AI solutions */}
      <section aria-labelledby="so-title" className={`${sec} bg-[var(--paper-2)]`}>
        <div className={`${grid} gap-y-8`}>
          <Mark2 n="09" t={H.solutions.mark} />
          <div className="lg:col-span-9">
            <h2 id="so-title" className="h-sec max-w-[22ch]">{H.solutions.title}</h2>
            <p className="lede mt-5 max-w-[56ch]">{H.solutions.lede}</p>
            <div className="mt-8 [&_li]:bg-white"><Solutions t={t} /></div>
          </div>
        </div>
      </section>

      {/* 11 FAQ */}
      <section aria-labelledby="fq-title" className={sec}>
        <div className={`${grid} gap-y-8`}>
          <Mark2 n="10" t={H.faq.mark} />
          <div className="lg:col-span-9"><h2 id="fq-title" className="h-sec">{H.faq.title}</h2><div className="mt-8"><Faq items={t.faq} /></div></div>
        </div>
      </section>

      {/* 12 Final CTA */}
      <section id="lien-he" aria-labelledby="ct-title" className={`${sec} scroll-mt-16`}>
        <div className={`${grid} gap-y-8`}>
          <div className="lg:col-span-4"><h2 id="ct-title" className="h-sec">{H.final.title}</h2><p className="lede mt-5">{H.final.lede}</p></div>
          <div className="lg:col-span-7 lg:col-start-6"><Contact l={l} t={t} /></div>
        </div>
      </section>
    </AiFrame>
  );
}

export function ChatbotPage({ l, fontClass }: P) {
  const t = getAi(l), C = t.chatbot;
  return (
    <AiFrame l={l} fontClass={fontClass}>
      <Head title={C.title} lede={C.lede}>
        <div className="mt-8 flex flex-wrap gap-2"><a href={`/${l}/contact`} className={btnMain}>{t.nav.cta}</a><a href={`/${l}/demo`} className={btnGhost}>{t.home.cta2}</a></div>
      </Head>
      <section className={sec}><div className={`${grid} gap-y-8`}><Mark2 t={C.featMark} /><div className="lg:col-span-9"><h2 className="h-sec">{C.featTitle}</h2><div className="mt-8"><Feats t={t} /></div></div></div></section>
      <section className={sec}><div className={`${grid} gap-y-8`}><Mark2 t={t.home.data.mark} /><div className="lg:col-span-9"><h2 className="h-sec">{t.home.data.title}</h2><ol className="mt-8 grid gap-4 md:grid-cols-3">{t.home.data.steps.map((s, i) => <li key={s} className="border-t border-[var(--ink)] pt-4 text-[16px]"><span className="idx mr-2">{String(i + 1).padStart(2, "0")}</span>{s}</li>)}</ol></div></div></section>
      <section className={sec}><div className={`${grid} gap-y-8`}><Mark2 t={t.home.channels.mark} /><div className="lg:col-span-9"><h2 className="h-sec">{t.home.channels.title}</h2><div className="mt-8"><Channels t={t} /></div><p className="cap mt-4">{t.home.channels.note}</p></div></div></section>
      <section className={sec}><div className={`${grid} gap-y-8`}><Mark2 t={t.home.process.mark} /><div className="lg:col-span-9"><h2 className="h-sec">{t.home.process.title}</h2><div className="mt-8"><Steps items={t.home.process.steps} /></div></div></div></section>
      <section className={sec}><div className={`${grid} gap-y-8`}><Mark2 t={t.home.faq.mark} /><div className="lg:col-span-9"><Faq items={t.faq} /></div></div></section>
    </AiFrame>
  );
}

export function DemoPage({ l, fontClass }: P) {
  const t = getAi(l);
  return (
    <AiFrame l={l} fontClass={fontClass}>
      <Head title={t.demoPage.title} lede={t.demoPage.lede} />
      <section className="pb-24"><div className={wrap}><div className="mx-auto max-w-[880px]"><ChatDemo l={l} t={t.demo} n={n} /></div></div></section>
    </AiFrame>
  );
}

export function PricingPage({ l, fontClass }: P) {
  const t = getAi(l), Q = t.pricingPage;
  return (
    <AiFrame l={l} fontClass={fontClass}>
      <Head title={Q.title} lede={t.home.pricing.lede} />
      <section className={sec}><div className={`${grid} gap-y-8`}><Mark2 t={Q.chatTitle} /><div className="lg:col-span-9"><h2 className="h-sec">{t.home.pricing.title}</h2><div className="mt-8"><Plans t={t} l={l} /></div></div></div></section>
      <section className={sec}><div className={`${grid} gap-y-8`}><Mark2 t={Q.webTitle} /><div className="lg:col-span-9"><p className="lede max-w-[56ch]">{Q.webLede}</p><div className="mt-6 flex flex-wrap gap-2"><a href={`/${l}/v6#bang-gia`} className={btnGhost}>{Q.webLink}</a><a href={`/${l}/v6/tinh-gia`} className={btnGhost}>{Q.calc}</a></div></div></div></section>
    </AiFrame>
  );
}

export function SolutionsPage({ l, fontClass }: P) {
  const t = getAi(l), S = t.solutionsPage;
  return (
    <AiFrame l={l} fontClass={fontClass}>
      <Head title={S.title} lede={S.lede} />
      <section className={sec}><div className={wrap}><Solutions t={t} /></div></section>
      <section className={sec}><div className={`${grid} gap-y-6`}><Mark2 t={S.how} /><div className="lg:col-span-9"><p className="lede max-w-[56ch]">{S.howBody}</p><a href={`/${l}/contact`} className={`${btnMain} mt-6`}>{t.footer.contact}</a></div></div></section>
    </AiFrame>
  );
}

export function ContactPage({ l, fontClass }: P) {
  const t = getAi(l), C = t.contactPage;
  return (
    <AiFrame l={l} fontClass={fontClass}>
      <Head title={C.title} lede={C.lede} />
      <section className="pb-24"><div className={grid}><div className="lg:col-span-8"><Contact l={l} t={t} /><p className="cap mt-8">{C.legal}</p></div></div></section>
    </AiFrame>
  );
}

export function AboutPage({ l, fontClass }: P) {
  const t = getAi(l), A = t.aboutPage;
  return (
    <AiFrame l={l} fontClass={fontClass}>
      <Head title={A.title} lede={A.lede} />
      <section className={sec}><div className={`${grid} gap-y-8`}><Mark2 t={A.pMark} /><ul className="grid gap-4 md:grid-cols-3 lg:col-span-9">{A.principles.map(([h, b]) => <li key={h} className="rounded-[12px] p-6 ring-1 ring-[var(--line)]"><p className="h-card">{h}</p><p className="mt-2 text-[15.5px] text-[var(--ink-2)]">{b}</p></li>)}</ul></div></section>
      <section className="pb-24"><div className={wrap}><p className="cap">{A.legal}</p></div></section>
    </AiFrame>
  );
}

export function WebsitePage({ l, fontClass }: P) {
  const t = getAi(l), W = t.websiteHub, v = getV6(l), S = v.sec;
  // One page: each menu item is a section here (Founder 18/12), built from the same V6 components, so nothing is duplicated.
  const sec = "scroll-mt-24 border-t border-[var(--line)] pt-14 mt-16 md:mt-20";
  return (
    <AiFrame l={l} fontClass={fontClass}>
      <div className={`${grid} gap-y-8 pb-24 pt-10 md:pt-14`}>
        <WebsiteNav l={l} items={W.items} label={W.menu} closeLabel={t.nav.close} />
        <div className="min-w-0 lg:col-span-9">
          <h1 className="h-hero !text-[clamp(2.25rem,5vw,4.25rem)]">{W.title}</h1>
          <p className="lede mt-6 max-w-[56ch]">{W.lede}</p>
          <div className="mt-10"><Compare after="/v3/shots/spa-desktop.webp" alt={`${t.home.web.after}: Lặng`} t={t.home.web} /></div>

          <section id="showroom" aria-labelledby="w-sr" className={sec}>
            <p className="idx">(01) {S.showroom.mark}</p>
            <h2 id="w-sr" className="h-sec mt-3">{S.showroom.title} <span className="font-[300]">{S.showroom.light}</span></h2>
            <div className="mt-10"><ShowroomV6 l={l} t={{ showroom: v.showroom, preview: v.preview, vocab: v.vocab, levelNames: v.levelNames, locale: v.locale, samples: v.samples, pkg: v.pkg, langs: v.langs }} /></div>
          </section>

          <section id="tu-van" aria-labelledby="w-tv" className={sec}>
            <p className="idx">(02) {S.consult.mark}</p>
            <h2 id="w-tv" className="h-sec mt-3 max-w-[18ch]">{S.consult.title}</h2>
            <p className="lede mt-5 max-w-[52ch]">{S.consult.lede}</p>
            <div className="cs-light mt-10"><ConsultV6 l={l} t={{ consult: v.consult, vocab: v.vocab, levelNames: v.levelNames, locale: v.locale }} /></div>
          </section>

          <section id="dich-vu" aria-labelledby="w-dv" className={sec}>
            <p className="idx">(03) {S.why.mark}</p>
            <h2 id="w-dv" className="h-sec mt-3"><span className="block text-[var(--muted)]">{S.why.a}</span><span className="block"><span className="acc">{S.why.b1}</span>{l === "ja" ? "" : " "}{S.why.b2}</span></h2>
            <p className="lede mt-5 max-w-[54ch]">{S.why.lede}</p>
            <div className="mt-12"><ServicesV6 t={v.services} art={v.servicesArt} /></div>
          </section>

          <section id="quy-trinh" aria-labelledby="w-qt" className={sec}>
            <p className="idx">(04) {S.process.mark}</p>
            <h2 id="w-qt" className="h-sec mt-3">{S.process.title}</h2>
            <p className="lede mt-5 max-w-[52ch]">{S.process.lede}</p>
            <div className="mt-12"><ProcessV6 t={v.process} /><ProcessHint t={v.process} /></div>
          </section>

          <section id="bang-gia" aria-labelledby="w-bg" className={sec}>
            <p className="idx">(05) {S.pricing.mark}</p>
            <h2 id="w-bg" className="h-sec mt-3 max-w-[20ch]">{S.pricing.title} <span className="font-[300]">{S.pricing.light}</span></h2>
            {!pricing.approved && <p role="note" className="mt-5 inline-block rounded-full bg-[var(--or-wash)] px-4 py-2 text-[14px] text-[#8F2C05]">{S.pricing.draft}</p>}
            <div className="mt-10 min-w-0"><PricingV6 l={l} t={{ pkg: v.pkg, levelNames: v.levelNames }} /></div>
          </section>

          <section id="hoi-dap" aria-labelledby="w-hd" className={sec}>
            <p className="idx">(06) {S.faq.mark}</p>
            <h2 id="w-hd" className="h-sec mt-3 max-w-[16ch]">{S.faq.title}</h2>
            <div className="mt-10"><FaqV6 t={v.faq} /></div>
          </section>
        </div>
      </div>
    </AiFrame>
  );
}
