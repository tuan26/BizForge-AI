import { createHmac, timingSafeEqual } from "node:crypto";
import { pool, withTenant, type BotRef } from "../db.ts";
import { answer } from "../answer.ts";
import { audit } from "../facts.ts";
import type { Gateway } from "../llm/gateway.ts";
import { texts, type Locale } from "../text.ts";

/**
 * Facebook Messenger channel (Phase 3, prepared locally, not connected: needs a Meta app, App Review and a public HTTPS
 * server). Checked against developers.facebook.com on 18/12/2026:
 *  - verification: GET with hub.mode=subscribe, hub.verify_token, hub.challenge → echo the challenge, else 403
 *  - events: header X-Hub-Signature-256 = "sha256=" + HMAC-SHA256(raw body, App Secret); answer 200 within 5 s
 *  - text event: object "page", entry[].messaging[] with sender.id (PSID), recipient.id (page id), message.mid/.text
 *  - echoes (message_echoes field): message.is_echo = true, sender = page; metadata only if we set it when sending
 *  - send: POST graph.facebook.com/v27.0/me/messages?access_token=<page token>, messaging_type "RESPONSE" inside 24 h
 *  - staff may reply up to 7 days with the Human Agent tag (needs Meta approval of that permission)
 * NOT verified (the reference page did not load): the exact tag string and the "tagged" messaging_type value, and the
 * maximum text length. They are settings below; confirm them during Meta setup before going live.
 */
const env = (k: string, d = "") => process.env[k] ?? d;
export const messengerConfig = () => ({
  appSecret: env("MESSENGER_APP_SECRET"),
  verifyToken: env("MESSENGER_VERIFY_TOKEN"),
  graph: env("MESSENGER_GRAPH_URL", "https://graph.facebook.com/v27.0"),
  humanAgentTag: env("MESSENGER_HUMAN_AGENT_TAG", "HUMAN_AGENT"), // unverified string
  taggedType: env("MESSENGER_TAGGED_TYPE", "MESSAGE_TAG"), // unverified string
  maxText: Number(env("MESSENGER_MAX_TEXT", "2000")), // unverified limit; longer replies are split
});
/** Page access token per page, from the environment (MESSENGER_PAGE_TOKEN_<page id>). Never stored in the database. */
const pageToken = (pageId: string) => env(`MESSENGER_PAGE_TOKEN_${pageId}`);
const OURS = "bizforge"; // metadata on our own sends, so their echoes are not mistaken for staff replies

export function verifySignature(raw: string, header: string | undefined, secret: string): boolean {
  if (!secret || !header?.startsWith("sha256=")) return false;
  const want = Buffer.from(createHmac("sha256", secret).update(raw, "utf8").digest("hex"));
  const got = Buffer.from(header.slice(7).toLowerCase());
  return want.length === got.length && timingSafeEqual(want, got);
}

type Event = {
  sender?: { id?: string }; recipient?: { id?: string }; timestamp?: number;
  message?: { mid?: string; text?: string; is_echo?: boolean; metadata?: string; attachments?: unknown[] };
};
export type Fetch = (url: string, init: { method: string; headers: Record<string, string>; body: string }) => Promise<{ ok: boolean; status: number; text(): Promise<string> }>;

const DAY = 24 * 3600 * 1000;
/** Which way a message may be sent now, or why it may not. `staff` allows the 7-day Human Agent window. */
export function sendWindow(lastCustomerAt: Date | null, staff: boolean, now = Date.now()): { ok: true; tagged: boolean } | { ok: false; reason: string } {
  if (!lastCustomerAt) return { ok: false, reason: "no-customer-message" };
  const age = now - lastCustomerAt.getTime();
  if (age <= DAY) return { ok: true, tagged: false };
  if (staff && age <= 7 * DAY) return { ok: true, tagged: true };
  return { ok: false, reason: staff ? "outside-7-day-window" : "outside-24h-window" };
}

