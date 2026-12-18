/**
 * AI Chatbot product config (specs/010-ai-chatbot). One place for what the website may say about the chatbot today.
 *
 * - PRICING_PUBLIC stays false until the Founder approves prices. While false, no chatbot price is rendered anywhere and
 *   no price is stored here: the draft prices live only in specs/010-ai-chatbot/architecture.md §7.3, so they can never
 *   leak into the browser bundle.
 * - Channel status changes only when a channel really works for a customer (no "available" before then).
 * - Plan scopes are the draft scopes from architecture.md §7.3, shown as "planned" (not a promise) next to "Sắp công bố".
 */
export const PRICING_PUBLIC = false;

export type ChannelStatus = "building" | "planned" | "available";
export const channels: { key: "web" | "messenger" | "zalo" | "tiktok"; status: ChannelStatus }[] = [
  { key: "web", status: "building" },
  { key: "messenger", status: "planned" },
  { key: "zalo", status: "planned" },
  { key: "tiktok", status: "planned" },
];

export type PlanKey = "chat_starter" | "chat_business" | "chat_pro";
export const plans: { key: PlanKey; bots: number; channels: number; replies: number; seats: number }[] = [
  { key: "chat_starter", bots: 1, channels: 2, replies: 1500, seats: 2 },
  { key: "chat_business", bots: 1, channels: 3, replies: 5000, seats: 5 },
  { key: "chat_pro", bots: 2, channels: 5, replies: 15000, seats: 10 },
];
