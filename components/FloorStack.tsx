"use client";
import { useEffect, useRef, useState } from "react";

export interface Layer {
  label: string;
  name: string;
  src: string;
  /** source crop in image pixels */
  sx: number; sy: number; sw: number; sh: number;
  imgW: number; imgH: number;
}

/**
 * Aestra — axonometric floor plans stacked from ground to third floor.
 * Uses the four original axonometric plans from the portfolio (cropped, not redrawn).
 */
export default function FloorStack({ layers, title }: { layers: Layer[]; title: string }) {
  const N = layers.length;
  const [n, setN] = useState(N);
  const [playing, setPlaying] = useState(false);
  const [reduced, setReduced] = useState(false);
  const started = useRef(false);
  const root = useRef<HTMLDivElement>(null);

  const VW = 1300;
  const scaled = layers.map((l) => {
    const k = VW / l.sw;
    return { ...l, k, dh: l.sh * k };
  });
  const OVERLAP = -0.03; // small gap between plans (negative = space)
  // y positions: ground at bottom
  let y = 0;
  const ys: number[] = [];
  for (let i = N - 1; i >= 0; i--) {
    ys[i] = y; // top-down: highest floor first
    y += scaled[i].dh * (1 - OVERLAP);
  }
  const VH = y + scaled[0].dh * OVERLAP + 40;

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);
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
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);
  useEffect(() => {
    if (!playing) return;
    if (n >= N) return setPlaying(false);
    const t = setTimeout(() => setN((v) => v + 1), n === 0 ? 400 : 1500);
    return () => clearTimeout(t);
  }, [playing, n, N]);

  const label = n >= N && !playing ? "Replay" : playing ? "Pause" : "Play";
  const toggle = () => {
    if (n >= N) {
      setN(0);
      setPlaying(true);
    } else setPlaying((p) => !p);
  };

  return (
    <div className="fstack" ref={root}>
      <div className="fstack__fig">
        <svg viewBox={`0 0 ${VW} ${VH}`} role="img" aria-label={`${title}: ${layers.map((l) => l.name).join(", ")}`}>
          {scaled.map((l, i) => {
            const on = i < n;
            return (
              <g key={l.label} className="fl" style={{ opacity: on ? 1 : 0, transform: on ? "none" : "translateY(-90px)", mixBlendMode: "multiply" }}>
                <svg x={0} y={ys[i]} width={VW} height={l.dh} viewBox={`${l.sx} ${l.sy} ${l.sw} ${l.sh}`} preserveAspectRatio="none">
                  <image href={l.src} x={0} y={0} width={l.imgW} height={l.imgH} />
                </svg>
              </g>
            );
          })}
          {scaled.map((l, i) => (
            <g key={`t${l.label}`} className="cmark" style={{ opacity: i < n ? 1 : 0 }} aria-hidden="true">
              <line x1={0} x2={70} y1={ys[i] + l.dh * 0.5} y2={ys[i] + l.dh * 0.5} stroke="#c4222b" strokeWidth={2} />
              <text x={82} y={ys[i] + l.dh * 0.5 + 9} fontSize={26} fontWeight={600} fill="#c4222b" fontFamily="Inter Variable, Helvetica, Arial, sans-serif" letterSpacing={2}>
                {l.label}
              </text>
            </g>
          ))}
        </svg>
      </div>
      <div className="fstack__side">
        <div className="fstack__bar">
          <span className="concept__ttl">
            <span>{title}</span>
            <span className="cnt num red">{String(n).padStart(2, "0")} / {String(N).padStart(2, "0")}</span>
          </span>
          <button className="cbtn" onClick={toggle}>
            <span aria-hidden className="red">{label === "Pause" ? "❚❚" : label === "Replay" ? "↺" : "▶"}</span> {label}
          </button>
        </div>
        <div className="fstack__list">
          {layers.map((l, i) => (
            <button
              key={l.label}
              className={`chip ${i < n ? "done" : ""}`}
              aria-pressed={i === n - 1}
              onClick={() => {
                setPlaying(false);
                setN(i + 1);
              }}
            >
              <b>{l.label}</b>
              {l.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
