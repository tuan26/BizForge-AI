import type pg from "pg";
import { searchText } from "./retrieve.ts";

export type FactInput = { botId: string; slug: string; kind?: "fact" | "faq"; keys: string[]; content: Record<string, string>; source: Record<string, string> };

/** New or edited items always start as drafts: nothing reaches customers before someone approves and publishes it. */
export async function upsertFact(c: pg.PoolClient, tenantId: string, f: FactInput, actor: string) {
  const r = await c.query<{ id: string }>(
    `INSERT INTO facts (tenant_id, bot_id, slug, kind, keys, content, source, search_text, status)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,'draft')
     ON CONFLICT (bot_id, slug) DO UPDATE SET kind = EXCLUDED.kind, keys = EXCLUDED.keys, content = EXCLUDED.content,
       source = EXCLUDED.source, search_text = EXCLUDED.search_text, status = 'draft', updated_at = now()
     RETURNING id`,
    [tenantId, f.botId, f.slug, f.kind ?? "fact", f.keys, f.content, f.source, searchText(f.keys, f.content)]);
  await audit(c, tenantId, actor, "fact.upsert", f.slug);
  return r.rows[0].id;
}

const NEXT: Record<string, string[]> = { draft: ["approved", "archived"], approved: ["published", "draft", "archived"], published: ["archived", "draft"], archived: ["draft"] };

export async function setStatus(c: pg.PoolClient, tenantId: string, id: string, status: string, actor: string) {
  const cur = (await c.query<{ status: string }>("SELECT status FROM facts WHERE id = $1", [id])).rows[0];
  if (!cur) return { ok: false as const, error: "not-found" };
  if (!NEXT[cur.status]?.includes(status)) return { ok: false as const, error: `cannot go from ${cur.status} to ${status}` };
  // Template blanks ([[...]]) must be filled with the business's real information before anyone can approve the item.
  if (status === "approved" || status === "published") {
    const blank = (await c.query<{ n: number }>("SELECT count(*)::int n FROM facts WHERE id = $1 AND (content::text ~ '\\[\\[' OR array_to_string(keys, ' ') ~ '\\[\\[')", [id])).rows[0].n;
    if (blank) return { ok: false as const, error: "unfilled-template: replace every [[...]] first" };
  }
  await c.query("UPDATE facts SET status = $2, updated_at = now() WHERE id = $1", [id, status]);
  await audit(c, tenantId, actor, `fact.${status}`, id);
  return { ok: true as const };
}

export const audit = (c: pg.PoolClient, tenantId: string, actor: string, action: string, target: string) =>
  c.query("INSERT INTO audit_logs (tenant_id, actor, action, target) VALUES ($1,$2,$3,$4)", [tenantId, actor, action, target]);
