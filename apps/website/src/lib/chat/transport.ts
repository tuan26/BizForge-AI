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
