import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";

// Fake Meta settings for this process only. No request leaves the machine: Graph API calls go to a recording stub.
const PAGE = "1234567890123";
process.env.ADMIN_TOKEN = "t";
process.env.MESSENGER_APP_SECRET = "test-app-secret";
process.env.MESSENGER_VERIFY_TOKEN = "test-verify";
process.env[`MESSENGER_PAGE_TOKEN_${PAGE}`] = "test-page-token";
const { closeAll, owner, withTenant } = await import("../src/db.ts");
const { createApp } = await import("../src/app.ts");
const { Gateway } = await import("../src/llm/gateway.ts");
const { MockProvider } = await import("../src/llm/mock.ts");
const { Messenger, verifySignature, sendWindow, split } = await import("../src/channels/messenger.ts");
const { searchText } = await import("../src/retrieve.ts");

type Sent = { url: string; body: { recipient: { id: string }; messaging_type: string; tag?: string; message: { text: string; metadata: string } } };
const sent: Sent[] = [];
let graphStatus = 200;
const fakeFetch = async (url: string, init: { body: string }) => {
  sent.push({ url, body: JSON.parse(init.body) });
  return { ok: graphStatus === 200, status: graphStatus, text: async () => "{}" };
};
const gw = new Gateway([new MockProvider("echo")]);
const app = createApp(gw, { messenger: new Messenger(gw, fakeFetch), awaitWebhooks: true });
const tag = `m${Date.now()}`;
let tenant = "", bot = "";

const sign = (raw: string, secret = "test-app-secret") => "sha256=" + createHmac("sha256", secret).update(raw).digest("hex");
const hook = (raw: string, sig = sign(raw)) => app.request("/webhooks/messenger", { method: "POST", headers: { "content-type": "application/json", "x-hub-signature-256": sig }, body: raw });
let n = 0;
const incoming = (psid: string, text: string | null, extra: Record<string, unknown> = {}) => JSON.stringify({
  object: "page",
  entry: [{ id: PAGE, time: Date.now(), messaging: [{ sender: { id: psid }, recipient: { id: PAGE }, timestamp: Date.now(),
    message: { mid: `mid.${tag}.${++n}`, ...(text === null ? { attachments: [{ type: "image" }] } : { text }), ...extra } }] }],
});
const admin = (path: string, body: unknown) => app.request(path, { method: "POST", headers: { authorization: "Bearer t", "content-type": "application/json" }, body: JSON.stringify(body) });

before(async () => {
  tenant = (await owner().query("INSERT INTO tenants (name) VALUES ($1) RETURNING id", [`${tag} Page`])).rows[0].id;
  bot = (await owner().query("INSERT INTO bots (tenant_id, public_key, name) VALUES ($1,$2,'Quán Test') RETURNING id", [tenant, `${tag}-page`])).rows[0].id;
  const content = { vi: "Phở bò 65.000đ một tô." };
  await owner().query("INSERT INTO facts (tenant_id, bot_id, slug, status, keys, content, source, search_text) VALUES ($1,$2,'gia-pho','published',$3,$4,$5,$6)",
    [tenant, bot, ["giá phở", "phở bao nhiêu"], content, { vi: "Thực đơn" }, searchText(["giá phở", "phở bao nhiêu"], content)]);
  const r = await admin(`/admin/${tenant}/bots/${bot}/messenger`, { pageId: PAGE });
  assert.deepEqual(await r.json(), { ok: true, tokenConfigured: true });
});
after(async () => {
  await owner().query("DELETE FROM tenants WHERE name LIKE $1", [`${tag} %`]);
  await closeAll();
});

test("signature: HMAC-SHA256 of the raw body with the app secret", () => {
  const raw = '{"a":"\\u00e4"}';
  assert.ok(verifySignature(raw, sign(raw), "test-app-secret"));
  assert.ok(!verifySignature(raw, sign(raw, "other"), "test-app-secret"));
  assert.ok(!verifySignature(raw, undefined, "test-app-secret"));
  assert.ok(!verifySignature(raw, sign(raw), ""), "no secret configured → reject");
});

test("webhook verification handshake", async () => {
  const ok = await app.request("/webhooks/messenger?hub.mode=subscribe&hub.verify_token=test-verify&hub.challenge=1158201444");
  assert.equal(await ok.text(), "1158201444");
  assert.equal((await app.request("/webhooks/messenger?hub.mode=subscribe&hub.verify_token=wrong&hub.challenge=1")).status, 403);
});

test("unsigned or wrongly signed events are rejected and not processed", async () => {
  const before = sent.length;
  assert.equal((await hook(incoming("p0", "giá phở"), "sha256=00")).status, 401);
  assert.equal(sent.length, before);
});

test("customer question → answered from data, sent as RESPONSE with our metadata", async () => {
  const r = await hook(incoming("psid-1", "phở bao nhiêu tiền"));
  assert.equal(r.status, 200);
  const last = sent.at(-1)!;
  assert.match(last.url, /^https:\/\/graph\.facebook\.com\/v27\.0\/me\/messages\?access_token=test-page-token$/);
  assert.equal(last.body.recipient.id, "psid-1");
  assert.equal(last.body.messaging_type, "RESPONSE");
  assert.equal(last.body.tag, undefined);
  assert.equal(last.body.message.metadata, "bizforge");
  assert.match(last.body.message.text, /65\.000đ/);
  const d = await withTenant(tenant, async (c) => (await c.query("SELECT delivery FROM messages WHERE role = 'ai' ORDER BY id DESC LIMIT 1")).rows[0].delivery);
  assert.equal(d, "sent");
});

