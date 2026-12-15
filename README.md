# Dr. Mohamed Rasheed Academy

Next.js (App Router) + plain CSS. No Tailwind, no generated images.

## Run
```
npm install
npm run dev        # development
npm run build && npm start
npm run images:check   # lists image/video paths from content.js that are missing in /public
```

## Single data source
Everything the sections need lives in `src/data/content.js`:

| Key | Section |
|---|---|
| `site`, `person`, `nav`, `footer` | SEO, header, footer |
| `whatsapp`, `whatsappGreeting` | WhatsApp numbers/links |
| `hero` | Hero + stats |
| `about` | Bio paragraphs, faculty chips, 7 expertise tags |
| `courses` | Filters + course cards + modal content |
| `who`, `diploma`, `universities`, `how`, `reviews`, `faq`, `contact` | Matching sections |

`src/components/SitePage.jsx` imports it; for a future control panel replace that import with a fetch that returns the same shape.

## Bilingual (English / Arabic)
- Routes: `/en` (LTR) and `/ar` (RTL). `/` redirects to `site.defaultLang` in content.js.
- Every translatable text in content.js is written `t("English", "العربي")`; lists too: `t([..], [..])`. Image paths, numbers, links and ids are written once.
- `src/lib/i18n.js` (`localize`) resolves the data for the active language. Add a text = add both languages.
- SEO per language: own title/description/keywords, `hreflang` alternates, canonical, sitemap with both URLs, JSON-LD FAQ in the page language.
- Arabic font: Cairo (Arabic glyphs only; Latin text stays Raleway/Playfair). RTL is done with logical CSS + `dir="rtl"` on `<html>`.
- Language switch button is in the header (full label on desktop, `ع`/`EN` on small phones).

## Hero height
Hero height = `100svh - header` on every screen (min 500px for very short screens). On phones/tablets the photo is on top, fades into the page, and the text/stats/buttons sit below; the lead paragraph is hidden on phones to keep everything in one screen. Sizes scale with the screen height so nothing is cut.

## Course modal (Details)
Each course has `modal: { description: [paragraphs], media: [...] }`. Media items:
- `{ type: "image", src, alt }`
- `{ type: "video", src }` (mp4, loaded on demand)
- `{ type: "embed", src, title }` (YouTube etc., lazy iframe)

## Images
Missing images show a striped placeholder with reserved size (no layout shift). Drop files at the paths in content.js (run `npm run images:check`). Only `public/images/dr-mohamed.jpg` is provided.

## Facebook/Instagram in-app browser
`overflow-x: clip`, `text-size-adjust: 100%`, form fields at 16px (prevents iOS focus zoom), no element wider than the viewport. Viewport is `width=device-width, initial-scale=1` (kept zoomable for accessibility).

## Before launch
- Set the real domain in `site.url` or `NEXT_PUBLIC_SITE_URL`.
- Add `public/images/og-cover.jpg` (1200x630) and an `icon.png` (then remove the `icons` placeholder in `layout.jsx`).
- Complete the `universities` list (only the 6 from the design).
- Review texts written from the design: reviews, FAQ answers, course descriptions.
- The contact form opens WhatsApp with the filled message (no backend).
