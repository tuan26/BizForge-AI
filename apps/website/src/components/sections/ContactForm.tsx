"use client";

import { useActionState } from "react";
import { submitContact, type ContactState } from "@/app/actions/contact";

type T = {
  name: string; channel: string; link: string; need: string; needs: string[]; message: string; consent: string;
  submit: string; sending: string; ok: string; notConfigured: string;
  errName: string; errChannel: string; errConsent: string; errServer: string;
};

const field = "mt-2 w-full border border-bone/20 bg-iron px-4 py-3 text-bone placeholder:text-ash/70 transition-colors focus:border-ember focus:outline-none aria-[invalid=true]:border-red-400";

export function ContactForm({ t }: { t: T }) {
  const [state, action, pending] = useActionState<ContactState, FormData>(submitContact, { status: "idle" });
  const e = state.errors ?? {};

  if (state.status === "ok") {
    return <p role="status" className="border border-ember/50 bg-iron p-8 text-lg">{t.ok}</p>;
  }

  return (
    <form action={action} noValidate className="grid gap-6 md:grid-cols-2" data-testid="contact-form">
      <div className="hidden" aria-hidden>
        <label>Website<input name="company_website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <label className="text-sm text-bone/80">
        {t.name} *
        <input name="name" required autoComplete="name" aria-invalid={!!e.name} aria-describedby={e.name ? "err-name" : undefined} className={field} />
        {e.name && <span id="err-name" className="mt-2 block text-red-300">{t.errName}</span>}
      </label>
      <label className="text-sm text-bone/80">
        {t.channel} *
        <input name="channel" required aria-invalid={!!e.channel} aria-describedby={e.channel ? "err-channel" : undefined} className={field} />
        {e.channel && <span id="err-channel" className="mt-2 block text-red-300">{t.errChannel}</span>}
      </label>
      <label className="text-sm text-bone/80">
        {t.link}
        <input name="link" type="url" inputMode="url" placeholder="https://" className={field} />
      </label>
      <label className="text-sm text-bone/80">
        {t.need}
        <select name="need" className={field} defaultValue={t.needs[0]}>
          {t.needs.map((n) => <option key={n}>{n}</option>)}
        </select>
      </label>
      <label className="text-sm text-bone/80 md:col-span-2">
        {t.message}
        <textarea name="message" rows={4} className={field} />
      </label>
      <label className="flex items-start gap-3 text-sm text-bone/80 md:col-span-2">
        <input name="consent" type="checkbox" className="mt-1 h-4 w-4 accent-[var(--color-ember)]" aria-invalid={!!e.consent} />
        <span>{t.consent}{e.consent && <span className="mt-1 block text-red-300">{t.errConsent}</span>}</span>
      </label>
      <div className="flex flex-wrap items-center gap-6 md:col-span-2">
        <button type="submit" disabled={pending} className="inline-flex items-center gap-3 bg-ember px-7 py-4 font-medium text-soot transition-colors hover:bg-ember-soft disabled:opacity-60">
          {pending ? t.sending : t.submit}<span aria-hidden>→</span>
        </button>
        <p aria-live="polite" className="text-sm text-ash">
          {state.status === "not-configured" && t.notConfigured}
          {state.status === "error" && t.errServer}
        </p>
      </div>
    </form>
  );
}
