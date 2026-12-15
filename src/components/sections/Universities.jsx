export default function Universities({ c }) {
  const u = c.universities;
  const row = (hidden) => (
    <ul className="uni-row" aria-hidden={hidden || undefined}>
      {u.items.map((n) => <li key={n}>{n}</li>)}
    </ul>
  );
  return (
    <section className="section unis" aria-labelledby="uni-title">
      <div className="container">
        <p className="eyebrow">{u.eyebrow}</p>
        <h2 id="uni-title">{u.title}</h2>
      </div>
      <div className="uni-marquee">
        <div className="uni-track">{row(false)}{row(true)}</div>
      </div>
    </section>
  );
}
