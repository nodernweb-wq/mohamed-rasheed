export default function How({ c }) {
  const h = c.how;
  return (
    <section id="how" className="section" aria-labelledby="how-title">
      <div className="container">
        <p className="eyebrow">{h.eyebrow}</p>
        <h2 id="how-title">{h.title}</h2>
        <ol className="how-grid">
          {h.steps.map((s, i) => (
            <li key={s.title} className="card how-card reveal">
              <span className="num" aria-hidden="true">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
