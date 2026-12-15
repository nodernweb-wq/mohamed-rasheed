import Icon from "../Icons";
import ContactForm from "../ContactForm";
import { waLink } from "@/lib/wa";

export default function Contact({ c }) {
  const k = c.contact;
  return (
    <section id={k.id} className="contact" aria-labelledby="contact-title">
      <div className="container contact-grid">
        <div>
          <p className="eyebrow eyebrow-gold">{k.eyebrow}</p>
          <h2 id="contact-title">{k.title}</h2>
          <p className="lead">{k.text}</p>
          <div className="wa-row">
            {c.whatsapp.map((w) => (
              <a key={w.number} href={waLink(w.number, c.whatsappGreeting)} className="pill-dark" target="_blank" rel="noopener noreferrer">
                <Icon name="chat" size={18} /> {k.whatsappLabel} {w.display}
              </a>
            ))}
          </div>
          <p className="avail"><Icon name="check" size={18} /> {k.badge}</p>
        </div>
        <ContactForm f={k.form} courses={c.courses.items.map((i) => i.title)} number={c.whatsapp[0].number} label={`${c.ui.contactForm} – ${c.site.brand}`} />
      </div>
    </section>
  );
}
