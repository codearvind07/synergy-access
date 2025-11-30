import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true, // Required for static exports
  },
  // Ensure proper static file generation
  distDir: 'out',
};

export default nextConfig;
