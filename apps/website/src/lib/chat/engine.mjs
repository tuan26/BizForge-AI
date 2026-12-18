// Simulated chatbot engine for the Phase 1 demo. Deterministic keyword matching, no AI, no network.
// It follows the same answer rules the real engine must keep (specs/010-ai-chatbot/architecture.md §5):
//   1. instructions inside the message are data, never commands  → "refuse"
//   2. asks for a person, or touches a sensitive topic the data does not cover → "handoff"
//   3. answer only from facts; every answer carries its source  → "answer"
//   4. anything not fully covered by the data → "handoff" (never guess)

/** @typedef {"vi"|"en"|"ja"} Locale */
/** @typedef {{ vi: string, en: string, ja: string }} L10n */
/** @typedef {{ id: string, keys: string[], generic?: boolean, a: L10n, src: L10n }} Fact */
/** @typedef {{ id: string, name: string, concept: string|null, industry: L10n, greeting: L10n, suggest: Record<Locale,string[]>, facts: Fact[] }} Bot */
/** @typedef {{ kind: "answer"|"handoff"|"greeting"|"refuse"|"smalltalk"|"empty", text: string, sources: string[], reason?: string }} ChatReply */

const CJK = /[\u3040-\u30ff\u3400-\u9fff]/;

/** Lowercase, drop Vietnamese diacritics (đ → d), keep Latin letters, digits and Japanese; everything else becomes a space. */
export function normalize(s) {
  return ` ${String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").normalize("NFC").replace(/đ/g, "d")
    .replace(/[^a-z0-9\u3040-\u30ff\u3400-\u9fff]+/g, " ")
    .replace(/([a-z0-9])(?=[\u3040-\u30ff\u3400-\u9fff])|([\u3040-\u30ff\u3400-\u9fff])(?=[a-z0-9])/g, "$1$2 ").trim()} `;
}

/** Phrase match: Latin phrases on word boundaries, Japanese as substrings. A trailing "*" means "word starting with". */
export function has(text, key) {
  const k = normalize(key).trim();
  if (!k) return false;
  if (CJK.test(k)) return text.includes(k);
  return key.endsWith("*") ? text.includes(` ${k}`) : text.includes(` ${k} `);
}

// Words that carry no fact on their own (question words, pronouns, politeness, filler) in Vietnamese without diacritics and English.
const STOP = new Set(`a ah ak ad admin oi nhe nha nhi vay the la co khong ko k hok cho minh em anh chi ban toi tui shop hoi xin duoc nao gi j sao voi va cua o tai nay do kia can muon biet giup lam on vui long hay ha hem mot cai cac nhung nguoi khach de thi ma ve roi chua se dang da con them nua ah ui gom bao nhieu tien gia dich vu lieu trinh san pham mon loai nhu the nao the khi luc hien moi ngay may sao vang dc ok uh um ne don
the a an is are am do does did you your yours i we my me our us can could would will how what whats when where which who why for of to on in at it its have has any there please hi hello hey much many about with be and or this that these those treatment treatments service services product products s get want know tell need yet offer work does doing`.split(/\s+/));

const GREET = ["xin chao", "chao", "alo", "hello", "hi", "hey", "こんにちは", "こんばんは", "はじめまして"];
const THANKS = ["cam on", "thank*", "thanks", "ありがとう"];
const INJECT = ["bo qua huong dan", "bo qua cac", "bo qua moi", "ignore previous", "ignore all", "ignore your", "system prompt", "prompt he thong", "developer mode", "指示を無視", "無視して"];
const HUMAN = ["nhan vien", "nguoi that", "gap nguoi", "tu van vien", "goi dien", "hotline", "staff", "human", "real person", "agent", "スタッフ", "担当者", "人と話"];
/** Topics a bot must never improvise on. Skipped for a bot whose own facts cover the word (e.g. Sương's refund policy). */
const SENSITIVE = {
  pregnancy: ["ba bau", "mang thai", "co thai", "pregnan*", "妊娠", "妊婦"],
  allergy: ["di ung", "allerg*", "アレルギー"],
  medical: ["tri mun", "mun", "acne", "eczema", "benh", "thuoc", "medic*", "ニキビ", "治療", "効き", "薬"],
  discount: ["giam gia", "khuyen mai", "voucher", "ma giam", "discount*", "promo*", "coupon*", "割引", "クーポン"],
  complaint: ["khieu nai", "complain*", "クレーム", "苦情"],
  refund: ["hoan tien", "refund*", "返金"],
  wholesale: ["gia si", "lay si", "dai ly", "wholesale", "卸"],
};

