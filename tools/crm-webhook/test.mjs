// Unit tests for Code.gs (no network). Run: node tools/crm-webhook/test.mjs
import assert from "node:assert/strict";
import { loadScript } from "./harness.mjs";

const T = "test-token-123";
const base = { token: T, name: "Lan", contact: "0900 000 000", business: "Tiệm thử", industry: "Spa & wellness", link: "", interest: "Lặng", message: "Muốn làm web đặt lịch", page_lang: "vi", page_path: "/vi/v6", consent: true };
let n = 0; const ok = (name, fn) => { fn(); n++; console.log("PASS", name); };

ok("rejects missing or wrong token", () => {
  const s = loadScript({ TOKEN: T });
  assert.equal(s.post({ ...base, token: "nope" }).error, "unauthorized");
  assert.equal(loadScript({}).post(base).error, "unauthorized"); // TOKEN not configured → never accept
  assert.equal(s.rows.length, 0);
});
ok("rejects bad JSON, missing name/contact, no consent", () => {
  const s = loadScript({ TOKEN: T });
  assert.equal(s.post("{oops").error, "bad_json");
  assert.equal(s.post({ ...base, name: " " }).error, "invalid");
  assert.equal(s.post({ ...base, contact: "123" }).error, "invalid");
  assert.equal(s.post({ ...base, consent: "on" }).error, "no_consent");
  assert.equal(s.rows.length, 0);
});
ok("appends one row with header, id and RESPONDED stage", () => {
  const s = loadScript({ TOKEN: T });
  const r = s.post(base);
  assert.equal(r.ok, true); assert.match(r.id, /^L-\d{8}-[0-9A-F]{4}$/);
  assert.equal(s.rows.length, 2); assert.equal(s.rows[0][0], "lead_id");
  const row = s.rows[1]; assert.equal(row[0], r.id); assert.equal(row[2], "Lan"); assert.equal(row[3], "0900 000 000"); assert.equal(row[9], "vi"); assert.equal(row[11], "YES"); assert.equal(row[12], "RESPONDED");
  assert.equal(s.mails.length, 0, "no e-mail unless NOTIFY_EMAIL is set");
});
ok("neutralises spreadsheet formulas and caps length", () => {
  const s = loadScript({ TOKEN: T });
  s.post({ ...base, name: "=HYPERLINK(\"http://x\")", message: "+1".repeat(3000) });
  assert.equal(s.rows[1][2][0], "'"); assert.equal(s.rows[1][8][0], "'"); assert.ok(s.rows[1][8].length <= 2001);
});
ok("drops unknown page language", () => {
  const s = loadScript({ TOKEN: T }); s.post({ ...base, page_lang: "xx" }); assert.equal(s.rows[1][9], "");
});
ok("same contact + message within 10 minutes is stored once", () => {
  const s = loadScript({ TOKEN: T });
  const a = s.post(base), b = s.post(base);
  assert.equal(b.duplicate, true); assert.equal(b.id, a.id); assert.equal(s.rows.length, 2);
  s.post({ ...base, message: "Câu hỏi khác" }); assert.equal(s.rows.length, 3);
});
ok("optional Founder notification goes only to NOTIFY_EMAIL", () => {
  const s = loadScript({ TOKEN: T, NOTIFY_EMAIL: "founder@example.com" });
  s.post(base);
  assert.equal(s.mails.length, 1); assert.equal(s.mails[0].to, "founder@example.com"); assert.match(s.mails[0].body, /0900 000 000/);
});
ok("read endpoint is off by default, token-protected when on, newest first", () => {
  const off = loadScript({ TOKEN: T }); off.post(base); assert.equal(off.get({ token: T }).error, "read_disabled");
  const s = loadScript({ TOKEN: T, ALLOW_READ: "yes" });
  s.post(base); s.post({ ...base, contact: "zalo 0911 111 111" });
  assert.equal(s.get({ token: "x" }).error, "unauthorized");
  const r = s.get({ token: T, limit: "1" }); assert.equal(r.ok, true); assert.equal(r.leads.length, 1); assert.equal(r.leads[0].contact, "zalo 0911 111 111");
});
console.log(`${n} passed`);
