# BizForge Management Console (MVP, local)

```bash
cd tools/scan && npm install   # first time only (playwright + lighthouse for the website analyzer)
node tools/console/server.mjs  # from the repo root → http://localhost:4300
```

Only runs on this machine (listens on 127.0.0.1 and rejects other hosts/origins). It does not send emails or messages to anyone.

| Tab | What it does | Engine underneath |
|---|---|---|
| Tổng quan | Real totals from `data/scans`, Founder accuracy check, follow-ups due | summary.json + crm.json |
| Quét khách hàng | Industry + area → OSM scan with live log; analyze one website | `tools/scan/scan.mjs`, `analyze.mjs` |
| Danh sách | Filter/sort/search, detail with evidence, score reasons, unverified items, Founder check, sample picking, proposal draft, CSV export | prospects.csv, evidence.jsonl, `proposal.mjs --ids --samples` |
| Khách liên hệ | Website form submissions, read-only (stage/notes are edited in the Google Sheet); last copy cached for offline | `tools/crm-webhook` Apps Script `doGet`, config `LEADS_URL`/`LEADS_TOKEN` or `data/console/leads-config.json` |
| Bán hàng | Pipeline by stage (crm/schema.md enum), follow-up dates, contact log | crm.json |
| Mẫu / Thư viện | Showroom catalog, 111 references | showroom.json, references.json |

State lives in `data/console/crm.json` (gitignored), keyed `scan/prospect_id`, with field names from `crm/schema.md`, so it can move to SQLite/PostgreSQL later.
