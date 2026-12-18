import { plans } from "../../website/src/config/chat.ts";

/** All settings come from the environment (see .env.example). No secret is ever written in code. */
const env = (k: string, d?: string) => process.env[k] ?? d;
export type ProviderName = "anthropic" | "deepseek" | "mock" | "none";

export const config = {
  port: Number(env("PORT", "8787")),
  host: env("HOST", "127.0.0.1")!,
  databaseUrl: env("DATABASE_URL", "postgres://chat_app:chat_app_local@127.0.0.1:5432/bizforge_chat")!,
  ownerUrl: env("DATABASE_OWNER_URL", "postgres://postgres:postgres_local@127.0.0.1:5432/bizforge_chat")!,
  appPassword: env("CHAT_APP_PASSWORD", "chat_app_local")!,
  primary: env("LLM_PRIMARY", "mock") as ProviderName,
  fallback: env("LLM_FALLBACK", "none") as ProviderName,
  anthropicModel: env("ANTHROPIC_MODEL", "claude-haiku-5-5")!,
  deepseekModel: env("DEEPSEEK_MODEL", "deepseek-chat")!,
  deepseekBaseUrl: env("DEEPSEEK_BASE_URL", "https://api.deepseek.com")!,
  adminToken: env("ADMIN_TOKEN"),
  corsOrigins: (env("CORS_ORIGINS", "http://localhost:3000,http://localhost:3100") ?? "").split(",").map((s) => s.trim()).filter(Boolean),
  maxMessageChars: 500,
  perMinute: Number(env("RATE_PER_MINUTE", "12")),
  retrieveK: 5,
};

/** Monthly AI replies per plan, from the website's plan config (one source). Trial: architecture.md §7.3. */
export const monthlyReplies: Record<string, number> = {
  chat_trial: 300,
  ...Object.fromEntries(plans.map((p) => [p.key, p.replies])),
};
