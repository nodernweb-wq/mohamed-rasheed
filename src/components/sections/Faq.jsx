import Icon from "../Icons";

export default function Faq({ c }) {
  const f = c.faq;
  return (
    <section id={f.id} className="section faq" aria-labelledby="faq-title">
      <div className="container faq-wrap">
        <p className="eyebrow center">{f.eyebrow}</p>
        <h2 id="faq-title" className="center">{f.title}</h2>
        <div className="faq-list">
          {f.items.map((it) => (
            <details key={it.q} className="faq-item">
              <summary>
                <span>{it.q}</span>
                <Icon name="chevron" size={22} className="chev" />
              </summary>
              <div className="faq-a"><p>{it.a}</p></div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
