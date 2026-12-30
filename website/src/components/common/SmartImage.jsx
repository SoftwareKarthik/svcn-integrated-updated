import { useEffect, useState } from "react";

/** <img> that swaps to a themed gradient tile if the photo fails to load. */
export default function SmartImage({ src, alt, label, className = "", ...rest }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    return (
      <div className={`img-fallback ${className}`} role="img" aria-label={alt || label || "Image unavailable"}>
        <span>{label || alt}</span>
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={className}
      onError={() => setFailed(true)}
      {...rest}
    />
  );
}
