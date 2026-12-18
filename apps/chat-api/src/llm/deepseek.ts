import { ProviderError, SYSTEM, userTurn, type GenInput, type GenOutput, type Provider } from "./types.ts";

/**
 * Second provider (Founder decision: two providers). DeepSeek's chat completions API in JSON mode, called with fetch.
 * Key from DEEPSEEK_API_KEY only. Note for the Founder: data sent here leaves for a provider outside VN; turn it on
 * only after reviewing their terms for customer data.
 */
export class DeepSeekProvider implements Provider {
  readonly name = "deepseek";
  constructor(readonly model: string, private baseUrl: string, private key = process.env.DEEPSEEK_API_KEY) {}

  async generate(i: GenInput): Promise<GenOutput> {
    if (!this.key) throw new ProviderError(this.name, "DEEPSEEK_API_KEY not set");
    const r = await fetch(`${this.baseUrl}/chat/completions`, {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${this.key}` },
      signal: AbortSignal.timeout(20_000),
      body: JSON.stringify({
        model: this.model,
        response_format: { type: "json_object" },
        max_tokens: 800,
        messages: [
          { role: "system", content: `${SYSTEM}\n\nReply with one JSON object: {"status": "answer" | "insufficient", "answer": string, "cited": string[]}.` },
          { role: "user", content: userTurn(i) },
        ],
      }),
    });
    if (!r.ok) throw new ProviderError(this.name, `HTTP ${r.status}`);
    const j = (await r.json()) as { choices?: { message?: { content?: string } }[]; usage?: { prompt_tokens?: number; completion_tokens?: number } };
    let out: { status?: unknown; answer?: unknown; cited?: unknown };
    try { out = JSON.parse(j.choices?.[0]?.message?.content ?? ""); } catch { throw new ProviderError(this.name, "unparseable output"); }
    if ((out.status !== "answer" && out.status !== "insufficient") || typeof out.answer !== "string" || !Array.isArray(out.cited)) throw new ProviderError(this.name, "bad shape");
    return { status: out.status, answer: out.answer, cited: out.cited.map(String), tokensIn: j.usage?.prompt_tokens ?? 0, tokensOut: j.usage?.completion_tokens ?? 0, provider: this.name, model: this.model };
  }
}
