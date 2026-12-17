#!/usr/bin/env node
// One-command start for the Founder's machine (Windows, macOS, Linux): checks, installs what is missing, starts the
// Management Console and opens it in the browser. Double-click BizForge.cmd on Windows.
//   node tools/start/start.mjs            start (install on first run)
//   node tools/start/start.mjs --update   get the latest code (git pull, if this is a git folder), reinstall, start
//   node tools/start/start.mjs --check    only check the machine and print what to fix
//   options: --port 4300  --no-open  --skip-install
// Free tools only: Node.js, npm packages (Playwright, Lighthouse), Chromium for Playwright. Nothing is sent anywhere.
import { existsSync, statSync, mkdirSync, accessSync, constants } from "node:fs";
import { spawn, spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { join } from "node:path";
import { connect } from "node:net";

const ROOT = join(import.meta.dirname, "../.."), SCAN = join(ROOT, "tools/scan"), WIN = process.platform === "win32";
const argv = process.argv.slice(2), has = (f) => argv.includes(f);
const PORT = +(argv[argv.indexOf("--port") + 1] || 4300) || 4300, URL_ = `http://localhost:${PORT}`;
const say = (s) => console.log(s), ok = (s) => say(`  [OK]  ${s}`), bad = (s, fix) => say(`  [!!]  ${s}${fix ? `\n        Cách sửa: ${fix}` : ""}`);
const run = (cmd, args, cwd = ROOT) => spawnSync(cmd, args, { cwd, stdio: "inherit", shell: WIN }).status === 0;
const quiet = (cmd, args, cwd = ROOT) => { const r = spawnSync(cmd, args, { cwd, encoding: "utf8", shell: WIN }); return r.status === 0 ? (r.stdout || "").trim() : null; };
const portBusy = () => new Promise((res) => { const s = connect(PORT, "127.0.0.1"); s.on("connect", () => { s.destroy(); res(true); }); s.on("error", () => res(false)); });
const consoleUp = async () => { try { const r = await fetch(`${URL_}/api/overview`, { signal: AbortSignal.timeout(2000) }); return r.ok; } catch { return false; } };

function nodeOk() { const [maj] = process.versions.node.split(".").map(Number); return maj >= 20; }
function depsState() {
  const nm = join(SCAN, "node_modules"), stamp = join(nm, ".package-lock.json"), lock = join(SCAN, "package-lock.json");
  if (!existsSync(nm) || !existsSync(join(nm, "playwright")) || !existsSync(join(nm, "lighthouse"))) return "missing";
  if (existsSync(stamp) && existsSync(lock) && statSync(lock).mtimeMs > statSync(stamp).mtimeMs + 1000) return "outdated";
  return "ok";
}
function chromiumPath() {
  try { const pw = createRequire(join(SCAN, "package.json"))("playwright"); const p = pw.chromium.executablePath(); return existsSync(p) ? p : null; } catch { return null; }
}
function writable(dir) { try { mkdirSync(dir, { recursive: true }); accessSync(dir, constants.W_OK); return true; } catch { return false; } }

async function check() {
  say("Kiểm tra máy để chạy BizForge Business Engine:");
  let fine = true;
  if (nodeOk()) ok(`Node.js ${process.versions.node}`); else { fine = false; bad(`Node.js ${process.versions.node} quá cũ (cần 20 trở lên)`, "cài bản LTS miễn phí tại https://nodejs.org rồi mở lại"); }
  const npmV = quiet(WIN ? "npm.cmd" : "npm", ["-v"]); if (npmV) ok(`npm ${npmV}`); else { fine = false; bad("Không chạy được npm", "cài lại Node.js LTS (npm đi kèm)"); }
  const gitV = quiet("git", ["--version"]); gitV ? ok(gitV) : say("  [--]  Chưa có Git: vẫn chạy được; cập nhật bằng cách tải ZIP mới (xem hướng dẫn)");
  const d = depsState(); d === "ok" ? ok("Thư viện tools/scan đã cài") : bad(d === "missing" ? "Chưa cài thư viện (Playwright, Lighthouse)" : "Thư viện cũ hơn bản code", "chạy BizForge.cmd, máy tự cài (cần Internet, khoảng 1–3 phút)");
  const c = chromiumPath(); c ? ok("Trình duyệt Chromium cho Playwright") : bad("Chưa có Chromium cho Playwright", "chạy BizForge.cmd, máy tự tải khoảng 150 MB");
  writable(join(ROOT, "data")) ? ok("Thư mục data ghi được") : (fine = false, bad("Không ghi được thư mục data", "chuyển thư mục BizForge ra ổ D: hoặc Documents, không đặt trong Program Files"));
  if (await consoleUp()) ok(`Console đang chạy ở ${URL_}`); else if (await portBusy()) bad(`Cổng ${PORT} đang bị chương trình khác dùng`, `chạy với cổng khác: BizForge.cmd --port 4310`); else ok(`Cổng ${PORT} trống`);
  try { const r = await fetch("https://nominatim.openstreetmap.org/status", { signal: AbortSignal.timeout(8000), headers: { "User-Agent": "BizForge-check/1.0" } }); r.ok ? ok("Kết nối OpenStreetMap") : bad(`OpenStreetMap trả mã ${r.status}`, "thử lại sau vài phút"); }
  catch { bad("Không kết nối được OpenStreetMap", "kiểm tra Internet, VPN, tường lửa"); }
  return fine;
}

function install() {
  const d = depsState();
  if (d !== "ok") {
    say(d === "missing" ? "Cài thư viện lần đầu (1–3 phút)…" : "Cập nhật thư viện…");
    if (!run(WIN ? "npm.cmd" : "npm", [existsSync(join(SCAN, "package-lock.json")) ? "ci" : "install", "--no-audit", "--no-fund"], SCAN)) { bad("Cài thư viện thất bại", "kiểm tra Internet rồi chạy lại; xem mục Xử lý lỗi trong docs/guides/windows-local.md"); return false; }
  }
  if (!chromiumPath()) {
    say("Tải Chromium cho Playwright (khoảng 150 MB, một lần)…");
    if (!run(WIN ? "npx.cmd" : "npx", ["playwright", "install", "chromium"], SCAN)) { bad("Tải Chromium thất bại", "chạy lại; nếu mạng công ty chặn, thử mạng khác"); return false; }
  }
  return true;
}

function openBrowser(url) {
  if (has("--no-open")) return;
  const [cmd, args] = WIN ? ["cmd", ["/c", "start", "", url]] : process.platform === "darwin" ? ["open", [url]] : ["xdg-open", [url]];
  try { spawn(cmd, args, { stdio: "ignore", detached: true }).unref(); } catch { say(`Mở trình duyệt và vào ${url}`); }
}

say("BizForge Management Console · chạy trên máy này, không công khai, không tự liên hệ khách hàng.\n");
if (has("--check")) process.exit((await check()) ? 0 : 1);
if (!nodeOk()) { bad(`Node.js ${process.versions.node} quá cũ (cần 20 trở lên)`, "cài bản LTS tại https://nodejs.org"); process.exit(1); }
if (has("--update")) {
  if (existsSync(join(ROOT, ".git"))) { say("Lấy bản code mới nhất (git pull)…"); if (!run("git", ["pull", "--ff-only"])) bad("git pull không thành công", "nếu đã sửa file trong thư mục, sao lưu thư mục data rồi tải lại bản mới"); }
  else say("Thư mục không dùng Git: tải ZIP mới từ GitHub, giải nén đè lên, giữ nguyên thư mục data.");
}
if (await consoleUp()) { ok(`Console đã chạy sẵn ở ${URL_}`); openBrowser(URL_); process.exit(0); }
if (await portBusy()) { bad(`Cổng ${PORT} đang bị chương trình khác dùng`, "chạy BizForge.cmd --port 4310"); process.exit(1); }
if (!has("--skip-install") && !install()) process.exit(1);
mkdirSync(join(ROOT, "data/console"), { recursive: true });
const srv = spawn(process.execPath, [join(ROOT, "tools/console/server.mjs"), "--port", String(PORT)], { cwd: ROOT, stdio: "inherit" });
for (let i = 0; i < 50 && !(await consoleUp()); i++) await new Promise((r) => setTimeout(r, 200));
if (await consoleUp()) { ok(`Mở ${URL_} (giữ cửa sổ này mở; đóng cửa sổ hoặc bấm Ctrl+C để dừng)`); openBrowser(URL_); }
else bad("Console chưa khởi động được", "xem dòng lỗi phía trên; chạy BizForge-kiemtra.cmd");
srv.on("exit", (code) => process.exit(code ?? 0));
for (const s of ["SIGINT", "SIGTERM"]) process.on(s, () => srv.kill());
