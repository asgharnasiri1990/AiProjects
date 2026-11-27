import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A single static menu page; no per-request data, no cache components.
  cacheComponents: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    // Placeholder photos are already sized; skip the optimizer.
    unoptimized: true,
  },
  async rewrites() {
    // Browsers still probe /favicon.ico even when app/icon.svg is present.
    return [{ source: "/favicon.ico", destination: "/icon.svg" }];
  },
};

export default nextConfig;
