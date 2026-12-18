import { readFileSync, readdirSync } from "node:fs";
import pg from "pg";
import { config } from "../src/config.ts";

// Applies db/*.sql in order as the database owner, then sets the app role's password from CHAT_APP_PASSWORD.
const dir = new URL("../db/", import.meta.url);
const c = new pg.Client({ connectionString: config.ownerUrl });
await c.connect();
for (const f of readdirSync(dir).filter((f) => f.endsWith(".sql")).sort()) {
  await c.query(readFileSync(new URL(f, dir), "utf8"));
  console.log("applied", f);
}
await c.query(`ALTER ROLE chat_app PASSWORD '${config.appPassword.replace(/'/g, "''")}'`);
await c.end();
