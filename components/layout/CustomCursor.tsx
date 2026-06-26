'use client';

import { useEffect } from 'react';

/**
 * CustomCursor – Awwwards-Pattern: eigener Cursor mit mix-blend-mode.
 * Liest `[data-cursor]`-Attribute und ändert Form/Text je nach Kontext.
 * - `hover`: Button/Pill/Link → größerer Blob
 * - `view`: Card/Section → Ring mit "View"-Text
 * - sonst: Default-Ring
 * Auf Touch-Devices komplett deaktiviert (CSS display:none).
 */
export function CustomCursor() {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(max-width: 760px)').matches) return;

    const cursor = document.createElement('div');
    cursor.className = 'cursor';
    const dot = document.createElement('div');
    dot.className = 'cursor-dot';
    document.body.appendChild(cursor);
    document.body.appendChild(dot);

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let cx = mx;
    let cy = my;

    const targets = document.querySelectorAll<HTMLElement>('[data-cursor]');
    const enterHandlers = new Map<HTMLElement, () => void>();
    const leaveHandlers = new Map<HTMLElement, () => void>();

    const setMode = (mode: string | null) => {
      cursor.classList.remove('is-hover', 'is-view', 'is-drag');
      cursor.textContent = '';
      if (mode === 'hover') cursor.classList.add('is-hover');
      else if (mode === 'view') {
        cursor.classList.add('is-view');
        cursor.textContent = 'View';
      } else if (mode === 'drag') {
        cursor.classList.add('is-drag');
      }
    };

    targets.forEach((el) => {
      const enter = () => setMode(el.getAttribute('data-cursor'));
      const leave = () => setMode(null);
      el.addEventListener('mouseenter', enter);
      el.addEventListener('mouseleave', leave);
      enterHandlers.set(el, enter);
      leaveHandlers.set(el, leave);
    });

    // FAQ-Summaries + Buttons zusätzlich (falls kein data-cursor vorhanden)
    const extraSelectors = 'details summary, button';
    document.querySelectorAll<HTMLElement>(extraSelectors).forEach((el) => {
      if (enterHandlers.has(el)) return;
      const enter = () => setMode('hover');
      const leave = () => setMode(null);
      el.addEventListener('mouseenter', enter);
      el.addEventListener('mouseleave', leave);
      enterHandlers.set(el, enter);
      leaveHandlers.set(el, leave);
    });

    const onMouseMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
    };
    window.addEventListener('mousemove', onMouseMove);

    let rafId = 0;
    const tick = () => {
      cx += (mx - cx) * 0.18;
      cy += (my - cy) * 0.18;
      cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      enterHandlers.forEach((h, el) => {
        el.removeEventListener('mouseenter', h);
      });
      leaveHandlers.forEach((h, el) => {
        el.removeEventListener('mouseleave', h);
      });
      cursor.remove();
      dot.remove();
    };
  }, []);

  return null;
}