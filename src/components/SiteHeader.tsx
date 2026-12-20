"use client";

import { useEffect, useState } from "react";
import { BrandMark } from "./BrandMark";
import { ThemeId } from "@/data/content";

interface SiteHeaderProps {
  theme: ThemeId;
  onSelectTheme: (theme: ThemeId) => void;
}

const THEME_OPTIONS: { id: ThemeId; label: string }[] = [
  { id: "forest", label: "Forest theme" },
  { id: "midnight", label: "Midnight theme" },
  { id: "daylight", label: "Daylight theme" },
];

export function SiteHeader({ theme, onSelectTheme }: SiteHeaderProps) {
  const [navOpen, setNavOpen] = useState(false);

  useEffect(() => {
    const closeOnEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setNavOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  const closeNav = () => setNavOpen(false);

  return (
    <header className="site-header" id="top">
      <div className="container header-inner">
        <a className="brand" href="#top" aria-label="UnME home">
          <BrandMark />
          <span className="brand-name">UnME</span>
        </a>

        <nav className={`site-nav${navOpen ? " is-open" : ""}`} id="site-nav" aria-label="Primary">
          <a href="#features" onClick={closeNav}>
            Privacy
          </a>
          <a href="#screenshots" onClick={closeNav}>
            Screens
          </a>
          <a href="#encryption" onClick={closeNav}>
            Encryption
          </a>
          <a href="#install" onClick={closeNav}>
            Install
          </a>
          <a href="#faq" onClick={closeNav}>
            FAQ
          </a>
        </nav>

        <div className="header-actions">
          <div className="theme-dots" role="group" aria-label="Preview app theme">
            {THEME_OPTIONS.map((opt) => {
              const active = theme === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  className={`theme-dot${active ? " is-active" : ""}`}
                  data-set-theme={opt.id}
                  title={opt.label}
                  aria-label={opt.label}
                  aria-pressed={active}
                  onClick={() => onSelectTheme(opt.id)}
                />
              );
            })}
          </div>
          <a className="btn btn-primary btn-sm header-cta" href="#install">
            Get APK
          </a>
          <button
            type="button"
            className="nav-toggle"
            id="nav-toggle"
            aria-expanded={navOpen}
            aria-controls="site-nav"
            aria-label="Toggle menu"
            onClick={() => setNavOpen((prev) => !prev)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
