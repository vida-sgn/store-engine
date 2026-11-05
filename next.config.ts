import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // دکمه گفتگوی آنلاین ویتترین پایین-چپ است؛ نشان توسعه Next.js رویش نیفتد
  devIndicators: { position: "bottom-right" },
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