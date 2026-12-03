import { useState, type ReactNode } from "react";

/**
 * Renders a real photo at `src` if it loads successfully. If the file is
 * missing (404) or `src` is omitted, it falls back to `fallback` — the
 * gradient placeholder used throughout the site — so the layout never
 * breaks while real photography is being added.
 */
export function Media({
  src,
  alt,
  fallback,
  className = "",
  imgClassName = "",
  children,
}: {
  src?: string;
  alt: string;
  fallback: ReactNode;
  className?: string;
  imgClassName?: string;
  children?: ReactNode;
}) {
  const [failed, setFailed] = useState(false);
  const showImage = src && !failed;

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {showImage ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      ) : (
        fallback
      )}
      {children}
    </div>
  );
}
