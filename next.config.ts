import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export outputs pure HTML/CSS/JS to `out/` for Cloudflare Pages hosting
  output: "export",
  // Static hosting has no Next.js image optimizer server, so serve images unoptimized
  images: {
    unoptimized: true,
  },
  experimental: {
    agentFeedback: true,
  },
  reactCompiler: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
