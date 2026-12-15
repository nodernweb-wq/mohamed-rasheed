"use client";

import { useState } from "react";
import Icon from "./Icons";

// القائمة في الموبايل (الـ JS هنا لفتح/قفل القائمة بس)
export default function MobileMenu({ links, ctaLabel, ctaHref, ui }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <div className="mnav" onKeyDown={(e) => e.key === "Escape" && close()}>
      <button
        type="button"
        className="mnav-btn"
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? ui.closeMenu : ui.openMenu}
        onClick={() => setOpen((o) => !o)}
      >
        <Icon name={open ? "close" : "menu"} size={24} />
      </button>
      {open ? (
        <nav id="mobile-nav" className="mnav-panel" aria-label={ui.mobileNav}>
          <ul>
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={close}>{l.label}</a>
              </li>
            ))}
          </ul>
          <a href={ctaHref} className="btn btn-primary" target="_blank" rel="noopener noreferrer" onClick={close}>
            <Icon name="chat" size={18} /> {ctaLabel}
          </a>
        </nav>
      ) : null}
    </div>
  );
}
