"use server";

/**
 * Consultation form → CONTACT_WEBHOOK_URL: the Google Apps Script in tools/crm-webhook/Code.gs, which appends a row to the
 * "Inbound_Leads" tab of the CRM Google Sheet. CONTACT_WEBHOOK_TOKEN is the shared secret (Apps Script cannot read headers,
 * so it travels in the JSON body). Both are server-only env vars, never sent to the browser.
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
    contact: clip(form.get("channel"), 160),
    business: clip(form.get("business"), 160),
    industry: clip(form.get("industry"), 80),
    link: clip(form.get("link"), 300),
    interest: clip(form.get("need"), 120),
    message: clip(form.get("message"), 2000),
    page_lang: clip(form.get("page_lang"), 5),
    page_path: clip(form.get("page_path"), 200),
    consent: form.get("consent") === "on",
  };

  const errors: ContactState["errors"] = {};
  if (!data.name) errors.name = true;
  if (data.contact.length < 6) errors.channel = true;
  if (!data.consent) errors.consent = true;
  if (Object.keys(errors).length) return { status: "invalid", errors };

  const url = process.env.CONTACT_WEBHOOK_URL;
  const token = process.env.CONTACT_WEBHOOK_TOKEN;
  if (!url || !token) return { status: "not-configured" };

  try {
    // Apps Script answers POST with a redirect to the script's output; fetch follows it and reads the JSON.
    const res = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...data, token, source: "WEBSITE_FORM", receivedAt: new Date().toISOString() }),
      redirect: "follow",
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) return { status: "error" };
    const out = (await res.json().catch(() => null)) as { ok?: boolean } | null;
    return out?.ok === true ? { status: "ok" } : { status: "error" };
  } catch {
    return { status: "error" };
  }
}
