import { test, before, after } from "node:test";
import assert from "node:assert/strict";

// Admin is off without a token; this file runs in its own process, so set one before the app loads its config.
process.env.ADMIN_TOKEN = "test-admin-token";
const { config } = await import("../src/config.ts");
const { closeAll, owner } = await import("../src/db.ts");
const { createApp } = await import("../src/app.ts");
const { Gateway } = await import("../src/llm/gateway.ts");
const { MockProvider } = await import("../src/llm/mock.ts");
const { parseCsv, factsFromCsv } = await import("../src/importer.ts");

const tag = `a${Date.now()}`;
const app = createApp(new Gateway([new MockProvider("echo")]));
const auth = { authorization: `Bearer ${config.adminToken}` };
const req = (path: string, body?: unknown, headers: Record<string, string> = {}) =>
  app.request(path, body === undefined ? { headers } : { method: "POST", headers: { "content-type": "application/json", ...headers }, body: JSON.stringify(body) });
const admin = (path: string, body?: unknown) => req(path, body, auth);
let tenant = "", bot = "", key = "";

before(async () => {
  tenant = (await owner().query("INSERT INTO tenants (name) VALUES ($1) RETURNING id", [`${tag} Shop`])).rows[0].id;
  key = `${tag}-shop`;
  bot = (await owner().query("INSERT INTO bots (tenant_id, public_key, name, greeting) VALUES ($1,$2,'Shop',$3) RETURNING id", [tenant, key, { vi: "Chào anh/chị" }])).rows[0].id;
});
after(async () => {
  await owner().query("DELETE FROM tenants WHERE name LIKE $1", [`${tag} %`]);
  await closeAll();
});

test("CSV parser: quotes, commas, escaped quotes, CRLF, BOM", () => {
  assert.deepEqual(parseCsv('\uFEFFa,b\r\n"x, y","say ""hi"""\n\n'), [["a", "b"], ["x, y", 'say "hi"']]);
});

test("CSV import: bad rows are reported, nothing is half-imported", async () => {
  const bad = factsFromCsv("keys,vi\n,missing keys\nok,", bot);
  assert.deepEqual(bad.errors, ["line 2: no keys", "line 3: no answer text"]);
  const r = await admin(`/admin/${tenant}/facts/import`, { botId: bot, csv: "keys,vi\n,x" });
  assert.equal(r.status, 422);
});

test("CSV import creates drafts; nothing answers until published", async () => {
  const csv = "slug,kind,keys,vi,source\ngio-mo-cua,faq,giờ mở cửa|mấy giờ mở,Mở cửa 8:00–20:00 mỗi ngày.,Chủ shop\n,fact,bảng giá|giá áo,\"Áo thun 150.000đ, áo khoác 450.000đ.\",Bảng giá 2026";
  const r = await admin(`/admin/${tenant}/facts/import`, { botId: bot, csv });
  assert.deepEqual(await r.json(), { imported: 2, status: "draft" });
  const facts = (await (await admin(`/admin/${tenant}/facts`)).json()) as { id: string; slug: string; status: string }[];
  assert.deepEqual(facts.map((f) => [f.slug, f.status]), [["bang-gia", "draft"], ["gio-mo-cua", "draft"]]);
  const before = await (await req("/v1/chat", { bot: key, text: "mấy giờ mở cửa" })).json() as { kind: string };
  assert.equal(before.kind, "handoff");
  for (const f of facts) for (const s of ["approved", "published"]) assert.equal((await admin(`/admin/${tenant}/facts/${f.id}/status`, { status: s })).status, 200);
  const faq = await (await req("/v1/chat", { bot: key, text: "mấy giờ mở cửa" })).json() as { kind: string; text: string };
  assert.equal(faq.kind, "answer");
  assert.match(faq.text, /8:00–20:00/);
});

test("widget: bot info is public and minimal; allowed_origins is enforced", async () => {
  const info = await (await req(`/v1/bot/${key}`)).json();
  assert.deepEqual(info, { name: "Shop", greeting: { vi: "Chào anh/chị" }, demo: false });
  assert.equal((await admin(`/admin/${tenant}/bots/${bot}/origins`, { origins: ["https://shop.example.vn"] })).status, 200);
  assert.equal((await req(`/v1/bot/${key}`, undefined, { origin: "https://evil.example" })).status, 404);
  assert.equal((await req("/v1/chat", { bot: key, text: "giá áo" }, { origin: "https://evil.example" })).status, 404);
  assert.equal((await req("/v1/chat", { bot: key, text: "giá áo" }, { origin: "https://shop.example.vn" })).status, 200);
  assert.equal((await admin(`/admin/${tenant}/bots/${bot}/origins`, { origins: ["javascript:alert(1)"] })).status, 400);
  await admin(`/admin/${tenant}/bots/${bot}/origins`, { origins: [] });
  assert.equal((await req("/widget.js")).headers.get("content-type"), "text/javascript; charset=utf-8");
  assert.equal((await req("/ui/admin")).headers.get("x-robots-tag"), "noindex");
});

