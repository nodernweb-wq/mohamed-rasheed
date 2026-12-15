import Photo from "../Photo";

export default function About({ c }) {
  const a = c.about;
  return (
    <section id={a.id} className="section about" aria-labelledby="about-title">
      <div className="container about-grid">
        <div className="about-photo">
          <div className="ring">
            <Photo src={a.image.src} alt={a.image.alt} ratio="1 / 1" sizes="240px" className="ring-img" />
          </div>
        </div>
        <div className="about-body">
          <p className="eyebrow">{a.eyebrow}</p>
          <h2 id="about-title">{a.title}</h2>
          {a.paragraphs.map((p) => (
            <p key={p.slice(0, 24)} className="lead">{p}</p>
          ))}
          <ul className="chips chips-green" aria-label={c.ui.facultiesAria}>
            {a.faculties.map((f) => <li key={f}>{f}</li>)}
          </ul>
          <h3 className="mini-title">{a.expertiseTitle}</h3>
          <ul className="chips chips-outline" aria-label={a.expertiseTitle}>
            {a.expertise.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
