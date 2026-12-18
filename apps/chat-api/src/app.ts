import { Hono } from "hono";
import { cors } from "hono/cors";
import { z } from "zod";
import { config, monthlyReplies } from "./config.ts";
import { readFileSync } from "node:fs";
import { pool, owner, resolveBot, withTenant, type BotRef } from "./db.ts";
import { factsFromCsv } from "./importer.ts";
import { answer } from "./answer.ts";
import { upsertFact, setStatus, audit } from "./facts.ts";
import { asLocale } from "./text.ts";
import type { Gateway } from "./llm/gateway.ts";
import { Messenger, messengerConfig, verifySignature } from "./channels/messenger.ts";

const ChatBody = z.object({ bot: z.string().min(3).max(80), text: z.string().max(2000), locale: z.string().optional(), conversationId: z.string().optional() });
const FactBody = z.object({
  botId: z.uuid(), slug: z.string().regex(/^[a-z0-9-]{2,60}$/), kind: z.enum(["fact", "faq"]).optional(),
  keys: z.array(z.string().min(1).max(80)).max(40), content: z.record(z.string(), z.string().max(4000)), source: z.record(z.string(), z.string().max(200)),
});

/** `awaitWebhooks`: tests only. In production the webhook answers 200 at once and works in the background (Meta: ≤ 5 s). */
export function createApp(gw: Gateway, opts: { messenger?: Messenger; awaitWebhooks?: boolean } = {}) {
  const app = new Hono();
  const messenger = opts.messenger ?? new Messenger(gw);

  // Messenger webhook. Off (404) until MESSENGER_VERIFY_TOKEN / MESSENGER_APP_SECRET are set.
  app.get("/webhooks/messenger", (c) => {
    const cfg = messengerConfig();
    if (!cfg.verifyToken) return c.text("not found", 404);
    const ok = c.req.query("hub.mode") === "subscribe" && c.req.query("hub.verify_token") === cfg.verifyToken;
    return ok ? c.text(c.req.query("hub.challenge") ?? "") : c.text("forbidden", 403);
  });
  app.post("/webhooks/messenger", async (c) => {
    const cfg = messengerConfig();
    if (!cfg.appSecret) return c.text("not found", 404);
    const raw = await c.req.text(); // the signature covers the exact bytes Meta sent: never re-serialize first
    if (!verifySignature(raw, c.req.header("x-hub-signature-256"), cfg.appSecret)) return c.text("bad signature", 401);
    let body: Parameters<Messenger["handle"]>[0];
    try { body = JSON.parse(raw); } catch { return c.text("bad json", 400); }
    const work = messenger.handle(body).catch((e) => console.error("messenger webhook", e));
    if (opts.awaitWebhooks) await work;
    return c.text("EVENT_RECEIVED");
  });
  // The widget runs on customers' sites, so CORS is open; each bot's allowed_origins is checked per request instead.
  app.use("/v1/*", cors({ origin: (o) => o || "*", allowMethods: ["GET", "POST", "OPTIONS"] }));
  const allowed = (ref: BotRef, origin: string | undefined) =>
    !ref.allowed_origins.length || (!!origin && ref.allowed_origins.includes(origin)) || (!!origin && config.corsOrigins.includes(origin));

  // Static files: the embeddable widget and the local admin page (the page holds no data; every call needs the token).
  const file = (name: string) => readFileSync(new URL(`../public/${name}`, import.meta.url), "utf8");
  app.get("/widget.js", (c) => c.body(file("widget.js"), 200, { "content-type": "text/javascript; charset=utf-8", "cache-control": "public, max-age=300" }));
  app.get("/ui/admin", (c) => c.html(file("admin.html"), 200, { "x-robots-tag": "noindex", "x-frame-options": "DENY" }));

  // What the widget needs before the first message. Public: name, greeting, demo flag. Nothing tenant-internal.
  app.get("/v1/bot/:key", async (c) => {
    const ref = await resolveBot(c.req.param("key"));
    if (!ref || !allowed(ref, c.req.header("origin"))) return c.json({ error: "unknown-bot" }, 404);
    const bot = await withTenant(ref.tenant_id, async (db) => (await db.query("SELECT name, greeting FROM bots WHERE id = $1", [ref.bot_id])).rows[0]);
    return c.json({ name: bot.name, greeting: bot.greeting, demo: ref.is_demo });
  });

  // Staff replies after a handoff. The conversation id (random uuid kept by the widget) is the capability.
  app.get("/v1/conversations/:id/messages", async (c) => {
    const ref = await resolveBot(c.req.query("bot") ?? "");
    const id = c.req.param("id");
    if (!ref || !allowed(ref, c.req.header("origin")) || !/^[0-9a-f-]{36}$/i.test(id)) return c.json({ error: "not-found" }, 404);
    const after = Number(c.req.query("after") ?? 0) || 0;
    const rows = await withTenant(ref.tenant_id, async (db) => (await db.query(
      `SELECT m.id::int, m.text, m.created_at FROM messages m JOIN conversations v ON v.id = m.conversation_id
       WHERE m.conversation_id = $1 AND v.bot_id = $2 AND m.role = 'staff' AND m.id > $3 ORDER BY m.id LIMIT 50`, [id, ref.bot_id, after])).rows);
    return c.json({ messages: rows });
  });

  app.get("/health", async (c) => {
    await pool.query("SELECT 1");
    return c.json({ ok: true, providers: gw.providers.map((p) => `${p.name}:${p.model}`) });
  });

  // Public widget endpoint. Internal details (provider errors) never leave the server: reason is a category only.
  app.post("/v1/chat", async (c) => {
    const body = ChatBody.safeParse(await c.req.json().catch(() => null));
    if (!body.success) return c.json({ error: "bad-request" }, 400);
    const ref = await resolveBot(body.data.bot);
    if (!ref || !allowed(ref, c.req.header("origin"))) return c.json({ error: "unknown-bot" }, 404);
    const r = await answer(gw, ref, { text: body.data.text, locale: asLocale(body.data.locale), conversationId: body.data.conversationId });
    return c.json({ ...r, reason: r.reason?.split(":")[0] });
  });

  // Local admin API (Phase 3 replaces it with a real admin app and user accounts). Off unless ADMIN_TOKEN is set.
  app.use("/admin/*", async (c, next) => {
    if (!config.adminToken || c.req.header("authorization") !== `Bearer ${config.adminToken}`) return c.json({ error: "not-found" }, 404);
    await next();
  });
  app.get("/admin/:tenant/facts", (c) => withTenant(c.req.param("tenant"), async (db) =>
    c.json((await db.query("SELECT id, bot_id, slug, kind, status, keys, content, source, updated_at FROM facts ORDER BY slug")).rows)));
  app.post("/admin/:tenant/facts", async (c) => {
    const f = FactBody.safeParse(await c.req.json().catch(() => null));
    if (!f.success) return c.json({ error: "bad-request", issues: f.error.issues.map((i) => i.path.join(".")) }, 400);
    const tenant = c.req.param("tenant");
    return c.json({ id: await withTenant(tenant, (db) => upsertFact(db, tenant, f.data, "admin")), status: "draft" });
  });
  app.post("/admin/:tenant/facts/:id/status", async (c) => {
    const s = z.object({ status: z.enum(["draft", "approved", "published", "archived"]) }).safeParse(await c.req.json().catch(() => null));
    if (!s.success) return c.json({ error: "bad-request" }, 400);
    const tenant = c.req.param("tenant");
    const r = await withTenant(tenant, (db) => setStatus(db, tenant, c.req.param("id"), s.data.status, "admin"));
    return c.json(r, r.ok ? 200 : 409);
  });
  app.get("/admin/tenants", async (c) =>
    c.json((await owner().query("SELECT t.id, t.name, t.plan, json_agg(json_build_object('id', b.id, 'name', b.name, 'key', b.public_key, 'demo', b.is_demo, 'origins', b.allowed_origins, 'page', b.messenger_page_id)) bots FROM tenants t JOIN bots b ON b.tenant_id = t.id GROUP BY t.id ORDER BY t.name")).rows));

  app.post("/admin/:tenant/facts/import", async (c) => {
    const body = z.object({ botId: z.uuid(), csv: z.string().max(500_000) }).safeParse(await c.req.json().catch(() => null));
    if (!body.success) return c.json({ error: "bad-request" }, 400);
    const { facts, errors } = factsFromCsv(body.data.csv, body.data.botId);
    if (errors.length) return c.json({ imported: 0, errors }, 422);
    const tenant = c.req.param("tenant");
    const ids = await withTenant(tenant, async (db) => { const out = []; for (const f of facts) out.push(await upsertFact(db, tenant, f, "admin:import")); return out; });
    return c.json({ imported: ids.length, status: "draft" });
  });

  // Inbox: conversations needing staff first, then the latest.
  app.get("/admin/:tenant/conversations", (c) => withTenant(c.req.param("tenant"), async (db) => c.json((await db.query(
    `SELECT v.id, v.state, v.needs_staff, v.last_message_at, v.channel, v.last_customer_at, b.name bot,
       (SELECT text FROM messages m WHERE m.conversation_id = v.id ORDER BY id DESC LIMIT 1) last_text,
       (SELECT reason FROM messages m WHERE m.conversation_id = v.id AND reason IS NOT NULL ORDER BY id DESC LIMIT 1) last_reason
     FROM conversations v JOIN bots b ON b.id = v.bot_id ORDER BY v.needs_staff DESC, v.last_message_at DESC LIMIT 100`)).rows)));
  app.get("/admin/:tenant/conversations/:id/messages", (c) => withTenant(c.req.param("tenant"), async (db) => c.json((await db.query(
    "SELECT id::int, role, kind, text, citations, reason, delivery, created_at FROM messages WHERE conversation_id = $1 ORDER BY id", [c.req.param("id")])).rows)));
  // Staff reply: takes the conversation over (bot stays quiet) until released.
  app.post("/admin/:tenant/conversations/:id/reply", async (c) => {
    const b = z.object({ text: z.string().trim().min(1).max(2000) }).safeParse(await c.req.json().catch(() => null));
    if (!b.success) return c.json({ error: "bad-request" }, 400);
    const tenant = c.req.param("tenant"), id = c.req.param("id");
    const channel = await withTenant(tenant, async (db) => (await db.query<{ channel: string }>("SELECT channel FROM conversations WHERE id = $1", [id])).rows[0]?.channel);
    if (!channel) return c.json({ ok: false }, 404);
    // Messenger: sent to the person through Meta, within the allowed window; the result is shown to staff.
    if (channel === "messenger") return c.json(await messenger.staffReply(tenant, id, b.data.text));
    const ok = await withTenant(tenant, async (db) => {
      const n = await db.query("UPDATE conversations SET state = 'human', needs_staff = false, last_message_at = now() WHERE id = $1", [id]);
      if (n.rowCount !== 1) return false;
      await db.query("INSERT INTO messages (tenant_id, conversation_id, role, kind, text) VALUES ($1,$2,'staff','staff',$3)", [tenant, id, b.data.text]);
      await audit(db, tenant, "admin", "conversation.reply", id);
      return true;
    });
    return c.json({ ok }, ok ? 200 : 404);
  });
  app.post("/admin/:tenant/conversations/:id/takeover", async (c) => {
    const n = await withTenant(c.req.param("tenant"), (db) => db.query("UPDATE conversations SET state = 'human' WHERE id = $1", [c.req.param("id")]));
    return c.json({ ok: n.rowCount === 1 });
  });
  app.post("/admin/:tenant/conversations/:id/release", async (c) => {
    const n = await withTenant(c.req.param("tenant"), (db) => db.query("UPDATE conversations SET state = 'ai', needs_staff = false WHERE id = $1", [c.req.param("id")]));
    return c.json({ ok: n.rowCount === 1 });
  });
  // Bot settings: which sites may embed the widget.
  app.post("/admin/:tenant/bots/:id/origins", async (c) => {
    const b = z.object({ origins: z.array(z.string().regex(/^https?:\/\/[a-z0-9.-]+(:\d+)?$/i)).max(10) }).safeParse(await c.req.json().catch(() => null));
    if (!b.success) return c.json({ error: "bad-request" }, 400);
    const tenant = c.req.param("tenant");
    const n = await withTenant(tenant, async (db) => {
      const r = await db.query("UPDATE bots SET allowed_origins = $2 WHERE id = $1", [c.req.param("id"), b.data.origins]);
      await audit(db, tenant, "admin", "bot.origins", c.req.param("id"));
      return r.rowCount;
    });
    return c.json({ ok: n === 1 });
  });
  // Connect a bot to a Facebook Page (page id only; the page token stays in the server environment).
  app.post("/admin/:tenant/bots/:id/messenger", async (c) => {
    const b = z.object({ pageId: z.string().regex(/^\d{5,25}$/).nullable() }).safeParse(await c.req.json().catch(() => null));
    if (!b.success) return c.json({ error: "bad-request" }, 400);
    const tenant = c.req.param("tenant");
    try {
      const n = await withTenant(tenant, async (db) => {
        const r = await db.query("UPDATE bots SET messenger_page_id = $2 WHERE id = $1", [c.req.param("id"), b.data.pageId]);
        await audit(db, tenant, "admin", "bot.messenger", c.req.param("id"));
        return r.rowCount;
      });
      return c.json({ ok: n === 1, tokenConfigured: !!b.data.pageId && !!process.env[`MESSENGER_PAGE_TOKEN_${b.data.pageId}`] });
    } catch { return c.json({ ok: false, error: "page-already-connected" }, 409); }
  });
  // Usage this month: AI replies counted against the plan, FAQ answers (free), handoffs, tokens.
  app.get("/admin/:tenant/usage", (c) => withTenant(c.req.param("tenant"), async (db) => {
    const u = (await db.query(
      `SELECT count(*) FILTER (WHERE billable)::int billable, count(*) FILTER (WHERE outcome = 'faq')::int faq,
         count(*) FILTER (WHERE outcome IN ('handoff','blocked','error'))::int model_handoffs,
         coalesce(sum(tokens_in),0)::int tokens_in, coalesce(sum(tokens_out),0)::int tokens_out
       FROM usage_events WHERE created_at >= date_trunc('month', now())`)).rows[0];
    const h = (await db.query(
      `SELECT reason, count(*)::int n FROM messages WHERE kind = 'handoff' AND created_at >= date_trunc('month', now()) GROUP BY reason ORDER BY n DESC`)).rows;
    const plan = (await db.query("SELECT plan FROM tenants")).rows[0]?.plan;
    return c.json({ plan, limit: monthlyReplies[plan] ?? 0, ...u, handoffs: h });
  }));

  app.onError((e, c) => { console.error(e); return c.json({ error: "server-error" }, 500); });
  return app;
}
