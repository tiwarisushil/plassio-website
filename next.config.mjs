/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: [
    "127.0.0.1",
    "localhost",
    "bztylymy5a.preview.c40.airoapp.ai",
  ],

  experimental: {
    agentUpgrade: "security",
  },

  images: {
    // AVIF first, WebP for browsers without AVIF support.
    formats: ["image/avif", "image/webp"],

    // Image quality configurations.
    qualities: [60, 75, 85],

    // Supported image breakpoints.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],

    // Image cache duration.
    minimumCacheTTL: 2678400,

    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },

  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
      },
    },
  },
};

export default nextConfig;