// Runs the real Code.gs in Node with in-memory stand-ins for SpreadsheetApp, PropertiesService, LockService,
// ContentService, Utilities, Session and MailApp. Used by test.mjs and mock-server.mjs. Nothing leaves this machine.
import { readFileSync } from "node:fs";
import { randomUUID } from "node:crypto";
import vm from "node:vm";

export function loadScript(props = {}) {
  const rows = []; const mails = [];
  const sheet = {
    getLastRow: () => rows.length,
    appendRow: (r) => { rows.push([...r]); },
    setFrozenRows() {}, getRange: (r, c, nr = 1, nc = 1) => ({
      setFontWeight() { return this; }, setDataValidation() { return this; },
      getValues: () => rows.slice(r - 1, r - 1 + nr).map((row) => row.slice(c - 1, c - 1 + nc)),
    }),
  };
  const ctx = {
    SpreadsheetApp: {
      getActiveSpreadsheet: () => ({ getSheetByName: () => (rows.length || sheet.created ? sheet : null), insertSheet: () => { sheet.created = true; return sheet; }, getUrl: () => "https://docs.google.com/spreadsheets/d/TEST" }),
      newDataValidation: () => ({ requireValueInList() { return this; }, setAllowInvalid() { return this; }, build: () => ({}) }),
    },
    PropertiesService: { getScriptProperties: () => ({ getProperty: (k) => props[k] ?? null }) },
    LockService: { getScriptLock: () => ({ tryLock: () => true, releaseLock() {} }) },
    ContentService: { MimeType: { JSON: "json" }, createTextOutput: (s) => ({ text: s, setMimeType() { return this; } }) },
    Utilities: { getUuid: randomUUID, formatDate: (d) => d.toISOString().slice(0, 10).replace(/-/g, "") },
    Session: { getScriptTimeZone: () => "Asia/Ho_Chi_Minh" },
    MailApp: { sendEmail: (to, subject, body) => mails.push({ to, subject, body }) },
  };
  vm.createContext(ctx);
  vm.runInContext(readFileSync(new URL("./Code.gs", import.meta.url), "utf8"), ctx);
  const post = (body) => JSON.parse(ctx.doPost({ postData: { contents: typeof body === "string" ? body : JSON.stringify(body) } }).text);
  const get = (parameter) => JSON.parse(ctx.doGet({ parameter }).text);
  return { post, get, rows, mails, setup: () => ctx.setup() };
}
