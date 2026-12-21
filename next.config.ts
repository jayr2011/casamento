import type { NextConfig } from "next";

const defaultApiUrl =
  process.env.NODE_ENV === "development"
    ? "http://localhost:8080"
    : "https://casamento-api.fly.dev";

const nextConfig: NextConfig = {
  /* config options here */
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || defaultApiUrl,
  },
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
