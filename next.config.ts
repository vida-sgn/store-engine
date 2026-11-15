import type { NextConfig } from "next";

// آدرس بک‌اند Go؛ مرورگر همیشه با /backend صحبت می‌کند تا کوکی نشست روی همین دامنه بماند
const backendUrl = process.env.BACKEND_URL ?? "http://localhost:8088";

const nextConfig: NextConfig = {
  async rewrites() {
    return [{ source: "/backend/:path*", destination: `${backendUrl}/:path*` }];
  },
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