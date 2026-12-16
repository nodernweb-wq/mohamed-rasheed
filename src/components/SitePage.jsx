// الصفحة الكاملة (بتتعرض في /en و /ar). الداتا من Firestore (لوحة التحكم) وبترجع لـ src/data/content.js لو مفيش.
import { getContent } from "@/lib/content-store";
import { localize } from "@/lib/i18n";
import { buildJsonLd } from "@/lib/page-ld";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Assistant from "@/components/Assistant";
import JsonLd from "@/components/JsonLd";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Courses from "@/components/sections/Courses";
import Who from "@/components/sections/Who";
import Diploma from "@/components/sections/Diploma";
import Universities from "@/components/sections/Universities";
import How from "@/components/sections/How";
import Reviews from "@/components/sections/Reviews";
import Faq from "@/components/sections/Faq";
import Contact from "@/components/sections/Contact";

export default async function SitePage({ lang }) {
  const c = localize(await getContent(), lang);
  return (
    <>
      <JsonLd data={buildJsonLd(c, lang)} />
      <Header c={c} lang={lang} />
      <main>
        <Hero c={c} />
        <About c={c} />
        <Courses c={c} />
        <Who c={c} />
        <Diploma c={c} />
        <Universities c={c} />
        <How c={c} />
        <Reviews c={c} />
        <Faq c={c} />
        <Contact c={c} />
      </main>
      <Footer c={c} />
      {c.assistant?.enabled ? <Assistant a={c.assistant} /> : null}
    </>
  );
}
