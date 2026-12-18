import pg from "pg";
import { config } from "../src/config.ts";
import { searchText } from "../src/retrieve.ts";
// @ts-ignore plain ESM data module shared with the website demo
import { bots } from "../../website/src/content/chat-demo/bots.mjs";

/**
 * Demo tenants: one per website demo bot (fictional concept brands), so RLS is exercised with real separation.
 * All facts are published, since they mirror the concept pages. Idempotent: re-running updates in place.
 * Public keys: demo-<bot id>. {n} (live sample count) is filled from the showroom catalogue.
 */
type L = Record<string, string>;
type DemoBot = { id: string; name: string; greeting: L; facts: { id: string; keys: string[]; a: L; src: L }[] };
const { readFileSync } = await import("node:fs");
const live = JSON.parse(readFileSync(new URL("../../website/src/content/showroom.json", import.meta.url), "utf8")).samples.filter((s: { status: string }) => s.status === "live").length;
const fill = (m: L) => Object.fromEntries(Object.entries(m).map(([k, v]) => [k, v.replace(/\{n\}/g, String(live))]));

const c = new pg.Client({ connectionString: config.ownerUrl });
await c.connect();
await c.query("BEGIN");
for (const b of bots as DemoBot[]) {
  const key = `demo-${b.id}`;
  let row = (await c.query<{ id: string; tenant_id: string }>("SELECT id, tenant_id FROM bots WHERE public_key = $1", [key])).rows[0];
  if (!row) {
    const t = (await c.query<{ id: string }>("INSERT INTO tenants (name, plan) VALUES ($1, 'chat_trial') RETURNING id", [`Demo · ${b.name}`])).rows[0];
    row = (await c.query<{ id: string; tenant_id: string }>("INSERT INTO bots (tenant_id, public_key, name, greeting, is_demo) VALUES ($1,$2,$3,$4,true) RETURNING id, tenant_id", [t.id, key, b.name, b.greeting])).rows[0];
  } else await c.query("UPDATE bots SET name = $2, greeting = $3, is_demo = true WHERE id = $1", [row.id, b.name, b.greeting]);
  for (const f of b.facts) {
    const content = fill(f.a);
    await c.query(
      `INSERT INTO facts (tenant_id, bot_id, slug, kind, status, keys, content, source, search_text) VALUES ($1,$2,$3,'fact','published',$4,$5,$6,$7)
       ON CONFLICT (bot_id, slug) DO UPDATE SET keys = EXCLUDED.keys, content = EXCLUDED.content, source = EXCLUDED.source, search_text = EXCLUDED.search_text, status = 'published', updated_at = now()`,
      [row.tenant_id, row.id, f.id, f.keys, content, f.src, searchText(f.keys, content)]);
  }
  console.log(key, "→ tenant", row.tenant_id, `${b.facts.length} facts`);
}
await c.query("COMMIT");
await c.end();
