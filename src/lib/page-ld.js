// JSON-LD (Person + EducationalOrganization + WebSite + FAQPage) من الداتا المترجمة
export function buildJsonLd(c, lang) {
  const url = c.site.url;
  const personId = `${url}/#person`;
  const orgId = `${url}/#academy`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: c.person.name,
        alternateName: c.person.alternateNames,
        url: `${url}/${lang}`,
        image: `${url}${c.person.image}`,
        jobTitle: c.person.jobTitle,
        description: c.about.paragraphs[1],
        knowsAbout: c.person.knowsAbout,
        worksFor: { "@id": orgId },
      },
      {
        "@type": ["EducationalOrganization", "ProfessionalService"],
        "@id": orgId,
        name: c.site.brand,
        url,
        description: c.site.seo.description,
        founder: { "@id": personId },
        areaServed: ["EG", "SA", "Worldwide"],
        availableLanguage: ["en", "ar"],
        contactPoint: c.whatsapp.map((w) => ({
          "@type": "ContactPoint",
          contactType: "customer support",
          telephone: `+${w.number}`,
          availableLanguage: ["en", "ar"],
        })),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: c.courses.title,
          itemListElement: c.courses.items.map((it) => ({
            "@type": "Course",
            name: it.title,
            description: it.modal.description.split("\n")[0],
            provider: { "@id": orgId },
            courseMode: "online",
          })),
        },
      },
      { "@type": "WebSite", "@id": `${url}/#website`, url, name: c.site.brand, publisher: { "@id": orgId }, inLanguage: ["en", "ar"] },
      {
        "@type": "FAQPage",
        inLanguage: lang,
        mainEntity: c.faq.items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
      },
    ],
  };
}
