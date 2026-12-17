"use client";
import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import type { Stage } from "@/content/projects";
import { useLightbox } from "./Lightbox";

interface Props {
  src: string;
  w: number;
  h: number;
  stages: Stage[];
  title: string;
  layout?: "original" | "strip";
}

/**
 * Concept-evolution diagram.
 * The artwork is the ORIGINAL portfolio diagram — nothing is redrawn. Each design stage is revealed
 * in sequence through an SVG clip path, with red numbering and a red frame marking the current stage.
 * Scroll-triggered, replayable, step-through; respects prefers-reduced-motion (shows every stage at once).
 */
export default function ConceptEvolution({ src, w: W, h: H, stages, title, layout = "original" }: Props) {
  const { open } = useLightbox();
  const uid = useId().replace(/:/g, "");
  const N = stages.length;
  const [n, setN] = useState(N); // number of stages visible (starts fully visible = no-JS / reduced-motion safe)
  const [playing, setPlaying] = useState(false);
  const [reduced, setReduced] = useState(false);
  const started = useRef(false);
  const root = useRef<HTMLDivElement>(null);

  const geo = useMemo(() => {
    const rects = stages.map((s) => ({ x: s.rect[0] * W, y: s.rect[1] * H, w: s.rect[2] * W, h: s.rect[3] * H }));
    const strip = layout === "strip";
    const maxW = Math.max(...rects.map((r) => r.w));
    const maxH = Math.max(...rects.map((r) => r.h));
    const gap = maxW * 0.04;
    const allPts = stages.flatMap((s) => s.points ?? []);
    const xs = [...rects.flatMap((r) => [r.x, r.x + r.w]), ...allPts.map((q) => q[0] * W)];
    const ys = [...rects.flatMap((r) => [r.y, r.y + r.h]), ...allPts.map((q) => q[1] * H)];
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const pad = Math.round((strip ? maxW : x1 - x0) * 0.012);
    const uw = strip ? stages.length * maxW + (stages.length - 1) * gap + pad * 2 : x1 - x0 + pad * 2;
    const uh = strip ? maxH + pad * 2 : y1 - y0 + pad * 2;
    return {
      uw, uh,
      items: stages.map((s, i) => {
        const r = rects[i];
        const tx = strip ? pad + i * (maxW + gap) : r.x - x0 + pad;
        const ty = strip ? pad : r.y - y0 + pad;
        const ox = tx - r.x, oy = ty - r.y; // image offset so the stage lands on its target
        const pts = (s.points ?? [[s.rect[0], s.rect[1]], [s.rect[0] + s.rect[2], s.rect[1]], [s.rect[0] + s.rect[2], s.rect[1] + s.rect[3]], [s.rect[0], s.rect[1] + s.rect[3]]])
          .map(([px, py]) => `${(px * W + ox).toFixed(1)},${(py * H + oy).toFixed(1)}`)
          .join(" ");
        const mx = s.mark ? s.mark[0] * W + ox : tx;
        const my = s.mark ? s.mark[1] * H + oy : ty;
        return { ...s, lx: tx, ly: ty, lw: r.w, lh: r.h, ox, oy, pts, mx, my };
      }),
    };
  }, [stages, W, H, layout]);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  // start once when scrolled into view
  useEffect(() => {
    const el = root.current;
    if (!el || reduced) return;
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting) && !started.current) {
          started.current = true;
          setN(0);
          setPlaying(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  // sequence
  useEffect(() => {
    if (!playing) return;
    if (n >= N) {
      setPlaying(false);
      return;
    }
    const t = setTimeout(() => setN((v) => v + 1), n === 0 ? 450 : 1800);
    return () => clearTimeout(t);
  }, [playing, n, N]);

  const replay = useCallback(() => {
    started.current = true;
    setN(0);
    setPlaying(true);
  }, []);
  const toggle = () => {
    if (n >= N) replay();
    else setPlaying((p) => !p);
  };
  const jump = (i: number) => {
    started.current = true;
    setPlaying(false);
    setN(i + 1);
  };

  const fs = geo.uw * 0.02; // marker size
  const cur = n - 1;
  const label = n >= N && !playing ? "Replay" : playing ? "Pause" : "Play";

  return (
    <div className="concept" ref={root}>
      <div className="concept__bar">
        <div className="concept__ttl">
          <span>{title}</span>
          <span className="cnt num" aria-live="polite">
            {String(Math.max(n, 0)).padStart(2, "0")} / {String(N).padStart(2, "0")}
          </span>
        </div>
        <div className="concept__ctl">
          <button className="cbtn" onClick={() => open([{ src, alt: `${title} — full drawing`, caption: `${title} — full original drawing`, w: W, h: H }], 0)}>
            <span aria-hidden className="red">+</span> Full drawing
          </button>
          <button className="cbtn" onClick={toggle} aria-label={`${label} concept evolution animation`}>
            <span aria-hidden className="red">{label === "Pause" ? "❚❚" : label === "Replay" ? "↺" : "▶"}</span> {label}
          </button>
        </div>
      </div>

      <div className="concept__stage">
        <svg viewBox={`0 0 ${geo.uw} ${geo.uh}`} role="img" aria-label={`${title}: ${stages.map((s) => s.label).join(", ")}`}>
          <defs>
            {geo.items.map((it, i) => (
              <clipPath id={`${uid}c${i}`} key={i}>
                <polygon points={it.pts} />
              </clipPath>
            ))}
          </defs>
          {geo.items.map((it, i) => {
            const on = i < n;
            return (
              <g key={i} clipPath={`url(#${uid}c${i})`}>
                <g
                  className="cs"
                  style={{ opacity: on ? 1 : 0, transform: on ? "none" : `translateY(${geo.uh * 0.022}px)` }}
                >
                  <image href={src} x={it.ox} y={it.oy} width={W} height={H} preserveAspectRatio="none" />
                </g>
              </g>
            );
          })}
          {geo.items.map((it, i) => (
            <g key={`m${i}`} aria-hidden="true">
              <rect className={`cframe ${i === cur && n < N + 1 && (playing || n < N) ? "cur" : ""}`} x={it.lx} y={it.ly} width={it.lw} height={it.lh} />
              <g className={`cmark ${i < n ? "on" : ""}`}>
                <line x1={it.mx} y1={it.my} x2={it.mx + fs * 2.6} y2={it.my} stroke="#c4222b" strokeWidth={fs * 0.12} />
                <text
                  x={it.mx + fs * 0.1}
                  y={it.my + fs * 1.35}
                  fontSize={fs * 1.05}
                  fill="#c4222b"
                  fontFamily="Inter Variable, Helvetica, Arial, sans-serif"
                  fontWeight={600}
                  letterSpacing={fs * 0.08}
                  stroke="#fff"
                  strokeWidth={fs * 0.3}
                  paintOrder="stroke"
                >
                  {String(i + 1).padStart(2, "0")}
                </text>
              </g>
            </g>
          ))}
        </svg>
      </div>

      <div className="rail" aria-hidden="true">
        <i style={{ transform: `scaleX(${Math.min(n, N) / N})` }} />
      </div>
      <div className="concept__chips" role="group" aria-label="Design stages">
        {stages.map((s, i) => (
          <button key={i} className={`chip ${i < n ? "done" : ""}`} aria-pressed={i === cur} onClick={() => jump(i)}>
            <b>{String(i + 1).padStart(2, "0")}</b>
            {s.label}
          </button>
        ))}
      </div>
      <p className="concept__note">Original portfolio diagram, revealed stage by stage. Select a stage to step through.</p>
    </div>
  );
}
