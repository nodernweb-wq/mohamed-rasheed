import { dirOf } from "@/lib/i18n";

// الـ <html> و <body> المشتركين بين /en و /ar (كل لغة ليها root layout بالخطوط بتاعتها)
export default function Shell({ lang, fontClass, skipLabel, children }) {
  return (
    <html lang={lang} dir={dirOf(lang)} className={fontClass}>
      <body>
        <a href="#courses" className="skip">{skipLabel}</a>
        {children}
      </body>
    </html>
  );
}
