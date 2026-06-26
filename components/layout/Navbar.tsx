'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import styles from './Navbar.module.css';

const NAV_ITEMS = [
  { href: '/mieter', label: 'Für Mieter' },
  { href: '/vermieter', label: 'Für Vermieter' },
  { href: '/faq', label: 'FAQ' },
  { href: '/#ueber-uns', label: 'Über uns' },
  { href: '/#kontakt', label: 'Kontakt' },
] as const;

/**
 * Navbar – Sticky-Navigation mit Blur-on-Scroll.
 * Links werden je nach aktueller Route unterschiedlich hervorgehoben.
 */
export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Mobile-Menü schließen beim Routenwechsel
  useEffect(() => setOpen(false), [pathname]);

  return (
    <nav className={cn(styles.nav, scrolled && styles.scrolled)}>
      <div className={cn('container', styles.inner)}>
        <Link href="/" className={styles.brand} aria-label="KautionsKauz Startseite">
          <img src="/logos/logo-green.png" alt="KautionsKauz" />
        </Link>

        <div className={cn(styles.links, open && styles.open)}>
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href.split('#')[0];
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(styles.link, active && styles.active)}
                data-cursor="hover"
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className={styles.cta}>
          <Button variant="emerald" size="sm" href="/warteliste">
            Warteliste
          </Button>
          <Button variant="ghost" size="sm" href="/auth/login">
            Anmelden
          </Button>
          <Button variant="primary" size="sm" href="/auth/register">
            Registrieren
          </Button>
          <button
            className={styles.toggle}
            aria-label="Menü öffnen"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
}