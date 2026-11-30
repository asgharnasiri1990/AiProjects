import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Auth, bookings and the demo panel live in localStorage, so pages render
  // per request instead of going through Cache Components.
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
    // Photos come from Unsplash URLs; no local pipeline yet.
    unoptimized: true,
  },
  async rewrites() {
    return [{ source: "/favicon.ico", destination: "/icon.svg" }];
  },
};

export default nextConfig;
