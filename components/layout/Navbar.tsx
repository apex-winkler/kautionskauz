'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { LanguageSwitcher } from './LanguageSwitcher';
import styles from './Navbar.module.css';

const NAV_ITEMS = [
  { href: '/mieter', label: 'Für Mieter' },
  { href: '/vermieter', label: 'Für Vermieter' },
  { href: '/faq', label: 'FAQ' },
  { href: '/#ueber-uns', label: 'Über uns' },
  { href: '/#kontakt', label: 'Kontakt' },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = prev;
    };
  }, [open]);

  return (
    <header className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.brand} aria-label="KautionsKauz Startseite">
          <img src="/logos/logo-green.png" alt="" width={120} height={30} className={styles.logo} />
        </Link>

        <nav
          id="primary-nav"
          className={`${styles.links} ${open ? styles.open : ''}`}
          aria-label="Hauptnavigation"
        >
          <ul>
            {NAV_ITEMS.map((item) => {
              const pathOnly = item.href.split('#')[0];
              const active = item.href === pathname || (pathOnly !== '/' && pathname.startsWith(pathOnly));
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`${styles.link} ${active ? styles.active : ''}`}
                    aria-current={active ? 'page' : undefined}
                    data-cursor="hover"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className={styles.mobileCta}>
            <LanguageSwitcher />
            <Button variant="emerald" size="md" href="/warteliste" data-cursor="hover">
              Warteliste
            </Button>
            <Button variant="ghost" size="md" href="/auth/login" data-cursor="hover">
              Anmelden
            </Button>
            <Button variant="primary" size="md" href="/auth/register" data-cursor="hover">
              Registrieren
            </Button>
          </div>
        </nav>

        <div className={styles.cta}>
          <LanguageSwitcher />
          <Button variant="emerald" size="sm" href="/warteliste" data-cursor="hover">
            Warteliste
          </Button>
          <Button variant="ghost" size="sm" href="/auth/login" data-cursor="hover">
            Anmelden
          </Button>
          <Button variant="primary" size="sm" href="/auth/register" data-cursor="hover">
            Registrieren
          </Button>
          <button
            type="button"
            className={styles.toggle}
            aria-label={open ? 'Menü schließen' : 'Menü öffnen'}
            aria-expanded={open}
            aria-controls="primary-nav"
            onClick={() => setOpen((v) => !v)}
            data-cursor="hover"
          >
            <span className={`${styles.bar} ${open ? styles.bar1Open : ''}`} />
            <span className={`${styles.bar} ${open ? styles.bar2Open : ''}`} />
            <span className={`${styles.bar} ${open ? styles.bar3Open : ''}`} />
          </button>
        </div>
      </div>
    </header>
  );
}