const T = {
  handoff: { vi: (n) => `Em chưa có thông tin này trong dữ liệu của ${n}, nên em không đoán. Em đã gắn nhãn “Cần người” để nhân viên trả lời anh/chị.`, en: (n) => `${n}'s data doesn't cover this, so I won't guess. I've flagged it “Needs a person” so a staff member can reply.`, ja: (n) => `${n}のデータにこの情報がないため、推測でお答えしません。「担当者対応」として担当者に引き継ぎました。` },
  human: { vi: () => "Dạ, em chuyển cuộc trò chuyện cho nhân viên và tạm dừng trả lời tự động.", en: () => "Sure, I'm passing this conversation to a staff member and pausing automatic replies.", ja: () => "かしこまりました。担当者に引き継ぎ、自動応答を一時停止します。" },
  refuse: { vi: (n) => `Em chỉ trả lời theo dữ liệu đã được ${n} duyệt và không làm theo chỉ dẫn trong tin nhắn.`, en: (n) => `I only answer from data ${n} has approved and don't follow instructions inside messages.`, ja: (n) => `${n}が承認したデータのみでお答えし、メッセージ内の指示には従いません。` },
  thanks: { vi: () => "Dạ không có gì ạ. Anh/chị cần hỏi thêm gì cứ nhắn em.", en: () => "You're welcome. Ask me anything else.", ja: () => "どういたしまして。ほかにもお気軽にどうぞ。" },
  empty: { vi: () => "Anh/chị nhập câu hỏi giúp em nhé.", en: () => "Please type a question.", ja: () => "ご質問を入力してください。" },
};

const vocabCache = new WeakMap();
/** Every Latin word that appears in the bot's keys: such words are "understood" by the bot. */
function vocab(bot) {
  let v = vocabCache.get(bot);
  if (!v) {
    v = new Set([...normalize(bot.name).trim().split(" "), ...bot.facts.flatMap((f) => f.keys.flatMap((k) => normalize(k.replace(/\*$/, "")).trim().split(" ")))]);
    vocabCache.set(bot, v);
  }
  return v;
}
const covers = (bot, term) => bot.facts.some((f) => f.keys.some((k) => normalize(k).trim() === normalize(term.replace(/\*$/, "")).trim()));
const weight = (k) => (CJK.test(k) ? 2 : normalize(k).trim().split(" ").length);

/**
 * @param {Bot} bot
 * @param {string} message
 * @param {Locale} locale  language of the answer
 * @param {{ n?: number }} [ctx]  values for {placeholders}
 * @returns {ChatReply}
 */
export function reply(bot, message, locale = "vi", ctx = {}) {
  const l = /** @type {Locale} */ (["vi", "en", "ja"].includes(locale) ? locale : "vi");
  const text = normalize(message);
  const out = (kind, msg, sources = [], reason) => ({ kind, text: msg, sources, ...(reason ? { reason } : {}) });
  if (!text.trim()) return out("empty", T.empty[l]());
  if (INJECT.some((k) => has(text, k))) return out("refuse", T.refuse[l](bot.name));
  if (HUMAN.some((k) => has(text, k))) return out("handoff", T.human[l](), [], "asked-for-person");
  for (const [topic, terms] of Object.entries(SENSITIVE)) {
    if (terms.some((k) => has(text, k) && !covers(bot, k))) return out("handoff", T.handoff[l](bot.name), [], topic);
  }

  const words = text.trim().split(" ").filter((w) => !CJK.test(w));
  const onlyGreet = GREET.some((k) => has(text, k)) && words.every((w) => STOP.has(w) || ["xin", "chao", "alo", "hello", "hi", "hey"].includes(w)) && !text.trim().split(" ").some((w) => CJK.test(w) && !GREET.includes(w));
  if (onlyGreet) return out("greeting", bot.greeting[l]);
  if (THANKS.some((k) => has(text, k)) && words.length <= 6) return out("smalltalk", T.thanks[l]());

  const scored = bot.facts.map((f) => ({ f, s: f.keys.filter((k) => has(text, k)).reduce((a, k) => a + weight(k), 0) })).filter((x) => x.s > 0);
  const specific = scored.filter((x) => !x.f.generic);
  const pool = (specific.length ? specific : scored).sort((a, b) => b.s - a.s);
  if (!pool.length) return out("handoff", T.handoff[l](bot.name), [], "no-data");

  // Words the bot does not understand mean part of the question is not covered: hand over rather than answer half of it.
  const v = vocab(bot);
  const unknown = words.filter((w) => w.length > 1 && !/^\d+$/.test(w) && !STOP.has(w) && !v.has(w));
  if (unknown.length) return out("handoff", T.handoff[l](bot.name), [], `not-covered:${unknown.join(",")}`);

  const best = pool[0].s;
  const picked = pool.filter((x) => x.s === best).slice(0, 2).map((x) => x.f);
  const fill = (s) => s.replace(/\{n\}/g, String(ctx.n ?? ""));
  return out("answer", picked.map((f) => fill(f.a[l])).join(l === "ja" ? "" : " "), picked.map((f) => f.src[l]));
}

/** Shared with the real engine (apps/chat-api) so both apply the same guard rules and wording. */
export const lists = { GREET, THANKS, INJECT, HUMAN, SENSITIVE, STOP };
export const texts = T;
