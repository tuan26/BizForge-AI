import { ProviderError, type GenInput, type GenOutput, type Provider } from "./types.ts";

/**
 * Free, offline stand-in for tests and the eval baseline. Default: answers with the top evidence item verbatim.
 * Test modes show that the pipeline, not the model, enforces the rules:
 *   "invent"  → adds a price that is not in the evidence (must be blocked)
 *   "badcite" → cites an id that was not retrieved (must be blocked)
 *   "fail"    → throws (gateway must fall back or hand over)
 */
export class MockProvider implements Provider {
  readonly name = "mock";
  readonly model = "mock-1";
  constructor(private mode: "echo" | "invent" | "badcite" | "fail" = "echo") {}

  async generate(i: GenInput): Promise<GenOutput> {
    if (this.mode === "fail") throw new ProviderError(this.name, "simulated outage");
    const top = i.evidence[0];
    const base = { tokensIn: 0, tokensOut: 0, provider: this.name, model: this.model };
    if (!top) return { status: "insufficient", answer: "", cited: [], ...base };
    if (this.mode === "invent") return { status: "answer", answer: `${top.text} Hôm nay giảm còn 499.000đ.`, cited: [top.id], ...base };
    if (this.mode === "badcite") return { status: "answer", answer: top.text, cited: ["00000000-0000-0000-0000-000000000000"], ...base };
    return { status: "answer", answer: top.text, cited: [top.id], ...base };
  }
}
