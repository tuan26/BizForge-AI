import { readFileSync, readdirSync } from "node:fs";
import pg from "pg";
import { config } from "../src/config.ts";

// Applies new db/*.sql files in order (each once, recorded in schema_migrations) as the database owner,
// then sets the app role's password from CHAT_APP_PASSWORD.
const dir = new URL("../db/", import.meta.url);
const c = new pg.Client({ connectionString: config.ownerUrl });
await c.connect();
await c.query("CREATE TABLE IF NOT EXISTS schema_migrations (file text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())");
const done = new Set((await c.query<{ file: string }>("SELECT file FROM schema_migrations")).rows.map((r) => r.file));
for (const f of readdirSync(dir).filter((f) => f.endsWith(".sql")).sort()) {
  if (done.has(f)) continue;
  await c.query("BEGIN");
  await c.query(readFileSync(new URL(f, dir), "utf8"));
  await c.query("INSERT INTO schema_migrations (file) VALUES ($1)", [f]);
  await c.query("COMMIT");
  console.log("applied", f);
}
await c.query(`ALTER ROLE chat_app PASSWORD '${config.appPassword.replace(/'/g, "''")}'`);
await c.end();
