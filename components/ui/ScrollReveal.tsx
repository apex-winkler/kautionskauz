'use client';

import { useEffect } from 'react';

/**
 * ScrollReveal – globaler Re-Observer für Elemente mit `.reveal` (initial in
 * globals.css versteckt). Stagger-Klassen `.delay-1/2/3` werden respektiert.
 * Counter-Animation auf `.stat[data-count]` wird ebenfalls hier angestoßen.
 *
 * Bewusst client-side (mount beim Hydrate), damit SSR nicht blockiert wird.
 */
export function ScrollReveal() {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      // Bei Reduced Motion alles direkt sichtbar
      document.querySelectorAll('.reveal, .stat').forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target;
          el.classList.add('is-visible');
          observer.unobserve(el);

          // Number-Ticker (nur für numerische Ziele; <24 o. ä. wird übersprungen)
          if (el.classList.contains('stat')) {
            const ticker = el.querySelector<HTMLElement>('.ticker');
            if (!ticker) continue;
            const text = ticker.textContent?.trim() ?? '';
            if (text.startsWith('<')) continue; // Pre-formatted, skip animation
            const target = Number(el.getAttribute('data-count'));
            if (!Number.isFinite(target) || target <= 0) continue;

            const duration = 1200;
            const start = performance.now();
            const startVal = 0;
            const step = (t: number) => {
              const p = Math.min((t - start) / duration, 1);
              const ease = 1 - Math.pow(1 - p, 3);
              ticker.textContent = String(Math.round(startVal + (target - startVal) * ease));
              if (p < 1) requestAnimationFrame(step);
              else ticker.textContent = String(target);
            };
            requestAnimationFrame(step);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    document.querySelectorAll('.reveal, .stat').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return null;
}