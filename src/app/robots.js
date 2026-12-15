import content from "@/data/content";
export default function robots() {
  return { rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/api/"] }], sitemap: `${content.site.url}/sitemap.xml`, host: content.site.url };
}
