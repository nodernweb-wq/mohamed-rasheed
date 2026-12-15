import Image from "next/image";
import Icon from "../Icons";
import { waLink } from "@/lib/wa";
import { publicFileExists } from "@/lib/exists";

export default function Hero({ c }) {
  const h = c.hero;
  const wa = waLink(c.whatsapp[0].number, c.whatsappGreeting);
  const hasImg = publicFileExists(h.image.src);
  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div className="hero-text">
          <p className="badge"><Icon name="cap" size={18} /> {h.badge}</p>
          <h1>
            {h.titleStart} <span className="accent">{h.titleAccent}</span>
          </h1>
          <p className="lead">{h.text}</p>
          <div className="hero-actions">
            <a href={h.primaryCta.href} className="btn btn-primary">{h.primaryCta.label}</a>
            <a href={wa} className="btn btn-soft" target="_blank" rel="noopener noreferrer">{h.secondaryCta}</a>
          </div>
          <dl className="stats">
            {h.stats.map((s) => (
              <div key={s.label}>
                <dt className="stat-v"><bdi dir="ltr">{s.value}</bdi></dt>
                <dd className="stat-l">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero-photo">
          <div className="ph hero-frame">
            {hasImg ? (
              <Image
                src={h.image.src}
                alt={h.image.alt}
                width={h.image.width}
                height={h.image.height}
                priority
                fetchPriority="high"
                sizes="(min-width: 960px) 440px, 100vw"
                style={{ objectFit: "cover", width: "100%", height: "100%" }}
              />
            ) : (
              <span className="ph-fallback" role="img" aria-label={h.image.alt} />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
