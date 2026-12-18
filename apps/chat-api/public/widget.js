/*!
 * BizForge chat widget. One tag on the customer's site:
 *   <script src="https://<chat-api>/widget.js" data-bot="<public key>" data-locale="vi" async></script>
 * No dependencies, no cookies, no tracking. Styles live in a Shadow DOM so they never touch the host page.
 * Only the bot's public key is in the page; the server checks which sites may use it.
 */
(() => {
  const script = document.currentScript;
  if (!script || customElements.get("bizforge-chat")) return;
  const api = new URL(script.src).origin;
  const key = script.dataset.bot || "";
  const docLang = (document.documentElement.lang || "vi").slice(0, 2);
  const locale = ["vi", "en", "ja"].includes(script.dataset.locale) ? script.dataset.locale : ["vi", "en", "ja"].includes(docLang) ? docLang : "vi";

  const T = {
    vi: { open: "Mở khung chat", close: "Đóng khung chat", ph: "Nhập câu hỏi…", send: "Gửi", demo: "Demo", staff: "Nhân viên", src: "Nguồn", wait: "Đã chuyển cho nhân viên. Câu trả lời sẽ hiện ở đây.", err: "Chưa kết nối được. Anh/chị thử lại sau nhé.", note: "Trả lời từ dữ liệu doanh nghiệp đã duyệt. Không chắc chắn thì chuyển nhân viên." },
    en: { open: "Open chat", close: "Close chat", ph: "Type your question…", send: "Send", demo: "Demo", staff: "Staff", src: "Source", wait: "Passed to our staff. Their reply will appear here.", err: "Could not connect. Please try again later.", note: "Answers come from the business's approved information. When unsure, staff take over." },
    ja: { open: "チャットを開く", close: "チャットを閉じる", ph: "ご質問を入力…", send: "送信", demo: "デモ", staff: "担当者", src: "出典", wait: "担当者に引き継ぎました。返信はここに表示されます。", err: "接続できませんでした。後でもう一度お試しください。", note: "承認済みの情報のみで回答し、不明な場合は担当者に引き継ぎます。" },
  }[locale];

  const css = `
    :host { all: initial; position: fixed; right: 20px; bottom: 20px; z-index: 2147483000; font: 15px/1.45 system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans", "Noto Sans JP", sans-serif; color: #17181c; }
    * { box-sizing: border-box; }
    button { font: inherit; cursor: pointer; }
    .fab { width: 56px; height: 56px; border-radius: 50%; border: 0; background: #17181c; color: #fff; box-shadow: 0 6px 24px rgba(0,0,0,.22); display: grid; place-items: center; }
    .fab:focus-visible, button:focus-visible, input:focus-visible { outline: 3px solid #A3300A; outline-offset: 2px; }
    .panel { position: absolute; right: 0; bottom: 68px; width: min(380px, calc(100vw - 24px)); height: min(560px, calc(100vh - 110px)); background: #fff; border-radius: 16px; box-shadow: 0 12px 48px rgba(0,0,0,.24); display: flex; flex-direction: column; overflow: hidden; }
    .panel[hidden] { display: none; }
    header { display: flex; align-items: center; gap: 8px; padding: 12px 14px; border-bottom: 1px solid #ececf0; }
    header b { flex: 1; font-size: 15px; }
    .tag { border-radius: 999px; background: #17181c; color: #fff; font-size: 12px; padding: 3px 9px; }
    .x { border: 0; background: none; font-size: 22px; line-height: 1; padding: 4px 8px; color: #555; }
    .log { flex: 1; overflow-y: auto; padding: 14px; display: flex; flex-direction: column; gap: 10px; background: #fafafa; }
    .m { max-width: 85%; padding: 9px 12px; border-radius: 14px; white-space: pre-wrap; word-wrap: break-word; }
    .u { align-self: flex-end; background: #17181c; color: #fff; border-bottom-right-radius: 4px; }
    .b { align-self: flex-start; background: #fff; border: 1px solid #ececf0; border-bottom-left-radius: 4px; }
    .s { align-self: flex-start; background: #FFEDE5; border: 1px solid #f4c9b6; }
    .who { display: block; font-size: 12px; color: #A3300A; font-weight: 600; margin-bottom: 2px; }
    .src { display: block; font-size: 12px; color: #5b5d66; margin-top: 4px; }
    .sys { align-self: center; font-size: 12px; color: #5b5d66; text-align: center; }
    form { display: flex; gap: 8px; padding: 10px; border-top: 1px solid #ececf0; }
    input { flex: 1; min-width: 0; border: 1px solid #d5d6dc; border-radius: 10px; padding: 10px 12px; font: inherit; }
    .send { border: 0; border-radius: 10px; background: #17181c; color: #fff; padding: 0 14px; }
    .send:disabled { opacity: .5; }
    .note { font-size: 11px; color: #5b5d66; padding: 0 12px 10px; }
    @media (max-width: 480px) { :host { right: 12px; bottom: 12px; } }
  `;

  class BizforgeChat extends HTMLElement {
    connectedCallback() {
      const root = this.attachShadow({ mode: "open" });
      root.innerHTML = `<style>${css}</style>
        <div class="panel" id="p" role="dialog" aria-label="Chat" hidden>
          <header><b id="name"></b><span class="tag" id="demo" hidden>${T.demo}</span><button class="x" id="x" aria-label="${T.close}">×</button></header>
          <div class="log" id="log" role="log" aria-live="polite"></div>
          <form id="f"><input id="i" maxlength="500" autocomplete="off" placeholder="${T.ph}" aria-label="${T.ph}"><button class="send" id="s">${T.send}</button></form>
          <div class="note">${T.note}</div>
        </div>
        <button class="fab" id="fab" aria-expanded="false" aria-controls="p" aria-label="${T.open}">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1.1-4.6A8 8 0 1 1 21 12z"/></svg>
        </button>`;
      const $ = (id) => root.getElementById(id);
      this.$ = $;
      this.store = `bizforge-chat:${key}`;
      this.conv = sessionStorage.getItem(this.store) || undefined;
      this.lastStaff = 0;
      $("fab").addEventListener("click", () => this.toggle());
      $("x").addEventListener("click", () => this.toggle(false));
      root.addEventListener("keydown", (e) => { if (e.key === "Escape") this.toggle(false); });
      $("f").addEventListener("submit", (e) => { e.preventDefault(); this.send(); });
    }

    async load() {
      if (this.bot) return;
      try {
        const r = await fetch(`${api}/v1/bot/${encodeURIComponent(key)}`);
        if (!r.ok) throw new Error(String(r.status));
        this.bot = await r.json();
        this.$("name").textContent = this.bot.name;
        this.$("demo").hidden = !this.bot.demo;
        const g = this.bot.greeting[locale] || this.bot.greeting.vi;
        if (g) this.add("b", g);
        if (this.conv) this.poll();
      } catch { this.add("sys", T.err); }
    }

    toggle(open = this.$("p").hidden) {
      this.$("p").hidden = !open;
      this.$("fab").setAttribute("aria-expanded", String(open));
      this.$("fab").setAttribute("aria-label", open ? T.close : T.open);
      if (open) { this.load(); this.$("i").focus(); } else this.$("fab").focus();
    }

    add(cls, text, sources = [], who) {
      const el = document.createElement("div");
      el.className = cls === "sys" ? "sys" : `m ${cls}`;
      if (who) { const w = document.createElement("span"); w.className = "who"; w.textContent = who; el.append(w); }
      el.append(document.createTextNode(text));
      if (sources.length) { const s = document.createElement("span"); s.className = "src"; s.textContent = `${T.src}: ${sources.join(" · ")}`; el.append(s); }
      this.$("log").append(el);
      this.$("log").scrollTop = this.$("log").scrollHeight;
    }

    async send() {
      const input = this.$("i");
      const text = input.value.trim();
      if (!text || this.busy) return;
      input.value = "";
      this.add("u", text);
      this.busy = true; this.$("s").disabled = true;
      try {
        const r = await fetch(`${api}/v1/chat`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ bot: key, text, locale, conversationId: this.conv }) });
        if (!r.ok) throw new Error(String(r.status));
        const j = await r.json();
        this.conv = j.conversationId;
        sessionStorage.setItem(this.store, j.conversationId);
        if (j.text) this.add("b", j.text, j.sources || []);
        if (j.kind === "handoff") { if (!this.waiting) this.add("sys", T.wait); this.waiting = true; this.poll(); }
      } catch { this.add("sys", T.err); }
      this.busy = false; this.$("s").disabled = false; input.focus();
    }

    // After a handoff, check for staff replies every 5 s while the panel is open (stops after 30 min).
    poll() {
      clearTimeout(this.timer);
      const started = (this.pollStart ??= Date.now());
      const tick = async () => {
        if (Date.now() - started > 30 * 60 * 1000) return;
        if (!this.$("p").hidden && this.conv) {
          try {
            const r = await fetch(`${api}/v1/conversations/${this.conv}/messages?bot=${encodeURIComponent(key)}&after=${this.lastStaff}`);
            if (r.ok) for (const m of (await r.json()).messages) { this.lastStaff = m.id; this.add("s", m.text, [], T.staff); }
          } catch { /* offline: try again next tick */ }
        }
        this.timer = setTimeout(tick, 5000);
      };
      tick();
    }
  }

  customElements.define("bizforge-chat", BizforgeChat);
  const mount = () => document.body.append(document.createElement("bizforge-chat"));
  document.body ? mount() : addEventListener("DOMContentLoaded", mount);
})();