test("inbox: handoff is flagged, staff reply reaches the widget, release hands back to AI", async () => {
  const h = await (await req("/v1/chat", { bot: key, text: "có giao hàng ra Đà Nẵng không" })).json() as { conversationId: string; kind: string };
  assert.equal(h.kind, "handoff");
  const list = await (await admin(`/admin/${tenant}/conversations`)).json() as { id: string; needs_staff: boolean; last_reason: string }[];
  assert.equal(list[0].id, h.conversationId);
  assert.equal(list[0].needs_staff, true);
  assert.equal(list[0].last_reason, "no-data");

  assert.equal((await admin(`/admin/${tenant}/conversations/${h.conversationId}/reply`, { text: "Dạ có, phí 30.000đ ạ." })).status, 200);
  const polled = await (await req(`/v1/conversations/${h.conversationId}/messages?bot=${key}&after=0`)).json() as { messages: { id: number; text: string }[] };
  assert.deepEqual(polled.messages.map((m) => m.text), ["Dạ có, phí 30.000đ ạ."]);
  const again = await (await req(`/v1/conversations/${h.conversationId}/messages?bot=${key}&after=${polled.messages[0].id}`)).json() as { messages: unknown[] };
  assert.equal(again.messages.length, 0);

  const quiet = await (await req("/v1/chat", { bot: key, text: "giá áo", conversationId: h.conversationId })).json() as { reason: string };
  assert.equal(quiet.reason, "human-mode", "bot stays quiet while staff handle it");
  await admin(`/admin/${tenant}/conversations/${h.conversationId}/release`, {});
  const back = await (await req("/v1/chat", { bot: key, text: "giá áo", conversationId: h.conversationId })).json() as { kind: string };
  assert.equal(back.kind, "answer");
});

test("staff messages cannot be read with another bot's key", async () => {
  const h = await (await req("/v1/chat", { bot: key, text: "cho tôi gặp nhân viên" })).json() as { conversationId: string };
  await admin(`/admin/${tenant}/conversations/${h.conversationId}/reply`, { text: "bí mật" });
  const other = await (await req(`/v1/conversations/${h.conversationId}/messages?bot=demo-lang&after=0`)).json() as { messages: unknown[] };
  assert.equal(other.messages.length, 0);
});

test("usage: plan limit, billable vs FAQ, handoff reasons", async () => {
  const u = await (await admin(`/admin/${tenant}/usage`)).json() as { plan: string; limit: number; billable: number; faq: number; handoffs: { reason: string }[] };
  assert.equal(u.plan, "chat_trial");
  assert.equal(u.limit, 300);
  assert.equal(u.billable, 0, "mock answers are never billable");
  assert.ok(u.faq >= 1);
  assert.ok(u.handoffs.some((x) => x.reason === "no-data"));
});

test("admin needs the token; tenants list only via token", async () => {
  assert.equal((await req("/admin/tenants")).status, 404);
  const t = await (await admin("/admin/tenants")).json() as { id: string }[];
  assert.ok(t.some((x) => x.id === tenant));
});

test("industry templates parse cleanly, and blanks [[...]] block approval", async () => {
  const { readFileSync } = await import("node:fs");
  for (const f of ["spa", "restaurant", "shop"]) {
    const r = factsFromCsv(readFileSync(new URL(`../templates/${f}.csv`, import.meta.url), "utf8"), bot);
    assert.deepEqual(r.errors, [], f);
    assert.ok(r.facts.length >= 5, f);
  }
  const csv = readFileSync(new URL("../templates/spa.csv", import.meta.url), "utf8");
  await admin(`/admin/${tenant}/facts/import`, { botId: bot, csv });
  const facts = (await (await admin(`/admin/${tenant}/facts`)).json()) as { id: string; slug: string; status: string }[];
  const dl = facts.find((f) => f.slug === "dat-lich")!;
  const r = await admin(`/admin/${tenant}/facts/${dl.id}/status`, { status: "approved" });
  assert.equal(r.status, 409);
  assert.match(((await r.json()) as { error: string }).error, /^unfilled-template/);
});
