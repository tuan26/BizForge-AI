import type pg from "pg";
import { config, monthlyReplies } from "./config.ts";
import { withTenant, type BotRef } from "./db.ts";
import { retrieve, faqHit, type Fact } from "./retrieve.ts";
import { normalize, has, lists, texts, numbersIn, type Locale } from "./text.ts";
import type { Gateway } from "./llm/gateway.ts";
import type { Turn } from "./llm/types.ts";

export type Kind = "answer" | "handoff" | "refuse" | "greeting" | "smalltalk" | "empty";
/** Same shape as the website's ChatReply, plus the conversation id. */
export type ChatResult = { conversationId: string; kind: Kind; text: string; sources: string[]; reason?: string };

const LIMIT = {
  rate: { vi: "Anh/chị nhắn hơi nhanh, chờ em một chút rồi gửi lại nhé.", en: "That's a lot of messages at once. Please wait a moment and try again.", ja: "メッセージが続いています。少し待ってから再度お送りください。" },
};

type Bot = { id: string; name: string; greeting: Partial<Record<Locale, string>> };
type Ctx = { c: pg.PoolClient; ref: BotRef; bot: Bot; conv: string; locale: Locale; text: string };

/**
 * One customer message in, one reply out. Order: cheap rules first, the model last (specs/011-chat-core T3):
 * empty → injection → asks for a person → sensitive topic not covered → greeting/thanks → retrieval → FAQ (no model)
 * → no evidence → monthly quota → model → verification. Anything that fails a check is handed to staff, never guessed.
 */
export async function answer(gw: Gateway, ref: BotRef, input: { text: string; locale: Locale; conversationId?: string; externalId?: string }): Promise<ChatResult> {
  const text = input.text.trim().slice(0, config.maxMessageChars);
  return withTenant(ref.tenant_id, async (c) => {
    const bot = (await c.query<Bot>("SELECT id, name, greeting FROM bots WHERE id = $1", [ref.bot_id])).rows[0];
    if (!bot) throw new Error("bot not visible in tenant");
    const conv = await conversation(c, ref, input.conversationId);
    const x: Ctx = { c, ref, bot, conv: conv.id, locale: input.locale, text };
    if (!text) return reply(x, "empty", texts.empty[x.locale](), [], undefined, false);
    await c.query("INSERT INTO messages (tenant_id, conversation_id, role, text, external_id) VALUES ($1, $2, 'customer', $3, $4)", [ref.tenant_id, conv.id, text, input.externalId ?? null]);
    await c.query("UPDATE conversations SET last_message_at = now() WHERE id = $1", [conv.id]);

    // A staff member has taken over: the bot stays quiet.
    if (conv.state === "human") return { conversationId: conv.id, kind: "handoff", text: "", sources: [], reason: "human-mode" };
    const recent = (await c.query<{ n: string }>("SELECT count(*) n FROM messages WHERE conversation_id = $1 AND role = 'customer' AND created_at > now() - interval '1 minute'", [conv.id])).rows[0];
    if (Number(recent.n) > config.perMinute) return reply(x, "refuse", LIMIT.rate[x.locale], [], "rate-limit", false);

    const n = normalize(text);
    if (lists.INJECT.some((k) => has(n, k))) return reply(x, "refuse", texts.refuse[x.locale](bot.name), [], "injection");
    if (lists.HUMAN.some((k) => has(n, k))) return handoff(x, "asked-for-person", texts.human[x.locale]());
    const keys = (await c.query<{ k: string }>("SELECT unnest(keys) k FROM facts WHERE bot_id = $1 AND status = 'published'", [bot.id])).rows.map((r) => normalize(r.k).trim());
    for (const [topic, terms] of Object.entries(lists.SENSITIVE)) {
      if (terms.some((t) => has(n, t) && !keys.includes(normalize(t.replace(/\*$/, "")).trim()))) return handoff(x, topic);
    }
    const words = n.trim().split(" ");
    if (lists.GREET.some((k) => has(n, k)) && words.every((w) => lists.STOP.has(w) || lists.GREET.some((g) => normalize(g).trim() === w) || ["xin", "chao"].includes(w)))
      return reply(x, "greeting", bot.greeting[x.locale] ?? bot.greeting.vi ?? "", [], undefined, false);
    if (lists.THANKS.some((k) => has(n, k)) && words.length <= 6) return reply(x, "smalltalk", texts.thanks[x.locale](), [], undefined, false);

    const facts = await retrieve(c, bot.id, text, config.retrieveK);
    const faq = faqHit(facts, text, has);
    if (faq) {
      // FAQ written by the business: answered verbatim, no model call, never billed.
      await c.query("INSERT INTO usage_events (tenant_id, bot_id, conversation_id, provider, billable, outcome) VALUES ($1,$2,$3,'none',false,'faq')", [ref.tenant_id, bot.id, conv.id]);
      return reply(x, "answer", pick(faq.content, x.locale), [pick(faq.source, x.locale)], "faq", false, [faq.id]);
    }
    const evidence = facts.filter((f) => f.kind === "fact");
    if (!evidence.length) return handoff(x, "no-data");

    const used = (await c.query<{ n: string }>("SELECT count(*) n FROM usage_events WHERE billable AND created_at >= date_trunc('month', now())")).rows[0];
    if (Number(used.n) >= (monthlyReplies[ref.plan] ?? 0)) return handoff(x, "quota");

    const history = (await c.query<Turn>("SELECT CASE role WHEN 'customer' THEN 'customer' ELSE 'ai' END AS role, text FROM messages WHERE conversation_id = $1 AND text <> '' ORDER BY id DESC LIMIT 7 OFFSET 1", [conv.id])).rows.reverse();
    const { out, errors } = await gw.generate({
      botName: bot.name, locale: x.locale, question: text, history,
      evidence: evidence.map((f) => ({ id: f.id, text: pick(f.content, x.locale), source: pick(f.source, x.locale) })),
    });
    const usage = (outcome: string) => c.query(
      "INSERT INTO usage_events (tenant_id, bot_id, conversation_id, provider, model, tokens_in, tokens_out, billable, outcome) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)",
      [ref.tenant_id, bot.id, conv.id, out?.provider ?? "none", out?.model ?? null, out?.tokensIn ?? 0, out?.tokensOut ?? 0, !!out && out.provider !== "mock", outcome]);
    if (!out) { await usage("error"); return handoff(x, `model-error:${errors.join(" | ").slice(0, 200)}`); }
    if (out.status === "insufficient") { await usage("handoff"); return handoff(x, "model-insufficient"); }
    const problem = verify(out.answer, out.cited, evidence, text);
    if (problem) { await usage("blocked"); return handoff(x, `blocked:${problem}`); }
    await usage("answer");
    const cited = evidence.filter((f) => out.cited.includes(f.id));
    return reply(x, "answer", out.answer, [...new Set(cited.map((f) => pick(f.source, x.locale)))], undefined, false, cited.map((f) => f.id));
  });
}

