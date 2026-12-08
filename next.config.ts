import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/fonts/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      ...["images", "icons", "logo", "patterns"].map((directory) => ({
        source: `/${directory}/:path*`,
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=86400" }],
      })),
    ];
  },
  images: {
    // Serve modern formats while preserving the original visual composition.
    formats: ["image/avif", "image/webp"],

    // Include Vetifaction's real mobile QA widths so phones do not have to
    // download the next much-larger default image candidate.
    deviceSizes: [320, 360, 375, 390, 412, 430, 480, 640, 750, 768, 828, 1024, 1080, 1200, 1440, 1920],
    imageSizes: [16, 24, 32, 40, 48, 64, 80, 96, 128, 160, 192, 256],

    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
};

export default nextConfig;
