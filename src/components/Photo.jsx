import Image from "next/image";
import { publicFileExists } from "@/lib/exists";

// صورة بمساحة محجوزة (aspect-ratio) => صفر CLS. لو الملف مش موجود بيرسم placeholder.
export default function Photo({
  src,
  alt,
  ratio = "4 / 3",
  sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw",
  priority = false,
  fit = "cover",
  className = "",
}) {
  const ok = publicFileExists(src);
  return (
    <div className={`ph ${className}`} style={{ aspectRatio: ratio }}>
      {ok ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          style={{ objectFit: fit }}
        />
      ) : (
        <span className="ph-fallback" role="img" aria-label={alt}>
          {process.env.NODE_ENV !== "production" ? <span>{src}</span> : null}
        </span>
      )}
    </div>
  );
}
