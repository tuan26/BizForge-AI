#!/usr/bin/env node
// Capture reference sites for the Reference Library (run on the Founder's machine; cloud cannot reach these hosts).
//   cd tools/scan && node ../refs/capture.mjs [REF-001 REF-002 ...]
// One visit per site, normal viewer behaviour, no logins/forms. Stops on bot checks instead of working around them.
// Screenshots stay in data/refs/ (gitignored): third-party images are for internal study only.
import { createRequire } from "node:module";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
const require = createRequire(join(process.cwd(), "package.json")); const { chromium } = require("playwright");
const ROOT = join(import.meta.dirname, "../.."); const file = join(ROOT, "specs/007-reference-library/references.json");
const lib = JSON.parse(readFileSync(file, "utf8")); const only = process.argv.slice(2);
const b = await chromium.launch();
for (const r of lib.references.filter((x) => !only.length || only.includes(x.id))) {
  const dir = join(ROOT, "data/refs", r.id); mkdirSync(dir, { recursive: true });
  try {
    for (const [v, vp] of [["desktop", { width: 1440, height: 900 }], ["mobile", { width: 390, height: 844 }]]) {
      const p = await b.newPage({ viewport: vp }); await p.goto(r.url, { waitUntil: "networkidle", timeout: 45000 }); await p.waitForTimeout(2500);
      if (/captcha|verify you are human|access denied/i.test(await p.content())) throw new Error("bot check: skipped");
      await p.screenshot({ path: join(dir, `${v}.jpg`), quality: 75 });
      if (v === "desktop") await p.screenshot({ path: join(dir, "full.jpg"), fullPage: true, quality: 60 });
      await p.close();
    }
    r.screenshots = { ...r.screenshots, desktop: `data/refs/${r.id}/desktop.jpg`, mobile: `data/refs/${r.id}/mobile.jpg`, full: `data/refs/${r.id}/full.jpg` };
    r.status = "Đã chụp trên máy Founder"; console.log("ok", r.id, r.name);
  } catch (e) { r.status = `Chưa chụp: ${String(e.message).slice(0, 60)}`; console.log("skip", r.id, e.message); }
}
await b.close(); writeFileSync(file, JSON.stringify(lib, null, 1)); console.log("Đã cập nhật", file);
