import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  outputFileTracingRoot: process.cwd(),
  devIndicators: false,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
