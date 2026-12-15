import Photo from "../Photo";
import Media from "../Media";
import CourseCard from "../CourseCard";
import { waLink } from "@/lib/wa";

const safe = (s) => String(s).replace(/[^a-z0-9-]/gi, "");

export default function Courses({ c }) {
  const d = c.courses;
  // فلترة بـ CSS فقط (radio + :has) => صفر JavaScript
  const css = d.filters
    .filter((f) => f.id !== "all")
    .map((f) => {
      const id = safe(f.id);
      return (
        `#${d.id}:has(#cf-${id}:checked) .course-card:not([data-cat~="${id}"]){display:none}` +
        `#${d.id}:has(#cf-${id}:checked) .courses-empty{display:none}` +
        `#${d.id}:has(#cf-${id}:checked) .courses-grid:not(:has(.course-card[data-cat~="${id}"])) + .courses-empty{display:block}`
      );
    })
    .join("");

  return (
    <section id={d.id} className="section" aria-labelledby="courses-title">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div className="container">
        <div className="courses-head">
          <div>
            <p className="eyebrow">{d.eyebrow}</p>
            <h2 id="courses-title">{d.title}</h2>
          </div>
          <div role="radiogroup" aria-label={c.ui.filterAria} className="filters">
            {d.filters.map((f) => (
              <span key={f.id}>
                <input type="radio" name="course-filter" id={`cf-${safe(f.id)}`} defaultChecked={f.id === "all"} className="sr-only peer" />
                <label htmlFor={`cf-${safe(f.id)}`}>{f.label}</label>
              </span>
            ))}
          </div>
        </div>

        <ul className="courses-grid">
          {d.items.map((it) => (
            <CourseCard
              key={it.id}
              id={it.id}
              title={it.title}
              short={it.short}
              cats={it.cats}
              detailsLabel={d.detailsLabel}
              closeLabel={d.closeLabel}
              bookLabel={d.bookLabel}
              bookHref={waLink(c.whatsapp[0].number, c.ui.bookCourseMessage.replace("{title}", it.title))}
              cover={<Photo src={it.image.src} alt={it.image.alt} ratio={it.image.width && it.image.height ? `${it.image.width} / ${it.image.height}` : "1 / 1"} fit="contain" sizes="(min-width: 1000px) 270px, (min-width: 600px) 45vw, 92vw" className="course-cover" />}
            >
              {(it.modal.description || "").split(/\n\s*\n/).map((p) => (
                <p key={p.slice(0, 30)} className="modal-text">{p}</p>
              ))}
              {it.modal.media?.length ? (
                <div className="media-list">
                  {it.modal.media.map((m, i) => <Media key={i} m={m} />)}
                </div>
              ) : null}
            </CourseCard>
          ))}
        </ul>
        <p className="courses-empty">
          {d.emptyText} <a href={d.emptyLink.href}>{d.emptyLink.label}</a>
        </p>
      </div>
    </section>
  );
}
