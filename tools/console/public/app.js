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
  web: { FOUND: "Có website trong nguồn", SOCIAL_ONLY_IN_SOURCES: "Chỉ có mạng xã hội", NOT_FOUND_IN_SOURCES: "Chưa tìm thấy website" },
  act: { ACTIVE_EVIDENCE: "Có bằng chứng hoạt động", SOME_SIGNS: "Có vài dấu hiệu", UNVERIFIED: "Chưa xác minh", POSSIBLY_CLOSED: "Có thể đã đóng" },
};
const S = { ov: null, scan: null, rows: [], q: "", f: { web: "", contact: "", check: "", stage: "" }, sort: ["rank", 1], sel: null, samples: null };

// ---------- router ----------
const views = { dashboard, scan: scanView, prospects, leads: leadsView, pipeline, followups: followupsView, samples: samplesView, library };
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
  ${s ? `<h2>Lần quét gần nhất</h2><div class="card"><dl class="kv">
    <dt>Ngành · khu vực</dt><dd>${esc(S.ov.industries[s.industry]?.label ?? s.industry)} · ${esc(s.area)}</dd>
    <dt>Thời gian</dt><dd>${esc(new Date(s.run_at).toLocaleString("vi-VN"))} · nguồn ${esc(s.provider)} · chi phí ${esc(s.cost_vnd)} đ</dd>
    <dt>Kết quả</dt><dd>${s.found_raw} thô → ${s.unique} sau lọc trùng (${s.duplicates} trùng) → ${s.kept_for_review} giữ lại</dd>
    <dt>Website</dt><dd>${s.website_found} có trong nguồn · ${s.social_only} chỉ mạng xã hội · ${s.not_found_in_sources ?? "?"} chưa tìm thấy</dd>
  </dl><p class="small mute">“Chưa tìm thấy website” chỉ có nghĩa nguồn dữ liệu chưa ghi website, không chứng minh doanh nghiệp không có website.</p></div>` : `<div class="note">Chưa có lần quét nào. Vào <a href="#scan">Quét khách hàng</a> để bắt đầu.</div>`}
  <h2>Việc cần làm tiếp</h2><ol>
    <li>Mở <a href="#prospects">Danh sách</a>, kiểm tra 20 ứng viên đầu: đúng tên, còn mở, website đúng.</li>
    <li>Với doanh nghiệp có website: bấm <b>Phân tích website</b> để chụp màn hình và đo chất lượng.</li>
    <li>Chọn mẫu phù hợp và tạo đề xuất. Founder tự liên hệ và ghi kết quả vào mục <a href="#pipeline">Bán hàng</a>.</li>
  </ol>`;
}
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
  <div class="card" style="margin-top:12px"><b>Phân tích một website</b><p class="small mute">Chụp màn hình desktop/mobile, Lighthouse, đánh giá chuyển đổi. Kết quả lưu trong data/audits.</p>
    <form id="anForm" class="bar"><input name="url" type="url" required placeholder="https://..." size="40"><label class="check"><input type="checkbox" name="fast"> Bỏ Lighthouse (nhanh)</label><button>Phân tích</button></form></div>
  <h2>Tiến trình</h2><div id="job"></div>
  <h2>Các việc đã chạy</h2>${jobs.length ? `<table><thead><tr><th>#</th><th>Việc</th><th>Trạng thái</th><th>Dòng cuối</th></tr></thead><tbody>${jobs.map((j) => `<tr data-job="${j.id}"><td>${j.id}</td><td>${esc(j.label)}</td><td><span class="pill ${j.status === "done" ? "OK" : j.status === "failed" ? "LOST" : ""}">${esc(j.status)}</span></td><td class="small">${esc(j.last)}</td></tr>`).join("")}</tbody></table>` : `<p class="mute">Chưa có.</p>`}`;
  $("#scanForm").onsubmit = async (e) => { e.preventDefault(); const f = new FormData(e.target); try { watch(await api("/api/jobs/scan", { industry: f.get("industry"), area: f.get("area"), limit: +f.get("limit"), checkWeb: !!f.get("checkWeb") })); } catch (x) { toast(x.message); } };
  $("#anForm").onsubmit = async (e) => { e.preventDefault(); const f = new FormData(e.target); try { watch(await api("/api/jobs/analyze", { url: f.get("url"), fast: !!f.get("fast") })); } catch (x) { toast(x.message); } };
  $("#view").querySelectorAll("tr[data-job]").forEach((tr) => (tr.onclick = async () => watch(await api("/api/jobs/" + tr.dataset.job))));
}
function watch(job, onDone) {
  clearInterval(poll);
  const draw = (j) => { const box = $("#job"); if (!box) return; box.innerHTML = `<div class="card"><b>${esc(j.label)}</b> · <span class="pill ${j.status === "done" ? "OK" : j.status === "failed" ? "LOST" : ""}">${esc(j.status)}</span><pre class="log">${esc(j.log?.join("\n") ?? "")}</pre></div>`; const pre = box.querySelector("pre"); pre.scrollTop = pre.scrollHeight; };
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
    ${S.scan ? `<a href="/api/scans/${encodeURIComponent(S.scan)}/export.csv" download>Xuất CSV</a>` : ""}</div><div id="tbl"></div>`;
  bindScanPicker(prospects);
  $("#q").oninput = (e) => { S.q = e.target.value; draw(); };
  $("#view").querySelectorAll("[data-f]").forEach((s) => (s.onchange = () => { S.f[s.dataset.f] = s.value; draw(); }));
  draw();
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
    <dt>Website</dt><dd>${p.website_url ? link(p.website_url) : esc(L.web[p.website_presence])}${p.website_match ? ` <span class="small mute">(${esc(p.website_match)})</span>` : ""}</dd>
    <dt>Điện thoại DN</dt><dd>${esc(p.business_phone || "—")}</dd><dt>Email DN</dt><dd>${esc(p.business_email || "—")}</dd>
    <dt>Mạng xã hội</dt><dd>${p.social_urls ? p.social_urls.split(/[ ;]+/).filter(Boolean).map((u) => link(u)).join("<br>") : "—"}</dd>
    <dt>Giờ mở cửa</dt><dd>${esc(p.opening_hours || "—")}</dd><dt>Hoạt động</dt><dd>${esc(L.act[p.activity_status] ?? p.activity_status)} <span class="small mute">${esc(p.activity_signals)}</span></dd>
    <dt>Chi nhánh</dt><dd>${esc(p.branches || "—")}</dd>
  </dl>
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
  <div class="bar" style="margin-top:8px"><button id="saveSamples">Lưu lựa chọn mẫu</button><button id="propose" class="primary">Tạo đề xuất</button>${p.proposal ? `<button id="viewProp">Xem đề xuất</button>` : ""}</div>
  <div id="prop"></div>
  <h2>Bản gửi khách</h2><p class="small mute">1–2 trang A4 (HTML + PDF), không có giá, không có điểm nội bộ. Mặc định là bản nháp có chữ “BẢN NHÁP”; bản chính thức cần thông tin liên hệ trong <code>data/console/contact.json</code>.</p>
  <div class="bar"><button id="offer">Tạo bản nháp</button><button id="offerFinal">Tạo bản chính thức</button><span id="offerLinks">${offerLinks(p)}</span></div>
  <h2>Bán hàng</h2><div class="bar"><label>Giai đoạn <select id="stage">${Object.entries(L.stage).map(([k, v]) => `<option value="${k}" ${p.pipeline_stage === k ? "selected" : ""}>${esc(v)}</option>`).join("")}</select></label>
    <label>Theo dõi lại <input id="fu" type="date" value="${esc(p.next_follow_up)}"></label></div>
  <label>Ghi chú<br><textarea id="notes" rows="3" style="width:100%">${esc(p.crm_notes)}</textarea></label>
  <div class="bar"><input id="logTxt" placeholder="Ghi lại một lần liên hệ (kênh, nội dung, kết quả)" style="flex:1"><button id="logBtn">Ghi</button><button id="saveCrm" class="primary">Lưu</button></div>
  <p class="small mute">Console không gửi tin nhắn hay email. Founder tự liên hệ rồi ghi kết quả ở đây.</p>
  ${p.history.length ? `<ul class="reasons small">${p.history.slice().reverse().map((h) => `<li>${esc(h.at.slice(0, 16).replace("T", " "))} · ${esc(h.stage ? "→ " + L.stage[h.stage] : h.note)}</li>`).join("")}</ul>` : ""}`;
  d.hidden = false; $(".close", d).focus();
  $(".close", d).onclick = closeDrawer;
  d.querySelectorAll("[data-check]").forEach((b) => (b.onclick = async () => { await save({ founder_check: p.founder_check === b.dataset.check ? "" : b.dataset.check }); openDrawer(key, redraw); }));
  const picked = () => [...d.querySelectorAll(".chips input:checked")].map((i) => i.value);
  $("#saveSamples").onclick = () => save({ chosen_samples: picked() }, "Đã lưu mẫu");
  $("#propose").onclick = async () => { await save({ chosen_samples: picked() }, "Đang tạo đề xuất"); watch(await api("/api/jobs/proposal", { scan: p.scan, id: p.prospect_id }), async (j) => { if (j.status === "done") { p.proposal = true; showProp(); } }); };
  const showProp = async () => { $("#prop").innerHTML = `<div class="md">${esc(await api(`/api/scans/${encodeURIComponent(p.scan)}/proposals/${encodeURIComponent(p.prospect_id)}`))}</div><p class="small mute">Bản nháp để Founder đọc và sửa. Không tự gửi cho khách.</p>`; };
  $("#viewProp") && ($("#viewProp").onclick = showProp);
  const offer = async (final) => { await save({ chosen_samples: picked() }, "Đang tạo bản gửi khách"); watch(await api("/api/jobs/offer", { scan: p.scan, id: p.prospect_id, final }), async (j) => { if (j.status === "done") { await loadRows(); Object.assign(p, S.rows.find((r) => r.key === key) ?? {}); $("#offerLinks").innerHTML = offerLinks(p); } }); };
  $("#offer").onclick = () => offer(false); $("#offerFinal").onclick = () => offer(true);
  $("#analyze") && ($("#analyze").onclick = async () => watch(await api("/api/jobs/analyze", { url: safeUrl(p.website_url) }), async (j) => { if (j.status === "done") { await loadRows(); openDrawer(key, redraw); } }));
  // Send the date only if the Founder changed it, so the server can apply its default (stage change → auto follow-up date).
  $("#saveCrm").onclick = async () => { const fu = $("#fu").value; await save({ pipeline_stage: $("#stage").value, notes: $("#notes").value, ...(fu !== p.next_follow_up ? { next_follow_up: fu } : {}) }); $("#fu").value = p.next_follow_up; };
  $("#logBtn").onclick = async () => { const t = $("#logTxt").value.trim(); if (!t) return; await save({ log: t }, "Đã ghi"); openDrawer(key, redraw); };
  redraw?.();
}
const offerLinks = (p) => { const u = `/api/scans/${encodeURIComponent(p.scan)}/offers/${encodeURIComponent(p.prospect_id)}`; return p.offer ? `<a href="${u}.html" target="_blank" rel="noopener">Xem HTML</a>${p.offer_pdf ? ` · <a href="${u}.pdf" target="_blank" rel="noopener">Mở PDF</a>` : ""}` : ""; };
function closeDrawer() { const d = $("#drawer"); if (!d.hidden) { d.hidden = true; const k = S.sel; S.sel = null; document.querySelector(`tr[data-key="${CSS.escape(k ?? "")}"]`)?.classList.remove("sel"); } }
addEventListener("keydown", (e) => { if (e.key === "Escape") closeDrawer(); });

