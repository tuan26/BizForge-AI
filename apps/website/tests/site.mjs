// Smoke + responsive + form tests (run: node tests/site.mjs [baseUrl]). Uses the preinstalled Playwright.
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright"); // preinstalled globally
const base = process.argv[2] ?? "http://localhost:3100";
const out = process.argv[3] ?? "../../specs/002-bizforge-website/evidence";
const results = [];
const check = (name, ok, info = "") => { results.push({ name, ok, info }); console.log(`${ok ? "PASS" : "FAIL"}  ${name} ${info}`); };

const browser = await chromium.launch();
for (const [w, h] of [[375, 812], [768, 1024], [1440, 900]]) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, reducedMotion: "reduce" }); // reduced motion → reveal animations off so full-page shots show all content
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  const res = await page.goto(base + "/", { waitUntil: "networkidle" });
  check(`${w}px: / redirects to /vi`, page.url().endsWith("/vi") && res.ok());
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  check(`${w}px: no horizontal overflow`, overflow <= 0, `(${overflow}px)`);
  check(`${w}px: one h1`, (await page.locator("h1").count()) === 1);
  for (const id of ["services", "levels", "work", "pricing", "models", "process", "warranty", "faq", "contact"])
    if (!(await page.locator(`#${id}`).count())) check(`${w}px: section #${id}`, false);
  check(`${w}px: no console errors`, errors.length === 0, errors.join(" | "));
  await page.screenshot({ path: `${out}/home-${w}.png`, fullPage: false });
  await page.screenshot({ path: `${out}/home-${w}-full.jpg`, fullPage: true, type: "jpeg", quality: 72 });
  await page.close();
}

const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(base + "/vi", { waitUntil: "networkidle" });
// Pricing toggles change the figure
const priceBox = page.locator("#pricing");
const before = await priceBox.innerText();
await priceBox.getByRole("button", { name: /C · Mua đứt/ }).click();
check("pricing: model toggle updates", (await priceBox.innerText()) !== before);
// JSON-LD parses
const ld = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
check("json-ld: Organization+Service+FAQPage", ["Organization", "Service", "FAQPage"].every((t) => ld["@graph"].some((g) => g["@type"] === t)));
// Form: invalid submit shows errors
const form = page.getByTestId("contact-form");
await form.getByRole("button", { name: /Gửi yêu cầu/ }).click();
await page.waitForSelector("#err-name");
check("form: empty submit shows validation", (await page.locator("#err-name, #err-channel").count()) === 2);
// Form: valid submit without webhook → not-configured message (no fake success)
await form.locator('input[name="name"]').fill("Test Spa");
await form.locator('input[name="channel"]').fill("test@example.com");
await form.locator('input[name="consent"]').check();
await form.getByRole("button", { name: /Gửi yêu cầu/ }).click();
await page.waitForFunction(() => document.body.innerText.includes("Form đang được kết nối"), null, { timeout: 8000 }).catch(() => {});
check("form: valid submit w/o webhook → honest 'not configured'", (await page.getByText("Form đang được kết nối").count()) === 1);
await browser.close();
const failed = results.filter((r) => !r.ok).length;
console.log(`\n${results.length - failed}/${results.length} passed`);
process.exit(failed ? 1 : 0);
