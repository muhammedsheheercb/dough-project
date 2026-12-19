import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    // The source images already ship as pre-sized WebP files, so the loader
    // picks the right file instead of re-encoding them at request time.
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    imageSizes: [120, 240, 400],
    deviceSizes: [640, 720, 800, 1080, 1100, 1200, 1280],
  },
};

export default nextConfig;
