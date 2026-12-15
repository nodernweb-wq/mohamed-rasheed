// أي قيمة على شكل { en: "...", ar: "..." } بتتحوّل لقيمة اللغة المطلوبة (بشكل متداخل)
export const LANGS = ["en", "ar"];
export const isLang = (l) => LANGS.includes(l);
export const dirOf = (l) => (l === "ar" ? "rtl" : "ltr");

export function localize(v, lang) {
  if (Array.isArray(v)) return v.map((x) => localize(x, lang));
  if (v && typeof v === "object") {
    const keys = Object.keys(v);
    if (keys.length === 2 && "en" in v && "ar" in v) return v[lang];
    const out = {};
    for (const k of keys) out[k] = localize(v[k], lang);
    return out;
  }
  return v;
}
