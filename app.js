(() => {
  const root = document.documentElement;
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  const themeColors = {
    forest: '#0d100f',
    midnight: '#0a0f17',
    daylight: '#f4f7f5',
  };

  function applyTheme(theme) {
    if (!themeColors[theme]) return;
    root.setAttribute('data-theme', theme);
    if (metaTheme) metaTheme.setAttribute('content', themeColors[theme]);
    document.querySelectorAll('[data-set-theme]').forEach((btn) => {
      const active = btn.getAttribute('data-set-theme') === theme;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    try {
      localStorage.setItem('unme.web.theme', theme);
    } catch (_) {}
  }

  try {
    const saved = localStorage.getItem('unme.web.theme');
    if (saved && themeColors[saved]) applyTheme(saved);
  } catch (_) {}

  document.querySelectorAll('[data-set-theme]').forEach((btn) => {
    btn.addEventListener('click', () => applyTheme(btn.getAttribute('data-set-theme')));
  });

  // Mobile nav drawer
  const navToggle = document.getElementById('nav-toggle');
  const siteNav = document.getElementById('site-nav');
  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
      const open = siteNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
    siteNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        siteNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Graceful fallback for real mobile screenshots once `src` is configured
  let realShotsFound = 0;
  const shotsNote = document.getElementById('shots-note');
  document.querySelectorAll('img.real-shot[src]').forEach((img) => {
    const markMissing = () => img.classList.add('is-missing');
    const markLoaded = () => {
      img.classList.remove('is-missing');
      if (img.closest('#screenshots')) {
        realShotsFound += 1;
        if (shotsNote && realShotsFound > 0) shotsNote.hidden = true;
      }
    };
    img.addEventListener('error', markMissing);
    img.addEventListener('load', markLoaded);
    if (img.complete && img.naturalWidth === 0) markMissing();
    if (img.complete && img.naturalWidth > 0) markLoaded();
  });

  // Toast helper
  const toast = document.getElementById('toast');
  let toastTimer;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2600);
  }

  // Sample invite code copy
  const copyBtn = document.getElementById('copy-code-btn');
  const sampleCode = document.getElementById('sample-code');
  if (copyBtn && sampleCode) {
    copyBtn.addEventListener('click', async () => {
      const text = sampleCode.textContent.trim();
      try {
        await navigator.clipboard.writeText(text);
        showToast(`Copied sample code ${text}`);
      } catch (_) {
        showToast(`Sample code: ${text}`);
      }
    });
  }

  // Interactive real Web Crypto AES-256-GCM demo
  const encInput = document.getElementById('enc-input');
  const cipherOut = document.getElementById('cipher-out');
  const plainOut = document.getElementById('plain-out');
  let demoKeyPromise = null;

  function toBase64(bytes) {
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }

  async function updateEncryptionDemo() {
    if (!encInput || !cipherOut || !plainOut) return;
    const text = encInput.value || ' ';
    plainOut.textContent = encInput.value || 'Type a message above to see it encrypted';
    try {
      if (window.crypto && window.crypto.subtle) {
        if (!demoKeyPromise) {
          demoKeyPromise = crypto.subtle.generateKey(
            { name: 'AES-GCM', length: 256 },
            false,
            ['encrypt', 'decrypt']
          );
        }
        const key = await demoKeyPromise;
        const iv = crypto.getRandomValues(new Uint8Array(12));
        const encoded = new TextEncoder().encode(text);
        const buf = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, encoded);
        const combined = new Uint8Array(iv.length + buf.byteLength);
        combined.set(iv, 0);
        combined.set(new Uint8Array(buf), iv.length);
        cipherOut.textContent = `enc:v1:${toBase64(combined)}`;
      } else {
        cipherOut.textContent = `enc:v1:${toBase64(new TextEncoder().encode(text))}`;
      }
    } catch (_) {
      cipherOut.textContent = 'enc:v1:AES-256-GCM ciphertext generated on device';
    }
  }
  if (encInput) {
    encInput.addEventListener('input', updateEncryptionDemo);
    updateEncryptionDemo();
  }

  // Interactive disappearing message timer preview
  const vanishPreview = document.getElementById('vanish-preview');
  const vpPill = document.getElementById('vp-pill');
  const vpMsg = document.getElementById('vp-msg');
  const vpMeta = document.getElementById('vp-meta');
  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-mode');
      document.querySelectorAll('.mode-btn').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      if (vanishPreview) vanishPreview.setAttribute('data-mode', mode);
      if (vpPill) vpPill.textContent = mode === 'burn' ? 'Burn' : '24h';
      if (vpMsg) {
        vpMsg.textContent =
          mode === 'burn'
            ? 'Sending it now — disappears immediately after reading.'
            : 'Sending it over — this clears automatically in 24 hours.';
      }
      if (vpMeta) {
        vpMeta.textContent =
          mode === 'burn'
            ? 'Today · Delivered · Burns after reading'
            : 'Today · Delivered · Auto-deletes in 24h';
      }
    });
  });

  // FAQ accordion
  document.querySelectorAll('.faq-q').forEach((btn) => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      const panel = btn.nextElementSibling;
      if (panel) panel.hidden = expanded;
    });
  });

  // Modern screenshot carousel
  const carouselEl = document.getElementById('app-carousel');
  const shotsRail = document.getElementById('shots-rail');
  const shotItems = Array.from(document.querySelectorAll('#shots-rail .shot-item'));
  const carouselPrev = document.getElementById('carousel-prev');
  const carouselNext = document.getElementById('carousel-next');
  const carouselDots = Array.from(document.querySelectorAll('#carousel-dots .carousel-dot'));
  const carouselCounter = document.getElementById('carousel-counter');
  const carouselZoom = document.getElementById('carousel-zoom');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let currentSlide = Math.min(2, Math.max(0, shotItems.length - 1));
  let isDraggingCarousel = false;
  let dragMoved = false;

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function setCarouselUI(idx) {
    currentSlide = idx;
    shotItems.forEach((item, i) => item.classList.toggle('is-active', i === idx));
    carouselDots.forEach((dot, i) => {
      const active = i === idx;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-selected', String(active));
    });
    if (carouselCounter) carouselCounter.textContent = `${pad2(idx + 1)} / ${pad2(shotItems.length)}`;
    if (carouselPrev) carouselPrev.disabled = idx === 0;
    if (carouselNext) carouselNext.disabled = idx === shotItems.length - 1;
  }

  function scrollToSlide(idx, smooth = true) {
    if (!shotsRail || !shotItems[idx]) return;
    const clamped = Math.max(0, Math.min(shotItems.length - 1, idx));
    const item = shotItems[clamped];
    const targetLeft = item.offsetLeft - (shotsRail.clientWidth - item.offsetWidth) / 2;
    setCarouselUI(clamped);
    shotsRail.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: smooth && !prefersReducedMotion ? 'smooth' : 'auto',
    });
  }

  function detectCenteredSlide() {
    if (!shotsRail || shotItems.length === 0) return;
    const railCenter = shotsRail.scrollLeft + shotsRail.clientWidth / 2;
    let closest = 0;
    let minDist = Infinity;
    shotItems.forEach((item, i) => {
      const itemCenter = item.offsetLeft + item.offsetWidth / 2;
      const dist = Math.abs(itemCenter - railCenter);
      if (dist < minDist) {
        minDist = dist;
        closest = i;
      }
    });
    if (closest !== currentSlide) setCarouselUI(closest);
  }

  if (shotsRail && shotItems.length > 0) {
    let scrollRaf = null;
    shotsRail.addEventListener(
      'scroll',
      () => {
        if (scrollRaf) return;
        scrollRaf = requestAnimationFrame(() => {
          detectCenteredSlide();
          scrollRaf = null;
        });
      },
      { passive: true }
    );

    // Mouse drag-to-scroll (touch/trackpad use native scroll-snap)
    let startX = 0;
    let startScrollLeft = 0;
    shotsRail.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      isDraggingCarousel = true;
      dragMoved = false;
      startX = e.clientX;
      startScrollLeft = shotsRail.scrollLeft;
    });
    window.addEventListener('pointermove', (e) => {
      if (!isDraggingCarousel) return;
      const dx = e.clientX - startX;
      if (!dragMoved && Math.abs(dx) > 6) {
        dragMoved = true;
        shotsRail.classList.add('is-dragging');
      }
      if (dragMoved) {
        shotsRail.scrollLeft = startScrollLeft - dx;
      }
    });
    window.addEventListener('pointerup', () => {
      if (!isDraggingCarousel) return;
      isDraggingCarousel = false;
      shotsRail.classList.remove('is-dragging');
      if (dragMoved) {
        detectCenteredSlide();
        scrollToSlide(currentSlide, true);
        setTimeout(() => {
          dragMoved = false;
        }, 0);
      }
    });

    carouselPrev?.addEventListener('click', () => scrollToSlide(currentSlide - 1));
    carouselNext?.addEventListener('click', () => scrollToSlide(currentSlide + 1));
    carouselDots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const idx = Number(dot.getAttribute('data-slide-to'));
        if (!Number.isNaN(idx)) scrollToSlide(idx);
      });
    });

    carouselEl?.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        scrollToSlide(currentSlide - 1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        scrollToSlide(currentSlide + 1);
      }
    });

    window.addEventListener('resize', () => {
      scrollToSlide(currentSlide, false);
    });

    // Center initial showcase slide cleanly once layout is ready
    requestAnimationFrame(() => scrollToSlide(currentSlide, false));
  }

  // Screenshot lightbox
  const shotTriggers = Array.from(document.querySelectorAll('.shot-trigger'));
  const shotModal = document.getElementById('shot-modal');
  const shotTitle = document.getElementById('shot-modal-title');
  const shotBody = document.getElementById('shot-modal-body');
  const shotCounter = document.getElementById('shot-counter');
  const shotClose = document.getElementById('shot-modal-close');
  const shotPrev = document.getElementById('shot-prev');
  const shotNext = document.getElementById('shot-next');
  let activeShotIndex = 0;

  function renderShot(idx) {
    activeShotIndex = (idx + shotTriggers.length) % shotTriggers.length;
    const trigger = shotTriggers[activeShotIndex];
    const fig = trigger.closest('figure');
    const title = fig?.querySelector('figcaption strong')?.textContent || 'Preview';
    const desc = fig?.querySelector('figcaption span')?.textContent || '';
    const frameClone = trigger.querySelector('.phone-frame')?.cloneNode(true);
    if (frameClone) {
      frameClone.classList.remove('phone-sm');
      shotBody.innerHTML = '';
      shotBody.appendChild(frameClone);
      const p = document.createElement('p');
      p.textContent = desc;
      shotBody.appendChild(p);
    }
    if (shotTitle) shotTitle.textContent = title;
    if (shotCounter) shotCounter.textContent = `${activeShotIndex + 1} / ${shotTriggers.length}`;
  }

  function openShotModal(idx) {
    if (!shotModal) return;
    renderShot(idx);
    shotModal.hidden = false;
    shotClose?.focus();
  }
  function closeShotModal() {
    if (!shotModal) return;
    shotModal.hidden = true;
    shotTriggers[activeShotIndex]?.focus();
  }

  shotTriggers.forEach((btn, i) => {
    btn.addEventListener('click', () => {
      if (dragMoved) return;
      if (shotsRail && i !== currentSlide) {
        scrollToSlide(i, true);
        return;
      }
      openShotModal(i);
    });
  });
  carouselZoom?.addEventListener('click', () => openShotModal(currentSlide));
  shotClose?.addEventListener('click', closeShotModal);
  shotPrev?.addEventListener('click', () => renderShot(activeShotIndex - 1));
  shotNext?.addEventListener('click', () => renderShot(activeShotIndex + 1));
  shotModal?.addEventListener('click', (e) => {
    if (e.target === shotModal) closeShotModal();
  });

  // Legal modal matching app's real terms & privacy
  const legalModal = document.getElementById('legal-modal');
  const legalTitle = document.getElementById('legal-modal-title');
  const legalBody = document.getElementById('legal-modal-body');
  const legalClose = document.getElementById('legal-modal-close');
  const legalContent = {
    terms: {
      title: 'Terms & Conditions',
      sections: [
        ['1. Acceptance', 'By creating an account or using UnME, you agree to these terms.'],
        ['2. Accounts & handles', 'Sign in with email/password or Google Sign-In and choose a unique handle (3–24 lowercase letters, digits, or underscores). No public directory exists.'],
        ['3. Invite-only connections', 'You connect only via expiring invite codes or accepted friend requests. Removing or blocking disables messaging immediately on both sides.'],
        ['4. Ephemeral encrypted messaging', 'Messages are encrypted on-device with X25519 + AES-256-GCM and expire within 24 hours, or immediately after reading in Burn mode.'],
        ['5. Account deletion', 'Settings → Delete account erases your Firebase login, profile, handle, invites, friend edges, requests, block list, presence, direct messages, and local keys.'],
      ],
    },
    privacy: {
      title: 'Privacy Policy',
      sections: [
        ['1. Authentication', 'Handled by Firebase Authentication. Your email is never stored in Firestore profiles or shown to other users.'],
        ['2. Private Firestore rules', 'Profiles are owner-only. Handle lookups and invite codes cannot be listed. Presence is visible strictly to mutual friends.'],
        ['3. End-to-end encryption', 'Private X25519 keys never leave your device. Cloud Firestore only stores AES-256-GCM ciphertext.'],
        ['4. Private notifications', 'Lockscreen notifications display only generic text ("New message", "New friend request", "Friend request accepted") without leaking sender names or content.'],
        ['5. Zero tracking', 'No ads, analytics SDKs, or location tracking are included.'],
      ],
    },
  };

  let lastLegalTrigger = null;
  document.querySelectorAll('[data-open-legal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const kind = btn.getAttribute('data-open-legal');
      const data = legalContent[kind];
      if (!data || !legalModal) return;
      lastLegalTrigger = btn;
      legalTitle.textContent = data.title;
      legalBody.innerHTML = data.sections
        .map(([h, p]) => `<h4>${h}</h4><p>${p}</p>`)
        .join('');
      legalModal.hidden = false;
      legalClose?.focus();
    });
  });

  function closeLegalModal() {
    if (!legalModal) return;
    legalModal.hidden = true;
    lastLegalTrigger?.focus();
  }
  legalClose?.addEventListener('click', closeLegalModal);
  legalModal?.addEventListener('click', (e) => {
    if (e.target === legalModal) closeLegalModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (shotModal && !shotModal.hidden) closeShotModal();
      if (legalModal && !legalModal.hidden) closeLegalModal();
    } else if (shotModal && !shotModal.hidden) {
      if (e.key === 'ArrowLeft') renderShot(activeShotIndex - 1);
      if (e.key === 'ArrowRight') renderShot(activeShotIndex + 1);
    }
  });
})();
