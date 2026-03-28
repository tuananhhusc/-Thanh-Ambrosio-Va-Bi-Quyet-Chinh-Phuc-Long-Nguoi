import type { NextConfig } from "next";
import { GITHUB_PAGES_REPOSITORY_BASE } from "./lib/site";

const rawBase =
  process.env.DEPLOY_TARGET === "github-pages"
    ? GITHUB_PAGES_REPOSITORY_BASE
    : (process.env.BASE_PATH?.trim() ||
        process.env.NEXT_PUBLIC_BASE_PATH?.trim() ||
        "");
const basePath = rawBase.replace(/\/$/, "");

const nextConfig: NextConfig = {
  output: "export",
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  ...(basePath ? { basePath } : {}),
};

export default nextConfig;
