import type { CSSProperties } from "react";

import { srcSet, type ImageSet } from "@/lib/images";

type Props = {
  image: ImageSet;
  alt: string;
  /** How wide the image is shown, e.g. "(min-width: 768px) 50vw, 100vw". */
  sizes: string;
  /** Only for the one image visible on first load: loads eagerly with high priority. */
  priority?: boolean;
  className?: string;
  style?: CSSProperties;
};

/** Responsive photo: AVIF first, WebP fallback, lazy unless `priority`. */
export function Picture({ image, alt, sizes, priority = false, className, style }: Props) {
  const fallback = image.webp[image.webp.length - 1];
  return (
    <picture className="contents">
      <source type="image/avif" srcSet={srcSet(image.avif)} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet(image.webp)} sizes={sizes} />
      <img
        src={fallback?.url}
        alt={alt}
        width={image.width}
        height={image.height}
        decoding="async"
        draggable={false}
        {...(priority ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
        {...(className ? { className } : {})}
        {...(style ? { style } : {})}
      />
    </picture>
  );
}
