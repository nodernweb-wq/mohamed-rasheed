"use client";

import { useRef } from "react";
import Icon from "./Icons";

// كارت الكورس: زرار Details بيفتح <dialog>. محتوى المودل (children) بيتجهز على السيرفر
// والصور/الفيديوهات جواه lazy فمش بتتحمل إلا لما المودل يتفتح.
export default function CourseCard({ id, title, short, detailsLabel, closeLabel, bookHref, bookLabel, cover, cats, children }) {
  const ref = useRef(null);
  const open = () => ref.current?.showModal();
  const close = () => ref.current?.close();

  return (
    <li className="course-card reveal" data-cat={cats.join(" ")}>
      {cover}
      <h3>{title}</h3>
      <p>{short}</p>
      <button type="button" className="btn btn-soft btn-block" onClick={open} aria-haspopup="dialog">
        {detailsLabel}<span className="sr-only">: {title}</span>
      </button>

      <dialog ref={ref} className="modal" aria-labelledby={`m-${id}`} onClick={(e) => e.target === ref.current && close()}>
        <div className="modal-head">
          <h3 id={`m-${id}`}>{title}</h3>
          <button type="button" className="icon-btn" onClick={close} aria-label={closeLabel} autoFocus>
            <Icon name="close" size={22} />
          </button>
        </div>
        <div className="modal-body">
          {children}
          <a href={bookHref} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
            <Icon name="chat" size={18} /> {bookLabel}
          </a>
        </div>
      </dialog>
    </li>
  );
}