/**
 * The model's answer is accepted only if it cites retrieved items and every number in it (prices, durations, times,
 * percentages) appears in the cited items or in the customer's own message. Returns the reason for rejection, or null.
 */
export function verify(answerText: string, cited: string[], evidence: Fact[], question: string): string | null {
  if (!answerText.trim()) return "empty";
  const ids = new Set(evidence.map((f) => f.id));
  if (!cited.length) return "no-citation";
  const bad = cited.filter((id) => !ids.has(id));
  if (bad.length) return "unknown-citation";
  const allowed = new Set([...numbersIn(question), ...evidence.filter((f) => cited.includes(f.id)).flatMap((f) => Object.values(f.content).flatMap(numbersIn))]);
  const invented = numbersIn(answerText).filter((v) => !allowed.has(v));
  return invented.length ? `number-not-in-evidence:${invented.join(",")}` : null;
}

const pick = (m: Partial<Record<Locale, string>>, l: Locale) => m[l] ?? m.vi ?? Object.values(m)[0] ?? "";

async function conversation(c: pg.PoolClient, ref: BotRef, id?: string) {
  if (id && /^[0-9a-f-]{36}$/i.test(id)) {
    // RLS hides other tenants' conversations, so a foreign id simply is not found and a new one starts.
    const r = await c.query<{ id: string; state: string }>("SELECT id, state FROM conversations WHERE id = $1 AND bot_id = $2", [id, ref.bot_id]);
    if (r.rows[0]) return r.rows[0];
  }
  return (await c.query<{ id: string; state: string }>("INSERT INTO conversations (tenant_id, bot_id) VALUES ($1, $2) RETURNING id, state", [ref.tenant_id, ref.bot_id])).rows[0];
}

async function reply(x: Ctx, kind: Kind, text: string, sources: string[], reason?: string, _billable = false, factIds: string[] = []): Promise<ChatResult> {
  if (text) await x.c.query("INSERT INTO messages (tenant_id, conversation_id, role, kind, text, citations, reason) VALUES ($1,$2,'ai',$3,$4,$5,$6)",
    [x.ref.tenant_id, x.conv, kind, text, JSON.stringify(factIds.map((id, i) => ({ id, label: sources[i] ?? sources[0] }))), reason ?? null]);
  return { conversationId: x.conv, kind, text, sources, ...(reason ? { reason } : {}) };
}

/** Flags the conversation for staff. "asked-for-person" also pauses the bot for the rest of the conversation. */
async function handoff(x: Ctx, reason: string, text = texts.handoff[x.locale](x.bot.name)): Promise<ChatResult> {
  // Every handoff shows up first in the staff inbox; asking for a person also pauses the bot.
  await x.c.query(`UPDATE conversations SET needs_staff = true${reason === "asked-for-person" ? ", state = 'human'" : ""} WHERE id = $1`, [x.conv]);
  return reply(x, "handoff", text, [], reason);
}
