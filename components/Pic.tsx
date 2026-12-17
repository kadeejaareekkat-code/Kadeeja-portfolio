import { imageInfo } from "@/content/projects";

/** Optimised, lazy, responsive <img> for any project image (WebP, 640 / 1280 / full). */
export default function Pic({
  slug,
  stem,
  alt,
  sizes = "100vw",
  priority = false,
  style,
  className,
}: {
  slug: string;
  stem: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  style?: React.CSSProperties;
  className?: string;
}) {
  const i = imageInfo(slug, stem);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={i.src}
      srcSet={i.srcSet}
      sizes={sizes}
      width={i.w}
      height={i.h}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={priority ? "high" : "auto"}
      style={style}
      className={className}
    />
  );
}
