import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: isProd ? "/ESD-Renovations" : "",
  assetPrefix: isProd ? "/ESD-Renovations/" : "",
  images: { unoptimized: true },
};

export default nextConfig;
