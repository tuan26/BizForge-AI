"use client";
import { useEffect, useRef, useState } from "react";
import { submitContact } from "@/app/actions/contact";
import { industries } from "@/content/showroom";
import { INTEREST_EVENT } from "@/components/v4/interest";
import { IconClose } from "@/components/v4/icons";
import { contactVi } from "@/i18n/v6/vi-ui";

export type ContactT = typeof contactVi;

type Err = Partial<Record<"name" | "channel" | "consent", string>>;
const field = "mt-2 w-full rounded-[6px] border border-[var(--line-2)] bg-white px-4 py-3.5 text-[16px] text-[var(--ink)] placeholder:text-[#8A8A83] transition-[border-color,box-shadow] focus:border-[var(--ink)] focus:outline-none focus:ring-4 focus:ring-[var(--or)]/20 aria-[invalid=true]:border-[#B42318]";
const lbl = "block text-[15px] font-medium text-[var(--ink-2)]";

/**
 * Conversion form. Validates in the browser first (works on the static preview), then calls the existing
 * Server Action unchanged. On the preview host nothing is sent: the visitor is told so plainly.
 */
/** `t` = form strings in the page language; `lang` and `vocab` (industry → label) come from V6. Messages to the Founder stay in Vietnamese. */
export function ContactV5({ initial = "", t = contactVi, lang = "vi", vocab = {} }: { initial?: string; t?: ContactT; lang?: string; vocab?: Record<string, string> }) {
  const [interest, setInterest] = useState(initial);
  const [err, setErr] = useState<Err>({});
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "preview" | "error">("idle");
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => {
    const on = (e: Event) => setInterest((e as CustomEvent<string>).detail);
    addEventListener(INTEREST_EVENT, on); return () => removeEventListener(INTEREST_EVENT, on);
  }, []);

  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    const next: Err = {};
    if (!v("name")) next.name = t.errName;
    if (v("channel").length < 6) next.channel = t.errChannel;
    if (f.get("consent") !== "on") next.consent = t.errConsent;
    setErr(next);
    const first = (["name", "channel", "consent"] as const).find((k) => next[k]);
    if (first) { (form.current?.elements.namedItem(first) as HTMLElement | null)?.focus(); return; }
    // The static preview (workers.dev) has no server: say so instead of sending. Elsewhere the server decides
    // (no webhook configured → "preview" message, nothing stored).
    if (location.hostname.endsWith(".workers.dev")) { setStatus("preview"); return; }
    const out = new FormData();
    out.set("name", v("name")); out.set("channel", v("channel")); out.set("link", v("link")); out.set("consent", "on");
    out.set("need", (interest || "Nhận bản thiết kế mẫu").slice(0, 120));
    out.set("business", v("business")); out.set("industry", v("industry")); out.set("message", v("message"));
    out.set("page_lang", lang); out.set("page_path", location.pathname);
    out.set("company_website", v("company_website"));
    setStatus("sending");
    try { const r = await submitContact({ status: "idle" }, out); setStatus(r.status === "ok" ? "ok" : r.status === "not-configured" ? "preview" : "error"); }
    catch { setStatus("error"); }
  }

  if (status === "ok") return <p role="status" className="bg-[var(--paper-2)] p-8 text-[18px]">{t.ok}</p>;
  return (
    <form ref={form} onSubmit={send} noValidate className="grid gap-5 sm:grid-cols-2" data-testid="contact-form-v5">
      {interest && (
        <p className="inline-flex w-max max-w-full items-center gap-2 rounded-full bg-[var(--or-wash)] py-1.5 pl-4 pr-1.5 text-[15px] sm:col-span-2">
          <span className="truncate">{t.interest} <b className="font-semibold">{interest}</b></span>
          <button type="button" onClick={() => setInterest("")} className="relative grid size-9 shrink-0 place-items-center rounded-full hover:bg-white"><span className="sr-only">{t.clearInterest}</span><IconClose /></button>
        </p>
      )}
      <div className="hidden" aria-hidden><label>Website<input name="company_website" tabIndex={-1} autoComplete="off" /></label></div>
      <label className={lbl}>{t.name} <span className="text-[var(--or-ink)]">*</span>
        <input name="name" autoComplete="name" aria-invalid={!!err.name} aria-describedby={err.name ? "e-name" : undefined} className={field} />
        {err.name && <span id="e-name" className="mt-1.5 block text-[14px] font-normal text-[#B42318]">{err.name}</span>}
      </label>
      <label className={lbl}>{t.business}
        <input name="business" autoComplete="organization" className={field} />
      </label>
      <label className={lbl}>{t.industry}
        <select name="industry" defaultValue="" className={field}><option value="">{t.industryPh}</option>{industries.map((x) => <option key={x} value={x}>{vocab[x] ?? x}</option>)}<option value="Khác">{t.other}</option></select>
      </label>
      <label className={lbl}>{t.channel} <span className="text-[var(--or-ink)]">*</span>
        <input name="channel" autoComplete="email" aria-invalid={!!err.channel} aria-describedby={err.channel ? "e-channel" : undefined} className={field} />
        {err.channel && <span id="e-channel" className="mt-1.5 block text-[14px] font-normal text-[#B42318]">{err.channel}</span>}
      </label>
      <label className={`${lbl} sm:col-span-2`}>{t.link} <span className="font-normal text-[var(--muted)]">{t.optional}</span>
        <input name="link" inputMode="url" placeholder={t.linkPh} className={field} />
      </label>
      <label className={`${lbl} sm:col-span-2`}>{t.message} <span className="font-normal text-[var(--muted)]">{t.optional}</span>
        <textarea name="message" rows={3} maxLength={1500} className={field} />
      </label>
      <label className="flex items-start gap-3 text-[15px] text-[var(--ink-2)] sm:col-span-2">
        <input name="consent" type="checkbox" aria-invalid={!!err.consent} aria-describedby={err.consent ? "e-consent" : undefined} className="mt-0.5 size-5 accent-[var(--or-ink)]" />
        <span>{t.consent}{err.consent && <span id="e-consent" className="block text-[14px] text-[#B42318]">{err.consent}</span>}</span>
      </label>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button disabled={status === "sending"} className="min-h-14 rounded-full bg-[var(--or)] px-8 text-[16px] font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--or-hover)] disabled:opacity-60">
          {status === "sending" ? t.sending : t.submit}
        </button>
        <p role="status" className="text-[15px] text-[var(--muted)]">
          {status === "preview" && t.preview}
          {status === "error" && t.error}
        </p>
      </div>
    </form>
  );
}
