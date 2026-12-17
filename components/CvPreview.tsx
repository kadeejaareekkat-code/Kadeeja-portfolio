"use client";
import { useEffect, useRef, useState } from "react";

/** Button that opens an in-browser preview of the CV PDF (with download inside). */
export default function CvPreview({ href, className = "ulink", label = "Preview CV" }: { href: string; className?: string; label?: string }) {
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", k);
      btn.current?.focus();
    };
  }, [open]);
  return (
    <>
      <button ref={btn} type="button" className={className} onClick={() => setOpen(true)}>
        {label}
      </button>
      {open && (
        <div className="modal" onClick={(e) => e.target === e.currentTarget && setOpen(false)}>
          <div className="modal__box" role="dialog" aria-modal="true" aria-label="CV preview">
            <div className="modal__bar">
              <b>Curriculum vitae — Kadeeja KA</b>
              <div className="lb__tools">
                <a className="lb__btn" href={href} download>Download PDF ↓</a>
                <button ref={closeBtn} className="lb__btn" onClick={() => setOpen(false)} aria-label="Close preview">Close ✕</button>
              </div>
            </div>
            <iframe src={`${href}#view=FitH`} title="CV preview" />
          </div>
        </div>
      )}
    </>
  );
}
