"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { NAV, PROFILE } from "@/content/site";

export function LinkedInIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.73V1.73C24 .77 23.21 0 22.23 0Z" />
    </svg>
  );
}

export default function Nav({ home = false }: { home?: boolean }) {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!home) return;
    const els = NAV.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [home]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", k);
    };
  }, [open]);

  const href = (id: string) => (id === "home" ? (home ? "#home" : "/") : home ? `#${id}` : `/#${id}`);

  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <header className="nav">
        <div className="wrap nav__in">
          <Link href="/" className="brand" aria-label="Kadeeja KA — home">
            <i /> Kadeeja KA <small>Architect</small>
          </Link>
          <nav className="nav__links" aria-label="Primary">
            {NAV.map((n, i) => (
              <a key={n.id} href={href(n.id)} className="nav__link" aria-current={home && active === n.id ? "true" : undefined}>
                <span className="ix">{String(i + 1).padStart(2, "0")}</span>
                {n.label}
              </a>
            ))}
          </nav>
          <div className="nav__tools">
            <a className="cvlink" href={PROFILE.cvPdf} download>
              CV <span aria-hidden className="red">↓</span>
            </a>
            <a className="iconbtn" href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile (opens in a new tab)">
              <LinkedInIcon />
            </a>
            <button className="burger" aria-expanded={open} aria-controls="mmenu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((o) => !o)}>
              <span /><span />
            </button>
          </div>
        </div>
      </header>
      <div id="mmenu" className="mmenu" data-open={open} aria-hidden={!open}>
        {NAV.map((n, i) => (
          <a key={n.id} className="m" href={href(n.id)} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
            <span className="ix">{String(i + 1).padStart(2, "0")}</span>
            {n.label}
          </a>
        ))}
        <div className="row">
          <a className="btn btn--solid" href={PROFILE.cvPdf} download tabIndex={open ? 0 : -1}>
            Download CV <span className="arr">↓</span>
          </a>
          <a className="btn btn--line" href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1}>
            LinkedIn <span className="arr">↗</span>
          </a>
        </div>
      </div>
    </>
  );
}
