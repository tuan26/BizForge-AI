import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/", destination: "/vi", permanent: false }];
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
