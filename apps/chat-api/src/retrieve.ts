import type pg from "pg";
import { normalize, has, lists, type Locale } from "./text.ts";

export type Fact = { id: string; slug: string; kind: "fact" | "faq"; keys: string[]; content: Record<Locale, string>; source: Record<Locale, string>; score: number };

/** Text stored in facts.search_text: keys + content in every language, normalized like customer messages. */
export const searchText = (keys: string[], content: Record<string, string>) => normalize([...keys, ...Object.values(content)].join(" ")).trim();

/** Query terms: normalized words minus stop words (Japanese kept whole for trigram matching). */
export function terms(message: string): string[] {
  return normalize(message).trim().split(" ")
    // Japanese has no spaces: keep katakana/kanji runs of 2+ ("ホットストーンの料金は" → ホットストーン, 料金).
    .flatMap((w) => (/[\u3040-\u30ff\u3400-\u9fff]/.test(w) ? (w.match(/[\u30a0-\u30ff\u3400-\u9fff]{2,}/g) ?? []) : [w]))
    .filter((w) => w && !lists.STOP.has(w));
}

/**
 * Hybrid search over published facts of one bot, three ranked lists merged with Reciprocal Rank Fusion (k = 60):
 * full-text ('simple' config on text without diacritics, OR of terms), per-word strict trigram similarity for Latin words of 4+ letters (typos; short words are too noisy) and substring hits for Japanese words,
 * and key phrases the business wrote for the item found in the message (longest phrases weigh most).
 * Runs inside withTenant, so RLS already limits rows to the tenant.
 */
export async function retrieve(c: pg.PoolClient, botId: string, message: string, k = 5): Promise<Fact[]> {
  const t = terms(message);
  if (!t.length) return [];
  const tsq = t.map((w) => w.replace(/[^a-z0-9\u3040-\u30ff\u3400-\u9fff]/g, "")).filter(Boolean).join(" | ");
  const { rows } = await c.query<Fact & { rrf: number }>(
    `WITH base AS (
       SELECT id, slug, kind, keys, content, source, tsv, search_text FROM facts WHERE bot_id = $1 AND status = 'published'
     ), fts AS (
       SELECT id, row_number() OVER (ORDER BY ts_rank(tsv, q) DESC) r FROM base, to_tsquery('simple', $2) q WHERE $2 <> '' AND tsv @@ q
     ), tri AS (
       SELECT id, row_number() OVER (ORDER BY sim DESC) r FROM (
         SELECT id, (SELECT max(CASE WHEN w ~ '[\u3040-\u30ff\u3400-\u9fff]' THEN (strpos(search_text, w) > 0)::int
                                     ELSE strict_word_similarity(w, search_text) END)
                     FROM unnest($3::text[]) w WHERE length(w) >= 4 OR w ~ '[\u3040-\u30ff\u3400-\u9fff]') AS sim FROM base) s
       WHERE sim > 0.6
     )
     SELECT b.id, b.slug, b.kind, b.keys, b.content, b.source,
            coalesce(1.0 / (60 + fts.r), 0) + coalesce(1.0 / (60 + tri.r), 0) AS score
     FROM base b LEFT JOIN fts ON fts.id = b.id LEFT JOIN tri ON tri.id = b.id
     WHERE fts.id IS NOT NULL OR tri.id IS NOT NULL
     ORDER BY score DESC LIMIT $4`,
    [botId, tsq, t, k * 3],
  );
  const text = normalize(message);
  const keyScore = (f: Fact) => f.keys.filter((key) => has(text, key)).reduce((a, key) => a + (/[\u3040-\u9fff]/.test(key) ? 2 : normalize(key).trim().split(" ").filter((w) => !lists.STOP.has(w)).length), 0); // stop-word-only keys ("bao nhieu tien") are generic intents
  const byKey = rows.map((f) => ({ f, s: keyScore(f) })).filter((x) => x.s > 0).sort((a, b) => b.s - a.s);
  for (const [i, x] of byKey.entries()) x.f.score = Number(x.f.score) + 1 / (60 + i + 1);
  return rows.sort((a, b) => Number(b.score) - Number(a.score)).slice(0, k);
}

/** An FAQ answers alone only when one of its key phrases is in the message (exact intent, no model needed). */
export function faqHit(facts: Fact[], message: string, has: (t: string, k: string) => boolean): Fact | null {
  const text = normalize(message);
  return facts.find((f) => f.kind === "faq" && f.keys.some((key) => has(text, key))) ?? null;
}
