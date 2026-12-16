import Icon from "../Icons";

const initials = (n) => n.split(/\s+/).map((p) => p[0]).slice(0, 2).join("").toUpperCase();

export default function Reviews({ c }) {
  const r = c.reviews;
  return (
    <section id="reviews" className="reviews" aria-labelledby="rev-title">
      <div className="container">
        <p className="eyebrow eyebrow-green">{r.eyebrow}</p>
        <h2 id="rev-title">{r.title}</h2>
        <ul className="rev-grid">
          {r.items.map((it) => (
            <li key={it.name} className="card rev-card reveal">
              <div className="stars" role="img" aria-label={c.ui.starsAria}>
                {[0, 1, 2, 3, 4].map((i) => <Icon key={i} name="star" size={20} />)}
              </div>
              <blockquote>“{it.text}”</blockquote>
              <div className="rev-by">
                <span className="avatar" aria-hidden="true">{initials(it.name)}</span>
                <div>
                  <strong>{it.name}</strong>
                  <span>{it.meta}</span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
