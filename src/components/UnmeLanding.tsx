"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  DOWNLOAD_APK_URL,
  FAQS,
  LegalKind,
  SAMPLE_INVITE_CODE,
  THEME_COLORS,
  THEMES,
  ThemeId,
} from "@/data/content";
import { BrandMark } from "./BrandMark";
import { SiteHeader } from "./SiteHeader";
import { ScreenshotCarousel } from "./ScreenshotCarousel";
import { EncryptionDemo } from "./EncryptionDemo";
import { VanishPreview } from "./VanishPreview";
import { LegalModal } from "./LegalModal";

export function UnmeLanding() {
  const [theme, setTheme] = useState<ThemeId>("forest");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [legalKind, setLegalKind] = useState<LegalKind | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const applyTheme = useCallback((next: ThemeId) => {
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", THEME_COLORS[next]);
    try {
      localStorage.setItem("unme.web.theme", next);
    } catch {
      // Ignore storage errors in private browsing modes
    }
  }, []);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("unme.web.theme") as ThemeId | null;
      if (saved && THEME_COLORS[saved]) {
        applyTheme(saved);
      }
    } catch {
      // Ignore storage errors
    }
  }, [applyTheme]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMsg(null), 2600);
  }, []);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(SAMPLE_INVITE_CODE);
      showToast(`Copied sample code ${SAMPLE_INVITE_CODE}`);
    } catch {
      showToast(`Sample code: ${SAMPLE_INVITE_CODE}`);
    }
  };

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <SiteHeader theme={theme} onSelectTheme={applyTheme} />

      <main id="main">
        {/* 1. Hero */}
        <section className="hero">
          <div className="ambient ambient-a" aria-hidden="true" />
          <div className="ambient ambient-b" aria-hidden="true" />
          <div className="container hero-grid">
            <div className="hero-copy">
              <h1>
                Private chats.
                <br />
                Invite only.
              </h1>
              <p className="hero-lead">
                UnME is a quiet Android messenger for people you actually know. Messages are
                encrypted on your phone with X25519 and AES-256-GCM, vanish automatically, and
                never appear in a public directory.
              </p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#install">
                  <span>Download for Android</span>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14" />
                    <path d="m13 5 7 7-7 7" />
                  </svg>
                </a>
                <a className="btn btn-secondary" href="#screenshots">
                  Explore the app
                </a>
              </div>
              <p className="hero-meta">
                Android APK &middot; Free &middot; No ads or tracking &middot; Version 2.2
              </p>
            </div>

            <div className="hero-visual">
              <div className="phone-frame phone-hero">
                <div className="phone-notch" aria-hidden="true" />
                <div className="phone-screen" data-slot="hero">
                  <img
                    className="real-shot"
                    src="/assets/screenshots/login.jpg"
                    alt="UnME Sign in screen on Android"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Privacy fundamentals */}
        <section className="section" id="features">
          <div className="container">
            <div className="section-head">
              <h2>Built to stay out of sight</h2>
              <p>
                Most chat apps turn your phone number, contacts, and message history into a
                searchable database. UnME removes the surface area from the start.
              </p>
            </div>

            <div className="pillars-grid">
              <article className="glass-card pillar">
                <div className="icon-chip" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    width="22"
                    height="22"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </div>
                <h3>Zero public directory</h3>
                <p>
                  Strangers cannot browse, search, or list users. Your email is never stored in
                  Firestore profiles or shown to anyone.
                </p>
              </article>

              <article className="glass-card pillar">
                <div className="icon-chip" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    width="22"
                    height="22"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="11" width="18" height="10" rx="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </div>
                <h3>On-device encryption</h3>
                <p>
                  Private X25519 keys stay strictly on your phone. Cloud Firestore only ever holds
                  AES-256-GCM ciphertext.
                </p>
              </article>

              <article className="glass-card pillar">
                <div className="icon-chip" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    width="22"
                    height="22"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 2v6l3 2" />
                    <circle cx="12" cy="14" r="8" />
                  </svg>
                </div>
                <h3>Disappearing by default</h3>
                <p>
                  Every message expires automatically within 24 hours, or vanishes right after
                  reading with Burn mode turned on.
                </p>
              </article>

              <article className="glass-card pillar">
                <div className="icon-chip" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    width="22"
                    height="22"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                  </svg>
                </div>
                <h3>Private lockscreen alerts</h3>
                <p>
                  Instant notifications say only &ldquo;New message&rdquo; or &ldquo;New friend
                  request&rdquo;&mdash;never leaking names or message text.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* 3. Modern Screenshot Carousel */}
        <ScreenshotCarousel />

        {/* 4. Live E2EE Interactive Demo */}
        <EncryptionDemo />

        {/* 5. Invite-only + Background Notifications */}
        <section className="section section-alt">
          <div className="container connect-split">
            <div className="connect-visual">
              <div className="glass-card notif-stack">
                <div className="notif-item">
                  <BrandMark small />
                  <div>
                    <strong>UnME</strong>
                    <span>New friend request</span>
                  </div>
                  <time>now</time>
                </div>
                <div className="notif-item">
                  <BrandMark small />
                  <div>
                    <strong>UnME</strong>
                    <span>Friend request accepted</span>
                  </div>
                  <time>1m</time>
                </div>
                <div className="notif-item">
                  <BrandMark small />
                  <div>
                    <strong>UnME</strong>
                    <span>New message</span>
                  </div>
                  <time>2m</time>
                </div>
              </div>

              <div className="glass-card invite-demo">
                <span className="invite-demo-label">Sample expiring invite code</span>
                <div className="invite-demo-row">
                  <code id="sample-code">{SAMPLE_INVITE_CODE}</code>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    id="copy-code-btn"
                    onClick={handleCopyCode}
                  >
                    Copy
                  </button>
                </div>
              </div>
            </div>

            <div className="connect-copy">
              <h2>Connect only with people you choose</h2>
              <p>
                No contact uploads and no random DMs. Create a 7-day expiring invite code to share
                personally, or send a request using someone&rsquo;s exact handle. Removing or
                blocking a user stops messaging on both sides immediately.
              </p>
              <p>
                A lightweight Android background service keeps delivery ticks and private alerts
                working even when the app is closed or swiped away&mdash;with zero content shown on
                your lockscreen.
              </p>
            </div>
          </div>
        </section>

        {/* 6. Disappearing Messages interactive preview */}
        <VanishPreview />

        {/* 7. Three Themes Showcase */}
        <section className="section section-alt">
          <div className="container">
            <div className="section-head">
              <h2>Three built-in themes</h2>
              <p>
                Switch between Forest, Midnight, and Daylight right here to see the exact palettes
                used across the Android app.
              </p>
            </div>

            <div className="themes-row">
              {THEMES.map((t) => {
                const active = theme === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    className={`glass-card theme-tile${active ? " is-active" : ""}`}
                    data-set-theme={t.id}
                    aria-pressed={active}
                    onClick={() => applyTheme(t.id)}
                  >
                    <span className={`swatch-ring ${t.swatchClass}`} aria-hidden="true" />
                    <strong>{t.name}</strong>
                    <span>{t.subtitle}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* 8. Install & Get Started */}
        <section className="section" id="install">
          <div className="container">
            <div className="section-head">
              <h2>Install UnME and start chatting</h2>
              <p>Four quick steps to set up UnME on any Android phone.</p>
            </div>

            <div className="install-grid">
              <div className="glass-card install-step">
                <span className="step-num">1</span>
                <h3>Download the APK</h3>
                <p>
                  Grab the latest <code>UnME-test.apk</code> from your invite link or GitHub
                  Releases on your Android device.
                </p>
              </div>
              <div className="glass-card install-step">
                <span className="step-num">2</span>
                <h3>Allow &amp; install</h3>
                <p>
                  Tap the downloaded file. If Android prompts you, allow installs from your browser
                  or Files app, then tap Install.
                </p>
              </div>
              <div className="glass-card install-step">
                <span className="step-num">3</span>
                <h3>Sign in &amp; pick a handle</h3>
                <p>
                  Sign up with email and password or Continue with Google, then claim a unique
                  handle (3&ndash;24 lowercase letters, digits, or _).
                </p>
              </div>
              <div className="glass-card install-step">
                <span className="step-num">4</span>
                <h3>Connect a friend</h3>
                <p>
                  Open the Connect tab to generate an invite code or send a request using a
                  friend&rsquo;s exact handle. Once accepted, chat privately.
                </p>
              </div>
            </div>

            <div className="download-band glass-card">
              <div>
                <h3>Ready to try UnME?</h3>
                <p>
                  Update <code>DOWNLOAD_APK_URL</code> in <code>src/data/content.ts</code> with
                  your GitHub Release link to publish one-tap installs.
                </p>
              </div>
              <a
                className="btn btn-primary"
                id="download-apk-btn"
                href={DOWNLOAD_APK_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Download Android APK</span>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 3v12" />
                  <path d="m7 10 5 5 5-5" />
                  <path d="M5 21h14" />
                </svg>
              </a>
            </div>
          </div>
        </section>

        {/* 9. FAQ */}
        <section className="section section-alt" id="faq">
          <div className="container faq-wrap">
            <div className="section-head">
              <h2>Common questions</h2>
            </div>

            <div className="faq-list">
              {FAQS.map((item, i) => {
                const expanded = openFaq === i;
                return (
                  <div className="faq-item" key={item.question}>
                    <button
                      type="button"
                      className="faq-q"
                      aria-expanded={expanded}
                      onClick={() => setOpenFaq(expanded ? null : i)}
                    >
                      <span>{item.question}</span>
                      <span className="faq-plus" aria-hidden="true">
                        +
                      </span>
                    </button>
                    {expanded && (
                      <div className="faq-a">
                        <p>{item.answer}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <BrandMark small />
            <span>UnME &mdash; Private chats. Invite only.</span>
          </div>
          <div className="footer-links">
            <button type="button" className="link-btn" onClick={() => setLegalKind("terms")}>
              Terms &amp; Conditions
            </button>
            <button type="button" className="link-btn" onClick={() => setLegalKind("privacy")}>
              Privacy Policy
            </button>
            <a href="#install">Install</a>
          </div>
        </div>
      </footer>

      <LegalModal kind={legalKind} onClose={() => setLegalKind(null)} />

      {toastMsg && (
        <div className="toast" id="toast" role="status" aria-live="polite">
          {toastMsg}
        </div>
      )}
    </>
  );
}
