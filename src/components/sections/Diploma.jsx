import Photo from "../Photo";
import Icon from "../Icons";
import { waLink } from "@/lib/wa";

export default function Diploma({ c }) {
  const d = c.diploma;
  const wa = waLink(c.whatsapp[0].number, `Hello Dr. Mohamed, I'd like to book a seat in the ${d.title}.`);
  return (
    <section id={d.id} className="diploma" aria-labelledby="diploma-title">
      <div className="container diploma-grid">
        <div className="diploma-poster">
          <Photo src={d.image.src} alt={d.image.alt} ratio={`${d.image.width} / ${d.image.height}`} sizes="(min-width: 960px) 420px, 92vw" className="poster-img" />
        </div>
        <div className="diploma-card">
          <p className="eyebrow">{d.eyebrow}</p>
          <h2 id="diploma-title">{d.title}</h2>
          <p className="lead">{d.text}</p>
          <ul className="ticks">
            {d.points.map((p) => (
              <li key={p}><Icon name="check" size={20} /> <span>{p}</span></li>
            ))}
          </ul>
          <a href={wa} className="btn btn-primary" target="_blank" rel="noopener noreferrer">{d.cta}</a>
        </div>
      </div>
    </section>
  );
}
