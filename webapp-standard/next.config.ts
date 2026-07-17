import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  output: "export",
  basePath: "" /* basePath beim Individualisieren setzen, z.B. "/shop" */,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: "" /* basePath beim Individualisieren setzen, z.B. "/shop" */ },
};
export default nextConfig;
