import { localize } from "@/lib/i18n";

const other = (l) => (l === "ar" ? "en" : "ar");

export function buildMetadata(lang, content) {
  const { site } = content;
  const c = localize(content, lang);
  const s = c.site;
  return {
    metadataBase: new URL(site.url),
    title: { default: s.seo.title, template: `%s | ${s.brand}` },
    description: s.seo.description,
    keywords: s.seo.keywords,
    applicationName: s.brand,
    authors: [{ name: c.person.name, url: site.url }],
    creator: c.person.name,
    publisher: s.brand,
    category: "education",
    alternates: {
      canonical: `/${lang}`,
      languages: { [lang]: `/${lang}`, [other(lang)]: `/${other(lang)}`, "x-default": `/${site.defaultLang}` },
    },
    formatDetection: { telephone: false, email: false, address: false },
    openGraph: {
      type: "website",
      url: `/${lang}`,
      siteName: s.brand,
      title: s.seo.title,
      description: s.seo.description,
      locale: s.locale,
      alternateLocale: [localize(content.site.locale, other(lang))],
      images: [{ url: site.seo.ogImage, width: 1200, height: 630, alt: s.brand }],
    },
    twitter: { card: "summary_large_image", title: s.seo.title, description: s.seo.description, images: [site.seo.ogImage] },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    },
  };
}

// مهم لمتصفح فيسبوك/إنستجرام: width=device-width + initial-scale=1 بدون أي عنصر أعرض من الشاشة
export const viewport = { width: "device-width", initialScale: 1, themeColor: "#fdf6ef" };
