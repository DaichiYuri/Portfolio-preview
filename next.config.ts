import type { NextConfig } from "next";

/**
 * Base path comes from the deploy target (actions/configure-pages output):
 *   - DaichiYuri/Portfolio         -> /Portfolio
 *   - DaichiYuri/Portfolio-preview -> /Portfolio-preview
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "/Portfolio";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  reactStrictMode: true,
};

export default nextConfig;
