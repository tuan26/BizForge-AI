import { config, type ProviderName } from "../config.ts";
import { AnthropicProvider } from "./anthropic.ts";
import { DeepSeekProvider } from "./deepseek.ts";
import { MockProvider } from "./mock.ts";
import { ProviderError, type GenInput, type GenOutput, type Provider } from "./types.ts";

export function makeProvider(name: ProviderName): Provider | null {
  if (name === "anthropic") return new AnthropicProvider(config.anthropicModel);
  if (name === "deepseek") return new DeepSeekProvider(config.deepseekModel, config.deepseekBaseUrl);
  if (name === "mock") return new MockProvider();
  return null;
}

/** Tries each provider in order. Errors are collected, never shown to customers; all failing → null (hand over). */
export class Gateway {
  constructor(readonly providers: Provider[]) {}
  static fromConfig() {
    return new Gateway([makeProvider(config.primary), makeProvider(config.fallback)].filter((p): p is Provider => !!p));
  }
  async generate(i: GenInput): Promise<{ out: GenOutput | null; errors: string[] }> {
    const errors: string[] = [];
    for (const p of this.providers) {
      try { return { out: await p.generate(i), errors }; }
      catch (e) { errors.push(e instanceof ProviderError ? e.message : `${p.name}: ${(e as Error).message}`); }
    }
    return { out: null, errors };
  }
}
