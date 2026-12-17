"use client";
import Link from "next/link";
import { useState } from "react";
import { Mask } from "./Reveal";

export interface WorkItem {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  categories: string[];
  categoryLabels: string[];
  location?: string;
  summary: string;
  role?: string;
  cover: { src: string; srcSet: string; w: number; h: number; position?: string };
}
export interface Cat { id: string; label: string; count: number }

export default function Works({ items, cats }: { items: WorkItem[]; cats: Cat[] }) {
  const [filter, setFilter] = useState("all");
  const [swap, setSwap] = useState(false);
  const [shown, setShown] = useState(filter);

  const change = (id: string) => {
    if (id === filter) return;
    setFilter(id);
    setSwap(true);
    window.setTimeout(() => {
      setShown(id);
      setSwap(false);
    }, 220);
  };
  const list = shown === "all" ? items : items.filter((p) => p.categories.includes(shown));

  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects by category">
        <button className="filter" aria-pressed={filter === "all"} onClick={() => change("all")}>
          All <sup>{String(items.length).padStart(2, "0")}</sup>
        </button>
        {cats.map((c) => (
          <button key={c.id} className="filter" aria-pressed={filter === c.id} onClick={() => change(c.id)}>
            {c.label} <sup>{String(c.count).padStart(2, "0")}</sup>
          </button>
        ))}
      </div>
      <div className="works" data-swap={swap} aria-live="polite">
        {list.map((p, i) => (
          <article key={p.slug + shown} className={`work work--${i % 4}`} style={{ ["--d" as string]: `${i * 90}ms` }}>
            <Link href={`/projects/${p.slug}`} className="work__img zoomable" aria-label={`${p.title} — view project`}>
              <span className="work__no num">{p.number}</span>
              <Mask delay={i * 90}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.cover.src}
                  srcSet={p.cover.srcSet}
                  sizes="(min-width: 900px) 52vw, 94vw"
                  width={p.cover.w}
                  height={p.cover.h}
                  alt={`${p.title}, ${p.subtitle}`}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: p.cover.position }}
                />
              </Mask>
            </Link>
            <div className="work__line" />
            <div className="work__head">
              <h3 className="work__title">
                <Link href={`/projects/${p.slug}`}>{p.title}</Link>
              </h3>
              <span className="work__cat">{p.categoryLabels[0]}</span>
            </div>
            <p className="cap" style={{ marginTop: -8 }}>
              {p.subtitle}
              {p.location ? ` · ${p.location}` : ""}
            </p>
            <p className="work__sum">{p.summary}</p>
            {p.role && <p className="work__role">{p.role}</p>}
            <Link href={`/projects/${p.slug}`} className="work__more">
              View project <span className="arr">→</span>
            </Link>
          </article>
        ))}
      </div>
    </>
  );
}
