import Icon from "./Icons";

export default function Footer({ c }) {
  return (
    <footer className="footer">
      <div className="container footer-in">
        <strong className="footer-brand">{c.site.brand}</strong>
        <nav aria-label={c.ui.footerNav}>
          <ul>
            {c.footer.links.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}
          </ul>
        </nav>
        <a href="#top" className="to-top">{c.footer.backToTop} <Icon name="up" size={18} /></a>
      </div>
    </footer>
  );
}
