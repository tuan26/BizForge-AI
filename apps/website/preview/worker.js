// BizForge PREVIEW gate (Cloudflare Workers free tier, workers.dev). Not production.
// Static snapshot stored in Workers KV (binding SITE, key = path). Homepage site + V4 public, the rest behind HTTP Basic Auth; every response is noindex.
const TYPES = { html: "text/html; charset=utf-8", js: "text/javascript", css: "text/css", webp: "image/webp", woff2: "font/woff2", svg: "image/svg+xml", ico: "image/x-icon", txt: "text/plain" };
const NOINDEX = { "X-Robots-Tag": "noindex, nofollow" };
// Founder 2026-12-15: Homepage V4, its sample pages and their assets are open without a password (still noindex).
// Founder 2026-12-18: the current homepage (AI site, /<lang>/home-ai) and the pages its menus link to are open too, in VI/EN/JA;
// the root and /<lang> now land there. V2, V3, V5, V4 lab and anything else stay behind Basic Auth.
const SITE_PAGES = "home-ai|website|ai-chatbot|ai-solutions|ai-consulting|solutions|pricing|demo|about|contact|v6";
const PUBLIC = new RegExp(`^/(?:$|(?:vi|en|ja)/?$|(?:vi|en|ja)/(?:${SITE_PAGES})(?:/|$)|vi/v[45](?:/|$)|vi/concepts/|_next/|showroom/|v3/shots/|concepts/|favicon\\.ico$|icon\\.svg$|robots\\.txt$)`);
export default {
  async fetch(req, env) {
    const auth = req.headers.get("authorization") || "";
    let pass = "";
    try { pass = auth.startsWith("Basic ") ? atob(auth.slice(6)).split(":").slice(1).join(":") : ""; } catch {}
    const open = PUBLIC.test(new URL(req.url).pathname);
    if (!open && (!env.PREVIEW_PASSWORD || pass !== env.PREVIEW_PASSWORD))
      return new Response("BizForge preview: cần mật khẩu.", { status: 401, headers: { ...NOINDEX, "WWW-Authenticate": 'Basic realm="BizForge preview", charset="UTF-8"', "Content-Type": TYPES.txt } });
    const url = new URL(req.url); let path = decodeURIComponent(url.pathname);
    if (path === "/") return Response.redirect(`${url.origin}/vi/home-ai`, 302);
    const home = path.match(/^\/(vi|en|ja)\/?$/); if (home) return Response.redirect(`${url.origin}/${home[1]}/home-ai`, 302);
    if (path === "/robots.txt") return new Response("User-agent: *\nDisallow: /\n", { headers: { ...NOINDEX, "Content-Type": TYPES.txt } });
    path = path.replace(/\/$/, "");
    const key = /\.[a-z0-9]+$/i.test(path) ? path.slice(1) : `${path.slice(1)}/index.html`;
    const body = await env.SITE.get(key, "arrayBuffer");
    if (!body) return new Response("Không có trang này.", { status: 404, headers: { ...NOINDEX, "Content-Type": TYPES.txt } });
    const ext = key.split(".").pop();
    return new Response(body, { headers: { ...NOINDEX, "Content-Type": TYPES[ext] || "application/octet-stream",
      "Cache-Control": key.startsWith("_next/static/") ? "public, max-age=31536000, immutable" : "private, no-store" } });
  },
};
