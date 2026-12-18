import Anthropic from "@anthropic-ai/sdk";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import { z } from "zod";
import { ProviderError, SYSTEM, userTurn, type GenInput, type GenOutput, type Provider } from "./types.ts";

const Reply = z.object({
  status: z.enum(["answer", "insufficient"]),
  answer: z.string(),
  cited: z.array(z.string()),
});

/**
 * Claude Haiku 5.5 (Founder decision 2026-12-18). Credentials come from the environment (ANTHROPIC_API_KEY), never code.
 * Structured output keeps the reply machine-checkable; effort "low" suits short grounded chat answers (thinking stays
 * adaptive, so the model may skip it on easy questions).
 */
export class AnthropicProvider implements Provider {
  readonly name = "anthropic";
  private client = new Anthropic({ maxRetries: 1, timeout: 20_000 });
  constructor(readonly model: string) {}

  async generate(i: GenInput): Promise<GenOutput> {
    const res = await this.client.messages.parse({
      model: this.model,
      max_tokens: 4000,
      system: [{ type: "text", text: SYSTEM, cache_control: { type: "ephemeral" } }],
      messages: [{ role: "user", content: userTurn(i) }],
      output_config: { effort: "low", format: zodOutputFormat(Reply) },
    });
    if (res.stop_reason === "refusal") throw new ProviderError(this.name, `refusal (${res.stop_details?.category ?? "unknown"})`);
    if (res.stop_reason === "max_tokens") throw new ProviderError(this.name, "max_tokens");
    const out = res.parsed_output;
    if (!out) throw new ProviderError(this.name, "unparseable output");
    return { ...out, tokensIn: res.usage.input_tokens, tokensOut: res.usage.output_tokens, provider: this.name, model: this.model };
  }
}
