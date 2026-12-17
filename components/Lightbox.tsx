"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";

export interface LbItem {
  src: string;
  srcSet?: string;
  alt: string;
  caption: string;
  w: number;
  h: number;
}
interface Ctx {
  open: (items: LbItem[], index: number) => void;
}
const LbContext = createContext<Ctx>({ open: () => {} });
export const useLightbox = () => useContext(LbContext);

export function LightboxProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<{ items: LbItem[]; i: number } | null>(null);
  const [zoom, setZoom] = useState(false);
  const lastFocus = useRef<HTMLElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const open = useCallback((items: LbItem[], index: number) => {
    lastFocus.current = document.activeElement as HTMLElement;
    setZoom(false);
    setState({ items, i: index });
  }, []);
  const close = useCallback(() => {
    setState(null);
    lastFocus.current?.focus?.();
  }, []);
  const go = useCallback((d: number) => {
    setZoom(false);
    setState((s) => (s ? { ...s, i: (s.i + d + s.items.length) % s.items.length } : s));
  }, []);

  useEffect(() => {
    if (!state) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [state, close, go]);

  const cur = state?.items[state.i];
  return (
    <LbContext.Provider value={{ open }}>
      {children}
      {state && cur && (
        <div className="lb" role="dialog" aria-modal="true" aria-label="Image viewer">
          <div className="lb__bar">
            <div className="lb__cap">
              <b className="num">
                {String(state.i + 1).padStart(2, "0")} / {String(state.items.length).padStart(2, "0")}
              </b>
              <span>{cur.caption}</span>
            </div>
            <div className="lb__tools">
              <button className="lb__btn" onClick={() => setZoom((z) => !z)} aria-pressed={zoom}>
                {zoom ? "Fit" : "Zoom"}
              </button>
              <button ref={closeRef} className="lb__btn" onClick={close} aria-label="Close viewer">
                Close ✕
              </button>
            </div>
          </div>
          <div className={`lb__view ${zoom ? "zoom" : ""}`}>
            {state.items.length > 1 && (
              <>
                <button className="lb__nav prev" onClick={() => go(-1)} aria-label="Previous image">←</button>
                <button className="lb__nav next" onClick={() => go(1)} aria-label="Next image">→</button>
              </>
            )}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              key={cur.src}
              src={cur.src}
              alt={cur.alt}
              width={cur.w}
              height={cur.h}
              onClick={() => setZoom((z) => !z)}
            />
          </div>
        </div>
      )}
    </LbContext.Provider>
  );
}

/** Grid-ready lightbox trigger around any content */
export function LbButton({
  items,
  index,
  children,
  label,
}: {
  items: LbItem[];
  index: number;
  children: ReactNode;
  label: string;
}) {
  const { open } = useLightbox();
  return (
    <button type="button" className="imgbtn" onClick={() => open(items, index)} aria-label={`Open larger view: ${label}`}>
      {children}
    </button>
  );
}
