'use client';

import { useEffect } from 'react';

/**
 * CustomCursor – Eigener Cursor mit Smooth-Follow.
 * - `hover` (data-cursor="hover"): Button/Link → Dot wird größer
 * - `view` (data-cursor="view"): Section/Card → Ring mit "View"-Text
 * - `drag` (data-cursor="drag"): Drag-Handle
 *
 * Deaktiviert auf Touch-Devices, unter 760px Viewport und bei
 * prefers-reduced-motion (für Nutzer mit Motion-Sensitivität).
 */
export function CustomCursor() {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    // 1) Touch / schmale Viewports: komplett überspringen
    const mqSmall = window.matchMedia('(max-width: 760px)');
    const mqTouch = window.matchMedia('(hover: none), (pointer: coarse)');
    const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mqSmall.matches || mqTouch.matches || mqReduced.matches) return;

    const dot = document.createElement('div');
    dot.className = 'cursor-dot';
    const ring = document.createElement('div');
    ring.className = 'cursor-ring';
    document.body.appendChild(dot);
    document.body.appendChild(ring);

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let cx = mx;
    let cy = my;
    let rx = mx;
    let ry = my;

    function setMode(mode: string | null) {
      ring.classList.remove('is-hover', 'is-view', 'is-drag');
      ring.textContent = '';
      if (mode === 'hover') ring.classList.add('is-hover');
      else if (mode === 'view') {
        ring.classList.add('is-view');
        ring.textContent = 'View';
      } else if (mode === 'drag') {
        ring.classList.add('is-drag');
      }
    }

    function bindElement(el: HTMLElement) {
      const mode = el.getAttribute('data-cursor');
      const enter = () => setMode(mode);
      const leave = () => setMode(null);
      el.addEventListener('mouseenter', enter);
      el.addEventListener('mouseleave', leave);
      return () => {
        el.removeEventListener('mouseenter', enter);
        el.removeEventListener('mouseleave', leave);
      };
    }

    const cleanups: Array<() => void> = [];
    document.querySelectorAll<HTMLElement>('[data-cursor]').forEach((el) => cleanups.push(bindElement(el)));
    // Fallback: alle klickbaren Elemente als "hover" markieren
    document
      .querySelectorAll<HTMLElement>('a, button, details summary, input, textarea, select')
      .forEach((el) => {
        if (!el.hasAttribute('data-cursor')) cleanups.push(bindElement(el));
      });

    function onMove(e: MouseEvent) {
      mx = e.clientX;
      my = e.clientY;
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
    }
    window.addEventListener('mousemove', onMove);

    let rafId = 0;
    function tick() {
      cx += (mx - cx) * 0.28;
      cy += (my - cy) * 0.28;
      rx += (mx - rx) * 0.14;
      ry += (my - ry) * 0.14;
      // dot folgt schnell, ring folgt weich (mit Lag)
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      rafId = requestAnimationFrame(tick);
    }
    rafId = requestAnimationFrame(tick);

    // Wenn Reduced-Motion nachträglich aktiviert wird: cleanup
    function onReducedChange() {
      if (mqReduced.matches) cleanup();
    }
    mqReduced.addEventListener?.('change', onReducedChange);

    function cleanup() {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      mqReduced.removeEventListener?.('change', onReducedChange);
      cleanups.forEach((fn) => fn());
      dot.remove();
      ring.remove();
    }

    return cleanup;
  }, []);

  return null;
}