test("the same event delivered twice is processed once", async () => {
  const raw = incoming("psid-2", "giá phở");
  await hook(raw); await hook(raw);
  const count = await withTenant(tenant, async (c) => (await c.query("SELECT count(*)::int n FROM messages m JOIN conversations v ON v.id = m.conversation_id WHERE v.external_user = 'psid-2' AND m.role = 'customer'")).rows[0].n);
  assert.equal(count, 1);
});

test("missing data → handoff message sent, conversation flagged for staff", async () => {
  await hook(incoming("psid-3", "quán có chỗ đậu ô tô không"));
  assert.match(sent.at(-1)!.body.message.text, /nhân viên|không đoán/);
  const v = await withTenant(tenant, async (c) => (await c.query("SELECT needs_staff FROM conversations WHERE external_user = 'psid-3'")).rows[0]);
  assert.equal(v.needs_staff, true);
});

test("photo without text → staff flagged, person told a staff member will look", async () => {
  await hook(incoming("psid-4", null));
  assert.equal(sent.at(-1)!.body.recipient.id, "psid-4");
  const v = await withTenant(tenant, async (c) => (await c.query("SELECT needs_staff FROM conversations WHERE external_user = 'psid-4'")).rows[0]);
  assert.equal(v.needs_staff, true);
});

test("echo of our own send is ignored; a reply typed in the Page inbox pauses the bot", async () => {
  await hook(incoming("psid-5", "giá phở"));
  const echo = (text: string, metadata?: string) => JSON.stringify({ object: "page", entry: [{ id: PAGE, messaging: [{ sender: { id: PAGE }, recipient: { id: "psid-5" }, timestamp: Date.now(),
    message: { is_echo: true, mid: `mid.${tag}.echo.${++n}`, text, ...(metadata ? { metadata } : {}) } }] }] });
  await hook(echo("Phở bò 65.000đ một tô.", "bizforge"));
  let st = await withTenant(tenant, async (c) => (await c.query("SELECT state FROM conversations WHERE external_user = 'psid-5'")).rows[0].state);
  assert.equal(st, "ai");
  await hook(echo("Chị ơi hôm nay quán nghỉ sớm nhé"));
  st = await withTenant(tenant, async (c) => (await c.query("SELECT state FROM conversations WHERE external_user = 'psid-5'")).rows[0].state);
  assert.equal(st, "human");
  const before = sent.length;
  await hook(incoming("psid-5", "giá phở"));
  assert.equal(sent.length, before, "bot must not talk over a person");
});

test("staff reply from BizForge admin: RESPONSE within 24 h, Human Agent tag up to 7 days, blocked after", async () => {
  await hook(incoming("psid-6", "giá phở"));
  const conv = await withTenant(tenant, async (c) => (await c.query("SELECT id FROM conversations WHERE external_user = 'psid-6'")).rows[0].id);
  let r = await (await admin(`/admin/${tenant}/conversations/${conv}/reply`, { text: "Dạ quán mở tới 22h ạ." })).json();
  assert.deepEqual(r, { ok: true, delivery: "sent" });
  assert.equal(sent.at(-1)!.body.messaging_type, "RESPONSE");

  await owner().query("UPDATE conversations SET last_customer_at = now() - interval '3 days' WHERE id = $1", [conv]);
  r = await (await admin(`/admin/${tenant}/conversations/${conv}/reply`, { text: "Quán có món mới ạ." })).json();
  assert.equal(r.delivery, "sent");
  assert.equal(sent.at(-1)!.body.tag, "HUMAN_AGENT");

  await owner().query("UPDATE conversations SET last_customer_at = now() - interval '8 days' WHERE id = $1", [conv]);
  const before = sent.length;
  r = await (await admin(`/admin/${tenant}/conversations/${conv}/reply`, { text: "Còn đó không ạ?" })).json();
  assert.deepEqual(r, { ok: false, delivery: "blocked:outside-7-day-window" });
  assert.equal(sent.length, before, "nothing is sent outside the window");
});

test("Graph API error is recorded, not hidden", async () => {
  graphStatus = 500;
  await hook(incoming("psid-7", "giá phở"));
  graphStatus = 200;
  const d = await withTenant(tenant, async (c) => (await c.query("SELECT m.delivery FROM messages m JOIN conversations v ON v.id = m.conversation_id WHERE v.external_user = 'psid-7' AND m.role = 'ai'")).rows[0].delivery);
  assert.equal(d, "failed:http-500");
});

test("window rules and splitting", () => {
  const now = Date.now();
  assert.deepEqual(sendWindow(new Date(now - 3600e3), false, now), { ok: true, tagged: false });
  assert.deepEqual(sendWindow(new Date(now - 30 * 3600e3), false, now), { ok: false, reason: "outside-24h-window" });
  assert.deepEqual(sendWindow(null, true, now), { ok: false, reason: "no-customer-message" });
  const parts = split(`${"Câu một dài. ".repeat(200)}`, 2000);
  assert.ok(parts.length > 1 && parts.every((p) => p.length <= 2000));
});

test("a page id belongs to one bot only", async () => {
  const t2 = (await owner().query("INSERT INTO tenants (name) VALUES ($1) RETURNING id", [`${tag} Other`])).rows[0].id;
  const b2 = (await owner().query("INSERT INTO bots (tenant_id, public_key, name) VALUES ($1,$2,'Khác') RETURNING id", [t2, `${tag}-other`])).rows[0].id;
  const r = await admin(`/admin/${t2}/bots/${b2}/messenger`, { pageId: PAGE });
  assert.equal(r.status, 409);
});
