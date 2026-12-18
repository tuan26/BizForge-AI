// Browser check of the widget and the local admin (Chromium via Playwright; desktop + iPhone 13 emulation, not a real phone).
// Needs the local database (npm run migrate && npm run seed). Starts its own API on :8788 and a host page on :3201,
// replies as staff through the admin API, and stops both at the end. Run: npm run e2e
const { spawn } = require("node:child_process");
const http = require("node:http");
const { chromium, devices } = require("playwright");

const API = "http://127.0.0.1:8788", HOST = "http://127.0.0.1:3201", TOKEN = "e2e-token";
const page = `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Host</title>
<style>body{font-family:serif;margin:40px}</style></head><body><h1>Trang khách (test nhúng)</h1>
<script src="${API}/widget.js" data-bot="demo-lang" data-locale="vi" async></script></body></html>`;
let failed = 0;
const ok = (c, m) => { console.log(c ? "PASS" : "FAIL", m); if (!c) failed++; };
const adminCall = (path, body) => fetch(API + path, { method: body ? "POST" : "GET", headers: { authorization: `Bearer ${TOKEN}`, "content-type": "application/json" }, body: body ? JSON.stringify(body) : undefined }).then((r) => r.json());

(async () => {
  const api = spawn("npx", ["tsx", "src/server.ts"], { env: { ...process.env, PORT: "8788", ADMIN_TOKEN: TOKEN, LLM_PRIMARY: "mock", LLM_FALLBACK: "none" }, stdio: "ignore" });
  const host = http.createServer((_, res) => { res.setHeader("content-type", "text/html; charset=utf-8"); res.end(page); }).listen(3201, "127.0.0.1");
  try {
    for (let i = 0; i < 40; i++) { try { if ((await fetch(API + "/health")).ok) break; } catch {} await new Promise((r) => setTimeout(r, 250)); }
    const lang = (await adminCall("/admin/tenants")).find((t) => t.bots.some((b) => b.key === "demo-lang"));
    const b = await chromium.launch();
    const errs = [];
    for (const [name, opts] of [["desktop", { viewport: { width: 1280, height: 800 } }], ["phone", devices["iPhone 13"]]]) {
      const p = await (await b.newContext(opts)).newPage();
      p.on("pageerror", (e) => errs.push(e.message));
      await p.goto(HOST);
      await p.getByRole("button", { name: "Mở khung chat" }).click();
      await p.getByText("Demo", { exact: true }).waitFor();
      ok(true, `${name}: widget opens with Demo label`);
      const input = p.getByRole("textbox");
      await input.fill("Liệu trình đá nóng bao nhiêu tiền?"); await input.press("Enter");
      await p.getByText(/Nguồn:/).first().waitFor({ timeout: 5000 });
      ok(true, `${name}: answer with source`);
      await input.fill("Có wifi không?"); await input.press("Enter");
      await p.getByText("Đã chuyển cho nhân viên", { exact: false }).waitFor({ timeout: 5000 });
      ok(true, `${name}: handoff note`);
      const conv = await p.evaluate(() => sessionStorage.getItem("bizforge-chat:demo-lang"));
      await adminCall(`/admin/${lang.id}/conversations/${conv}/reply`, { text: `E2E ${name}: chưa có wifi ạ.` });
      await p.getByText(`E2E ${name}`).waitFor({ timeout: 12000 });
      ok(true, `${name}: staff reply reaches the widget`);
      await p.keyboard.press("Escape");
      ok(await p.getByRole("button", { name: "Mở khung chat" }).getAttribute("aria-expanded") === "false", `${name}: Escape closes`);
      ok(await p.evaluate(() => getComputedStyle(document.body).fontFamily) === "serif", `${name}: host page styles untouched`);
      await adminCall(`/admin/${lang.id}/conversations/${conv}/release`, {});
    }
    const a = await (await b.newContext({ viewport: { width: 1360, height: 900 } })).newPage();
    a.on("pageerror", (e) => errs.push("admin: " + e.message));
    await a.goto(API + "/ui/admin");
    await a.getByLabel("Token").fill(TOKEN); await a.getByLabel("Token").blur();
    await a.locator("#tenant option", { hasText: "Lặng" }).waitFor({ state: "attached" });
    await a.selectOption("#tenant", lang.id); await a.waitForTimeout(600);
    await a.locator("#convs button").first().click(); await a.waitForTimeout(500);
    ok(await a.getByText(/E2E (desktop|phone)/).count() > 0, "admin: thread shows the staff reply");
    await a.getByRole("tab", { name: "Kho kiến thức" }).click(); await a.waitForTimeout(500);
    ok(await a.locator("#facts tr").count() >= 9, "admin: knowledge listed");
    await a.getByRole("tab", { name: "Kênh" }).click();
    ok(await a.getByText('data-bot="demo-lang"').count() === 1, "admin: embed code shown");
    ok(errs.length === 0, "no page errors " + JSON.stringify(errs.slice(0, 3)));
    await b.close();
  } catch (e) { console.error(e); failed++; }
  finally { api.kill(); host.close(); }
  console.log(failed ? `${failed} failed` : "all passed");
  process.exit(failed ? 1 : 0);
})();
