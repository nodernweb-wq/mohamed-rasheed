import content from "./src/data/content.js";

// دومين الصور/الفيديو العام بتاع Cloudflare R2 (مثال: https://cdn.example.com أو https://pub-xxxx.r2.dev)
const r2 = process.env.R2_PUBLIC_URL ? new URL(process.env.R2_PUBLIC_URL) : null;

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 480, 640, 768, 1024, 1280, 1600],
    minimumCacheTTL: 60 * 60 * 24 * 7,
    remotePatterns: r2 ? [{ protocol: r2.protocol.replace(":", ""), hostname: r2.hostname, port: r2.port }] : [],
  },
  // "/" بيروح للغة الافتراضية (site.defaultLang في content.js)
  async redirects() {
    return [{ source: "/", destination: `/${content.site.defaultLang}`, permanent: false }];
  },
};
export default nextConfig;
