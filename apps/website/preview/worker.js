// BizForge PREVIEW gate (Cloudflare Workers free tier, workers.dev). Not production.
// Serves the static export in ./dist behind HTTP Basic Auth; every response carries noindex.
export default {
  async fetch(req, env) {
    const auth = req.headers.get("authorization") || "";
    let pass = "";
    try { pass = auth.startsWith("Basic ") ? atob(auth.slice(6)).split(":").slice(1).join(":") : ""; } catch {}
    if (!env.PREVIEW_PASSWORD || pass !== env.PREVIEW_PASSWORD) {
      return new Response("BizForge preview: cần mật khẩu.", { status: 401, headers: { "WWW-Authenticate": 'Basic realm="BizForge preview", charset="UTF-8"', "X-Robots-Tag": "noindex, nofollow", "Content-Type": "text/plain; charset=utf-8" } });
    }
    const url = new URL(req.url);
    if (url.pathname === "/" || url.pathname === "/vi" || url.pathname === "/vi/") return Response.redirect(`${url.origin}/vi/v3`, 302);
    if (url.pathname === "/robots.txt") return new Response("User-agent: *\nDisallow: /\n", { headers: { "Content-Type": "text/plain", "X-Robots-Tag": "noindex, nofollow" } });
    const res = await env.ASSETS.fetch(req);
    const out = new Response(res.body, res);
    out.headers.set("X-Robots-Tag", "noindex, nofollow");
    out.headers.set("Cache-Control", url.pathname.startsWith("/_next/static/") ? "public, max-age=31536000, immutable" : "private, no-store");
    return out;
  },
};
