import content from "@/data/content";
const { url } = content.site;
export default function sitemap() {
  const alt = { languages: { en: `${url}/en`, ar: `${url}/ar` } };
  return ["en", "ar"].map((l) => ({ url: `${url}/${l}`, lastModified: new Date(), changeFrequency: "monthly", priority: 1, alternates: alt }));
}
