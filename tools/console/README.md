# BizForge Management Console (MVP, local)

Windows: double-click `BizForge.cmd` (installs what is missing, starts, opens the browser). Guide: `docs/guides/windows-local.md`.

```bash
node tools/start/start.mjs            # any OS: install on first run, start, open http://localhost:4300
node tools/start/start.mjs --check    # machine check;  --update: git pull + reinstall
```

Only runs on this machine (listens on 127.0.0.1 and rejects other hosts/origins). It does not send emails or messages to anyone.

| Tab | What it does | Engine underneath |
|---|---|---|
| Tổng quan | Real totals from `data/scans`, Founder accuracy check, follow-ups due; the whole flow (verified scans, analyses, proposals, offers, prototypes by tier, sales stages), customers and money (contract value, collected, receivable, costs, gross profit, renewals) and estimates with actual effort vs estimate | summary.json, verify.json, audits, prototypes, crm.json, estimates.json |
| Quét khách hàng | Industry + area → OSM scan with live log; analyze one website | `tools/scan/scan.mjs`, `analyze.mjs` |
| Danh sách → Xác minh ứng viên | Top N: open listed website (match by phone/name), domain discovery (phone match only), dated activity evidence, analyzer on matched sites, rescore. Founder confirms the real website or "searched, none" per prospect; re-verify one | `tools/scan/verify.mjs` |
| Danh sách | Filter/sort/search, detail with evidence, score reasons, unverified items, Founder check, sample picking, internal proposal draft, personalised demo in 3 tiers (quick: name/phone/city/accent; personalised: + headline, intro, CTA, Founder-entered services, own images, real contacts/hours, SEO + JSON-LD; sales-ready: + desktop/mobile QA, Founder checklist, customer proposal draft), internal estimate from the prospect, customer proposal (HTML + PDF, draft or final), CSV export | prospects.csv, evidence.jsonl, `proposal.mjs` / `prototype.mjs` / `offer.mjs --ids --samples [--final]` |
| Khách liên hệ | Website form submissions, read-only (stage/notes are edited in the Google Sheet); last copy cached for offline | `tools/crm-webhook` Apps Script `doGet`, config `LEADS_URL`/`LEADS_TOKEN` or `data/console/leads-config.json` |
| Bán hàng | Sales CRM across all scans + website leads ("Đưa vào CRM"): KPIs, funnel, board (drag to change stage) or list, deal panel (contact person, decision maker, planned level, Founder-typed value, lost reason, notes), contact log as `Sales_Activities` rows (channel, summary, response, outcome), CSV export of deals and activities | crm.json (+ leads-cache.json) |
| Nhắc việc | Follow-ups across all scans: overdue / today / next 7 days / open without a date, website leads not handled; +3/+7 days, Done; `.ics` download (8:30 alarm). Stage → Đã liên hệ without a date sets +3 days; Ký được/Mất/Không phản hồi clear it | crm.json, leads-cache.json |
| Khách hàng | Won deals → customer profile (`Won_Customers` + contract fields), 8-step project checklist, payments, renewals, costs; cash collected / receivable / contribution margin. Contract draft (HTML + PDF, `tools/scan/contract.mjs`, blanks in red, no prices until approved). Due payments, renewals (from 30 days before expiry) and handover dates appear in Nhắc việc and the .ics file | crm.json (`customer` on the deal entry) |
| Cài đặt | Checklist of what is still missing; edit BizForge contact (`contact.json`), YouTube API key (`youtube-key.txt`) and Sheet link (`leads-config.json`) locally. Secrets are write-only (never returned by the API) | data/console (gitignored) |
| Mẫu / Thư viện | Showroom catalog, 111 references | showroom.json, references.json |

State lives in `data/console/crm.json` (gitignored), keyed `scan/prospect_id`, with field names from `crm/schema.md`, so it can move to SQLite/PostgreSQL later.
