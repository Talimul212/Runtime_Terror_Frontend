import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // This folder has its own lockfile; do not let Next pick a parent folder as root.
  turbopack: { root: __dirname },
};

export default nextConfig;
