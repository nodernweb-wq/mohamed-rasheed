import Icon from "./Icons";
import MobileMenu from "./MobileMenu";
import { waLink } from "@/lib/wa";

export default function Header({ c, lang }) {
  const wa = waLink(c.whatsapp[0].number, c.whatsappGreeting);
  const other = lang === "ar" ? "en" : "ar";
  return (
    <header className="site-header">
      <div className="container header-in">
        <a href="#top" className="brand" aria-label={`${c.site.brand}, ${c.ui.backToTopAria}`}>
          <span className="brand-name">{c.site.brand}</span>
          <span className="brand-sub">{c.site.tagline}</span>
        </a>
        <nav className="dnav" aria-label={c.ui.mainNav}>
          <ul>
            {c.nav.links.map((l) => (
              <li key={l.href}><a href={l.href}>{l.label}</a></li>
            ))}
          </ul>
        </nav>
        <div className="header-end">
          <a href={`/${other}`} hrefLang={other} lang={other} className="lang-switch" aria-label={c.ui.switchAria}>
            <span className="ls-full">{c.ui.switchLabel}</span>
            <span className="ls-short" aria-hidden="true">{c.ui.switchShort}</span>
          </a>
          <a href={wa} className="btn btn-primary btn-sm header-cta" target="_blank" rel="noopener noreferrer">
            <Icon name="chat" size={18} /> {c.nav.cta}
          </a>
          <MobileMenu links={c.nav.links} ctaLabel={c.nav.cta} ctaHref={wa} ui={c.ui} />
        </div>
      </div>
    </header>
  );
}
