import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/", destination: "/vi", permanent: false },
      // AI site (specs/010-ai-chatbot): old/short names for the AI consulting page.
      { source: "/:lang(vi|en|ja)/ai-consulting", destination: "/:lang/ai-solutions", permanent: false },
      { source: "/:lang(vi|en|ja)/solutions", destination: "/:lang/ai-solutions", permanent: false },
    ];
  },
  cacheComponents: true,
  // Split CSS by route cost instead of merging everything: keeps the Japanese font CSS (~95 KB) out of /vi and /en.
  experimental: { cssChunking: "graph" },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
