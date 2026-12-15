import Image from "next/image";
import { publicFileExists } from "@/lib/exists";

// عنصر ميديا واحد جوه مودل الكورس (صورة / فيديو / embed). بيتجهز على السيرفر.
export default function Media({ m }) {
  const ratio = m.ratio || (m.type === "image" && m.width && m.height ? `${m.width} / ${m.height}` : "16 / 9");
  let body;

  if (m.type === "video") {
    body = publicFileExists(m.src) ? (
      <video controls playsInline preload="none" poster={publicFileExists(m.poster) ? m.poster : undefined} aria-label={m.alt}>
        <source src={m.src} type={m.mime || "video/mp4"} />
      </video>
    ) : (
      <span className="ph-fallback" role="img" aria-label={m.alt}>{process.env.NODE_ENV !== "production" ? <span>{m.src}</span> : null}</span>
    );
  } else if (m.type === "embed") {
    body = (
      <iframe
        src={m.url}
        title={m.alt}
        loading="lazy"
        allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        referrerPolicy="strict-origin-when-cross-origin"
      />
    );
  } else {
    body = publicFileExists(m.src) ? (
      <Image src={m.src} alt={m.alt} fill sizes="(min-width: 860px) 780px, 92vw" style={{ objectFit: "contain" }} />
    ) : (
      <span className="ph-fallback" role="img" aria-label={m.alt}>{process.env.NODE_ENV !== "production" ? <span>{m.src}</span> : null}</span>
    );
  }

  return (
    <figure className="media">
      <div className="media-box" style={{ aspectRatio: ratio }}>{body}</div>
      {m.caption ? <figcaption>{m.caption}</figcaption> : null}
    </figure>
  );
}
