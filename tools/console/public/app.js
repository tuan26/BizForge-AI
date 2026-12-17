// BizForge Console UI. Plain modules, no build step. All data comes from the local server (server.mjs).
const $ = (s, el = document) => el.querySelector(s);
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const api = async (path, opts) => { const r = await fetch(path, opts && { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(opts) }); const j = r.headers.get("content-type")?.includes("json") ? await r.json() : await r.text(); if (!r.ok) throw new Error(j.error || r.status); return j; };
const toast = (t) => { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove("on"), 2200); };
const safeUrl = (u) => (/^https?:\/\//i.test(u) ? u : /^[\w.-]+\.[a-z]{2,}/i.test(u) ? "https://" + u : "");
const link = (u, t) => { const s = safeUrl(u); return s ? `<a href="${esc(s)}" target="_blank" rel="noopener noreferrer">${esc(t ?? u)}</a>` : esc(u); };

const L = {
  stage: { DISCOVERED: "Mới tìm thấy", QUALIFIED: "Đủ điều kiện", APPROVED_BY_FOUNDER: "Founder đã chọn", PROTOTYPE_READY: "Có bản mẫu", CONTACTED: "Đã liên hệ", RESPONDED: "Đã phản hồi", NEGOTIATION: "Đang thương lượng", WON: "Ký được", LOST: "Mất", NO_RESPONSE: "Không phản hồi" },
  check: { "": "Chưa kiểm", OK: "Đúng", SAI_TEN: "Sai tên", DA_DONG: "Đã đóng cửa", SAI_WEBSITE: "Sai website" },
  web: { FOUND: "Có website trong nguồn", FOUND_BY_FOUNDER: "Website Founder xác nhận", FOUND_BY_DISCOVERY: "Tìm thấy theo tên miền (trùng SĐT)", FOUND_UNMATCHED: "Website trong nguồn không khớp", SOCIAL_ONLY_IN_SOURCES: "Chỉ có mạng xã hội", NOT_FOUND_IN_SOURCES: "Chưa tìm thấy website", NONE_CONFIRMED: "Founder xác nhận chưa có website" },
  act: { ACTIVE_EVIDENCE: "Có bằng chứng hoạt động", SOME_SIGNS: "Có vài dấu hiệu", UNVERIFIED: "Chưa xác minh", POSSIBLY_CLOSED: "Có thể đã đóng" },
};
const S = { ov: null, scan: null, rows: [], q: "", f: { web: "", contact: "", check: "", stage: "" }, sort: ["rank", 1], sel: null, samples: null };

// ---------- router ----------
const views = { dashboard, scan: scanView, prospects, leads: leadsView, pipeline, followups: followupsView, customers: customersView, estimator: estimatorView, settings: settingsView, samples: samplesView, library };
async function route() {
  const v = (location.hash.slice(1) || "dashboard").split("/")[0];
  document.querySelectorAll(".top nav a").forEach((a) => a.hash === "#" + v ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  closeDrawer();
  try { S.ov = await api("/api/overview"); if (!S.scan || !S.ov.scans.some((s) => s.id === S.scan)) S.scan = S.ov.scans[0]?.id ?? null; await (views[v] ?? dashboard)(); }
  catch (e) { $("#view").innerHTML = `<div class="note">Lỗi: ${esc(e.message)}</div>`; }
}
addEventListener("hashchange", route);

async function loadRows() { S.rows = S.scan ? await api(`/api/scans/${encodeURIComponent(S.scan)}/prospects`) : []; }
const scanPicker = () => S.ov.scans.length ? `<label>Lần quét <select id="scanSel">${S.ov.scans.map((s) => `<option value="${esc(s.id)}" ${s.id === S.scan ? "selected" : ""}>${esc(s.id)}</option>`).join("")}</select></label>` : "";
const bindScanPicker = (re) => $("#scanSel")?.addEventListener("change", (e) => { S.scan = e.target.value; re(); });

// ---------- dashboard ----------
async function dashboard() {
  const t = S.ov.totals, s = S.ov.scans[0];
  const acc = t.checked ? Math.round((100 * t.checked_ok) / t.checked) + "%" : "chưa có";
  $("#view").innerHTML = `
  <h1>Tổng quan</h1><p class="sub">Số liệu thật từ các lần quét trong <code>data/scans</code>. Ứng viên chưa phải khách hàng tiềm năng đã xác minh cho tới khi Founder kiểm tra.</p>
  <div class="grid">
    ${kpi(t.candidates, "ứng viên (đã lọc trùng)")}${kpi(t.reviewed, "giữ lại để xem")}${kpi(`${t.checked}`, "Founder đã kiểm tra")}${kpi(acc, "độ chính xác dữ liệu (theo Founder)")}
    ${kpi(t.approved, "Founder đã chọn")}${kpi(t.contacted, "đã liên hệ")}${kpi(t.won, "ký được")}<a class="kpi-link" href="#followups">${kpi(t.followups_due, "cần theo dõi (đến hạn)")}</a>
    ${kpi(t.leads_new, "khách website chờ xử lý")}${kpi(t.samples, "mẫu đang hiển thị")}${kpi(t.references, "website tham khảo")}
  </div>
  ${bizBlock(S.ov.business)}
  ${s ? `<h2>Lần quét gần nhất</h2><div class="card"><dl class="kv">
    <dt>Ngành · khu vực</dt><dd>${esc(S.ov.industries[s.industry]?.label ?? s.industry)} · ${esc(s.area)}</dd>
    <dt>Thời gian</dt><dd>${esc(new Date(s.run_at).toLocaleString("vi-VN"))} · nguồn ${esc(s.provider)} · chi phí ${esc(s.cost_vnd)} đ</dd>
    <dt>Kết quả</dt><dd>${s.found_raw} thô → ${s.unique} sau lọc trùng (${s.duplicates} trùng) → ${s.kept_for_review} giữ lại</dd>
    <dt>Website</dt><dd>${s.website_found} có trong nguồn · ${s.social_only} chỉ mạng xã hội · ${s.not_found_in_sources ?? "?"} chưa tìm thấy</dd>
  </dl><p class="small mute">“Chưa tìm thấy website” chỉ có nghĩa nguồn dữ liệu chưa ghi website, không chứng minh doanh nghiệp không có website.</p></div>` : `<div class="note">Chưa có lần quét nào. Vào <a href="#scan">Quét khách hàng</a> để bắt đầu.</div>`}
  <h2>Việc cần làm tiếp</h2><ol>
    <li>Mở <a href="#prospects">Danh sách</a>, kiểm tra 20 ứng viên đầu: đúng tên, còn mở, website đúng.</li>
    <li>Với doanh nghiệp có website: bấm <b>Phân tích website</b> để chụp màn hình và đo chất lượng.</li>
    <li>Chọn mẫu, dựng bản demo và tạo đề xuất. Founder tự liên hệ và ghi kết quả vào mục <a href="#pipeline">Bán hàng</a>.</li>
    <li>Điền thông tin liên hệ, YouTube key, kết nối Sheet trong <a href="#settings">Cài đặt</a> (một lần).</li>
  </ol>`;
}
// Whole flow on one screen: find → check → prepare → sell → deliver → money. Every number comes from local files.
const bizBlock = (b) => { if (!b) return ""; const w = b.work, m = b.money, st = b.stages, ef = b.effort, link = (h, v, l) => `<a class="kpi-link" href="${h}">${kpi(v, l)}</a>`;
  return `<h2>Quy trình bán hàng</h2><div class="grid">
    ${link("#prospects", w.verified, "lần quét đã xác minh")}${link("#prospects", w.analysed, "website đã phân tích")}${link("#prospects", w.proposals, "đề xuất nội bộ")}${link("#prospects", w.offers, "bản gửi khách (nháp/chính thức)")}
    ${link("#prospects", `${w.prototypes}`, `bản demo (nhanh ${w.by_tier.quick} · cá nhân hoá ${w.by_tier.personal} · sẵn sàng bán ${w.by_tier.sales})`)}
    ${link("#pipeline", st.CONTACTED + st.RESPONDED + st.NEGOTIATION, "đang trao đổi")}${link("#pipeline", st.WON, "ký được")}${link("#pipeline", st.LOST + st.NO_RESPONSE, "mất / không phản hồi")}</div>
  <h2>Khách hàng & tiền</h2><div class="grid">
    ${link("#customers", b.customers.count, "khách hàng")}${link("#customers", `${b.customers.signed}`, "hợp đồng đã ký")}${link("#customers", b.customers.contracts, "bản hợp đồng đã tạo")}
    ${link("#customers", vnd(m.contract_value), "giá trị hợp đồng")}${link("#customers", vnd(m.collected), "đã thu")}${link("#customers", vnd(m.receivable), "còn phải thu")}${m.overdue ? link("#followups", m.overdue, "khoản thu quá hạn") : ""}
    ${link("#customers", vnd(m.costs), "chi phí đã ghi")}${link("#customers", vnd(m.profit), "lãi gộp (đã thu − chi phí)")}${link("#followups", b.renewals.due_60d, "gia hạn trong 60 ngày")}</div>
  <h2>Ước tính & công thực tế</h2><div class="grid">
    ${link("#estimator", b.estimates.count, "ước tính")}${link("#estimator", b.estimates.confirmed, "bản đã chốt")}${link("#estimator", vnd(b.estimates.quoted_confirmed), "tổng giá đã chốt")}${b.estimates.risk ? link("#estimator", b.estimates.risk, "bản dưới ngưỡng biên lợi nhuận") : ""}
    ${link("#estimator", ef.measured ? `${ef.actual_hours}/${ef.est_hours} giờ` : "chưa có", "công thực tế / ước tính")}${ef.ratio ? link("#estimator", `×${ef.ratio}`, "hệ số thực tế so với ước tính") : ""}</div>
  <p class="small mute">Ghi “Công thực tế” ở từng bản ước tính sau mỗi dự án. Sau 3–5 dự án đầu, hệ số này cho biết có cần điều chỉnh ước tính hay giá không. Lãi gộp chỉ tính tiền đã thu trừ chi phí đã ghi, chưa gồm thuế và công Founder chưa ghi.</p>`; };
const kpi = (v, l) => `<div class="card kpi"><b>${esc(v)}</b><span>${esc(l)}</span></div>`;

// ---------- scan ----------
let poll;
async function scanView() {
  const ind = S.ov.industries, jobs = await api("/api/jobs");
  $("#view").innerHTML = `
  <h1>Quét khách hàng</h1><p class="sub">Dùng OpenStreetMap (miễn phí, không cần khoá). Không dùng API trả phí, không vượt CAPTCHA, không liên hệ doanh nghiệp.</p>
  <form id="scanForm" class="card bar">
    <label>Ngành <select name="industry">${Object.entries(ind).map(([k, v]) => `<option value="${esc(k)}">${esc(v.label ?? k)}</option>`).join("")}</select></label>
    <label>Khu vực <input name="area" required minlength="2" maxlength="120" placeholder="VD: Phường Hoàn Kiếm, Hà Nội" size="34"></label>
    <label>Giữ lại <input name="limit" type="number" min="5" max="500" value="100" style="width:80px"></label>
    <label class="check"><input type="checkbox" name="checkWeb"> Mở thử website (chậm hơn)</label>
    <button class="primary">Bắt đầu quét</button>
  </form>
  <div class="card" style="margin-top:12px"><b>Quét creator YouTube</b><p class="small mute">Tìm kênh theo chủ đề, đọc số người đăng ký, video mới nhất, link và email kênh tự ghi công khai. Dùng YouTube Data API miễn phí (khoảng 150/10.000 đơn vị mỗi lần 50 kênh). Dữ liệu cần làm mới hoặc xoá sau 30 ngày.</p>
    ${S.ov.youtube_key ? "" : `<p class="note small">Chưa có API key. Tạo miễn phí trong Google Cloud Console (bật YouTube Data API v3, tạo API key, không cần thanh toán), rồi lưu vào <code>data/console/youtube-key.txt</code> hoặc biến <code>YOUTUBE_API_KEY</code>.</p>`}
    <form id="crForm" class="bar"><label>Chủ đề <input name="query" required minlength="2" maxlength="80" placeholder="VD: nấu ăn, review mỹ phẩm, du lịch" size="30"></label><label>Số kênh <input name="limit" type="number" min="5" max="150" value="50" style="width:80px"></label><button ${S.ov.youtube_key ? "" : "disabled"}>Quét creator</button></form></div>
  <div class="card" style="margin-top:12px"><b>Phân tích một website</b><p class="small mute">Chụp màn hình desktop/mobile, Lighthouse, đánh giá chuyển đổi. Kết quả lưu trong data/audits.</p>
    <form id="anForm" class="bar"><input name="url" type="url" required placeholder="https://..." size="40"><label class="check"><input type="checkbox" name="fast"> Bỏ Lighthouse (nhanh)</label><button>Phân tích</button></form></div>
  <h2>Tiến trình</h2><div id="job"></div>
  <h2>Các việc đã chạy</h2>${jobs.length ? `<table><thead><tr><th>#</th><th>Việc</th><th>Trạng thái</th><th>Dòng cuối</th></tr></thead><tbody>${jobs.map((j) => `<tr data-job="${j.id}"><td>${j.id}</td><td>${esc(j.label)}</td><td><span class="pill ${j.status === "done" ? "OK" : j.status === "failed" ? "LOST" : ""}">${esc(j.status)}</span></td><td class="small">${esc(j.last)}</td></tr>`).join("")}</tbody></table>` : `<p class="mute">Chưa có.</p>`}`;
  $("#scanForm").onsubmit = async (e) => { e.preventDefault(); const f = new FormData(e.target); try { watch(await api("/api/jobs/scan", { industry: f.get("industry"), area: f.get("area"), limit: +f.get("limit"), checkWeb: !!f.get("checkWeb") })); } catch (x) { toast(x.message); } };
  $("#crForm").onsubmit = async (e) => { e.preventDefault(); const f = new FormData(e.target); try { watch(await api("/api/jobs/creators", { query: f.get("query"), limit: +f.get("limit") })); } catch (x) { toast(x.message); } };
  $("#anForm").onsubmit = async (e) => { e.preventDefault(); const f = new FormData(e.target); try { watch(await api("/api/jobs/analyze", { url: f.get("url"), fast: !!f.get("fast") })); } catch (x) { toast(x.message); } };
  $("#view").querySelectorAll("tr[data-job]").forEach((tr) => (tr.onclick = async () => watch(await api("/api/jobs/" + tr.dataset.job))));
}
function watch(job, onDone) {
  clearInterval(poll);
  const draw = (j) => { const box = (!$("#drawer").hidden && $("#drawer #job")) || $("#job"); if (!box) return; box.innerHTML = `<div class="card"><b>${esc(j.label)}</b> · <span class="pill ${j.status === "done" ? "OK" : j.status === "failed" ? "LOST" : ""}">${esc(j.status)}</span><pre class="log">${esc(j.log?.join("\n") ?? "")}</pre></div>`; const pre = box.querySelector("pre"); pre.scrollTop = pre.scrollHeight; };
  draw(job);
  poll = setInterval(async () => { const j = await api("/api/jobs/" + job.id); draw(j); if (j.status !== "running") { clearInterval(poll); toast(j.status === "done" ? "Xong" : "Lỗi, xem nhật ký"); if (j.status === "done" && j.kind === "scan") { const m = j.log.join("\n").match(/Đã ghi\s+(.+)$/m); if (m) S.scan = m[1].trim().split(/[\\/]/).pop(); } onDone?.(j); } }, 1200);
}

// ---------- prospects ----------
const contactOf = (p) => [p.business_phone && "SĐT", p.business_email && "Email", p.social_urls && "MXH"].filter(Boolean);
async function prospects() {
  await loadRows();
  const draw = () => {
    const q = S.q.toLowerCase(), f = S.f;
    let list = S.rows.filter((p) => (!q || `${p.name} ${p.address} ${p.prospect_id}`.toLowerCase().includes(q))
      && (!f.web || p.website_presence === f.web) && (!f.contact || (f.contact === "yes" ? contactOf(p).length : !contactOf(p).length))
      && (!f.check || (f.check === "none" ? !p.founder_check : p.founder_check === f.check)) && (!f.stage || p.pipeline_stage === f.stage));
    const [k, dir] = S.sort; const num = ["rank", "total_score"].includes(k);
    list.sort((a, b) => dir * (num ? +a[k] - +b[k] : String(a[k]).localeCompare(String(b[k]), "vi")));
    const th = (key, label) => `<th><button data-sort="${key}">${label}${S.sort[0] === key ? (S.sort[1] > 0 ? " ↑" : " ↓") : ""}</button></th>`;
    $("#tbl").innerHTML = `<p class="small mute">${list.length} / ${S.rows.length} ứng viên</p><div class="scroll"><table><thead><tr>${th("rank", "#")}${th("name", "Tên")}${th("total_score", "Điểm")}<th>Tin cậy</th><th class="hide-sm">Website</th><th class="hide-sm">Liên hệ công khai</th><th class="hide-sm">Hoạt động</th><th>Founder kiểm</th><th>Giai đoạn</th></tr></thead><tbody>
      ${list.map((p) => `<tr data-key="${esc(p.key)}" class="${S.sel === p.key ? "sel" : ""}"><td>${esc(p.rank)}</td><td><b>${esc(p.name)}</b><div class="small mute">${esc(p.address)}</div></td><td>${esc(p.total_score)}</td><td><span class="pill ${esc(p.confidence)}">${esc(p.confidence)}</span></td>
      <td class="hide-sm small">${p.website_url ? link(p.website_url, new URL(safeUrl(p.website_url) || "http://x").hostname) : esc(L.web[p.website_presence] ?? p.website_presence)}${p.audit ? ` <span class="pill OK">đã phân tích</span>` : ""}</td>
      <td class="hide-sm small">${esc(contactOf(p).join(", ") || "—")}</td><td class="hide-sm small">${esc(L.act[p.activity_status] ?? p.activity_status)}</td>
      <td><span class="pill ${esc(p.founder_check)}">${esc(L.check[p.founder_check] ?? p.founder_check)}</span></td><td class="small">${esc(L.stage[p.pipeline_stage])}</td></tr>`).join("")}</tbody></table></div>`;
    $("#tbl").querySelectorAll("[data-sort]").forEach((b) => (b.onclick = (e) => { e.stopPropagation(); const k = b.dataset.sort; S.sort = [k, S.sort[0] === k ? -S.sort[1] : k === "total_score" ? -1 : 1]; draw(); }));
    $("#tbl").querySelectorAll("tr[data-key]").forEach((tr) => (tr.onclick = () => openDrawer(tr.dataset.key, draw)));
  };
  const opt = (name, map, extra = "") => `<select data-f="${name}" aria-label="${esc(extra)}"><option value="">${extra}</option>${Object.entries(map).map(([k, v]) => `<option value="${esc(k)}" ${S.f[name] === k ? "selected" : ""}>${esc(v)}</option>`).join("")}</select>`;
  $("#view").innerHTML = `<h1>Danh sách ứng viên</h1><p class="sub">Xếp hạng theo điểm cơ hội (quy tắc trong config/scoring.json). Bấm một dòng để xem bằng chứng, lý do chấm điểm và thao tác.</p>
    <div class="bar">${scanPicker()}<input id="q" type="search" placeholder="Tìm tên, địa chỉ, mã" value="${esc(S.q)}" aria-label="Tìm">
    ${opt("web", L.web, "Website: tất cả")}${opt("contact", { yes: "Có liên hệ công khai", no: "Chưa có liên hệ" }, "Liên hệ: tất cả")}
    ${opt("check", { none: "Chưa kiểm", OK: "Đúng", SAI_TEN: "Sai tên", DA_DONG: "Đã đóng", SAI_WEBSITE: "Sai website" }, "Founder kiểm: tất cả")}${opt("stage", L.stage, "Giai đoạn: tất cả")}
    ${S.scan ? `<a href="/api/scans/${encodeURIComponent(S.scan)}/export.csv" download>Xuất CSV</a>` : ""}</div>
    ${S.scan ? verifyPanel() : ""}<div id="tbl"></div>`;
  bindScanPicker(prospects);
  $("#vfForm") && ($("#vfForm").onsubmit = async (e) => { e.preventDefault(); const f = new FormData(e.target);
    try { watch(await api("/api/jobs/verify", { scan: S.scan, top: +f.get("top"), lighthouse: !!f.get("lighthouse") }), async (j) => { if (j.status === "done") { S.ov = await api("/api/overview"); prospects(); } }); } catch (x) { toast(x.message); } });
  $("#q").oninput = (e) => { S.q = e.target.value; draw(); };
  $("#view").querySelectorAll("[data-f]").forEach((s) => (s.onchange = () => { S.f[s.dataset.f] = s.value; draw(); }));
  draw();
  if (S.pending) { const k = S.pending; S.pending = null; openDrawer(k, draw); } // opened from the Sales CRM
}

// Verification of the top prospects (runs on the Founder's machine: the cloud cannot open business websites).
function verifyPanel() {
  const v = S.ov.scans.find((x) => x.id === S.scan)?.verify;
  return `<details class="card" id="vfBox" ${v ? "" : "open"}><summary><b>Xác minh ứng viên</b> ${v ? `<span class="small mute">· lần gần nhất ${esc(new Date(v.run_at).toLocaleString("vi-VN"))}: website khớp ${v.website_verified_match}/${v.website_checked}, tìm thêm ${v.discovered}, đã phân tích ${v.analyzed}, có bằng chứng hoạt động ${v.active_evidence}${v.behind_proxy ? " · chạy trong môi trường có proxy, nhiều website chưa mở được" : ""}</span>` : `<span class="small mute">· chưa chạy</span>`}</summary>
    <p class="small mute">Lần lượt: mở website trong nguồn (có đúng của doanh nghiệp không), thử tên miền theo tên cho ứng viên chưa có website (chỉ nhận khi trùng số điện thoại), tìm dấu hiệu hoạt động có ngày, phân tích website khớp (ảnh, tốc độ, mobile, chuyển đổi), rồi chấm điểm lại. Chỉ đọc trang công khai, từng trang một. “Chưa tìm thấy website” không có nghĩa là không có: Founder xác nhận trong từng hồ sơ.</p>
    <form id="vfForm" class="bar"><label>Số ứng viên đầu bảng <input name="top" type="number" min="1" max="100" value="20" class="w5"></label><label class="check"><input type="checkbox" name="lighthouse"> Đo tốc độ Lighthouse (thêm 30–60 giây/website)</label><button class="primary">Xác minh</button></form>
    <div id="job"></div></details>`;
}

// Same-level samples + the public compare page, so the Founder can show a customer what a level looks like before quoting.
// Links open the password-protected preview (no production site yet). Level names follow pricing: Starter, L1–L4.
const SITE = "https://bizforge-preview.bizforge-preview.workers.dev";
const LVN = { starter: "Starter", l1: "L1", l2: "L2", l3: "L3", l4: "L4" };
function sameLevel(code) {
  const s = S.samples?.find((x) => x.code === code); if (!s) return "";
  const peers = S.samples.filter((x) => x.status === "live" && x.level === s.level && x.code !== s.code);
  return `<div class="note small">Mẫu <b>${esc(s.name)}</b> thuộc cấp <b>${esc(LVN[s.level] ?? s.level)}</b>. Cùng cấp (${peers.length}): ${peers.map((x) => `<a target="_blank" rel="noopener noreferrer" href="${SITE}${esc(x.href)}">${esc(x.name)}</a>`).join(", ") || "—"}.
    <br><a target="_blank" rel="noopener noreferrer" href="${SITE}/vi/v6/so-sanh">So sánh 5 cấp ↗</a> · <a target="_blank" rel="noopener noreferrer" href="${SITE}/vi/v6/mau?level=${esc(s.level)}">Showroom lọc cấp ${esc(LVN[s.level] ?? s.level)} ↗</a></div>`;
}

// ---------- detail drawer ----------
async function openDrawer(key, redraw) {
  S.sel = key; const p = S.rows.find((r) => r.key === key); if (!p) return;
  S.samples ??= await api("/api/samples");
  const d = $("#drawer"), live = S.samples.filter((s) => s.status === "live");
  const chosen = p.chosen_samples.length ? p.chosen_samples : [];
  const save = async (patch, msg = "Đã lưu") => { try { const st = await api("/api/crm", { scan: p.scan, id: p.prospect_id, ...patch }); Object.assign(p, { pipeline_stage: st.pipeline_stage ?? p.pipeline_stage, founder_check: st.founder_check ?? p.founder_check, crm_notes: st.notes ?? "", next_follow_up: st.next_follow_up ?? "", chosen_samples: st.chosen_samples ?? [], history: st.history ?? [] }); toast(msg); redraw?.(); } catch (e) { toast(e.message); } };
  const a = p.audit;
  d.innerHTML = `<button class="close" aria-label="Đóng">Đóng ✕</button>
  <p class="small mute">${esc(p.prospect_id)} · hạng ${esc(p.rank)} · ${esc(p.scan)}</p><h1>${esc(p.name)}</h1>
  <p><b style="font-size:20px">${esc(p.total_score)}</b>/100 · <span class="pill ${esc(p.confidence)}">tin cậy ${esc(p.confidence)}</span></p>
  <h2>Founder kiểm tra</h2><div class="bar">${Object.entries(L.check).filter(([k]) => k).map(([k, v]) => `<button data-check="${k}" ${p.founder_check === k ? 'class="primary"' : ""}>${esc(v)}</button>`).join("")}</div>
  <h2>Thông tin công khai</h2><dl class="kv">
    <dt>Ngành</dt><dd>${esc(p.industry)}</dd><dt>Địa chỉ</dt><dd>${esc(p.address)} ${p.lat ? `· <a target="_blank" rel="noopener noreferrer" href="https://www.openstreetmap.org/?mlat=${esc(p.lat)}&mlon=${esc(p.lon)}#map=19/${esc(p.lat)}/${esc(p.lon)}">bản đồ</a>` : ""}</dd>
    <dt>Website</dt><dd>${p.website_url ? link(p.website_url) : esc(L.web[p.website_presence] ?? p.website_presence)}${p.website_match ? ` <span class="small mute">(${esc(p.website_match)})</span>` : ""}${p.website_url && L.web[p.website_presence] ? `<div class="small mute">${esc(L.web[p.website_presence])}</div>` : ""}
      ${p.website_candidate ? `<div class="note small">Có thể là ${link(p.website_candidate)} (trùng tên, chưa trùng SĐT). <button type="button" data-wf="cand">Đúng website này</button></div>` : ""}
      <details class="small" ${p.website_founder ? "" : ""}><summary>Founder xác nhận website${p.website_founder ? `: ${p.website_founder.status === "NONE_CONFIRMED" ? "chưa có website" : esc(p.website_founder.url)}` : ""}</summary>
        <div class="bar"><input id="wfUrl" type="url" placeholder="https://… (website thật của doanh nghiệp)" value="${esc(p.website_founder?.url ?? "")}" aria-label="Website thật" size="28"><button type="button" data-wf="url">Lưu website</button>
        <button type="button" data-wf="none">Đã tìm, chưa có website</button>${p.website_founder ? `<button type="button" data-wf="clear">Bỏ xác nhận</button>` : ""}</div>
        <p class="mute">Tìm tên doanh nghiệp trên Google/Maps/Facebook bằng trình duyệt của anh/chị. Sau khi lưu, bấm “Xác minh lại hồ sơ này”.</p></details></dd>
    <dt>Điện thoại DN</dt><dd>${esc(p.business_phone || "—")}</dd><dt>Email DN</dt><dd>${esc(p.business_email || "—")}</dd>
    <dt>Mạng xã hội</dt><dd>${p.social_urls ? p.social_urls.split(/[ ;]+/).filter(Boolean).map((u) => link(u)).join("<br>") : "—"}</dd>
    <dt>Giờ mở cửa</dt><dd>${esc(p.opening_hours || "—")}</dd><dt>Hoạt động</dt><dd>${esc(L.act[p.activity_status] ?? p.activity_status)} <span class="small mute">${esc(p.activity_signals)}</span></dd>
    <dt>Chi nhánh</dt><dd>${esc(p.branches || "—")}</dd>
  </dl>
  <div class="bar"><button type="button" id="reverify">Xác minh lại hồ sơ này</button><span class="small mute">website, dấu hiệu hoạt động, phân tích, chấm điểm</span></div>
  <h2>Lý do chấm điểm</h2><ul class="reasons">${p.reasons.split("; ").map((r) => `<li>${esc(r)}</li>`).join("")}</ul>
  <h2>Chưa xác minh</h2><ul class="reasons small">${p.unverified_info.split("; ").filter(Boolean).map((r) => `<li>${esc(r)}</li>`).join("") || "<li>—</li>"}</ul>
  <h2>Nguồn bằng chứng</h2><ul class="reasons small">${(p.evidence.length ? p.evidence : p.evidence_urls.split(/[ ;]+/).filter(Boolean).map((url) => ({ url }))).map((e) => `<li>${esc(e.source ?? "")} ${link(e.url)} ${e.retrieved_at ? `<span class="mute">· lấy lúc ${esc(e.retrieved_at.slice(0, 16).replace("T", " "))}</span>` : ""}${e.fields ? `<div class="mute">trường: ${esc([].concat(e.fields).join(", "))}</div>` : ""}</li>`).join("")}</ul>
  <h2>Phân tích website</h2>${a ? `<p>${esc(a.website_status)} · tự động <b>${esc(a.auto_score_without_visual ?? "?")}</b>/80 · tốc độ mobile ${esc(a.lighthouse_performance_mobile ?? "?")} · mobile ${esc(a.mobile_score)} · chuyển đổi ${esc(a.conversion_score)} · <span class="small mute">${esc(a.host)}, ${esc(String(a.audited_at ?? "").slice(0, 10))}</span></p>
    <div class="shots"><img alt="Desktop ${esc(a.host)}" src="/files/audits/${encodeURIComponent(a.host)}/desktop.jpg"><img alt="Mobile ${esc(a.host)}" src="/files/audits/${encodeURIComponent(a.host)}/mobile.jpg"></div>
    <ul class="reasons small">${a.issues.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`
    : p.website_url ? `<p class="small mute">Chưa phân tích.</p><button id="analyze">Phân tích website này</button>` : `<p class="small mute">Không có website trong nguồn để phân tích.</p>`}
  <div id="job"></div>
  <h2>Mẫu đề xuất</h2><p class="small mute">Gợi ý theo ngành: ${esc(p.suggested.join(", "))}. Chọn tối đa 4 mẫu để đưa vào đề xuất.</p>
  <div class="chips">${live.map((s) => `<label class="check pill"><input type="checkbox" value="${esc(s.code)}" ${(chosen.length ? chosen : p.suggested.slice(0, 2)).includes(s.code) ? "checked" : ""}> ${esc(s.name)}${p.suggested.includes(s.code) ? " ★" : ""}</label>`).join("")}</div>
  <div id="lvHelp" style="margin-top:8px"></div>
  <div class="bar" style="margin-top:8px"><button id="saveSamples">Lưu lựa chọn mẫu</button><button id="propose" class="primary">Tạo đề xuất</button>${p.proposal ? `<button id="viewProp">Xem đề xuất</button>` : ""}</div>
  <div id="prop"></div>
  <h2>Bản demo cho khách (prototype)</h2><p class="small mute">Dựng từ một mẫu concept, chụp màn hình máy tính và điện thoại. Chỉ lưu trên máy này, có nhãn “Bản demo đề xuất” và noindex. Ba mức (thời gian là mục tiêu, chưa phải cam kết):
  <b>Nhanh</b> đổi tên, SĐT, thành phố, màu (dưới 1 phút) · <b>Cá nhân hoá</b> thêm tiêu đề, giới thiệu, dịch vụ, ảnh, nút, liên hệ, SEO (5–15 phút) · <b>Sẵn sàng bán</b> thêm kiểm tra máy tính/điện thoại, danh sách kiểm tra và bản đề xuất gửi khách (30–60 phút).</p>
  <form id="protoForm" class="form2">
    <label>Mẫu <select name="sample">${live.filter((s) => s.href.startsWith("/vi/concepts/")).map((s) => `<option value="${esc(s.code)}" ${(p.prototype?.sample ?? (chosen[0] || p.suggested[0])) === s.code ? "selected" : ""}>${esc(s.name)} · ${esc(s.industry)}</option>`).join("")}</select></label>
    <label>Tên hiển thị <input name="brand" maxlength="40" value="${esc(p.prototype?.brand ?? "")}" placeholder="Để trống: tự rút gọn từ tên"></label>
    <fieldset class="accent"><legend>Màu chính</legend><label class="check"><input type="checkbox" name="useAccent" ${p.prototype?.accent ? "checked" : ""}> Đổi màu</label><input type="color" name="accent" value="${esc(p.prototype?.accent ?? "#8A3B12")}" aria-label="Chọn màu chính"></fieldset>
    <label>Mức <select name="tier" id="protoTier">${[["quick", "Nhanh"], ["personal", "Cá nhân hoá"], ["sales", "Sẵn sàng bán"]].map(([k, v]) => `<option value="${k}" ${(p.prototype?.tier ?? "quick") === k ? "selected" : ""}>${v}</option>`).join("")}</select></label>
    <fieldset id="protoDeep" class="deep" ${(p.prototype?.tier ?? "quick") === "quick" ? "hidden" : ""}><legend>Nội dung thật (chỉ điền điều có nguồn: khách cung cấp, website hoặc trang mạng xã hội chính thức). Để trống thì giữ chữ minh hoạ của mẫu.</legend>
      <label>Câu tiêu đề <input name="tagline" maxlength="120" value="${esc(p.proto_content?.tagline ?? "")}" placeholder="VD: Chăm sóc da chuyên sâu giữa Quận 1"></label>
      <label>Đoạn giới thiệu <textarea name="lede" rows="2" maxlength="400">${esc(p.proto_content?.lede ?? "")}</textarea></label>
      <label>Chữ trên nút chính <input name="cta" maxlength="30" value="${esc(p.proto_content?.cta ?? "")}" placeholder="VD: Đặt lịch"></label>
      <label>Dịch vụ, mỗi dòng: Tên — giá — ghi chú <textarea name="services" rows="4" placeholder="Chăm sóc da cơ bản — 350.000đ — 60 phút">${esc((p.proto_content?.services ?? []).map((x) => [x.name, x.price, x.note].filter(Boolean).join(" — ")).join("\n"))}</textarea></label>
      <label>Nguồn của dịch vụ/giá <input name="services_source" maxlength="160" value="${esc(p.proto_content?.services_source ?? "")}" placeholder="VD: Bảng giá trên fanpage, xem ngày 17/12"></label>
      <label>Link ảnh của doanh nghiệp (mỗi dòng một link, ảnh của khách hoặc có giấy phép) <textarea name="images" rows="2">${esc((p.proto_content?.images ?? []).join("\n"))}</textarea></label>
      <label>Giờ mở cửa <input name="hours" maxlength="120" value="${esc(p.proto_content?.hours ?? p.opening_hours ?? "")}"></label>
      <label>Địa chỉ <input name="address" maxlength="200" value="${esc(p.proto_content?.address ?? p.address ?? "")}"></label></fieldset>
    <div class="bar" style="align-self:end;margin:0"><button class="primary">Tạo bản demo</button></div></form>
  <div id="protoOut">${protoOut(p)}</div>
  <h2>Bản gửi khách</h2><p class="small mute">1–2 trang A4 (HTML + PDF), không có giá, không có điểm nội bộ. Mặc định là bản nháp có chữ “BẢN NHÁP”; bản chính thức cần thông tin liên hệ trong <code>data/console/contact.json</code>.</p>
  <div class="bar"><button id="offer">Tạo bản nháp</button><button id="offerFinal">Tạo bản chính thức</button><span id="offerLinks">${offerLinks(p)}</span></div>
  <h2>Ước tính & báo giá (nội bộ)</h2><div id="pEst" class="small mute">Đang tải…</div><p><button type="button" id="pToEstimate">Lập ước tính cho ứng viên này</button></p>
  <h2>Bán hàng</h2><div class="bar"><label>Giai đoạn <select id="stage">${Object.entries(L.stage).map(([k, v]) => `<option value="${k}" ${p.pipeline_stage === k ? "selected" : ""}>${esc(v)}</option>`).join("")}</select></label>
    <label>Theo dõi lại <input id="fu" type="date" value="${esc(p.next_follow_up)}"></label></div>
  <label>Ghi chú<br><textarea id="notes" rows="3" style="width:100%">${esc(p.crm_notes)}</textarea></label>
  <div class="bar"><input id="logTxt" placeholder="Ghi lại một lần liên hệ (kênh, nội dung, kết quả)" style="flex:1"><button id="logBtn">Ghi</button><button id="saveCrm" class="primary">Lưu</button></div>
  <p class="small mute">Console không gửi tin nhắn hay email. Founder tự liên hệ rồi ghi kết quả ở đây.</p>
  ${p.history.length ? `<ul class="reasons small">${p.history.slice().reverse().map((h) => `<li>${esc(h.at.slice(0, 16).replace("T", " "))} · ${esc(h.stage ? "→ " + L.stage[h.stage] : h.note)}</li>`).join("")}</ul>` : ""}`;
  d.hidden = false; $(".close", d).focus();
  $(".close", d).onclick = closeDrawer;
  d.querySelectorAll("[data-check]").forEach((b) => (b.onclick = async () => { await save({ founder_check: p.founder_check === b.dataset.check ? "" : b.dataset.check }); openDrawer(key, redraw); }));
  d.querySelectorAll("[data-wf]").forEach((b) => (b.onclick = async () => { const k = b.dataset.wf;
    const w = k === "none" ? { status: "NONE_CONFIRMED" } : k === "clear" ? null : { status: "FOUND", url: k === "cand" ? p.website_candidate : $("#wfUrl", d).value.trim() };
    try { const st = await api("/api/crm", { scan: p.scan, id: p.prospect_id, website_founder: w }); p.website_founder = st.website_founder ?? null; toast("Đã lưu. Bấm “Xác minh lại hồ sơ này” để chấm điểm lại."); openDrawer(key, redraw); } catch (e) { toast(e.message); } }));
  api(`/api/estimates?customer_key=${encodeURIComponent(key)}`).then((list) => { const el = $("#pEst", d); if (!el) return;
    el.innerHTML = list.length ? `<ul>${list.flatMap((e) => e.versions.map((v) => `<li><a href="#estimator" data-est="${esc(e.id)}" data-v="${v.v}">${esc(e.id)} bản ${v.v}</a> · ${esc(vnd(v.quoted))} · ${v.status === "confirmed" ? "đã chốt" : "nháp"} · bảng giá ${esc(v.price_version)}</li>`)).join("")}</ul>` : "Chưa có ước tính. Ước tính đã chốt có thể “Áp dụng vào hồ sơ khách” khi ứng viên đã vào mục Bán hàng.";
    el.querySelectorAll("[data-est]").forEach((a) => (a.onclick = () => { E.pending = [a.dataset.est, a.dataset.v]; closeDrawer(); })); });
  $("#pToEstimate").onclick = () => { const lv = String(S.samples.find((s) => s.code === (p.prototype?.sample ?? chosen[0] ?? p.suggested[0]))?.level ?? "l1").toLowerCase().replace(/^l?(\d)$/, "l$1");
    E.draft = { ...newDraft(), customer_key: key, customer_name: p.name, title: `${p.name} · ${lv.toUpperCase()}`, level: lv, sample: p.prototype?.sample ?? chosen[0] ?? p.suggested[0] ?? "" };
    E.id = null; E.v = null; E.locked = false; closeDrawer(); location.hash = "#estimator"; };
  $("#reverify").onclick = async () => watch(await api("/api/jobs/verify", { scan: p.scan, ids: [p.prospect_id], lighthouse: false }), async (j) => { if (j.status === "done") { await loadRows(); openDrawer(key, redraw); } });
  const picked = () => [...d.querySelectorAll(".chips input:checked")].map((i) => i.value);
  const lvShow = () => { $("#lvHelp", d).innerHTML = sameLevel(picked()[0]); }; lvShow();
  d.querySelectorAll(".chips input").forEach((i) => i.addEventListener("change", lvShow));
  $("#saveSamples").onclick = () => save({ chosen_samples: picked() }, "Đã lưu mẫu");
  $("#propose").onclick = async () => { await save({ chosen_samples: picked() }, "Đang tạo đề xuất"); watch(await api("/api/jobs/proposal", { scan: p.scan, id: p.prospect_id }), async (j) => { if (j.status === "done") { p.proposal = true; showProp(); } }); };
  const showProp = async () => { $("#prop").innerHTML = `<div class="md">${esc(await api(`/api/scans/${encodeURIComponent(p.scan)}/proposals/${encodeURIComponent(p.prospect_id)}`))}</div><p class="small mute">Bản nháp để Founder đọc và sửa. Không tự gửi cho khách.</p>`; };
  $("#viewProp") && ($("#viewProp").onclick = showProp);
  const offer = async (final) => { await save({ chosen_samples: picked() }, "Đang tạo bản gửi khách"); watch(await api("/api/jobs/offer", { scan: p.scan, id: p.prospect_id, final }), async (j) => { if (j.status === "done") { await loadRows(); Object.assign(p, S.rows.find((r) => r.key === key) ?? {}); $("#offerLinks").innerHTML = offerLinks(p); } }); };
  $("#protoForm").onsubmit = async (e) => { e.preventDefault(); const f = new FormData(e.target);
    const content = Object.fromEntries(["tagline", "lede", "cta", "services", "services_source", "images", "hours", "address"].map((k) => [k, f.get(k) ?? ""]));
    watch(await api("/api/jobs/prototype", { scan: p.scan, id: p.prospect_id, sample: f.get("sample"), brand: f.get("brand"), accent: f.get("useAccent") ? f.get("accent") : "", tier: f.get("tier"), content }),
      async (j) => { if (j.status === "done") { await loadRows(); Object.assign(p, S.rows.find((r) => r.key === key) ?? {}); $("#protoOut").innerHTML = protoOut(p); bindProto(); } }); };
  $("#protoTier").onchange = (e) => { $("#protoDeep").hidden = e.target.value === "quick"; };
  const bindProto = () => $("#protoReady") && ($("#protoReady").onclick = async () => { await save({ pipeline_stage: "PROTOTYPE_READY" }, "Đã chuyển sang “Có bản mẫu”"); await loadRows(); openDrawer(key, redraw); });
  bindProto();
  $("#offer").onclick = () => offer(false); $("#offerFinal").onclick = () => offer(true);
  $("#analyze") && ($("#analyze").onclick = async () => watch(await api("/api/jobs/analyze", { url: safeUrl(p.website_url) }), async (j) => { if (j.status === "done") { await loadRows(); openDrawer(key, redraw); } }));
  // Send the date only if the Founder changed it, so the server can apply its default (stage change → auto follow-up date).
  $("#saveCrm").onclick = async () => { const fu = $("#fu").value; await save({ pipeline_stage: $("#stage").value, notes: $("#notes").value, ...(fu !== p.next_follow_up ? { next_follow_up: fu } : {}) }); $("#fu").value = p.next_follow_up; };
  $("#logBtn").onclick = async () => { const t = $("#logTxt").value.trim(); if (!t) return; await save({ log: t }, "Đã ghi"); openDrawer(key, redraw); };
  redraw?.();
}
const protoOut = (p) => { const t = p.prototype; if (!t) return ""; const u = `/files/proto/${encodeURIComponent(p.scan)}/${encodeURIComponent(p.prospect_id)}`, v = Date.parse(t.generated_at) || 0;
  return `<div class="proto"><img src="${u}/desktop.jpg?v=${v}" alt="Bản demo trên máy tính"><img src="${u}/mobile.jpg?v=${v}" alt="Bản demo trên điện thoại"></div>
  <p class="small">“${esc(t.brand)}” từ mẫu ${esc(t.sample_name)} · mức ${esc({ quick: "Nhanh", personal: "Cá nhân hoá", sales: "Sẵn sàng bán" }[t.tier ?? "quick"])}${t.duration_s ? ` · máy chạy ${t.duration_s} giây` : ""} · ${esc(new Date(t.generated_at).toLocaleString("vi-VN"))} · thay ${t.replaced.names} lần tên${t.accent ? `, màu chính → <span class="swatch" style="background:${esc(t.accent)}"></span> ${esc(t.accent)}` : ""}
  ${t.tier && t.tier !== "quick" ? ` · đã đưa vào: ${[["headline", "tiêu đề"], ["lede", "giới thiệu"], ["cta", "nút"], ["services", "dịch vụ"], ["images", "ảnh"], ["contact", "liên hệ"]].filter(([k]) => t.replaced[k]).map(([k, v]) => `${v}${t.replaced[k] > 1 ? " " + t.replaced[k] : ""}`).join(", ") || "chưa có nội dung thật"}, SEO` : ""}</p>
  ${t.qa ? `<p class="small">Kiểm tra tự động: ${Object.entries(t.qa).map(([v, q]) => `${v === "desktop" ? "máy tính" : "điện thoại"} ${q.overflow_px > 1 || q.broken_images.length || q.page_errors.length ? "có lỗi" : "đạt"}`).join(" · ")}</p>` : ""}
  ${t.checklist?.length ? `<details open><summary class="small">Founder tự kiểm tra trước khi cho khách xem</summary><ul class="small">${t.checklist.map((c) => `<li>${esc(c)}</li>`).join("")}</ul></details>` : ""}
  ${t.warnings.length ? `<ul class="reasons small warn">${t.warnings.map((w) => `<li>${esc(w)}</li>`).join("")}</ul>` : ""}
  <div class="bar"><a href="${u}/desktop-full.jpg?v=${v}" target="_blank" rel="noopener">Cả trang (máy tính)</a><a href="${u}/mobile-full.jpg?v=${v}" target="_blank" rel="noopener">Cả trang (điện thoại)</a><a href="${u}/demo.mhtml" download>Tải bản xem được (.mhtml)</a>${t.offer && p.offer_pdf ? `<a href="/api/scans/${encodeURIComponent(p.scan)}/offers/${encodeURIComponent(p.prospect_id)}.pdf" target="_blank" rel="noopener">Bản đề xuất (PDF nháp)</a>` : ""}
  ${p.pipeline_stage !== "PROTOTYPE_READY" ? `<button id="protoReady" type="button">Chuyển sang “Có bản mẫu”</button>` : ""}</div>`; };
const offerLinks = (p) => { const u = `/api/scans/${encodeURIComponent(p.scan)}/offers/${encodeURIComponent(p.prospect_id)}`; return p.offer ? `<a href="${u}.html" target="_blank" rel="noopener">Xem HTML</a>${p.offer_pdf ? ` · <a href="${u}.pdf" target="_blank" rel="noopener">Mở PDF</a>` : ""}` : ""; };
function closeDrawer() { const d = $("#drawer"); if (!d.hidden) { d.hidden = true; const k = S.sel; S.sel = null; document.querySelector(`tr[data-key="${CSS.escape(k ?? "")}"]`)?.classList.remove("sel"); } }
addEventListener("keydown", (e) => { if (e.key === "Escape") closeDrawer(); });

// ---------- sales CRM ----------
// Deals = CRM entries past "Mới tìm thấy" from every scan, plus website leads the Founder moved in. Values are what the Founder types (no price list yet).
const BOARD = ["QUALIFIED", "APPROVED_BY_FOUNDER", "PROTOTYPE_READY", "CONTACTED", "RESPONDED", "NEGOTIATION"], CLOSED_ST = ["WON", "LOST", "NO_RESPONSE"];
const CH = { ZALO: "Zalo", PHONE: "Điện thoại", EMAIL: "Email", MEET: "Gặp trực tiếp", FACEBOOK: "Facebook", INSTAGRAM: "Instagram", TIKTOK: "TikTok", WEBSITE_FORM: "Form website", OTHER: "Khác" };
const YN = { UNKNOWN: "Chưa rõ", YES: "Có", NO: "Không" };
const LV = { "": "Chưa chọn", STARTER: "Starter", L1: "L1 Premium Design", L2: "L2 Creative Motion", L3: "L3 Selective 3D", L4: "L4 Immersive 3D" };
const LOST = ["Chưa có nhu cầu", "Giá cao so với ngân sách", "Đã có đơn vị làm", "Không liên lạc được", "Đã đóng cửa", "Không phải người quyết định"];
const vnd = (n) => (n == null || n === "" ? "–" : Number(n).toLocaleString("vi-VN") + " đ");
const dmy = (d) => (d ? String(d).slice(0, 10).split("-").reverse().join("/") : "–");
const daysSince = (iso) => (iso ? Math.max(0, Math.floor((Date.now() - Date.parse(iso)) / 864e5)) : null);
const SS = { q: "", src: "", mode: "board" };

async function pipeline() {
  const d = await api("/api/deals"), today = d.today;
  const open = d.deals.filter((x) => BOARD.includes(x.stage)), won = d.deals.filter((x) => x.stage === "WON"), closed = d.deals.filter((x) => CLOSED_ST.includes(x.stage));
  const valued = open.filter((x) => x.est_value != null), due = open.filter((x) => x.date && x.date <= today);
  const rate = closed.length ? Math.round((100 * won.length) / closed.length) + "%" : "chưa có";
  const funnel = [...BOARD, ...CLOSED_ST].map((k) => [k, d.deals.filter((x) => x.stage === k).length]), max = Math.max(1, ...funnel.map(([, n]) => n));
  $("#view").innerHTML = `<h1>Bán hàng</h1><p class="sub">Mọi cơ hội bán hàng, gộp các lần quét và khách từ form website. Đưa một ứng viên vào đây bằng cách chuyển giai đoạn trong <a href="#prospects">Danh sách</a> (ví dụ “Founder đã chọn”). Console không liên hệ ai; Founder tự liên hệ rồi ghi lại.</p>
  <div class="grid">${kpi(open.length, "cơ hội đang mở")}${kpi(valued.length ? vnd(valued.reduce((s, x) => s + x.est_value, 0)) : "–", `giá trị dự kiến (${valued.length}/${open.length} cơ hội có số, Founder tự nhập)`)}
    ${kpi(due.length, "cần theo dõi (đến hạn)")}${kpi(won.length, "ký được")}${kpi(rate, "tỉ lệ ký / cơ hội đã đóng")}</div>
  <h2>Phễu</h2><table class="funnel"><caption class="vh">Số cơ hội theo giai đoạn</caption><tbody>${funnel.map(([k, n]) => `<tr><th scope="row">${esc(L.stage[k])}</th><td><span class="fbar ${CLOSED_ST.includes(k) ? k : ""}" style="width:${(100 * n) / max}%"></span></td><td class="num">${n}</td></tr>`).join("")}</tbody></table>
  ${d.leads_not_in_crm.length ? `<h2>Khách website chưa đưa vào CRM (${d.leads_not_in_crm.length})</h2><ul class="leadlist">${d.leads_not_in_crm.map((l) => `<li><b>${esc(l.business || l.name)}</b> · ${esc(l.name)} · ${esc(l.contact)}${l.interest ? ` · ${esc(l.interest)}` : ""} <span class="small mute">${esc(l.lead_id)}</span> <button data-lead="${esc(l.lead_id)}">Đưa vào CRM</button></li>`).join("")}</ul>` : ""}
  <h2>Cơ hội</h2><div class="bar"><input id="dq" type="search" placeholder="Tìm tên, người liên hệ, ghi chú" value="${esc(SS.q)}" aria-label="Tìm cơ hội">
    <select id="dsrc" aria-label="Nguồn"><option value="">Nguồn: tất cả</option><option value="SCAN" ${SS.src === "SCAN" ? "selected" : ""}>Từ quét</option><option value="WEBSITE_FORM" ${SS.src === "WEBSITE_FORM" ? "selected" : ""}>Từ form website</option></select>
    <div role="group" aria-label="Kiểu xem" class="seg"><button data-mode="board" aria-pressed="${SS.mode === "board"}">Bảng</button><button data-mode="list" aria-pressed="${SS.mode === "list"}">Danh sách</button></div>
    <a href="/api/deals.csv" download>Xuất CSV cơ hội</a><a href="/api/activities.csv" download>Xuất CSV hoạt động</a></div><div id="deals"></div>`;
  const draw = () => {
    const q = SS.q.toLowerCase(), list = d.deals.filter((x) => (!SS.src || x.source === SS.src) && (!q || `${x.name} ${x.contact_person} ${x.notes} ${x.id}`.toLowerCase().includes(q)));
    const card = (x) => `<div class="card deal${x.date && x.date < today && BOARD.includes(x.stage) ? " late" : ""}" draggable="true" data-deal="${esc(x.key)}" tabindex="0" role="button">
      <b>${esc(x.name)}</b>${x.source === "WEBSITE_FORM" ? ' <span class="pill">form</span>' : ""}<div class="small mute">${x.est_value != null ? esc(vnd(x.est_value)) + " · " : ""}${x.design_level ? esc(x.design_level) + " · " : ""}${x.date ? "hẹn " + esc(dmy(x.date)) : "chưa hẹn"}</div>
      ${x.contact_person ? `<div class="small">${esc(x.contact_person)}</div>` : ""}<div class="small mute">${daysSince(x.stage_since) ?? "?"} ngày ở giai đoạn này</div></div>`;
    $("#deals").innerHTML = !list.length ? `<div class="note">Chưa có cơ hội nào${d.deals.length ? " khớp bộ lọc" : ". Mở Danh sách, kiểm tra ứng viên và chuyển sang “Founder đã chọn”"}.</div>`
      : SS.mode === "board" ? `<div class="cols board">${[...BOARD, ...CLOSED_ST].map((k) => { const ps = list.filter((x) => x.stage === k); return `<section class="lane" data-lane="${k}" aria-label="${esc(L.stage[k])}"><h3>${esc(L.stage[k])} (${ps.length})</h3>${ps.map(card).join("")}</section>`; }).join("")}</div><p class="small mute">Kéo thẻ sang cột khác để đổi giai đoạn, hoặc mở thẻ để cập nhật.</p>`
      : `<div class="scroll"><table><caption class="vh">Danh sách cơ hội</caption><thead><tr><th scope="col">Cơ hội</th><th scope="col">Giai đoạn</th><th scope="col">Giá trị dự kiến</th><th scope="col">Hẹn</th><th scope="col" class="hide-sm">Người liên hệ</th><th scope="col" class="hide-sm">Hoạt động gần nhất</th></tr></thead><tbody>
        ${list.sort((a, b) => (a.date || "9").localeCompare(b.date || "9")).map((x) => `<tr data-deal="${esc(x.key)}" tabindex="0" class="${x.date && x.date < today && BOARD.includes(x.stage) ? "late" : ""}"><td><b>${esc(x.name)}</b><div class="small mute">${x.source === "WEBSITE_FORM" ? "Form website" : esc(x.id)}</div></td><td class="small">${esc(L.stage[x.stage])}</td><td class="small">${esc(vnd(x.est_value))}</td><td class="small">${esc(dmy(x.date))}</td><td class="small hide-sm">${esc(x.contact_person || "–")}</td><td class="small hide-sm">${esc(x.activities.at(-1)?.summary ?? "–")}</td></tr>`).join("")}</tbody></table></div>`;
    $("#deals").querySelectorAll("[data-deal]").forEach((el) => { const go = (e) => { e.preventDefault(); openDeal(d.deals.find((x) => x.key === el.dataset.deal)); }; el.onclick = go; el.onkeydown = (e) => (e.key === "Enter" || e.key === " ") && go(e);
      el.ondragstart = (e) => e.dataTransfer.setData("text/plain", el.dataset.deal); });
    $("#deals").querySelectorAll("[data-lane]").forEach((lane) => { lane.ondragover = (e) => { e.preventDefault(); lane.classList.add("over"); }; lane.ondragleave = () => lane.classList.remove("over");
      lane.ondrop = async (e) => { e.preventDefault(); lane.classList.remove("over"); const key = e.dataTransfer.getData("text/plain"), x = d.deals.find((y) => y.key === key); if (!x || x.stage === lane.dataset.lane) return;
        await saveDeal(x, { pipeline_stage: lane.dataset.lane }, `→ ${L.stage[lane.dataset.lane]}`); if (lane.dataset.lane === "LOST" && !x.lost_reason) openDeal({ ...x, stage: "LOST" }); }; });
  };
  $("#dq").oninput = (e) => { SS.q = e.target.value; draw(); };
  $("#dsrc").onchange = (e) => { SS.src = e.target.value; draw(); };
  $("#view").querySelectorAll("[data-mode]").forEach((b) => (b.onclick = () => { SS.mode = b.dataset.mode; pipeline(); }));
  $("#view").querySelectorAll("[data-lead]").forEach((b) => (b.onclick = async () => { try { await api("/api/deals/from-lead", { lead_id: b.dataset.lead }); toast("Đã đưa vào CRM"); pipeline(); } catch (e) { toast(e.message); } }));
  draw();
}
async function saveDeal(x, patch, msg = "Đã lưu") {
  const [scan, id] = x.key.split("/"); try { const st = await api("/api/crm", { scan, id, ...patch }); toast(msg); if (location.hash.startsWith("#pipeline")) await pipeline(); return st; } catch (e) { toast(e.message); }
}
function openDeal(x) {
  if (!x) return; S.sel = x.key; const d = $("#drawer"), lead = x.lead;
  const opt = (map, v) => Object.entries(map).map(([k, t]) => `<option value="${esc(k)}" ${k === (v ?? "") ? "selected" : ""}>${esc(t)}</option>`).join("");
  const timeline = [...x.activities.map((a) => ({ at: a.contacted_at, html: `<b>${esc(CH[a.channel] ?? a.channel)}</b>${a.reached_decision_maker === "YES" ? " · gặp người quyết định" : ""}: ${esc(a.summary)}${a.customer_response ? `<div class="mute">Khách: ${esc(a.customer_response)}</div>` : ""}${a.outcome ? ` <span class="pill">${esc(L.stage[a.outcome])}</span>` : ""}` })),
    ...x.history.map((h) => ({ at: h.at, html: esc(h.stage ? "→ " + L.stage[h.stage] : h.note) }))].sort((a, b) => b.at.localeCompare(a.at));
  d.innerHTML = `<button class="close" aria-label="Đóng">Đóng ✕</button>
  <p class="small mute">${x.source === "WEBSITE_FORM" ? `Khách từ form website · ${esc(x.id)}` : `${esc(x.id)} · ${esc(x.scan)}${x.score ? ` · ${esc(x.score)} điểm` : ""}`}</p><h1>${esc(x.name)}</h1>
  <dl class="kv">${x.industry ? `<dt>Ngành</dt><dd>${esc(x.industry)}</dd>` : ""}${x.address ? `<dt>Địa chỉ</dt><dd>${esc(x.address)}</dd>` : ""}${x.phone ? `<dt>ĐT công khai</dt><dd>${esc(x.phone)}</dd>` : ""}${x.website ? `<dt>Website</dt><dd>${link(x.website)}</dd>` : ""}
    ${lead ? `<dt>Khách nhập</dt><dd>${esc(lead.person)} · ${esc(lead.contact)}${lead.interest ? `<br>Quan tâm: ${esc(lead.interest)}` : ""}${lead.message ? `<br><span class="mute">${esc(lead.message)}</span>` : ""}<br><span class="small mute">Gửi lúc ${esc(lead.received_at ? new Date(lead.received_at).toLocaleString("vi-VN") : "")} · trang ${esc(lead.page_lang ?? "")}</span></dd>` : ""}</dl>
  ${x.source === "SCAN" ? `<p><a href="#prospects" id="toProspect">Hồ sơ quét, bằng chứng, đề xuất →</a></p>` : ""}
  ${x.stage === "WON" ? `<p><button id="toCustomer" class="primary">Hồ sơ khách hàng & dự án →</button></p>` : ""}
  <h2>Ước tính & báo giá</h2><div id="dealEst" class="small mute">Đang tải…</div><p><button type="button" id="toEstimate">Lập ước tính cho khách này</button></p>
  <h2>Cơ hội</h2><form id="dealForm" class="form2">
    <label>Giai đoạn <select name="pipeline_stage">${opt(L.stage, x.stage)}</select></label>
    <label>Theo dõi lại <input type="date" name="next_follow_up" value="${esc(x.date)}"></label>
    <label>Người liên hệ <input name="contact_person" maxlength="120" value="${esc(x.contact_person)}" placeholder="Tên, vai trò"></label>
    <label>Liên hệ <input name="contact_info" maxlength="160" value="${esc(x.contact_info)}" placeholder="Zalo/SĐT/email người đó"></label>
    <label>Là người quyết định? <select name="decision_maker">${opt(YN, x.decision_maker)}</select></label>
    <label>Gói dự kiến <select name="design_level">${opt(LV, x.design_level)}</select></label>
    <label>Giá trị dự kiến (đ) <input name="est_value" type="number" min="0" step="1000" inputmode="numeric" value="${esc(x.est_value ?? "")}" placeholder="Founder tự nhập"><input type="hidden" name="price_version" value=""><span class="small mute" id="priceHint"></span><button type="button" id="usePrice" hidden>Dùng giá gợi ý</button>${x.est_value_price ? `<span class="small mute" data-pv>Theo bảng giá ${esc(x.est_value_price.version)}${x.est_value_price.approved ? "" : " (đề xuất)"}</span>` : ""}</label>
    <label class="lostr" ${x.stage === "LOST" ? "" : "hidden"}>Lý do mất <input name="lost_reason" list="lostList" maxlength="300" value="${esc(x.lost_reason)}"></label>
    <datalist id="lostList">${LOST.map((r) => `<option value="${esc(r)}">`).join("")}</datalist>
    <label class="wide">Ghi chú <textarea name="notes" rows="3">${esc(x.notes)}</textarea></label>
    <div class="wide bar"><button class="primary">Lưu</button><span class="small mute">Giá trị chỉ để Founder theo dõi, không phải báo giá.</span></div></form>
  <h2>Ghi một lần liên hệ</h2><form id="actForm" class="form2">
    <label>Kênh <select name="channel">${opt(CH, "ZALO")}</select></label>
    <label>Gặp người quyết định? <select name="reached_decision_maker">${opt(YN, "UNKNOWN")}</select></label>
    <label class="wide">Đã trao đổi gì <textarea name="summary" rows="2" required maxlength="1000"></textarea></label>
    <label class="wide">Khách phản hồi <textarea name="customer_response" rows="2" maxlength="1000"></textarea></label>
    <label>Kết quả <select name="outcome"><option value="">Giữ giai đoạn</option>${opt(Object.fromEntries(Object.entries(L.stage).filter(([k]) => k !== "DISCOVERED")), "")}</select></label>
    <div class="bar"><button class="primary">Ghi</button></div></form>
  <h2>Lịch sử</h2>${timeline.length ? `<ul class="reasons small timeline">${timeline.map((t) => `<li><span class="mute">${esc(new Date(t.at).toLocaleString("vi-VN"))}</span><br>${t.html}</li>`).join("")}</ul>` : `<p class="mute small">Chưa có.</p>`}`;
  d.hidden = false; $(".close", d).focus(); $(".close", d).onclick = closeDrawer;
  const F = $("#dealForm", d);
  F.pipeline_stage.onchange = () => { F.querySelector(".lostr").hidden = F.pipeline_stage.value !== "LOST"; };
  // Suggest a value from the central draft price config when a package is picked; the Founder can overwrite it.
  const hint = async () => { const lv = F.design_level.value; const h = $("#priceHint", d); if (!lv) { h.textContent = ""; $("#usePrice", d).hidden = true; return; }
    S.pricing ??= await api("/api/pricing"); const p = S.pricing.levels[lv]; if (!p) return;
    h.textContent = `Bảng giá ${S.pricing.approved ? "" : "đề xuất (chưa duyệt) "}: mua ${vnd(p.A1)} năm đầu · 3 năm ${vnd(p.A3)} · thuê ${vnd(p.B_month)}/tháng · mua đứt ${vnd(p.C)}`;
    const b = $("#usePrice", d); b.hidden = false; b.onclick = () => { F.est_value.value = p.A1; F.price_version.value = S.pricing.version; }; };
  F.est_value.oninput = () => (F.price_version.value = ""); // typed by hand: no price version
  F.design_level.onchange = hint; hint();
  api(`/api/estimates?customer_key=${encodeURIComponent(x.key)}`).then((list) => { const el = $("#dealEst", d); if (!el) return;
    el.innerHTML = list.length ? `<ul>${list.flatMap((e) => e.versions.map((v) => `<li><a href="#estimator" data-est="${esc(e.id)}" data-v="${v.v}">${esc(e.id)} bản ${v.v}</a> · ${esc(vnd(v.quoted))} · ${v.status === "confirmed" ? "đã chốt" : "nháp"} · bảng giá ${esc(v.price_version)}</li>`)).join("")}</ul>` : "Chưa có ước tính.";
    el.querySelectorAll("[data-est]").forEach((a) => (a.onclick = () => { E.pending = [a.dataset.est, a.dataset.v]; closeDrawer(); })); });
  $("#toEstimate", d).onclick = () => { const lv = (F.design_level.value || x.design_level || "L1").toLowerCase();
    E.draft = { ...newDraft(), customer_key: x.key, customer_name: x.name, title: `${x.name} · ${lv.toUpperCase()}`, level: ["starter", "l1", "l2", "l3", "l4"].includes(lv) ? lv : "l1", sample: x.chosen_samples?.[0] ?? "" };
    E.id = null; E.v = null; E.locked = false; closeDrawer(); location.hash = "#estimator"; };
  F.onsubmit = async (e) => { e.preventDefault(); const v = Object.fromEntries(new FormData(F)); if (v.next_follow_up === x.date) delete v.next_follow_up; if (v.pipeline_stage === x.stage) delete v.pipeline_stage;
    const st = await saveDeal(x, v); if (st) reopen(x.key); };
  $("#actForm", d).onsubmit = async (e) => { e.preventDefault(); const a = Object.fromEntries(new FormData(e.target)); if (!a.outcome) delete a.outcome;
    const st = await saveDeal(x, { activity: a }, "Đã ghi"); if (st) reopen(x.key); };
  $("#toCustomer") && ($("#toCustomer").onclick = async () => { const [scan, id] = x.key.split("/"); await api("/api/customer", { scan, id }); S.pendingCust = x.key; location.hash = "#customers"; });
  $("#toProspect") && ($("#toProspect").onclick = (e) => { e.preventDefault(); S.scan = x.scan; S.pending = x.key; location.hash = "#prospects"; });
}
async function reopen(key) { const d = await api("/api/deals"); const x = d.deals.find((y) => y.key === key); if (x) openDeal(x); else closeDrawer(); }

// ---------- samples & library ----------
async function samplesView() {
  S.samples = await api("/api/samples");
  $("#view").innerHTML = `<h1>Mẫu Showroom</h1><p class="sub">${S.samples.length} mẫu trong apps/website/src/content/showroom.json. Đây là concept hoặc template có giấy phép, không phải dự án khách hàng.</p>
  <div class="thumbs">${S.samples.map((s) => `<article class="card"><img loading="lazy" alt="" src="/files/web${esc(s.shots.desktop)}"><b>${esc(s.name)}</b> <span class="small mute">${esc(s.code)}</span>
    <div class="small">${esc(s.industry)} · ${esc(s.kind === "licensed-template" ? "template có giấy phép" : s.kind)} · ${esc(s.level)} · ${esc(s.status)}</div>
    <div class="chips">${(s.palette ?? []).map((c) => `<span class="swatch" style="background:${esc(c.hex ?? c)}" title="${esc(c.hex ?? c)}"></span>`).join("")}</div>
    <div class="small"><a target="_blank" rel="noopener" href="https://bizforge-preview.bizforge-preview.workers.dev${esc(s.href)}">xem bản preview</a></div></article>`).join("")}</div>`;
}
async function library() {
  const refs = await api("/api/references"); let q = "";
  const draw = () => { const l = refs.filter((r) => !q || JSON.stringify([r.name, r.industry, r.style, r.features_tags]).toLowerCase().includes(q));
    $("#refs").innerHTML = `<p class="small mute">${l.length} / ${refs.length}</p><div class="thumbs">${l.map((r) => `<article class="card">${r.screenshots?.thumb ? `<img loading="lazy" alt="" src="/files/${esc(r.screenshots.thumb)}">` : ""}<b>${esc(r.name)}</b> <span class="small mute">${esc(r.id)}</span>
    <div class="small">${esc(r.industry)} · ${esc(r.style)}</div><div class="chips">${(r.colors ?? []).map((c) => `<span class="swatch" style="background:${esc(c)}"></span>`).join("")}</div>
    <div class="chips">${(r.features_tags ?? []).map((t) => `<span class="pill">${esc(t)}</span>`).join("")}</div><div class="small">${link(r.url, "mở website")}</div></article>`).join("")}</div>`; };
  $("#view").innerHTML = `<h1>Thư viện tham khảo</h1><p class="sub">Website tham khảo để học bố cục và cảm giác. Chỉ tham khảo, không sao chép nội dung, logo hay hình ảnh.</p><input type="search" id="rq" placeholder="Lọc theo ngành, phong cách, tag" aria-label="Lọc"><div id="refs"></div>`;
  $("#rq").oninput = (e) => { q = e.target.value.toLowerCase(); draw(); }; draw();
}

route();

// ---------- website leads ----------
async function leadsView() {
  $("#view").innerHTML = `<h1>Khách liên hệ</h1><p class="sub">Khách tự gửi form trên website BizForge. Dữ liệu nằm trong Google Sheet (tab <code>Inbound_Leads</code>); Console chỉ đọc. Cập nhật trạng thái và ghi chú trong Sheet.</p><p class="mute">Đang tải…</p>`;
  const d = await api("/api/leads");
  const when = d.fetched_at ? new Date(d.fetched_at).toLocaleString("vi-VN") : "chưa lần nào";
  const head = `<h1>Khách liên hệ</h1><p class="sub">Khách tự gửi form trên website BizForge. Dữ liệu nằm trong Google Sheet (tab <code>Inbound_Leads</code>); Console chỉ đọc. Cập nhật trạng thái và ghi chú trong Sheet.</p>
    <div class="bar"><button id="leadsReload" type="button">Tải lại</button><span class="small mute">Cập nhật lần cuối: ${esc(when)} · ${d.leads.length} khách</span></div>`;
  const warn = !d.configured ? `<div class="note">Chưa kết nối. Làm theo <code>tools/crm-webhook/README.md</code> (bước 5), rồi chạy lại Console với <code>LEADS_URL</code> và <code>LEADS_TOKEN</code>, hoặc tạo file <code>data/console/leads-config.json</code>.</div>`
    : d.error ? `<div class="note">${esc(d.error)}. Đang hiện bản lưu gần nhất.</div>` : "";
  const rows = d.leads.map((l) => `<tr>
    <td class="small">${esc(l.received_at ? new Date(l.received_at).toLocaleString("vi-VN") : "")}<br><span class="mute">${esc(l.lead_id)}</span></td>
    <td><b>${esc(l.name)}</b><br>${esc(l.contact)}</td>
    <td>${esc(l.business || "–")}<br><span class="small mute">${esc(l.industry || "")}</span></td>
    <td>${esc(l.interest || "–")}${l.link ? `<br><span class="small">${link(l.link)}</span>` : ""}</td>
    <td class="small">${esc(l.page_lang || "")} ${esc(l.page_path || "")}</td>
    <td>${esc(L.stage[l.pipeline_stage] ?? l.pipeline_stage ?? "")}</td>
    <td class="small">${l.message ? `<details><summary>Xem</summary>${esc(l.message)}</details>` : "–"}${l.founder_notes ? `<p class="mute">${esc(l.founder_notes)}</p>` : ""}</td></tr>`).join("");
  $("#view").innerHTML = head + warn + (d.leads.length ? `<div class="scroll"><table><caption class="vh">Khách liên hệ qua website</caption><thead><tr><th scope="col">Nhận lúc</th><th scope="col">Người liên hệ</th><th scope="col">Doanh nghiệp</th><th scope="col">Quan tâm</th><th scope="col">Trang</th><th scope="col">Trạng thái</th><th scope="col">Lời nhắn</th></tr></thead><tbody>${rows}</tbody></table></div>`
    : d.configured && !d.error ? `<div class="note">Chưa có khách nào gửi form.</div>` : "");
  $("#leadsReload").addEventListener("click", leadsView);
}

// ---------- follow-up reminders ----------
async function followupsView() {
  const f = await api("/api/followups"), dmy = (d) => d.split("-").reverse().join("/");
  const row = (i) => `<tr><td><b>${esc(i.name)}</b><div class="small mute">${esc(i.id)}<span class="hide-sm"> · ${esc(i.scan)}</span></div></td><td class="small">${esc(L.stage[i.stage] ?? i.stage)}</td>
    <td class="small">${i.date ? esc(dmy(i.date)) : "–"}</td><td class="small hide-sm">${esc(i.last_note || i.notes || "–")}${i.last_at ? `<div class="mute">${esc(i.last_at.slice(0, 10).split("-").reverse().join("/"))}</div>` : ""}</td>
    <td><div class="bar acts"><button data-open="${esc(i.key)}">Mở</button><button data-snooze="3" data-key="${esc(i.key)}" aria-label="Hẹn lại sau 3 ngày: ${esc(i.name)}">+3 ngày</button><button data-snooze="7" data-key="${esc(i.key)}" aria-label="Hẹn lại sau 7 ngày: ${esc(i.name)}">+7 ngày</button>${i.date ? `<button data-done="${esc(i.key)}" aria-label="Đã theo dõi xong: ${esc(i.name)}">Xong</button>` : ""}</div></td></tr>`;
  const table = (title, list, empty) => `<h2>${title} (${list.length})</h2>${list.length ? `<div class="scroll"><table><caption class="vh">${title}</caption><thead><tr><th scope="col">Doanh nghiệp</th><th scope="col">Giai đoạn</th><th scope="col">Hẹn</th><th scope="col" class="hide-sm">Lần trước</th><th scope="col">Thao tác</th></tr></thead><tbody>${list.map(row).join("")}</tbody></table></div>` : `<p class="mute">${empty}</p>`}`;
  $("#view").innerHTML = `<h1>Nhắc việc</h1><p class="sub">Lịch theo dõi của Founder, gộp mọi lần quét. Console chỉ nhắc, không gửi tin nhắn hay email cho ai. Khi chuyển sang “Đã liên hệ” mà chưa đặt ngày, Console tự hẹn sau 3 ngày; “Ký được/Mất/Không phản hồi” thì bỏ hẹn.</p>
    <div class="bar"><a href="/api/followups.ics" download>Tải file lịch (.ics)</a><span class="small mute">Nhập vào lịch điện thoại để có nhắc lúc 8:30 sáng. File có tên doanh nghiệp và SĐT công khai; nếu nhập vào lịch online thì dữ liệu nằm trên dịch vụ đó.</span></div>
    ${table("Quá hạn", f.overdue, "Không có.")}${table("Hôm nay", f.today_items, "Không có.")}${table("7 ngày tới", f.week, "Không có.")}
    ${table("Đang mở nhưng chưa hẹn ngày", f.undated, "Không có.")}${f.later.length ? table("Sau 7 ngày", f.later, "") : ""}
    <h2>Khách hàng: thu tiền, gia hạn, bàn giao (${f.customers.length})</h2>${f.customers.length ? `<ul>${f.customers.map((r) => `<li${r.late ? ' class="late"' : ""}><b>${esc(dmy(r.date))}</b> · <a href="#customers">${esc(r.name)}</a> · ${esc(r.what)}${r.late ? ' <span class="pill LOST">quá hạn</span>' : ""}</li>`).join("")}</ul>` : `<p class="mute">Không có.</p>`}
    <h2>Khách website chưa xử lý (${f.leads.length})</h2>${f.leads.length ? `<ul>${f.leads.map((l) => `<li><b>${esc(l.name)}</b> · ${esc(l.contact)}${l.business ? ` · ${esc(l.business)}` : ""}${l.interest ? ` · ${esc(l.interest)}` : ""} <span class="small mute">${esc(l.received_at ? new Date(l.received_at).toLocaleString("vi-VN") : "")} · ${esc(l.lead_id)}</span></li>`).join("")}</ul><p class="small mute">Cập nhật trạng thái trong Google Sheet, rồi bấm Tải lại ở mục <a href="#leads">Khách liên hệ</a>.</p>` : `<p class="mute">Không có (hoặc chưa kết nối Sheet).</p>`}`;
  const act = async (key, patch, msg) => { const [scan, id] = key.split("/"); try { await api("/api/crm", { scan, id, ...patch }); toast(msg); followupsView(); } catch (e) { toast(e.message); } };
  $("#view").querySelectorAll("[data-snooze]").forEach((b) => (b.onclick = () => act(b.dataset.key, { snooze_days: +b.dataset.snooze, log: `Đã theo dõi, hẹn lại sau ${b.dataset.snooze} ngày` }, `Đã hẹn lại sau ${b.dataset.snooze} ngày`)));
  $("#view").querySelectorAll("[data-done]").forEach((b) => (b.onclick = () => act(b.dataset.done, { done: true, log: "Đã theo dõi xong" }, "Đã bỏ hẹn")));
  $("#view").querySelectorAll("[data-open]").forEach((b) => (b.onclick = async () => { const k = b.dataset.open, scan = k.split("/")[0];
    if (scan === "_lead") return openDeal((await api("/api/deals")).deals.find((x) => x.key === k)); // website lead: deal panel
    S.scan = scan; await loadRows(); openDrawer(k, followupsView); }));
}

// ---------- customers & projects ----------
// Won deals: customer profile, project checklist, payments, renewals and costs (crm/schema.md). Amounts are what the Founder records.
const LIST_UI = {
  payments: { title: "Thanh toán", cols: [["type", "Loại", "text", "Đặt cọc / Đợt 2 / Gia hạn"], ["amount", "Số tiền (đ)", "number"], ["due_date", "Hạn", "date"], ["paid_at", "Đã thu ngày", "date"], ["method", "Hình thức", "text", "Chuyển khoản"], ["invoice_ref", "Chứng từ", "text"]] },
  renewals: { title: "Gia hạn", cols: [["item", "Hạng mục", "text", "Tên miền / Hosting / Bảo trì"], ["expires_at", "Hết hạn", "date"], ["renewal_price", "Giá gia hạn (đ)", "number"], ["status", "Trạng thái", "select"], ["notes", "Ghi chú", "text"]] },
  costs: { title: "Chi phí", cols: [["date", "Ngày", "date"], ["category", "Loại", "select"], ["amount", "Số tiền (đ)", "number"], ["hours", "Giờ làm", "number"], ["description", "Mô tả", "text"]] },
};
const CAT = { API: "API", AI_TOKENS: "AI tokens", HOSTING: "Hosting", DOMAIN: "Tên miền", ASSETS: "Tài nguyên (ảnh, font)", LABOR: "Nhân công", OTHER: "Khác" };
async function customersView() {
  const [cu, dl] = await Promise.all([api("/api/customers"), api("/api/deals")]);
  const won = dl.deals.filter((x) => x.stage === "WON" && !cu.customers.some((c) => c.key === x.key));
  const sum = (k) => cu.customers.reduce((s, c) => s + (c.money[k] ?? 0), 0);
  $("#view").innerHTML = `<h1>Khách hàng & dự án</h1><p class="sub">Khách đã ký: hồ sơ, tiến độ dự án, thanh toán, gia hạn và chi phí. Số tiền do Founder ghi lại; Console không gửi hoá đơn hay tin nhắn cho khách. Hạn thu tiền và gia hạn hiện trong <a href="#followups">Nhắc việc</a>.</p>
    <div class="grid">${kpi(cu.customers.length, "khách hàng")}${kpi(cu.customers.filter((c) => c.progress < 100).length, "dự án đang làm")}${kpi(vnd(sum("cash_collected")), "đã thu")}${kpi(vnd(sum("receivable")), "còn phải thu")}${kpi(vnd(sum("costs_to_date")), "chi phí đã ghi")}</div>
    ${won.length ? `<h2>Đã ký nhưng chưa có hồ sơ (${won.length})</h2><ul class="leadlist">${won.map((x) => `<li><b>${esc(x.name)}</b> <button data-make="${esc(x.key)}">Tạo hồ sơ khách hàng</button></li>`).join("")}</ul>` : ""}
    <h2>Danh sách</h2>${cu.customers.length ? `<div class="scroll"><table><caption class="vh">Khách hàng</caption><thead><tr><th scope="col">Khách hàng</th><th scope="col">Tiến độ</th><th scope="col">Đã thu / còn lại</th><th scope="col" class="hide-sm">Gia hạn gần nhất</th></tr></thead><tbody>
      ${cu.customers.map((c) => `<tr data-cust="${esc(c.key)}" tabindex="0"><td><b>${esc(c.customer.legal_name || c.name)}</b><div class="small mute">${esc(c.customer.customer_id)} · ký ${esc(dmy(c.customer.signed_at || c.customer.won_at))}</div></td>
        <td><div class="prog" role="img" aria-label="Tiến độ ${c.progress}%"><span style="width:${c.progress}%"></span></div><span class="small">${c.progress}%</span></td>
        <td class="small">${esc(vnd(c.money.cash_collected))} / ${esc(vnd(c.money.receivable))}${c.overdue_payments ? ` <span class="pill LOST">${c.overdue_payments} quá hạn</span>` : ""}</td>
        <td class="small hide-sm">${c.next_renewal ? `${esc(c.next_renewal.item)} · ${esc(dmy(c.next_renewal.expires_at))}` : "–"}</td></tr>`).join("")}</tbody></table></div>`
      : `<div class="note">Chưa có khách hàng. Khi một cơ hội chuyển sang “Ký được”, tạo hồ sơ ở đây hoặc trong mục Bán hàng.</div>`}`;
  $("#view").querySelectorAll("[data-make]").forEach((b) => (b.onclick = async () => { const [scan, id] = b.dataset.make.split("/"); const c = await api("/api/customer", { scan, id }); toast("Đã tạo " + c.customer.customer_id); await customersView(); openCustomer(c, cu); }));
  $("#view").querySelectorAll("[data-cust]").forEach((el) => { const go = () => openCustomer(cu.customers.find((c) => c.key === el.dataset.cust), cu); el.onclick = go; el.onkeydown = (e) => e.key === "Enter" && go(); });
  if (S.pendingCust) { const k = S.pendingCust; S.pendingCust = null; openCustomer(cu.customers.find((c) => c.key === k), cu); } // opened from Bán hàng
}
function openCustomer(c, meta) {
  if (!c) return; S.sel = c.key; const d = $("#drawer"), cu = c.customer, [scan, id] = c.key.split("/");
  const post = async (b, msg = "Đã lưu") => { try { const n = await api("/api/customer", { scan, id, ...b }); toast(msg); if (location.hash.startsWith("#customers")) customersView(); openCustomer(n, meta); } catch (e) { toast(e.message); } };
  const input = (name, label, type, val, ph = "", opts) => type === "select" ? `<label>${label}<select name="${name}">${opts.map(([k, t]) => `<option value="${esc(k)}" ${k === val ? "selected" : ""}>${esc(t)}</option>`).join("")}</select></label>`
    : `<label>${label}<input name="${name}" type="${type}" value="${esc(val ?? "")}" placeholder="${esc(ph)}" ${type === "number" ? 'min="0" step="1000" inputmode="numeric"' : ""}></label>`;
  const optsFor = (list, k) => k === "status" ? meta.lists.renewals.status.map((s) => [s, s]) : k === "category" ? meta.lists.costs.category.map((s) => [s, CAT[s] ?? s]) : null;
  const section = (list) => { const U = LIST_UI[list], rows = cu[list];
    return `<h2>${U.title} (${rows.length})</h2>${rows.length ? `<div class="scroll"><table class="small"><caption class="vh">${U.title}</caption><thead><tr>${U.cols.map(([, l]) => `<th scope="col">${l}</th>`).join("")}<th scope="col">Thao tác</th></tr></thead><tbody>
      ${rows.map((r) => `<tr>${U.cols.map(([k, , t]) => `<td>${t === "number" ? esc(r[k] == null ? "–" : Number(r[k]).toLocaleString("vi-VN")) : t === "date" ? esc(dmy(r[k])) : esc(k === "category" ? CAT[r[k]] ?? r[k] : r[k] || "–")}</td>`).join("")}
        <td><div class="bar acts">${list === "payments" && !r.paid_at ? `<button data-paid="${esc(r.id)}">Đã thu hôm nay</button>` : ""}${list === "renewals" && !["Đã gia hạn", "Không gia hạn"].includes(r.status) ? `<button data-renewed="${esc(r.id)}">Đã gia hạn</button>` : ""}<button data-del="${esc(r.id)}" data-list="${list}" aria-label="Xoá ${esc(r.id)}">Xoá</button></div></td></tr>`).join("")}</tbody></table></div>` : ""}
      <details><summary>Thêm ${U.title.toLowerCase()}</summary><form class="form2 addrow" data-list="${list}">${U.cols.map(([k, l, t, ph]) => input(k, l, t, k === "status" ? "Chưa liên hệ" : k === "category" ? "HOSTING" : "", ph, optsFor(list, k))).join("")}<div class="bar" style="align-self:end;margin:0"><button class="primary">Thêm</button></div></form></details>`; };
  d.innerHTML = `<button class="close" aria-label="Đóng">Đóng ✕</button>
  <p class="small mute">${esc(cu.customer_id)} · ký được ${esc(dmy(cu.won_at))}</p><h1>${esc(cu.legal_name || c.name)}</h1>
  <dl class="kv"><dt>Giá trị hợp đồng</dt><dd>${esc(vnd(c.money.contract_value))}</dd><dt>Đã thu</dt><dd>${esc(vnd(c.money.cash_collected))}</dd><dt>Còn phải thu</dt><dd>${esc(vnd(c.money.receivable))}</dd>
    <dt>Chi phí đã ghi</dt><dd>${esc(vnd(c.money.costs_to_date))}</dd><dt>Lãi đóng góp (đã thu − chi phí)</dt><dd>${esc(vnd(c.money.contribution_margin))}</dd></dl>
  <p class="small mute">Tiền khách trả trước cho nhiều năm chưa phải lợi nhuận ngay: còn chi phí vận hành các năm sau.</p>
  <h2>Tiến độ dự án · ${c.progress}%</h2><ul class="steps">${c.steps.map((s) => `<li><label class="check"><input type="checkbox" data-step="${s.key}" ${s.done ? "checked" : ""}> ${esc(s.label)}</label>${s.done ? ` <span class="small mute">${esc(dmy(s.done))}</span>` : ""}</li>`).join("")}</ul>
  <h2>Hồ sơ & hợp đồng</h2>
  <dl class="kv" id="priceSnap"><dt>Báo giá áp dụng</dt><dd>${cu.estimate_ref ? `${esc(cu.estimate_ref)} · ${esc(vnd(cu.quote_snapshot?.quoted))} · bảng giá ${esc(cu.quote_snapshot?.price_version)}${cu.quote_snapshot?.price_approved ? "" : " (đề xuất)"}` : "Chưa áp dụng ước tính đã chốt (tab Ước tính)"}</dd>
    <dt>Chốt giá khi ký</dt><dd>${cu.signed_snapshot ? `${esc(dmy(cu.signed_snapshot.signed_at))} · ${esc(vnd(cu.signed_snapshot.design_fee))} · bảng giá ${esc(cu.signed_snapshot.price_version)} (khoá, không đổi theo bảng giá mới)` : "Lưu khi nhập ngày ký"}</dd></dl>
  <form id="custForm" class="form2">
    ${input("legal_name", "Tên pháp lý / tên khách", "text", cu.legal_name, c.name)}${input("tax_code", "MST (nếu có)", "text", cu.tax_code)}
    ${input("contact_person", "Người liên hệ", "text", cu.contact_person ?? c.contact_person)}${input("decision_maker", "Người quyết định", "text", cu.decision_maker)}
    ${input("website_name", "Website / tên miền", "text", cu.website_name, "vd: tenquan.vn")}${input("design_fee", "Giá trị hợp đồng (đ)", "number", cu.design_fee)}
    ${input("signed_at", "Ngày ký", "date", cu.signed_at)}${input("service_start", "Bắt đầu", "date", cu.service_start)}${input("service_end", "Hạn bàn giao", "date", cu.service_end)}
    ${input("commercial_model", "Mô hình (đề xuất, chờ duyệt)", "select", cu.commercial_model ?? "", "", [["", "Chưa chọn"], ["A", "A · Mua & vận hành"], ["B", "B · Thuê theo tháng"], ["C", "C · Mua đứt, bàn giao mã nguồn"]])}
    ${input("design_level", "Gói", "select", cu.design_level ?? c.design_level ?? "", "", Object.entries(LV))}${input("address", "Địa chỉ khách (theo giấy tờ)", "text", cu.address)}
    ${input("language", "Ngôn ngữ website", "text", cu.language, "vi, en")}${input("infrastructure", "Hạ tầng (hosting, CMS, tên miền)", "text", cu.infrastructure)}${input("contract_file_url", "Link file hợp đồng", "url", cu.contract_file_url)}
    <label class="wide">Ghi chú<textarea name="notes" rows="2">${esc(cu.notes ?? "")}</textarea></label><div class="bar wide"><button class="primary">Lưu hồ sơ</button></div></form>
  <h2>Hợp đồng (bản nháp)</h2><p class="small mute">Tạo từ hồ sơ ở trên; thông tin thiếu hiện thành ô đỏ. Giá, số giờ bảo trì, bảo hành để trống cho đến khi bảng giá được duyệt. Nên nhờ luật sư xem trước khi ký.</p>
  <div class="bar"><button id="mkContract">Tạo bản nháp hợp đồng</button><span id="contractLinks">${c.contract ? `<a href="/files/contracts/${esc(cu.customer_id)}.html" target="_blank" rel="noopener">Xem HTML</a>${c.contract_pdf ? ` · <a href="/files/contracts/${esc(cu.customer_id)}.pdf" target="_blank" rel="noopener">Mở PDF</a>` : ""}` : ""}</span></div><div id="job"></div>
  ${section("payments")}${section("renewals")}${section("costs")}`;
  d.hidden = false; $(".close", d).focus(); $(".close", d).onclick = closeDrawer;
  $("#mkContract").onclick = async () => watch(await api("/api/jobs/contract", { scan, id }), async (j) => { if (j.status === "done") { const m = await api("/api/customers"); openCustomer(m.customers.find((x) => x.key === c.key), m); } });
  $("#custForm").onsubmit = (e) => { e.preventDefault(); post({ patch: Object.fromEntries(new FormData(e.target)) }); };
  d.querySelectorAll("[data-step]").forEach((i) => (i.onchange = () => post({ step: i.dataset.step, done: i.checked }, i.checked ? "Đã xong bước" : "Đã bỏ đánh dấu")));
  d.querySelectorAll("form.addrow").forEach((f) => (f.onsubmit = (e) => { e.preventDefault(); post({ list: f.dataset.list, item: Object.fromEntries(new FormData(f)) }, "Đã thêm"); }));
  d.querySelectorAll("[data-del]").forEach((b) => (b.onclick = () => confirm(`Xoá ${b.dataset.del}?`) && post({ list: b.dataset.list, remove: b.dataset.del }, "Đã xoá")));
  const today = new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
  d.querySelectorAll("[data-paid]").forEach((b) => (b.onclick = () => post({ list: "payments", item_id: b.dataset.paid, item: { paid_at: today } }, "Đã ghi nhận thu tiền")));
  d.querySelectorAll("[data-renewed]").forEach((b) => (b.onclick = () => post({ list: "renewals", item_id: b.dataset.renewed, item: { status: "Đã gia hạn" } }, "Đã ghi nhận gia hạn")));
}

// ---------- settings (local files in data/console, never committed) ----------
async function settingsView() {
  const st = await api("/api/settings"), c = st.contact, ok = (b) => `<span class="pill ${b ? "OK" : "LOST"}">${b ? "Đã có" : "Chưa có"}</span>`;
  const f = (k, label, ph = "", type = "text") => `<label>${label}<input name="${k}" type="${type}" value="${esc(c[k] ?? "")}" placeholder="${esc(ph)}"></label>`;
  $("#view").innerHTML = `<h1>Cài đặt</h1><p class="sub">Lưu trong <code>data/console</code> trên máy này, không đưa lên GitHub, không gửi đi đâu. Khoá và token chỉ ghi, Console không hiện lại.</p>
  <h2>Việc còn thiếu</h2><ul class="steps">
    <li>${ok(st.contact_ok)} Thông tin liên hệ BizForge (cần cho bản đề xuất chính thức và hợp đồng)</li>
    <li>${ok(st.youtube_key)} YouTube API key (cho Quét creator)</li>
    <li>${ok(st.leads_url && st.leads_token)} Kết nối Google Sheet khách liên hệ (đọc form website)</li></ul>
  <h2>Liên hệ BizForge</h2><p class="small mute">Hiện ở chân bản đề xuất gửi khách và trong hợp đồng nháp. Để trống mục nào thì mục đó không hiện. Chỉ điền thông tin thật.</p>
  <form id="ctForm" class="form2">${f("brand", "Thương hiệu", "BizForge")}${f("contact_name", "Người liên hệ")}${f("role", "Chức danh", "Founder")}${f("phone", "Điện thoại", "", "tel")}${f("zalo", "Zalo")}${f("email", "Email", "", "email")}
    ${f("website", "Website")}${f("legal_name", "Tên pháp nhân")}${f("tax_id", "Mã số thuế")}<label class="wide">Địa chỉ<input name="address" value="${esc(c.address ?? "")}"></label>
    <div class="bar wide"><button class="primary">Lưu liên hệ</button></div></form>
  <h2>YouTube API key</h2><p class="small mute">Tạo miễn phí: Google Cloud Console → tạo dự án → bật “YouTube Data API v3” → Credentials → Create API key (không cần bật thanh toán). Nên giới hạn key chỉ cho YouTube Data API.</p>
  ${st.youtube_from_env ? `<p class="note small">Đang dùng key từ biến môi trường YOUTUBE_API_KEY.</p>` : ""}
  <form id="ytForm" class="bar"><input name="key" type="password" autocomplete="off" placeholder="${st.youtube_key ? "Đã lưu (nhập để thay)" : "Dán API key"}" aria-label="YouTube API key" size="44"><button class="primary">Lưu key</button>${st.youtube_key && !st.youtube_from_env ? `<button type="button" id="ytDel">Xoá key</button>` : ""}</form>
  <h2>Google Sheet khách liên hệ</h2><p class="small mute">Làm theo <code>tools/crm-webhook/README.md</code>: dán URL Web app (<code>…/exec</code>) và TOKEN đã đặt trong Script properties, bật <code>ALLOW_READ=yes</code>.</p>
  ${st.leads_from_env ? `<p class="note small">Đang dùng LEADS_URL / LEADS_TOKEN từ biến môi trường.</p>` : ""}
  <form id="ldForm" class="form2"><label>URL Web app<input name="url" type="url" value="${esc(st.leads_url)}" placeholder="https://script.google.com/macros/s/…/exec"></label>
    <label>Token<input name="token" type="password" autocomplete="off" placeholder="${st.leads_token ? "Đã lưu (nhập để thay)" : "TOKEN"}"></label><div class="bar wide"><button class="primary">Lưu kết nối</button><a href="#leads">Thử tải khách liên hệ</a></div></form>`;
  const save = async (b, msg) => { try { await api("/api/settings", b); toast(msg); settingsView(); } catch (e) { toast(e.message); } };
  $("#ctForm").onsubmit = (e) => { e.preventDefault(); save({ contact: Object.fromEntries(new FormData(e.target)) }, "Đã lưu liên hệ"); };
  $("#ytForm").onsubmit = (e) => { e.preventDefault(); const k = new FormData(e.target).get("key").trim(); if (k) save({ youtube_key: k }, "Đã lưu key"); };
  $("#ytDel") && ($("#ytDel").onclick = () => confirm("Xoá YouTube API key khỏi máy này?") && save({ youtube_key: "" }, "Đã xoá key"));
  $("#ldForm").onsubmit = (e) => { e.preventDefault(); const v = Object.fromEntries(new FormData(e.target)); save({ leads: { url: v.url, ...(v.token ? { token: v.token } : {}) } }, "Đã lưu kết nối"); };
}

// ---------- Internal Estimator (Hybrid Estimation §11) ----------
// Founder-only: package + catalog items with per-role hours, rates, cost, minimum/recommended/list/quoted price, warnings.
// Saving creates a new version with a price snapshot; a confirmed version is locked. Never auto-approves a risky quote.
const ROLES = [["ba", "BA"], ["design", "Design"], ["dev", "Dev"], ["qa", "QA"], ["deploy", "Deploy"]];
// Founder 17/12: ≥40% target, 25–40% Founder review, <25% risk (reason needed), below total cost = loss (never confirmed).
const RISK = { target: ["OK", "Đạt mục tiêu"], review: ["MEDIUM", "Founder xem xét"], risk: ["LOST", "Rủi ro"], loss: ["LOST", "LỖ"],
  ok: ["OK", "Đạt biên mục tiêu"], below_target: ["MEDIUM", "Dưới biên mục tiêu"], below_floor: ["LOST", "Dưới biên sàn"], loss_if_buffer: ["LOST", "Lỗ nếu dùng hết buffer"] }; // last four: versions saved before 17/12
const pc = (v) => (v == null ? "–" : Math.round(v * 100) + "%");
const ES_LV = { starter: "Starter", l1: "L1", l2: "L2", l3: "L3", l4: "L4" };
const E = { cat: null, draft: null, id: null, v: null, locked: false };
const newDraft = () => ({ kind: "contract", months_left: 12, title: "", customer_name: "", customer_key: "", sample: "", level: "l1", model: "A", years: 1, items: [], rates: {}, package_hours: "", quote_price: "" });

async function estimatorView() {
  E.cat ??= await api("/api/estimation");
  S.samples ??= await api("/api/samples");
  E.draft ??= newDraft();
  const list = await api("/api/estimates");
  if (E.pending) { const [pid, pv] = E.pending; E.pending = null; setTimeout(() => openEstimate(pid, pv), 0); }
  $("#view").innerHTML = `<h1>Ước tính nội bộ</h1><p class="sub">Chỉ dùng nội bộ: giờ, chi phí, biên lợi nhuận không bao giờ hiện cho khách. Giá khách thấy lấy từ bảng giá trung tâm (<code>pricing.json</code>, phiên bản ${esc(E.cat.price_version)}, chưa duyệt). Danh mục: <code>config/estimation.json</code>.</p>
    <div class="bar"><button id="esNew">Ước tính mới</button>${list.length ? `<label>Mở <select id="esOpen"><option value="">–</option>${list.map((e) => `<option value="${esc(e.id)}">${esc(e.id)} · ${esc(e.title || e.customer_name || "")} (${e.versions.length} bản)</option>`).join("")}</select></label>` : ""}</div>
    <div id="esForm"></div>
    <h2>Các ước tính đã lưu</h2>${list.length ? `<div class="scroll" tabindex="0" role="region" aria-label="Các ước tính đã lưu"><table><caption class="vh">Ước tính</caption><thead><tr><th scope="col">Mã</th><th scope="col">Bản</th><th scope="col">Trạng thái</th><th scope="col" class="n">Giờ ước tính / thực tế</th><th scope="col" class="n">Giá báo</th><th scope="col">Biên</th><th scope="col">Xuất</th></tr></thead><tbody>
      ${list.flatMap((e) => e.versions.map((v) => `<tr><td><button class="linkish" data-open="${esc(e.id)}" data-v="${v.v}">${esc(e.id)}</button><div class="small mute">${esc(e.title || e.customer_name || "")}</div></td><td>v${v.v}<div class="small mute">${esc(dmy(v.saved_at))} · giá ${esc(v.price_version)}</div></td>
        <td>${v.status === "confirmed" ? `<span class="pill OK">Đã chốt</span>` : `<span class="pill">Nháp</span>`}</td>
        <td class="n">${v.hours} / ${v.actual ? `${v.actual.hours} <span class="small ${v.actual.diff > 0 ? "bad" : "mute"}">(${v.actual.diff > 0 ? "+" : ""}${v.actual.diff})</span>` : "–"}</td>
        <td class="n">${esc(vnd(v.quoted))}</td><td><span class="pill ${RISK[v.risk]?.[0] ?? ""}" title="${esc(RISK[v.risk]?.[1] ?? "")}">${pc(v.margin)}</span></td>
        <td class="small"><a href="/api/estimates/${encodeURIComponent(e.id)}/${v.v}.csv">CSV</a> · <a href="/api/estimates/${encodeURIComponent(e.id)}/${v.v}/print" target="_blank" rel="noopener">In/PDF</a></td></tr>`)).join("")}</tbody></table></div>`
      : `<div class="note">Chưa có ước tính nào được lưu.</div>`}`;
  $("#esNew").onclick = () => { E.draft = newDraft(); E.id = null; E.v = null; E.locked = false; renderEstimate(); };
  $("#esOpen")?.addEventListener("change", (ev) => ev.target.value && openEstimate(ev.target.value));
  $("#view").querySelectorAll("[data-open]").forEach((b) => (b.onclick = () => openEstimate(b.dataset.open, b.dataset.v)));
  renderEstimate();
}
async function openEstimate(id, v) {
  const e = await api(`/api/estimates/${encodeURIComponent(id)}${v ? "/" + v : ""}`);
  E.draft = structuredClone(e.version.draft); E.id = id; E.v = e.version.v; E.locked = e.version.status === "confirmed"; E.version = e.version;
  renderEstimate(); $("#esForm").scrollIntoView({ block: "start" });
}
const esNum = (v) => (v === "" || v == null ? "" : +v);
async function renderEstimate() {
  const d = E.draft, C = E.cat, cat = Object.fromEntries(C.catalog.map((x) => [x.id, x])), dis = E.locked ? "disabled" : "";
  let r; try { r = await api("/api/estimate/calc", d); } catch (e) { $("#esForm").innerHTML = `<div class="note">Lỗi: ${esc(e.message)}</div>`; return; }
  const groups = [["PG-", "Trang"], ["LY-", "Bố cục"], ["DATA-", "Dữ liệu"], ["FM-", "Form"], ["BK-", "Đặt lịch"], ["API-", "API"], ["FP-", "Gói chức năng"], ["OP-", "Vận hành"]];
  $("#esForm").innerHTML = `<div class="card">
    ${E.id ? `<p class="small">${esc(E.id)} · bản ${E.v}${E.locked ? ` · <span class="pill OK">Đã chốt ${esc(dmy(E.version.confirmed_at))}</span> (khoá, chỉ lưu thành bản mới)` : ""}</p>` : ""}
    <div class="form2">
      <label>Tên ước tính <input id="esTitle" value="${esc(d.title)}" ${dis}></label>
      <label>Khách hàng <input id="esCust" value="${esc(d.customer_name)}" placeholder="tên khách / mã cơ hội" ${dis}></label>
      <label>Mẫu <select id="esSample" ${dis}><option value="">–</option>${S.samples.filter((s) => s.status === "live").map((s) => `<option value="${esc(s.code)}" ${s.code === d.sample ? "selected" : ""}>${esc(s.code)} ${esc(s.name)} (${esc(ES_LV[s.level])})</option>`).join("")}</select></label>
      <label>Loại ước tính <select id="esKind" ${dis}><option value="contract" ${d.kind !== "addon" ? "selected" : ""}>Hợp đồng mới</option><option value="addon" ${d.kind === "addon" ? "selected" : ""}>Bổ sung chức năng giữa kỳ</option></select></label>
      ${d.kind === "addon" ? `<label>Số tháng còn lại của hợp đồng <input id="esMonths" type="number" min="1" max="60" value="${esc(d.months_left ?? 12)}" ${dis}></label>` : ""}
      <label>${d.kind === "addon" ? "Gói hiện tại" : "Gói thiết kế"} <select id="esLevel" ${dis}>${C.levels.map((l) => `<option value="${l}" ${l === d.level ? "selected" : ""}>${ES_LV[l]}</option>`).join("")}</select></label>
      ${d.kind === "addon" ? "" : `<label>Mô hình <select id="esModel" ${dis}>${["A", "B", "C"].map((m) => `<option ${m === d.model ? "selected" : ""}>${m}</option>`).join("")}</select></label>
      <label>Thời hạn (năm) <select id="esYears" ${dis || (d.model === "C" ? "disabled" : "")}>${[1, 2, 3, 5].map((y) => `<option ${y === +d.years ? "selected" : ""}>${y}</option>`).join("")}</select></label>
      <label>Giờ gói (để trống = chuẩn ${r.package_hours}) <input id="esPkgH" type="number" min="0" step="0.5" value="${esc(d.package_hours)}" ${dis}></label>`}
    </div>
    ${d.sample ? sameLevel(d.sample) : ""}
    <details id="esRates" ${E.ratesOpen ? "open" : ""}><summary>Đơn giá & giả định (nội bộ)</summary><div class="form2">
      <label>Cách tính nhân công <select id="esMode" ${dis}><option value="blended" ${d.rates.rate_mode !== "roles" ? "selected" : ""}>Đơn giá chung (${esc(vnd(C.defaults.hour_cost))}/giờ)</option><option value="roles" ${d.rates.rate_mode === "roles" ? "selected" : ""}>Theo vai trò</option></select></label>
      ${[["hour_cost", "Đơn giá giờ chung (đ)"], ["ai_cost_per_hour", "Chi phí AI/giờ (đ)"], ["sales_hours", "Giờ bán hàng/hợp đồng"], ["addon_sales_hours", "Giờ bán hàng/bổ sung"], ["edit_usage", "Tỷ lệ dùng giờ chỉnh"], ["tax_pct", "Thuế % doanh thu"], ["target_margin", "Biên tham chiếu giá đề xuất (0–1)"], ["floor_margin", "Biên sàn giá tối thiểu (0–1)"], ["band_target", "Ngưỡng đạt mục tiêu (0–1)"], ["band_review", "Ngưỡng cần xem xét (0–1)"]]
        .map(([k, l]) => `<label>${l} <input data-rate="${k}" type="number" step="any" min="0" value="${esc(d.rates[k] ?? "")}" placeholder="${esc(C.defaults[k])}" ${dis}></label>`).join("")}
    </div>
    ${d.rates.rate_mode === "roles" ? `<p class="small"><b>Đơn giá theo vai trò (đ/giờ)</b> · giả định nội bộ, không hiển thị cho khách</p><div class="form2">${Object.entries(C.defaults.role_rates).map(([k, v]) => `<label>${esc(C.defaults.role_labels[k])} <input data-rr="${k}" type="number" min="0" step="10000" value="${esc(d.rates.role_rates?.[k] ?? "")}" placeholder="${esc(v)}" ${dis}></label>`).join("")}</div>` : ""}
    <p class="small mute">Buffer theo độ phức tạp: ${Object.entries(C.defaults.buffer).map(([k, v]) => `${k} ${v == null ? "ES" : Math.round(v * 100) + "%"}`).join(" · ")}. Hạ tầng/năm theo gói từ <code>config/cost-assumptions.json</code>.</p></details>
    <h3>Hạng mục thêm</h3>
    ${d.items.length ? `<div class="scroll" tabindex="0" role="region" aria-label="Hạng mục thêm"><table><thead><tr><th>Hạng mục</th><th class="n">SL</th><th>Mức</th>${ROLES.map(([, l]) => `<th class="n">${l}</th>`).join("")}<th class="n">Giờ</th><th class="n">Giá/đv</th><th class="n">Thành tiền</th><th></th></tr></thead><tbody>
      ${d.items.map((it, i) => { const c = cat[it.id], line = r.lines[i], hrs = it.hours ?? c?.effort ?? {}; const covered = r.covered.includes(it.id);
        return `<tr><td>${esc(it.id)} ${esc(c?.name ?? "")}${covered ? ` <span class="pill">đã gồm trong gói khác</span>` : ""}<div class="small mute">${esc(c?.standard_scope ?? "")}</div><input data-i="${i}" data-k="note" aria-label="Ghi chú ${esc(it.id)}" value="${esc(it.note ?? "")}" placeholder="ghi chú" class="small" ${dis}></td>
          <td class="n"><input data-i="${i}" data-k="qty" aria-label="Số lượng ${esc(it.id)}" type="number" min="1" value="${esc(it.qty ?? 1)}" class="w5" ${dis}></td>
          <td><select data-i="${i}" data-k="complexity" aria-label="Độ phức tạp ${esc(it.id)}" ${dis}>${["", "Simple", "Standard", "Advanced", "Custom"].map((x) => `<option value="${x}" ${x === (it.complexity ?? "") ? "selected" : ""}>${x || c?.complexity || "–"}</option>`).join("")}</select></td>
          ${ROLES.map(([k]) => `<td class="n"><input data-i="${i}" data-role="${k}" aria-label="Giờ ${k} ${esc(it.id)}" type="number" min="0" step="0.1" value="${esc(hrs[k] ?? 0)}" class="w5" ${dis}></td>`).join("")}
          <td class="n">${line ? +line.hours.toFixed(2) : ""}</td>
          <td class="n"><input data-i="${i}" data-k="price" aria-label="Giá/đv ${esc(it.id)}" type="number" min="0" step="10000" value="${esc(it.price ?? "")}" placeholder="${esc(c?.price ?? "ES")}" class="w8" ${dis}></td>
          <td class="n">${line?.price == null ? "ES" : esc(vnd(line.price))}</td>
          <td><button data-del="${i}" aria-label="Xoá ${esc(it.id)}" ${dis}>×</button></td></tr>`; }).join("")}</tbody></table></div>` : `<p class="small mute">Chưa thêm hạng mục. Gói đã gồm phạm vi chuẩn.</p>`}
    ${E.locked ? "" : `<div class="bar"><label>Thêm <select id="esAdd"><option value="">Chọn hạng mục…</option>${groups.map(([p, g]) => `<optgroup label="${g}">${C.catalog.filter((x) => x.id.startsWith(p)).map((x) => `<option value="${x.id}">${x.id} · ${esc(x.name)} (${x.price == null ? "ES" : vnd(x.price)})</option>`).join("")}</optgroup>`).join("")}</select></label></div>`}
    <h3>Kết quả</h3>
    <div class="grid">${kpi(`${r.human.hours} giờ người`, `${r.kind === "addon" ? "" : `gói ${r.package_hours} + `}thêm ${+(r.hours - r.package_hours).toFixed(2)} · ${vnd(r.human.cost)}`)}${kpi(`${r.ai.hours} giờ AI`, `chi phí AI ${vnd(r.ai.cost)} (tách riêng)`)}${kpi(vnd(r.cost.total), "tổng chi phí (gồm thuế)")}${kpi(vnd(r.min), "giá tối thiểu (có buffer)")}${kpi(vnd(r.recommended), "giá đề xuất (biên mục tiêu)")}${kpi(vnd(r.list.total), "giá niêm yết cho khách")}</div>
    <dl class="kv"><dt>Người làm (${r.human.mode === "roles" ? "đơn giá theo vai trò" : "đơn giá chung"})</dt><dd>${Object.entries(r.human.by_staff).map(([k, h]) => `${esc(C.defaults.role_labels[k] ?? k)} ${h} giờ`).join(" · ") || "–"}</dd><dt>Chi phí</dt><dd>xây dựng ${esc(vnd(r.cost.build))} (người ${esc(vnd(r.cost.human))} + AI ${esc(vnd(r.cost.ai))}) · bán hàng ${esc(vnd(r.cost.sales))} (${r.sales_hours} giờ) · vận hành ${esc(vnd(r.cost.ops))} (${r.ops_hours} giờ) · thuế ${esc(vnd(r.cost.tax))} · buffer dự phòng ${esc(vnd(r.cost.buffer))}</dd>
      <dt>Giá niêm yết</dt><dd>gói ${esc(vnd(r.list.package))} · phần thêm một lần ${esc(vnd(r.list.extras))} · duy trì chức năng ${esc(vnd(r.list.recurring))}${r.list.consult.length ? ` · cần ES: ${esc(r.list.consult.join(", "))}` : ""}${r.kind === "addon" ? ` · duy trì tính theo ${r.months_left} tháng còn lại` : ""}</dd>
      <dt>Mục tiêu nhóm</dt><dd>${r.group === "addon" ? "Chức năng bổ sung" : esc(ES_LV[r.group])}: ${r.group_target.map(pc).join("–")} · giá đạt mục tiêu nhóm ${esc(vnd(r.group_price))}</dd>
      ${r.renewal ? `<dt>Gia hạn/năm${r.renewal.optional ? " (bảo trì tuỳ chọn)" : ""}</dt><dd>${esc(vnd(r.renewal.price))} · chi phí ${esc(vnd(r.renewal.cost))} · biên <b>${pc(r.renewal.margin)}</b> (mục tiêu ${r.renewal.target.map(pc).join("–")})</dd>` : ""}
      ${r.list.third_party.length ? `<dt>Phí bên thứ ba</dt><dd>khách trả trực tiếp nhà cung cấp, không tính vào giá: ${esc(r.list.third_party.join(", "))}</dd>` : ""}</dl>
    <div class="bar"><label>Giá báo khách <input id="esQuote" type="number" min="0" step="10000" value="${esc(d.quote_price)}" placeholder="${esc(r.list.total)}" class="w10" ${dis}></label>
      <span class="pill ${RISK[r.risk][0]}" data-band="${r.band}">${RISK[r.risk][1]}</span><b>Biên ${pc(r.margin)}</b><span class="small mute">khi dùng hết buffer: ${r.worst == null ? "–" : Math.round(r.worst * 100) + "%"}</span></div>
    ${r.warnings.length ? `<div class="note" role="alert">${r.warnings.map(esc).join("<br>")}</div>` : ""}
    ${r.hints.length ? `<details open id="esHints"><summary>Tối ưu trước khi điều chỉnh giá (${r.hints.length})</summary><ul class="small">${r.hints.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></details>` : ""}
    <div class="bar">${E.locked ? "" : `<button class="primary" id="esSave">Lưu thành bản ${E.id ? (E.v ?? 0) + 1 : 1}</button>`}
      ${E.id && !E.locked ? `<button id="esConfirm" ${r.can_approve || r.needs_reason ? "" : "disabled"}>Chốt bản ${E.v}</button>` : ""}
      ${E.locked ? `<button id="esFork">Sửa thành bản mới</button>` : ""}
      ${E.locked && d.customer_key && r.kind !== "addon" ? `<button id="esApply">Áp dụng vào hồ sơ khách</button>` : ""}
      ${E.id ? `<a href="/api/estimates/${encodeURIComponent(E.id)}/${E.v}.csv">Xuất CSV (Excel)</a> · <a href="/api/estimates/${encodeURIComponent(E.id)}/${E.v}/print" target="_blank" rel="noopener">In / PDF</a>` : ""}</div>
    ${E.id ? `<details ${E.version?.actual ? "open" : ""}><summary>Giờ thực tế (so với ước tính)</summary><div class="bar"><label>Giờ thực tế <input id="esAct" type="number" min="0" step="0.25" value="${esc(E.version?.actual?.hours ?? "")}" class="w5"></label><input id="esActNote" aria-label="Ghi chú giờ thực tế" placeholder="ghi chú" value="${esc(E.version?.actual?.note ?? "")}"><button id="esActSave">Lưu thực tế</button>
      ${E.version?.actual ? `<span class="small">Ước tính ${E.version.hours} giờ · thực tế ${E.version.actual.hours} · lệch ${E.version.actual.diff} (${Math.round((E.version.actual.ratio - 1) * 100)}%)</span>` : ""}</div></details>` : ""}
  </div>`;
  const re = () => renderEstimate();
  const bind = (sel, f) => { const el = $(sel); if (el) el.onchange = (e) => { f(e.target.value); re(); }; };
  bind("#esTitle", (v) => (d.title = v)); bind("#esCust", (v) => (d.customer_name = v));
  bind("#esSample", (v) => { d.sample = v; const s = S.samples.find((x) => x.code === v); if (s && !d.items.length) d.level = s.level; });
  $("#esRates").ontoggle = (e) => (E.ratesOpen = e.target.open);
  bind("#esKind", (v) => { d.kind = v; d.months_left ??= 12; }); bind("#esMonths", (v) => (d.months_left = Math.max(1, Math.min(60, +v || 12))));
  bind("#esMode", (v) => { if (v === "roles") d.rates.rate_mode = "roles"; else delete d.rates.rate_mode; });
  $("#esForm").querySelectorAll("[data-rr]").forEach((el) => (el.onchange = () => { d.rates.role_rates ??= {}; if (el.value === "") delete d.rates.role_rates[el.dataset.rr]; else d.rates.role_rates[el.dataset.rr] = +el.value; re(); }));
  bind("#esLevel", (v) => (d.level = v)); bind("#esModel", (v) => (d.model = v)); bind("#esYears", (v) => (d.years = +v));
  bind("#esPkgH", (v) => (d.package_hours = esNum(v))); bind("#esQuote", (v) => (d.quote_price = esNum(v)));
  bind("#esAdd", (v) => v && d.items.push({ id: v, qty: 1 }));
  $("#esForm").querySelectorAll("[data-rate]").forEach((el) => (el.onchange = () => { if (el.value === "") delete d.rates[el.dataset.rate]; else d.rates[el.dataset.rate] = +el.value; re(); }));
  $("#esForm").querySelectorAll("[data-i]").forEach((el) => (el.onchange = () => { const it = d.items[+el.dataset.i];
    if (el.dataset.role) { it.hours ??= { ...(cat[it.id]?.effort ?? {}) }; it.hours[el.dataset.role] = +el.value || 0; }
    else if (el.dataset.k === "qty") it.qty = Math.max(1, +el.value || 1); else if (el.dataset.k === "price") it.price = esNum(el.value); else it[el.dataset.k] = el.value;
    re(); }));
  $("#esForm").querySelectorAll("[data-del]").forEach((b) => (b.onclick = () => { d.items.splice(+b.dataset.del, 1); re(); }));
  if ($("#esSave")) $("#esSave").onclick = async () => { const s = await api("/api/estimates", { id: E.id, draft: d }); toast(`Đã lưu ${s.id} bản ${s.v}`); E.id = s.id; await estimatorView(); await openEstimate(s.id, s.v); };
  if ($("#esConfirm")) $("#esConfirm").onclick = async () => {
    const reason = r.needs_reason ? prompt("Biên dưới 25% (rủi ro). Ghi lý do chốt (ít nhất 10 ký tự):") : "";
    if (reason === null) return;
    try { await api(`/api/estimates/${encodeURIComponent(E.id)}/${E.v}/confirm`, { reason }); toast("Đã chốt, bản này bị khoá"); await estimatorView(); await openEstimate(E.id, E.v); } catch (e) { toast(e.message); }
  };
  if ($("#esApply")) $("#esApply").onclick = async () => { const [scan, id] = d.customer_key.split("/");
    try { await api("/api/customer", { scan, id, apply_estimate: { id: E.id, v: E.v } }); toast("Đã áp dụng vào hồ sơ khách (lưu kèm phiên bản bảng giá)"); } catch (e) { toast(e.message); } };
  if ($("#esFork")) $("#esFork").onclick = () => { E.locked = false; E.v = E.version.v; renderEstimate(); };
  if ($("#esActSave")) $("#esActSave").onclick = async () => { try { await api(`/api/estimates/${encodeURIComponent(E.id)}/${E.v}/actual`, { hours: +$("#esAct").value, note: $("#esActNote").value }); toast("Đã lưu giờ thực tế"); await estimatorView(); await openEstimate(E.id, E.v); } catch (e) { toast(e.message); } };
}
