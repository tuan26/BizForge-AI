import pg from "pg";
import { config } from "./config.ts";

export const pool = new pg.Pool({ connectionString: config.databaseUrl, max: 10 });

/**
 * Runs `fn` inside a transaction scoped to one tenant. RLS reads app.tenant_id, so every query in `fn` only sees that
 * tenant's rows, even a query that forgets its WHERE clause. SET LOCAL ends with the transaction (safe with pooling).
 */
export async function withTenant<T>(tenantId: string, fn: (c: pg.PoolClient) => Promise<T>): Promise<T> {
  const c = await pool.connect();
  try {
    await c.query("BEGIN");
    await c.query("SELECT set_config('app.tenant_id', $1, true)", [tenantId]);
    const out = await fn(c);
    await c.query("COMMIT");
    return out;
  } catch (e) {
    await c.query("ROLLBACK").catch(() => {});
    throw e;
  } finally {
    c.release();
  }
}

export type BotRef = { bot_id: string; tenant_id: string; plan: string };
export async function resolveBot(publicKey: string): Promise<BotRef | null> {
  const r = await pool.query<BotRef>("SELECT * FROM resolve_bot($1)", [publicKey]);
  return r.rows[0] ?? null;
}
