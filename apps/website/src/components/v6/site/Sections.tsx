import { heroReel } from "@/content/showroom";
import type { V6Dict } from "@/i18n/v6/util";
import { Curl } from "./Curl";

/* ---------------- Process: four steps side by side (desktop) / compact stack (mobile). No scroll-jacking. ---------------- */
type PT = V6Dict["process"];
const ex = heroReel[0];

function Mini({ i, t }: { i: number; t: PT }) {
  if (i === 0) return (
    <div className="h-full w-full bg-white p-4 text-[12.5px] ring-1 ring-[var(--line)]">
      <p className="text-[var(--muted)]">{t.m1.title}</p>
      {t.m1.rows.map((x, n) => (
        <p key={x} className="mt-2.5 flex gap-2 border-t border-[var(--line)] pt-2.5"><span className="tabular-nums text-[var(--muted)]">0{n + 1}</span>{x}</p>
      ))}
    </div>
  );
  if (i === 1) return (
    <div className="relative h-full w-full overflow-hidden bg-white ring-1 ring-[var(--line)]">
      {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
      <img src={ex.shots.desktop} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-top" />
      <div className="absolute inset-y-0 left-0 w-1/2 bg-[#F7F7F5] p-3" aria-hidden>
        <div className="h-2 w-1/3 bg-[var(--line-2)]" /><div className="mt-5 h-4 w-4/5 bg-[var(--line-2)]" /><div className="mt-1.5 h-4 w-3/5 bg-[var(--line-2)]" />
        <div className="mt-4 h-1.5 w-full bg-[var(--line)]" /><div className="mt-1.5 h-1.5 w-5/6 bg-[var(--line)]" /><div className="mt-4 h-6 w-16 rounded-full bg-[var(--line-2)]" />
      </div>
      <div className="absolute inset-y-0 left-1/2 w-[2px] bg-[var(--or)]" aria-hidden />
    </div>
  );
  if (i === 2) return (
    <div className="flex h-full w-full items-end justify-center gap-3 bg-[var(--or)] px-4 pt-4">
      <div className="w-[38%] max-w-[120px] overflow-hidden rounded-t-[16px] border-[5px] border-b-0 border-[var(--ink)] bg-white">
        {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
        <img src={ex.shots.mobile} alt="" loading="lazy" className="aspect-[520/900] w-full object-cover object-top" />
      </div>
      <div className="mb-5 space-y-1.5 text-[12.5px]">
        <p className="rounded-full bg-white px-3 py-1.5">{t.m3.note}</p>
        <p className="rounded-full bg-[var(--ink)] px-3 py-1.5 font-medium text-white">{t.m3.ok}</p>
      </div>
    </div>
  );
  return (
    <div className="h-full w-full bg-[var(--ink)] p-4 text-[12.5px] text-white">
      <p className="text-white/60">{t.m4.title}</p>
      {t.m4.rows.map((x) => (
        <p key={x} className="mt-2.5 flex items-center gap-2 border-t border-white/15 pt-2.5"><span className="grid size-4 place-items-center rounded-full bg-[var(--or)] text-[var(--ink)]" aria-hidden><svg viewBox="0 0 24 24" className="size-2.5 fill-none stroke-current stroke-[3.5]"><path d="m5 12 5 5 9-10" /></svg></span>{x}</p>
      ))}
    </div>
  );
}

export function ProcessV6({ t }: { t: PT }) {
  return (
    <ol tabIndex={0} aria-label={t.aria} className="-mx-5 flex snap-x snap-mandatory scroll-px-5 overflow-x-auto px-5 [scrollbar-width:none] md:gap-px md:bg-[var(--line)] md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-4">
      {t.steps.map((s, i) => (
        <li key={s.t} className="flex w-[82%] shrink-0 snap-start flex-col border-r border-[var(--line)] bg-white px-4 pb-8 pt-6 first:pl-0 md:w-auto md:border-0 md:px-6 md:odd:pl-0 lg:odd:pl-6 lg:first:!pl-0 lg:last:pr-0">
          <div className="flex items-baseline justify-between">
            <span className={`num text-[64px] md:text-[80px] ${i === 2 ? "text-[var(--ink)]" : "text-[#8F8E87]"}`}>0{i + 1}</span>
            {i === 2 && <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ink)] px-3 py-1 text-[12.5px] font-medium text-white"><Curl className="size-3" />{t.key}</span>}
          </div>
          <h3 className="h-card mt-5">{s.t}</h3>
          <p className="mt-2 text-[15px] text-[var(--ink-2)]">{s.d}</p>
          <div className="mt-6 lg:mt-auto lg:pt-6"><div className="aspect-[16/10] overflow-hidden rounded-[4px]"><Mini i={i} t={t} /></div></div>
        </li>
      ))}
    </ol>
  );
}
export const ProcessHint = ({ t }: { t: PT }) => <p className="cap mt-4 md:hidden" aria-hidden>{t.hint}</p>;

/* ---------------- Services: what the owner gets (approved V2/V3 copy), Swiss two-column index ---------------- */
type Art = V6Dict["servicesArt"];
const tick = <svg viewBox="0 0 24 24" aria-hidden className="size-2.5 fill-none stroke-current stroke-[3.5]"><path d="m5 12 5 5 9-10" /></svg>;
/** V6.1: one small illustration per service (Founder: services needed visuals). Drawn in code, fictional example content. */
function ServiceArt({ i, a }: { i: number; a: Art }) {
  const box = "relative h-[132px] overflow-hidden rounded-[6px] bg-[var(--paper-2)] p-4 text-[12.5px] ring-1 ring-[var(--line)]";
  if (i === 0) return (
    <div className={box} aria-hidden>
      <p className="font-medium">{a.booking.title}</p>
      <div className="mt-2.5 flex gap-1.5">{["9:00", "10:30", "14:00", "16:30"].map((x, n) => <span key={x} className={`rounded-full px-2.5 py-1 tabular-nums ${n === 1 ? "bg-[var(--ink)] text-white" : "bg-white ring-1 ring-[var(--line-2)]"}`}>{x}</span>)}</div>
      <span className="mt-3 inline-block rounded-full bg-[var(--or)] px-3 py-1.5 font-semibold">{a.booking.ok}</span>
      <span className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 shadow-[0_6px_16px_-8px_rgba(14,14,12,.35)]"><i className="size-1.5 rounded-full bg-[var(--or)]" />{a.booking.toast}</span>
    </div>
  );
  if (i === 1) return (
    <div className={box} aria-hidden>
      <p className="text-[var(--muted)]">{a.search.label}</p>
      <div className="mt-2 rounded-[4px] bg-white p-2.5 ring-1 ring-[var(--line)]">
        <p className="text-[11.5px] text-[var(--muted)]">lặng.concept</p>
        <p className="mt-0.5 font-medium text-[#1A47B8]">{a.search.title}</p>
        <div className="mt-1.5 h-1.5 w-11/12 rounded-full bg-[var(--line)]" />
      </div>
      <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 ring-1 ring-[var(--line-2)]"><svg viewBox="0 0 24 24" className="size-3 fill-[var(--or)]"><path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z" /></svg>{a.search.ai}</p>
    </div>
  );
  if (i === 2) return (
    <div className={`${box} flex items-end gap-5`} aria-hidden>
      <div className="h-[118px] w-[58px] shrink-0 translate-y-6 rounded-[12px] border-[4px] border-[var(--ink)] bg-white p-1.5"><div className="h-2 w-2/3 rounded bg-[var(--line-2)]" /><div className="mt-1.5 h-8 rounded bg-[var(--or-wash)]" /><div className="mt-1.5 h-1 rounded bg-[var(--line)]" /><div className="mt-1 h-1 w-4/5 rounded bg-[var(--line)]" /></div>
      <div className="mb-1 flex-1">
        <p className="text-[var(--muted)]">{a.speed.label}</p>
        <svg viewBox="0 0 120 64" className="mt-1 h-[64px]"><path d="M10 58a50 50 0 0 1 100 0" fill="none" stroke="var(--line-2)" strokeWidth="9" strokeLinecap="round" /><path d="M10 58a50 50 0 0 1 88-32" fill="none" stroke="var(--ink)" strokeWidth="9" strokeLinecap="round" /><path d="M60 58 92 30" stroke="var(--or)" strokeWidth="3.5" strokeLinecap="round" /><circle cx="60" cy="58" r="5" fill="var(--ink)" /></svg>
      </div>
    </div>
  );
  if (i === 3) return (
    <div className={box} aria-hidden>
      <div className="flex gap-3">
        <div className="flex-1"><p className="text-[var(--muted)]">{a.cms.field}</p><p className="mt-1 rounded-[4px] bg-white px-2.5 py-1.5 tabular-nums ring-2 ring-[var(--ink)]">{a.cms.value}<span className="ml-0.5 inline-block h-3.5 w-px translate-y-0.5 animate-pulse bg-[var(--ink)]" /></p></div>
        <div className="w-[38%]"><p className="text-[var(--muted)]">{a.cms.photo}</p><div className="mt-1 h-[34px] rounded-[4px] bg-[linear-gradient(135deg,#E9DFD0,#C9B79C)]" /></div>
      </div>
      <span className="mt-3 inline-block rounded-full bg-[var(--ink)] px-3 py-1.5 font-medium text-white">{a.cms.save}</span>
    </div>
  );
  if (i === 4) return (
    <div className={`${box} flex items-center gap-4`} aria-hidden>
      <span className="font-[family-name:var(--f-acc)] text-[64px] italic leading-none">Aa</span>
      <div className="flex-1"><p className="text-[var(--muted)]">{a.brand.label}</p><div className="mt-2 flex">{["#0E0E0C", "#52705B", "#E9DFD0", "#FF5B1F", "#6C3BFF"].map((c) => <i key={c} className="-mr-2 size-8 rounded-full ring-2 ring-[var(--paper-2)]" style={{ background: c }} />)}</div></div>
    </div>
  );
  return (
    <div className={`${box} grid grid-cols-2 content-center gap-2`} aria-hidden>
      {a.tech.map((x) => <p key={x} className="flex items-center gap-2 rounded-[4px] bg-white px-2.5 py-2 ring-1 ring-[var(--line)]"><span className="grid size-4 place-items-center rounded-full bg-[var(--ink)] text-white">{tick}</span>{x}</p>)}
    </div>
  );
}
export function ServicesV6({ t, art }: { t: V6Dict["services"]; art: Art }) {
  return (
    <ul className="grid gap-x-10 gap-y-12 border-t border-[var(--ink)] pt-10 md:grid-cols-2">
      {t.map((b, i) => (
        <li key={b.t}>
          <ServiceArt i={i} a={art} />
          <h3 className="h-card mt-5 !text-[1.2rem]">{b.t}</h3><p className="mt-1.5 max-w-[46ch] text-[15px] text-[var(--ink-2)]">{b.d}</p>
        </li>
      ))}
    </ul>
  );
}

/* ---------------- FAQ: answers come from the dictionary (VI built from src/config); nothing promised that the config does not say ---------------- */
export function FaqV6({ t }: { t: V6Dict["faq"] }) {
  return (
    <div className="border-b border-[var(--line-2)]">
      {t.map(([q, a]) => (
        <details key={q} className="group border-t border-[var(--line-2)]">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
            <span className="h-card !text-[clamp(1.1rem,1.6vw,1.3rem)]">{q}</span>
            <span className="grid size-9 shrink-0 place-items-center rounded-full ring-1 ring-[var(--line-2)] transition-transform duration-300 group-open:rotate-45" aria-hidden>
              <svg viewBox="0 0 24 24" className="size-4 fill-none stroke-current stroke-[1.8]"><path d="M12 5v14M5 12h14" /></svg>
            </span>
          </summary>
          <p className="max-w-[68ch] pb-7 text-[16px] text-[var(--ink-2)]">{a}</p>
        </details>
      ))}
    </div>
  );
}
