import Icon from "../Icons";

export default function Who({ c }) {
  const w = c.who;
  return (
    <section id={w.id} className="section" aria-labelledby="who-title">
      <div className="container">
        <p className="eyebrow">{w.eyebrow}</p>
        <h2 id="who-title">{w.title}</h2>
        <ul className="who-grid">
          {w.items.map((it) => (
            <li key={it.title} className="card who-card reveal">
              <div className="who-top">
                <h3>{it.title}</h3>
                <Icon name={it.icon} size={26} className="who-icon" />
              </div>
              <ul className="chips chips-sand">
                {it.tags.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
