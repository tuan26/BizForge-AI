// Interaction checks for the concept sites (real user flows, mobile + desktop).
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");
const base = process.argv[2] ?? "http://localhost:3100";
const ev = "../../specs/004-v3/evidence";
let fail = 0; const ok = (c, m) => { console.log(`${c ? "PASS" : "FAIL"} ${m}`); if (!c) fail++; };
const b0 = await chromium.launch(); const ctx = await b0.newContext(process.env.PW_AUTH ? { httpCredentials: { username: "x", password: process.env.PW_AUTH } } : {}); const b = { newPage: (o) => ctx.newPage().then(async (p) => { if (o?.viewport) await p.setViewportSize(o.viewport); return p; }), close: () => b0.close() };
for (const vp of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
  const tag = vp.width < 500 ? "mobile" : "desktop";
  let p = await b.newPage({ viewport: vp });
  // Lặng: pick treatment → book → date/slot → name → confirm
  await p.goto(`${base}/vi/concepts/lang-spa`, { waitUntil: "networkidle" });
  await p.getByRole("button", { name: /Tĩnh tâm/ }).first().click();
  await p.getByRole("button", { name: /Đặt tĩnh tâm/ }).click();
  await p.locator("#dat-lich button[aria-pressed]").nth(2).click();
  await p.locator("#dat-lich button:not([disabled])", { hasText: /^\d{1,2}:\d{2}$/ }).first().click();
  await p.getByRole("button", { name: "Tiếp tục →" }).click();
  await p.fill("#sp-name", "Minh");
  await p.getByRole("button", { name: "Xác nhận lịch" }).click();
  ok(await p.getByText("Cảm ơn Minh").isVisible(), `${tag} spa booking flow`);
  await p.locator("#dat-lich").screenshot({ path: `${ev}/flow-spa-${tag}.jpg`, type: "jpeg", quality: 80 });
  await p.close();
  // Mộc: season tab, guests, reserve
  p = await b.newPage({ viewport: vp });
  await p.goto(`${base}/vi/concepts/moc`, { waitUntil: "networkidle" });
  await p.getByRole("tab", { name: "Xuân" }).click();
  ok(await p.getByText("Nộm hoa chuối").waitFor({ timeout: 4000 }).then(() => true, () => false), `${tag} moc season tab`);
  await p.getByRole("button", { name: "Thêm một khách" }).click();
  ok((await p.locator("#dat-ban output").textContent()) === "3", `${tag} moc guests stepper`);
  for (let k = 0; k < 6; k++) { // find an available slot
    if (await p.getByRole("button", { name: "Giữ chỗ" }).isEnabled()) break;
    await p.locator("#dat-ban button[aria-pressed]").nth(k + 1).click();
  }
  await p.getByRole("button", { name: "Giữ chỗ" }).click();
  ok(await p.getByText("Đã giữ chỗ.").waitFor({ timeout: 4000 }).then(() => true, () => false), `${tag} moc reservation`);
  await p.locator("#dat-ban").screenshot({ path: `${ev}/flow-moc-${tag}.jpg`, type: "jpeg", quality: 80 });
  await p.close();
  // Sương: size → add → drawer → qty
  p = await b.newPage({ viewport: vp });
  await p.goto(`${base}/vi/concepts/suong`, { waitUntil: "networkidle" });
  await p.getByRole("button", { name: "50 ml" }).first().click();
  await p.getByRole("button", { name: "Thêm vào giỏ" }).first().click();
  await p.getByRole("dialog", { name: "Giỏ hàng" }).waitFor();
  await p.getByRole("button", { name: "Thêm", exact: true }).click();
  ok(await p.getByRole("dialog").getByText("1.980.000đ").isVisible(), `${tag} suong cart total 2×990.000`);
  await p.screenshot({ path: `${ev}/flow-suong-${tag}.jpg`, type: "jpeg", quality: 80 });
  await p.keyboard.press("Escape");
  ok(await p.getByRole("dialog").waitFor({ state: "detached", timeout: 4000 }).then(() => true, () => false), `${tag} suong drawer closes on Escape`);
  await p.close();
  // Home V3: hero tabs switch
  p = await b.newPage({ viewport: vp });
  await p.goto(`${base}/vi/v3`, { waitUntil: "networkidle" });
  await p.getByRole("tab", { name: "Mộc · Nhà hàng" }).click();
  ok((await p.getByRole("link", { name: "Mở bản chạy thật ↗" }).getAttribute("href")).endsWith("/concepts/moc"), `${tag} home hero tab → moc`);
  await p.close();
}
await b.close();
process.exit(fail ? 1 : 0);
