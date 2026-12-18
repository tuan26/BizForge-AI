import { Hono } from "hono";
import { cors } from "hono/cors";
import { z } from "zod";
import { config } from "./config.ts";
import { pool, resolveBot, withTenant } from "./db.ts";
import { answer } from "./answer.ts";
import { upsertFact, setStatus } from "./facts.ts";
import { asLocale } from "./text.ts";
import type { Gateway } from "./llm/gateway.ts";

const ChatBody = z.object({ bot: z.string().min(3).max(80), text: z.string().max(2000), locale: z.string().optional(), conversationId: z.string().optional() });
const FactBody = z.object({
  botId: z.uuid(), slug: z.string().regex(/^[a-z0-9-]{2,60}$/), kind: z.enum(["fact", "faq"]).optional(),
  keys: z.array(z.string().min(1).max(80)).max(40), content: z.record(z.string(), z.string().max(4000)), source: z.record(z.string(), z.string().max(200)),
});

export function createApp(gw: Gateway) {
  const app = new Hono();
  app.use("/v1/*", cors({ origin: config.corsOrigins, allowMethods: ["POST", "OPTIONS"] }));

  app.get("/health", async (c) => {
    await pool.query("SELECT 1");
    return c.json({ ok: true, providers: gw.providers.map((p) => `${p.name}:${p.model}`) });
  });

  // Public widget endpoint. Internal details (provider errors) never leave the server: reason is a category only.
  app.post("/v1/chat", async (c) => {
    const body = ChatBody.safeParse(await c.req.json().catch(() => null));
    if (!body.success) return c.json({ error: "bad-request" }, 400);
    const ref = await resolveBot(body.data.bot);
    if (!ref) return c.json({ error: "unknown-bot" }, 404);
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
  app.post("/admin/:tenant/conversations/:id/release", async (c) => {
    const n = await withTenant(c.req.param("tenant"), (db) => db.query("UPDATE conversations SET state = 'ai' WHERE id = $1", [c.req.param("id")]));
    return c.json({ ok: n.rowCount === 1 });
  });

  app.onError((e, c) => { console.error(e); return c.json({ error: "server-error" }, 500); });
  return app;
}
