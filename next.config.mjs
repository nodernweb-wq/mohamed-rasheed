import content from "./src/data/content.js";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: {
    // Serve images as-is (no Vercel Image Optimization => no transformations quota).
    unoptimized: true,
  },
  // "/" بيروح للغة الافتراضية (site.defaultLang في content.js)
  async redirects() {
    return [{ source: "/", destination: `/${content.site.defaultLang}`, permanent: false }];
  },
};
export default nextConfig;
