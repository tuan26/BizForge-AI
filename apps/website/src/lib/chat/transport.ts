import { reply, type ChatReply } from "./engine.mjs";
import { bots } from "@/content/chat-demo/bots.mjs";

export type { ChatReply };
export type ChatLocale = "vi" | "en" | "ja";
export type ChatRequest = { botId: string; text: string; locale: ChatLocale; conversationId?: string };

/**
 * One seam between the chat UI and whatever answers it. Phase 1: `simulatedTransport` (in the browser, no AI, no network).
 * Phase 2: an HTTP transport to the real engine, chosen by a feature flag. The UI keeps showing “Demo mô phỏng” while
 * `transport.simulated` is true; the label goes away only when a live transport is plugged in.
 */
export interface ChatTransport {
  readonly simulated: boolean;
  send(req: ChatRequest): Promise<ChatReply>;
}

export function createSimulatedTransport(ctx: { n?: number } = {}): ChatTransport {
  return {
    simulated: true,
    // No artificial delay: the demo must not pretend to be a model “thinking”.
    async send({ botId, text, locale }) {
      const bot = bots.find((b) => b.id === botId);
      if (!bot) throw new Error(`Unknown demo bot: ${botId}`);
      return reply(bot, text, locale, ctx);
    },
  };
}

/**
 * Phase 2: the real engine (apps/chat-api), only when NEXT_PUBLIC_CHAT_API_URL is set at build time (off on the preview).
 * The website's bots are concept brands, so answers are still about demo data: `simulated` stays true and the
 * “Demo mô phỏng” label stays. If the engine cannot be reached, the simulated answer is used so the demo never breaks.
 * Only the public bot key (demo-<id>) is sent; no key or secret ever lives in the browser.
 */
export function createHttpTransport(baseUrl: string, ctx: { n?: number } = {}): ChatTransport {
  const fallback = createSimulatedTransport(ctx);
  const conversations = new Map<string, string>();
  return {
    simulated: true,
    async send(req) {
      try {
        const r = await fetch(`${baseUrl.replace(/\/$/, "")}/v1/chat`, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ bot: `demo-${req.botId}`, text: req.text, locale: req.locale, conversationId: conversations.get(req.botId) }),
          signal: AbortSignal.timeout(15000),
        });
        if (!r.ok) throw new Error(`chat-api ${r.status}`);
        const j = (await r.json()) as ChatReply & { conversationId: string };
        conversations.set(req.botId, j.conversationId);
        return { kind: j.kind, text: j.text, sources: j.sources ?? [], ...(j.reason ? { reason: j.reason } : {}) } as ChatReply;
      } catch {
        return fallback.send(req);
      }
    },
  };
}

/** Picks the transport from the build-time flag. Default (flag unset): simulated, exactly as in Phase 1. */
export function createTransport(ctx: { n?: number } = {}): ChatTransport {
  const url = process.env.NEXT_PUBLIC_CHAT_API_URL;
  return url ? createHttpTransport(url, ctx) : createSimulatedTransport(ctx);
}
