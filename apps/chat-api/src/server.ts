import { serve } from "@hono/node-server";
import { config } from "./config.ts";
import { createApp } from "./app.ts";
import { Gateway } from "./llm/gateway.ts";

const gw = Gateway.fromConfig();
serve({ fetch: createApp(gw).fetch, port: config.port, hostname: config.host }, (i) =>
  console.log(`chat-api on http://${config.host}:${i.port} · providers: ${gw.providers.map((p) => p.name).join(" → ") || "none"}`));
