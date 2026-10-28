import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Optimised images are cached for a year, so Vercel re-encodes each size once instead of every 4 hours.
  images: {
    minimumCacheTTL: 31536000,
  },
  cacheComponents: true,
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
