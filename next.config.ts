import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  // yahoo-finance2 bundles test utilities that reference Deno-specific modules.
  // Mark it as a server-external package so Next.js doesn't try to webpack-bundle it.
  serverExternalPackages: ["yahoo-finance2", "zod"],
  // OpenUI requires a single Zod 4.0.17+ copy (`util.mergeDefs` on zod/v4/core).
  transpilePackages: [
    "@openuidev/lang-core",
    "@openuidev/react-lang",
    "@openuidev/react-ui",
    "@openuidev/react-headless",
    "@openuidev/react-components",
  ],
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      zod: path.resolve(__dirname, "node_modules/zod"),
    };
    return config;
  },
};

export default nextConfig;
