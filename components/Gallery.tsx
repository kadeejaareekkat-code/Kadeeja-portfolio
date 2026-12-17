"use client";
import { LbButton, type LbItem } from "./Lightbox";
import { Mask } from "./Reveal";

export interface GalItem extends LbItem {
  span: number;
  fit?: "contain" | "cover";
  ratio?: string;
  srcSet: string;
}

export default function Gallery({ items, label }: { items: GalItem[]; label: string }) {
  return (
    <div className="gal">
      {items.map((it, i) => (
        <figure key={it.src} className={`s${it.span}`}>
          <LbButton items={items} index={i} label={it.caption}>
            <Mask delay={i * 90}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={it.src}
                srcSet={it.srcSet}
                sizes={it.span >= 12 ? "(min-width: 1520px) 1440px, 94vw" : `(min-width: 900px) ${Math.round((it.span / 12) * 92)}vw, 94vw`}
                width={it.w}
                height={it.h}
                alt={it.alt}
                loading="lazy"
                decoding="async"
              />
              <span className="zoomhint" aria-hidden>+</span>
            </Mask>
          </LbButton>
          <figcaption className="cap">
            <span className="k num">{String(i + 1).padStart(2, "0")}</span>
            <span>{it.caption}</span>
          </figcaption>
        </figure>
      ))}
      <span className="sr">{label}</span>
    </div>
  );
}