// ---------- pipeline ----------
async function pipeline() {
  await loadRows();
  const today = new Date().toISOString().slice(0, 10);
  const active = S.rows.filter((p) => p.pipeline_stage !== "DISCOVERED" || p.founder_check || p.next_follow_up || p.crm_notes);
  const due = active.filter((p) => p.next_follow_up && p.next_follow_up <= today).sort((a, b) => a.next_follow_up.localeCompare(b.next_follow_up));
  $("#view").innerHTML = `<h1>Bán hàng</h1><p class="sub">Các doanh nghiệp Founder đã kiểm tra hoặc đã đưa vào quy trình. Bấm thẻ để cập nhật.</p><div class="bar">${scanPicker()}</div>
  <h2>Cần theo dõi (đến hạn)</h2>${due.length ? `<ul>${due.map((p) => `<li><a href="#" data-key="${esc(p.key)}">${esc(p.name)}</a> · ${esc(p.next_follow_up)} · ${esc(L.stage[p.pipeline_stage])}</li>`).join("")}</ul>` : `<p class="mute">Không có.</p>`}
  <h2>Theo giai đoạn</h2><div class="cols">${Object.entries(L.stage).map(([k, v]) => { const ps = active.filter((p) => p.pipeline_stage === k); return `<section class="lane"><h3>${esc(v)} (${ps.length})</h3>${ps.map((p) => `<div class="card" data-key="${esc(p.key)}" tabindex="0"><b>${esc(p.name)}</b><div class="small mute">${esc(p.total_score)} điểm${p.next_follow_up ? " · hẹn " + esc(p.next_follow_up) : ""}</div></div>`).join("")}</section>`; }).join("")}</div>
  ${active.length ? "" : `<div class="note">Chưa có doanh nghiệp nào trong quy trình. Mở <a href="#prospects">Danh sách</a>, kiểm tra và chuyển giai đoạn.</div>`}`;
  bindScanPicker(pipeline);
  $("#view").querySelectorAll("[data-key]").forEach((el) => { const go = (e) => { e.preventDefault(); openDrawer(el.dataset.key, () => {}); }; el.onclick = go; el.onkeydown = (e) => e.key === "Enter" && go(e); });
}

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
    <h2>Khách website chưa xử lý (${f.leads.length})</h2>${f.leads.length ? `<ul>${f.leads.map((l) => `<li><b>${esc(l.name)}</b> · ${esc(l.contact)}${l.business ? ` · ${esc(l.business)}` : ""}${l.interest ? ` · ${esc(l.interest)}` : ""} <span class="small mute">${esc(l.received_at ? new Date(l.received_at).toLocaleString("vi-VN") : "")} · ${esc(l.lead_id)}</span></li>`).join("")}</ul><p class="small mute">Cập nhật trạng thái trong Google Sheet, rồi bấm Tải lại ở mục <a href="#leads">Khách liên hệ</a>.</p>` : `<p class="mute">Không có (hoặc chưa kết nối Sheet).</p>`}`;
  const act = async (key, patch, msg) => { const [scan, id] = key.split("/"); try { await api("/api/crm", { scan, id, ...patch }); toast(msg); followupsView(); } catch (e) { toast(e.message); } };
  $("#view").querySelectorAll("[data-snooze]").forEach((b) => (b.onclick = () => act(b.dataset.key, { snooze_days: +b.dataset.snooze, log: `Đã theo dõi, hẹn lại sau ${b.dataset.snooze} ngày` }, `Đã hẹn lại sau ${b.dataset.snooze} ngày`)));
  $("#view").querySelectorAll("[data-done]").forEach((b) => (b.onclick = () => act(b.dataset.done, { done: true, log: "Đã theo dõi xong" }, "Đã bỏ hẹn")));
  $("#view").querySelectorAll("[data-open]").forEach((b) => (b.onclick = async () => { S.scan = b.dataset.open.split("/")[0]; await loadRows(); openDrawer(b.dataset.open, followupsView); }));
}
