
"use client";
import { useRef } from "react";
import Icon from "../Icons";
const initials = (n) =>
  n.split(/\s+/).map((p) => p[0]).slice(0, 2).join("").toUpperCase();

export default function Reviews({ c }) {
  const r = c.reviews;
  const sliderRef = useRef(null);

  const scroll = (direction) => {
    if (!sliderRef.current) return;

    const card = sliderRef.current.querySelector(".rev-card");
    if (!card) return;

    const gap = 24;
    const distance = card.offsetWidth + gap;

    sliderRef.current.scrollBy({
      left: direction * distance,
      behavior: "smooth",
    });
  };

  return (
    <section className="reviews" aria-labelledby="rev-title">
      <div className="container">
        <div className="reviews-header">
          <div>
            <p className="eyebrow eyebrow-green">{r.eyebrow}</p>
            <h2 id="rev-title">{r.title}</h2>
          </div>

          <div className="reviews-controls">
            <button
              type="button"
              onClick={() => scroll(-1)}
              aria-label="Previous reviews"
            >
              <Icon name="arrow-left" size={20} />
            </button>

            <button
              type="button"
              onClick={() => scroll(1)}
              aria-label="Next reviews"
            >
              <Icon name="arrow-right" size={20} />
            </button>
          </div>
        </div>

        <ul className="rev-grid" ref={sliderRef}>
          {r.items.map((it, index) => (
            <li key={`${it.name}-${index}`} className="card rev-card">
              <div
                className="stars"
                role="img"
                aria-label={c.ui.starsAria}
              >
                {[0, 1, 2, 3, 4].map((i) => (
                  <Icon key={i} name="star" size={20} />
                ))}
              </div>

              <blockquote>“{it.text}”</blockquote>

              <div className="rev-by">
                <span className="avatar" aria-hidden="true">
                  {initials(it.name)}
                </span>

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
