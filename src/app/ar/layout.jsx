import localFont from "next/font/local";
import "../globals.css";
import Shell from "@/components/Shell";
import content from "@/data/content";
import { getContent } from "@/lib/content-store";
import { buildMetadata, viewport as vp } from "@/lib/seo";

// خط Cairo (حروف عربية فقط). الأرقام والكلمات الإنجليزية بتتعرض بـ Raleway/Playfair تلقائياً.
const arabic = localFont({
  src: "../../fonts/cairo-arabic-wght-normal.woff2",
  weight: "200 1000",
  display: "swap",
  variable: "--f-ar",
  fallback: ["Tahoma", "Arial", "sans-serif"],
  adjustFontFallback: "Arial",
});
const serif = localFont({
  src: "../../fonts/playfair-display-latin-wght-normal.woff2",
  weight: "400 900",
  display: "swap",
  variable: "--f-serif",
  fallback: ["Georgia", "Times New Roman", "serif"],
  adjustFontFallback: "Times New Roman",
});
const sans = localFont({
  src: [{ path: "../../fonts/raleway-latin-wght-normal.woff2", weight: "100 900", style: "normal" }],
  display: "swap",
  variable: "--f-sans",
  fallback: ["system-ui", "-apple-system", "Segoe UI", "Arial", "sans-serif"],
  adjustFontFallback: "Arial",
});

export async function generateMetadata() {
  return buildMetadata("ar", await getContent());
}
export const viewport = vp;

export default function Layout({ children }) {
  return (
    <Shell lang="ar" fontClass={`${arabic.variable} ${serif.variable} ${sans.variable}`} skipLabel={content.ui.skip.ar}>
      {children}
    </Shell>
  );
}
