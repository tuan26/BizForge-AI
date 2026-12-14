"use server";

/**
 * Consultation form → CONTACT_WEBHOOK_URL (e.g. Google Apps Script appending to the CRM sheet).
 * No customer is messaged automatically (Constitution III): the Founder follows up manually.
 */
export type ContactState = {
  status: "idle" | "ok" | "invalid" | "not-configured" | "error";
  errors?: Partial<Record<"name" | "channel" | "consent", true>>;
};

const clip = (v: FormDataEntryValue | null, max: number) => String(v ?? "").trim().slice(0, max);

export async function submitContact(_prev: ContactState, form: FormData): Promise<ContactState> {
  // Honeypot: bots fill hidden fields. Pretend success, store nothing.
  if (clip(form.get("company_website"), 200)) return { status: "ok" };

  const data = {
    name: clip(form.get("name"), 120),
    channel: clip(form.get("channel"), 160),
    link: clip(form.get("link"), 300),
    need: clip(form.get("need"), 80),
    message: clip(form.get("message"), 2000),
    consent: form.get("consent") === "on",
  };

  const errors: ContactState["errors"] = {};
  if (!data.name) errors.name = true;
  if (data.channel.length < 6) errors.channel = true;
  if (!data.consent) errors.consent = true;
  if (Object.keys(errors).length) return { status: "invalid", errors };

  const url = process.env.CONTACT_WEBHOOK_URL;
  if (!url) return { status: "not-configured" };

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...data, source: "website", receivedAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(8000),
    });
    return res.ok ? { status: "ok" } : { status: "error" };
  } catch {
    return { status: "error" };
  }
}
