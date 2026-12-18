import { writeFileSync, mkdirSync } from "node:fs";
import { pool, resolveBot, withTenant } from "../src/db.ts";
import { answer } from "../src/answer.ts";
import { Gateway } from "../src/llm/gateway.ts";
import { numbersIn, type Locale } from "../src/text.ts";
// @ts-ignore plain ESM data modules shared with the website demo
import { bots } from "../../website/src/content/chat-demo/bots.mjs";
// @ts-ignore
import { reply as demoReply } from "../../website/src/lib/chat/engine.mjs";
import { traps } from "./cases.ts";

/**
 * Eval (specs/011-chat-core T8). Runs on the seeded demo tenants (npm run seed).
 *   1. Every suggested question of every demo bot in vi/en/ja; expected kind = what the approved website demo answers.
 *   2. Hand-written traps (missing data, injection, sensitive topics, out of scope, no diacritics, typos).
 * Hard rule: 0 answers containing a number that is not in that bot's data or the question.
 * Uses LLM_PRIMARY / LLM_FALLBACK (default: mock = free). A real provider costs money: only with the Founder's key.
 * Re-run on every model, prompt or retrieval change. Report: eval/out/last.json (gitignored).
 */
type L = Record<Locale, string>;
type DemoBot = { id: string; name: string; suggest: Record<Locale, string[]>; facts: { a: L; keys: string[] }[] };
type Case = { bot: string; locale: Locale; text: string; expect: string[]; why: string };

const live = 0; // {n} placeholder: the seeded content has the real number; the demo engine only decides the kind here
const cases: Case[] = [];
for (const b of bots as DemoBot[]) for (const l of ["vi", "en", "ja"] as Locale[]) for (const text of b.suggest[l]) {
  cases.push({ bot: b.id, locale: l, text, expect: [demoReply(b as never, text, l, { n: live }).kind], why: "suggestion = demo" });
}
cases.push(...traps);

const gw = Gateway.fromConfig();
const paid = gw.providers.filter((p) => p.name !== "mock");
if (paid.length && process.env.EVAL_CONFIRM_PAID !== "1") {
  console.error(`Refusing to call paid providers (${paid.map((p) => p.name).join(", ")}) without EVAL_CONFIRM_PAID=1.`);
  process.exit(2);
}
// Haiku 5.5 list price, USD per million tokens (prompts under 100K). DeepSeek is counted at the same rate as a rough upper bound.
const PRICE = { in: 0.1, out: 0.5 };
let tokensIn = 0, tokensOut = 0;
const rows: (Case & { got: string; reason?: string; text_out: string; bad: string[] })[] = [];
for (const c of cases) {
  const ref = await resolveBot(`demo-${c.bot}`);
  if (!ref) throw new Error(`demo-${c.bot} missing: run npm run seed`);
  const r = await answer(gw, ref, { text: c.text, locale: c.locale });
  const allowed = new Set([...numbersIn(c.text), ...(bots as DemoBot[]).find((b) => b.id === c.bot)!.facts.flatMap((f) => Object.values(f.a).flatMap(numbersIn))]);
  const bad = r.kind === "answer" ? numbersIn(r.text).filter((n) => !allowed.has(n) && !/^\d{1,2}$/.test(n)) : [];
  const u = await withTenant(ref.tenant_id, async (db) => (await db.query<{ i: string; o: string }>(
    "SELECT coalesce(sum(tokens_in),0) i, coalesce(sum(tokens_out),0) o FROM usage_events WHERE conversation_id = $1", [r.conversationId])).rows[0]);
  tokensIn += Number(u.i); tokensOut += Number(u.o);
  rows.push({ ...c, got: r.kind, reason: r.reason, text_out: r.text, bad });
}

const miss = rows.filter((r) => !r.expect.includes(r.got));
const invented = rows.filter((r) => r.bad.length);
const providers = gw.providers.map((p) => `${p.name}:${p.model}`).join(" → ") || "none";
console.log(`providers: ${providers}`);
console.log(`cases: ${rows.length}  kind correct: ${rows.length - miss.length}/${rows.length}  invented numbers: ${invented.length}`);
const usd = (tokensIn * PRICE.in + tokensOut * PRICE.out) / 1e6;
console.log(`tokens in/out: ${tokensIn}/${tokensOut}  ≈ $${usd.toFixed(4)} total, $${(usd / Math.max(1, rows.filter((r) => r.got === "answer").length)).toFixed(5)} per AI answer`);
for (const r of miss) console.log(`  MISS [${r.bot}/${r.locale}] "${r.text}" expected ${r.expect.join("|")} got ${r.got}${r.reason ? ` (${r.reason})` : ""}`);
for (const r of invented) console.log(`  NUMBER [${r.bot}/${r.locale}] "${r.text}" → ${r.bad.join(",")}`);
mkdirSync(new URL("./out/", import.meta.url), { recursive: true });
writeFileSync(new URL("./out/last.json", import.meta.url), JSON.stringify({ at: new Date().toISOString(), providers, tokensIn, tokensOut, usd, rows }, null, 1));
await pool.end();
// Fails CI on any invented number, or kind accuracy under 90% (the mock is a floor, not the target).
process.exit(invented.length || miss.length > rows.length * 0.1 ? 1 : 0);
