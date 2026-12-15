"use client";

// الفورم بيجهز رسالة واتساب جاهزة ويفتحها (بدون backend)
export default function ContactForm({ f, courses, number, label }) {
  const onSubmit = (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget));
    const text = f.messageTemplate
      .replace("{name}", d.name || "")
      .replace("{phone}", d.phone || "")
      .replace("{uni}", d.uni || "")
      .replace("{course}", d.course || "")
      .replace("{message}", d.message || "");
    window.open(`https://wa.me/${number}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  };

  return (
    <form className="form" onSubmit={onSubmit} aria-label={label}>
      <div className="form-row">
        <label>
          <span>{f.nameLabel}</span>
          <input name="name" required autoComplete="name" placeholder={f.namePlaceholder} />
        </label>
        <label>
          <span>{f.phoneLabel}</span>
          <input name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder={f.phonePlaceholder} />
        </label>
      </div>
      <div className="form-row">
        <label>
          <span>{f.uniLabel}</span>
          <input name="uni" autoComplete="organization" placeholder={f.uniPlaceholder} />
        </label>
        <label>
          <span>{f.courseLabel}</span>
          <select name="course" defaultValue={courses[0]}>
            {courses.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </label>
      </div>
      <label>
        <span>{f.messageLabel}</span>
        <textarea name="message" rows={4} placeholder={f.messagePlaceholder} />
      </label>
      <button type="submit" className="btn btn-orange btn-block">{f.submit}</button>
    </form>
  );
}