export function split(text: string, max: number): string[] {
  const out: string[] = [];
  let rest = text.trim();
  while (rest.length > max) {
    const cut = Math.max(rest.lastIndexOf("\n", max), rest.lastIndexOf(". ", max - 1) + 1, rest.lastIndexOf(" ", max));
    const at = cut > max / 2 ? cut : max;
    out.push(rest.slice(0, at).trim());
    rest = rest.slice(at).trim();
  }
  if (rest) out.push(rest);
  return out;
}

// Japanese script → ja; otherwise Vietnamese (the page's language). English pages can be set per bot later.
const guessLocale = (t: string): Locale => (/[\u3040-\u30ff\u3400-\u9fff]/.test(t) ? "ja" : "vi");

export class Messenger {
  constructor(private gw: Gateway, private fetchFn: Fetch = fetch as unknown as Fetch) {}

  /** Sends text to a person. Returns the delivery status that is stored with the message. */
  async send(pageId: string, psid: string, text: string, opts: { tagged: boolean }): Promise<string> {
    const cfg = messengerConfig();
    const token = pageToken(pageId);
    if (!token) return "failed:no-page-token";
    for (const part of split(text, cfg.maxText)) {
      const body = {
        recipient: { id: psid },
        messaging_type: opts.tagged ? cfg.taggedType : "RESPONSE",
        ...(opts.tagged ? { tag: cfg.humanAgentTag } : {}),
        message: { text: part, metadata: OURS },
      };
      try {
        const r = await this.fetchFn(`${cfg.graph}/me/messages?access_token=${encodeURIComponent(token)}`, {
          method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body),
        });
        if (!r.ok) return `failed:http-${r.status}`;
      } catch (e) {
        return `failed:${(e as Error).message.slice(0, 80)}`;
      }
    }
    return "sent";
  }

  /** Handles one webhook body (already signature-checked). Each event is processed on its own; one failure does not stop the rest. */
  async handle(payload: { object?: string; entry?: { id?: string; messaging?: Event[] }[] }) {
    if (payload.object !== "page") return;
    const events = (payload.entry ?? []).flatMap((e) => (e.messaging ?? []).map((m) => ({ page: e.id ?? m.recipient?.id ?? "", m })))
      .sort((a, b) => (a.m.timestamp ?? 0) - (b.m.timestamp ?? 0));
    for (const { page, m } of events) {
      try { await this.event(page, m); } catch (e) { console.error("messenger event failed", (e as Error).message); }
    }
  }

  private async event(page: string, m: Event) {
    if (!m.message?.mid) return; // delivery/read receipts and other events are ignored for now
    if (m.message.is_echo) return this.echo(page, m);
    const psid = m.sender?.id;
    if (!psid) return;
    const ref = await resolvePage(page);
    if (!ref) return;
    const text = (m.message.text ?? "").trim();
    // Find or create this person's conversation, record the time (it opens the 24 h window) and drop duplicates.
    const conv = await withTenant(ref.tenant_id, async (c) => {
      const seen = await c.query("SELECT 1 FROM messages WHERE external_id = $1", [m.message!.mid]);
      if (seen.rowCount) return null;
      const r = await c.query<{ id: string }>(
        `INSERT INTO conversations (tenant_id, bot_id, channel, external_user, last_customer_at) VALUES ($1,$2,'messenger',$3,now())
         ON CONFLICT (bot_id, channel, external_user) WHERE external_user IS NOT NULL DO UPDATE SET last_customer_at = now()
         RETURNING id`, [ref.tenant_id, ref.bot_id, psid]);
      return r.rows[0].id;
    });
    if (!conv) return;
    if (!text) {
      // Pictures, stickers, voice: the bot does not read them yet. Record, flag for staff, tell the person.
      const said = await withTenant(ref.tenant_id, async (c) => {
        await c.query("INSERT INTO messages (tenant_id, conversation_id, role, text, external_id) VALUES ($1,$2,'customer','[tệp đính kèm]',$3)", [ref.tenant_id, conv, m.message!.mid]);
        const st = (await c.query<{ state: string; name: string }>("UPDATE conversations v SET needs_staff = true, last_message_at = now() FROM bots b WHERE v.id = $1 AND b.id = v.bot_id RETURNING v.state, b.name", [conv])).rows[0];
        if (st.state === "human") return null;
        const t = texts.handoff.vi(st.name);
        await c.query("INSERT INTO messages (tenant_id, conversation_id, role, kind, text, reason) VALUES ($1,$2,'ai','handoff',$3,'attachment')", [ref.tenant_id, conv, t]);
        return t;
      });
      if (said) await this.deliver(ref.tenant_id, conv, page, psid, said);
      return;
    }
    const r = await answer(this.gw, ref, { text, locale: guessLocale(text), conversationId: conv, externalId: m.message.mid });
    if (r.text) await this.deliver(ref.tenant_id, conv, page, psid, r.text); // empty = staff have taken over
  }

  private async deliver(tenantId: string, conv: string, page: string, psid: string, text: string) {
    const delivery = await this.send(page, psid, text, { tagged: false });
    await withTenant(tenantId, (c) => c.query(
      "UPDATE messages SET delivery = $2 WHERE id = (SELECT max(id) FROM messages WHERE conversation_id = $1 AND role = 'ai')", [conv, delivery]));
  }

  /** A message the page sent. Our own sends carry metadata "bizforge"; anything else came from staff in Meta's inbox. */
  private async echo(page: string, m: Event) {
    if (m.message?.metadata === OURS) return;
    const psid = m.recipient?.id;
    const ref = await resolvePage(page);
    if (!ref || !psid) return;
    await withTenant(ref.tenant_id, async (c) => {
      const conv = (await c.query<{ id: string }>("SELECT id FROM conversations WHERE bot_id = $1 AND channel = 'messenger' AND external_user = $2", [ref.bot_id, psid])).rows[0];
      if (!conv) return;
      const ins = await c.query(
        `INSERT INTO messages (tenant_id, conversation_id, role, kind, text, external_id, delivery) VALUES ($1,$2,'staff','staff',$3,$4,'sent')
         ON CONFLICT (tenant_id, external_id) WHERE external_id IS NOT NULL DO NOTHING`, [ref.tenant_id, conv.id, m.message?.text ?? "", m.message?.mid]);
      // A person answered from the Page inbox: the bot steps back so the two never talk over each other.
      if (ins.rowCount) await c.query("UPDATE conversations SET state = 'human', needs_staff = false, last_message_at = now() WHERE id = $1", [conv.id]);
    });
  }

  /** Staff reply from the BizForge admin to a Messenger conversation: respects the 24 h / 7-day windows. */
  async staffReply(tenantId: string, conversationId: string, text: string): Promise<{ ok: boolean; delivery: string }> {
    const row = await withTenant(tenantId, async (c) => (await c.query<{ external_user: string; last_customer_at: Date | null; page: string }>(
      "SELECT v.external_user, v.last_customer_at, b.messenger_page_id page FROM conversations v JOIN bots b ON b.id = v.bot_id WHERE v.id = $1 AND v.channel = 'messenger'",
      [conversationId])).rows[0]);
    if (!row) return { ok: false, delivery: "failed:not-messenger" };
    const w = sendWindow(row.last_customer_at, true);
    const delivery = w.ok ? await this.send(row.page, row.external_user, text, { tagged: w.tagged }) : `blocked:${w.reason}`;
    await withTenant(tenantId, async (c) => {
      await c.query("INSERT INTO messages (tenant_id, conversation_id, role, kind, text, delivery) VALUES ($1,$2,'staff','staff',$3,$4)", [tenantId, conversationId, text, delivery]);
      await c.query("UPDATE conversations SET state = 'human', needs_staff = false, last_message_at = now() WHERE id = $1", [conversationId]);
      await audit(c, tenantId, "admin", "messenger.reply", conversationId);
    });
    return { ok: delivery === "sent", delivery };
  }
}

async function resolvePage(page: string): Promise<BotRef | null> {
  if (!page) return null;
  return (await pool.query<BotRef>("SELECT * FROM resolve_page($1)", [page])).rows[0] ?? null;
}
