import localFont from "next/font/local";
import "../globals.css";
import Shell from "@/components/Shell";
import content from "@/data/content";
import { getContent } from "@/lib/content-store";
import { buildMetadata, viewport as vp } from "@/lib/seo";

const serif = localFont({
  src: "../../fonts/playfair-display-latin-wght-normal.woff2",
  weight: "400 900",
  display: "swap",
  variable: "--f-serif",
  fallback: ["Georgia", "Times New Roman", "serif"],
  adjustFontFallback: "Times New Roman",
});
const sans = localFont({
  src: [
    { path: "../../fonts/raleway-latin-wght-normal.woff2", weight: "100 900", style: "normal" },
    { path: "../../fonts/raleway-latin-wght-italic.woff2", weight: "100 900", style: "italic" },
  ],
  display: "swap",
  variable: "--f-sans",
  fallback: ["system-ui", "-apple-system", "Segoe UI", "Arial", "sans-serif"],
  adjustFontFallback: "Arial",
});

export async function generateMetadata() {
  return buildMetadata("en", await getContent());
}
export const viewport = vp;

export default function Layout({ children }) {
  return (
    <Shell lang="en" fontClass={`${serif.variable} ${sans.variable}`} skipLabel={content.ui.skip.en}>
      {children}
    </Shell>
  );
}
