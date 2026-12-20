"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SCREENSHOTS } from "@/data/content";

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

export function ScreenshotCarousel() {
  const railRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);
  const dragMovedRef = useRef(false);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const startScrollLeftRef = useRef(0);
  const closeModalBtnRef = useRef<HTMLButtonElement | null>(null);

  const [currentSlide, setCurrentSlide] = useState(2); // Start centered on Chats inbox
  const [dragging, setDragging] = useState(false);
  const [modalIndex, setModalIndex] = useState<number | null>(null);

  const detectCenteredSlide = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const railCenter = rail.scrollLeft + rail.clientWidth / 2;
    let closest = 0;
    let minDist = Infinity;
    itemRefs.current.forEach((item, i) => {
      if (!item) return;
      const itemCenter = item.offsetLeft + item.offsetWidth / 2;
      const dist = Math.abs(itemCenter - railCenter);
      if (dist < minDist) {
        minDist = dist;
        closest = i;
      }
    });
    setCurrentSlide((prev) => (prev === closest ? prev : closest));
  }, []);

  const scrollToSlide = useCallback((idx: number, smooth = true) => {
    const rail = railRef.current;
    const clamped = Math.max(0, Math.min(SCREENSHOTS.length - 1, idx));
    const item = itemRefs.current[clamped];
    if (!rail || !item) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targetLeft = item.offsetLeft - (rail.clientWidth - item.offsetWidth) / 2;
    setCurrentSlide(clamped);
    rail.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: smooth && !prefersReduced ? "smooth" : "auto",
    });
  }, []);

  // Center initial showcase slide cleanly on mount and keep centered on resize
  useEffect(() => {
    const raf = requestAnimationFrame(() => scrollToSlide(2, false));
    return () => cancelAnimationFrame(raf);
  }, [scrollToSlide]);

  useEffect(() => {
    const onResize = () => scrollToSlide(currentSlide, false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [currentSlide, scrollToSlide]);

  // Passive scroll sync via requestAnimationFrame
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    let rafId: number | null = null;
    const onScroll = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        detectCenteredSlide();
        rafId = null;
      });
    };
    rail.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      rail.removeEventListener("scroll", onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [detectCenteredSlide]);

  // Mouse drag-to-scroll (touch/trackpad use native scroll-snap)
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (!isDraggingRef.current || !railRef.current) return;
      const dx = e.clientX - startXRef.current;
      if (!dragMovedRef.current && Math.abs(dx) > 6) {
        dragMovedRef.current = true;
        setDragging(true);
      }
      if (dragMovedRef.current) {
        railRef.current.scrollLeft = startScrollLeftRef.current - dx;
      }
    };
    const onUp = () => {
      if (!isDraggingRef.current) return;
      isDraggingRef.current = false;
      setDragging(false);
      if (dragMovedRef.current) {
        detectCenteredSlide();
        const rail = railRef.current;
        if (rail) {
          const railCenter = rail.scrollLeft + rail.clientWidth / 2;
          let closest = 0;
          let minDist = Infinity;
          itemRefs.current.forEach((item, i) => {
            if (!item) return;
            const dist = Math.abs(item.offsetLeft + item.offsetWidth / 2 - railCenter);
            if (dist < minDist) {
              minDist = dist;
              closest = i;
            }
          });
          scrollToSlide(closest, true);
        }
        setTimeout(() => {
          dragMovedRef.current = false;
        }, 0);
      }
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [detectCenteredSlide, scrollToSlide]);

  // Lightbox keyboard controls
  useEffect(() => {
    if (modalIndex === null) return;
    closeModalBtnRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setModalIndex(null);
      } else if (e.key === "ArrowLeft") {
        setModalIndex((prev) =>
          prev === null ? null : (prev - 1 + SCREENSHOTS.length) % SCREENSHOTS.length
        );
      } else if (e.key === "ArrowRight") {
        setModalIndex((prev) => (prev === null ? null : (prev + 1) % SCREENSHOTS.length));
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [modalIndex]);

  const activeModalScreen = modalIndex !== null ? SCREENSHOTS[modalIndex] : null;

  return (
    <section className="section section-alt" id="screenshots">
      <div className="container">
        <div className="section-head">
          <h2>Inside the app</h2>
          <p>
            Swipe through every screen&mdash;from signing in to private settings. Click the
            centered phone to view it up close.
          </p>
        </div>

        <div
          className="carousel"
          id="app-carousel"
          role="region"
          aria-roledescription="carousel"
          aria-label="App screenshots"
          onKeyDown={(e) => {
            if (modalIndex !== null) return;
            if (e.key === "ArrowLeft") {
              e.preventDefault();
              scrollToSlide(currentSlide - 1);
            } else if (e.key === "ArrowRight") {
              e.preventDefault();
              scrollToSlide(currentSlide + 1);
            }
          }}
        >
          <button
            type="button"
            className="carousel-arrow carousel-prev"
            id="carousel-prev"
            aria-label="Previous screen"
            disabled={currentSlide === 0}
            onClick={() => scrollToSlide(currentSlide - 1)}
          >
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>

          <div className="carousel-viewport">
            <div
              ref={railRef}
              className={`shots-rail${dragging ? " is-dragging" : ""}`}
              id="shots-rail"
              tabIndex={0}
              onPointerDown={(e) => {
                if (e.pointerType !== "mouse" || e.button !== 0 || !railRef.current) return;
                isDraggingRef.current = true;
                dragMovedRef.current = false;
                startXRef.current = e.clientX;
                startScrollLeftRef.current = railRef.current.scrollLeft;
              }}
            >
              {SCREENSHOTS.map((shot, i) => {
                const active = i === currentSlide;
                return (
                  <figure
                    key={shot.id}
                    ref={(el) => {
                      itemRefs.current[i] = el;
                    }}
                    className={`shot-item${active ? " is-active" : ""}`}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${i + 1} of ${SCREENSHOTS.length}: ${shot.title}`}
                  >
                    <button
                      type="button"
                      className="shot-trigger"
                      aria-label={`View ${shot.title} screen`}
                      onClick={() => {
                        if (dragMovedRef.current) return;
                        if (i !== currentSlide) {
                          scrollToSlide(i, true);
                          return;
                        }
                        setModalIndex(i);
                      }}
                    >
                      <div className="phone-frame phone-sm">
                        <div className="phone-notch" aria-hidden="true" />
                        <div className="phone-screen">
                          <img className="real-shot" src={shot.src} alt={shot.alt} draggable={false} />
                        </div>
                      </div>
                    </button>
                    <figcaption>
                      <strong>{shot.title}</strong>
                      <span>{shot.desc}</span>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            className="carousel-arrow carousel-next"
            id="carousel-next"
            aria-label="Next screen"
            disabled={currentSlide === SCREENSHOTS.length - 1}
            onClick={() => scrollToSlide(currentSlide + 1)}
          >
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>

          <div className="carousel-controls">
            <span className="carousel-counter" id="carousel-counter" aria-live="polite">
              {pad2(currentSlide + 1)} / {pad2(SCREENSHOTS.length)}
            </span>
            <div className="carousel-dots" id="carousel-dots" role="tablist" aria-label="Choose screenshot">
              {SCREENSHOTS.map((shot, i) => {
                const active = i === currentSlide;
                return (
                  <button
                    key={shot.id}
                    type="button"
                    className={`carousel-dot${active ? " is-active" : ""}`}
                    role="tab"
                    aria-selected={active}
                    aria-label={`Go to ${shot.title}`}
                    onClick={() => scrollToSlide(i)}
                  />
                );
              })}
            </div>
            <button
              type="button"
              className="carousel-zoom"
              id="carousel-zoom"
              aria-label="Open full-screen preview"
              onClick={() => setModalIndex(currentSlide)}
            >
              <svg
                viewBox="0 0 24 24"
                width="14"
                height="14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M15 3h6v6" />
                <path d="M9 21H3v-6" />
                <path d="m21 3-7 7" />
                <path d="m3 21 7-7" />
              </svg>
              <span>Inspect</span>
            </button>
          </div>
        </div>
      </div>

      {activeModalScreen && modalIndex !== null && (
        <div
          className="modal-backdrop"
          id="shot-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="shot-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalIndex(null);
          }}
        >
          <div className="modal-panel glass-card">
            <div className="modal-head">
              <h3 id="shot-modal-title">{activeModalScreen.title}</h3>
              <button
                ref={closeModalBtnRef}
                type="button"
                className="icon-close"
                id="shot-modal-close"
                aria-label="Close preview"
                onClick={() => setModalIndex(null)}
              >
                &times;
              </button>
            </div>
            <div className="modal-body" id="shot-modal-body">
              <div className="phone-frame">
                <div className="phone-notch" aria-hidden="true" />
                <div className="phone-screen">
                  <img
                    className="real-shot"
                    src={activeModalScreen.src}
                    alt={activeModalScreen.alt}
                  />
                </div>
              </div>
              <p>{activeModalScreen.desc}</p>
            </div>
            <div className="modal-nav">
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                id="shot-prev"
                onClick={() =>
                  setModalIndex((modalIndex - 1 + SCREENSHOTS.length) % SCREENSHOTS.length)
                }
              >
                &larr; Previous
              </button>
              <span id="shot-counter" className="muted-note">
                {modalIndex + 1} / {SCREENSHOTS.length}
              </span>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                id="shot-next"
                onClick={() => setModalIndex((modalIndex + 1) % SCREENSHOTS.length)}
              >
                Next &rarr;
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
