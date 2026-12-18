# chat-api (Phase 2, local only)

The BizForge chatbot engine: answers only from a business's published data, cites the source, and hands over to staff when the data is missing. Spec: `specs/011-chat-core/README.md`.

## Run locally (free: the `mock` model makes no network calls)

```bash
cp .env.example .env              # local values only; real keys go in the secret store
npm install
npm run migrate                   # Postgres 16 + pg_trgm + pgvector
npm run seed                      # 4 demo tenants from the website demo bots (keys demo-<id>)
npm test                          # 38 tests: RLS, verification, fallback, limits, admin, import, inbox, widget API, Messenger
npm run eval                      # suggested questions + traps; must be 0 invented numbers
npm run e2e                       # widget + admin in Chromium (desktop + iPhone 13 emulation)
npm start                         # http://127.0.0.1:8787  (POST /v1/chat, GET /health)
```

Local admin: run with `ADMIN_TOKEN=<anything> npm start`, open http://127.0.0.1:8787/ui/admin and enter the token (inbox, staff replies, knowledge review, CSV import, embed code, usage).

Widget on any page: `<script src="http://127.0.0.1:8787/widget.js" data-bot="demo-lang" data-locale="vi" async></script>`. Restrict real bots to their sites in Admin → Widget.

Messenger: `src/channels/messenger.ts`, webhook `/webhooks/messenger`, off until the MESSENGER_* settings exist (see `.env.example` and the setup steps in the spec).

Website against the local engine: build it with `NEXT_PUBLIC_CHAT_API_URL=http://127.0.0.1:8787`. Without it the website stays simulated.

## Rules in code

- Every query runs inside `withTenant` (RLS, `FORCE`, role without `BYPASSRLS`).
- New or edited items are drafts; only `published` items are used.
- An answer is shown only if every cited item was retrieved and every number in it appears in the cited items or in the question. Otherwise it is handed to staff.
- FAQ answers cost nothing (no model call, `billable = false`).
- Real models (`LLM_PRIMARY=anthropic`, `LLM_FALLBACK=deepseek`) cost money. Turn them on only with the Founder's approval, then re-run `npm run eval`.
