// Local stand-in for the deployed Apps Script web app, running the real Code.gs (via harness.mjs) on 127.0.0.1.
// For end-to-end tests only: point CONTACT_WEBHOOK_URL at it. Rows live in memory and are printed; nothing is sent anywhere.
// Usage: MOCK_TOKEN=xyz node tools/crm-webhook/mock-server.mjs [port]
import { createServer } from "node:http";
import { loadScript } from "./harness.mjs";
const port = Number(process.argv[2] ?? 4310);
const out = new Map(); let seq = 0;
const s = loadScript({ TOKEN: process.env.MOCK_TOKEN || "local-test-token", ALLOW_READ: "yes" });
createServer((req, res) => {
  const url = new URL(req.url, "http://x");
  const reply = (o) => { res.writeHead(200, { "content-type": "application/json" }); res.end(JSON.stringify(o)); };
  // Like the real web app: POST runs doPost, then 302 → a GET that returns the output.
  if (url.pathname === "/echo") { const r = out.get(url.searchParams.get("k")); out.delete(url.searchParams.get("k")); return reply(r ?? { ok: false, error: "gone" }); }
  if (req.method === "GET") return reply(s.get(Object.fromEntries(url.searchParams)));
  let b = ""; req.on("data", (c) => (b += c)); req.on("end", () => {
    const r = s.post(b); console.log("POST", JSON.stringify(r), JSON.stringify(s.rows.at(-1)));
    const k = String(++seq); out.set(k, r); res.writeHead(302, { location: `/echo?k=${k}` }); res.end();
  });
}).listen(port, "127.0.0.1", () => console.log(`mock Apps Script on http://127.0.0.1:${port}`));
