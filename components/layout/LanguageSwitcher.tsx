'use client';

import { useState, useEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { LOCALES, LOCALE_LABELS, getLocaleFromPathname, shouldLocalize, type Locale } from '@/lib/i18n/config';
import { useLocale } from '@/lib/i18n/LocaleProvider';
import styles from './LanguageSwitcher.module.css';

/**
 * LanguageSwitcher – kompakter Pill-Switcher für DE/EN.
 * Aktualisiert sofort das Client-State (Context) und persistiert per Cookie.
 * URL-Routing: bei Marketing-Pages wird /de/... oder /en/... angezeigt;
 * auf Auth/API-Routen bleibt die URL unverändert (Context-only Switch).
 */
export function LanguageSwitcher() {
  const { locale, setLocale } = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // URL-Prefix bei Marketing-Pages berücksichtigen
  const localeInPath = getLocaleFromPathname(pathname);
  const currentLocale: Locale = localeInPath ?? locale;

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  function pick(next: Locale) {
    setLocale(next);
    setOpen(false);
    // KEIN URL-Push wenn die App keine Locale-Prefix-Routen hat.
    // Aktuell hat KautionsKauz nur Pages wie /, /mieter, /vermieter (kein /de/, /en/).
    // URL-Push würde zu 404 führen. Stattdessen: nur Context + Cookie.
    // Wenn später locale-Prefix-Routing eingeführt wird, muss `shouldLocalize(pathname)`
    // UND `localeInPath` truthy sein, damit wir die URL umschreiben.
    if (!shouldLocalize(pathname) || !localeInPath) return;
    const stripped = pathname.replace(/^\/[a-z]{2}/, '') || '/';
    const newPath = `/${next}${stripped === '/' ? '' : stripped}`;
    router.push(newPath);
  }

  return (
    <div className={styles.wrap} ref={ref}>
      <button
        type="button"
        className={styles.button}
        aria-label="Sprache wechseln"
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((v) => !v)}
        data-cursor="hover"
      >
        <span className={styles.globe} aria-hidden="true">🌐</span>
        <span className={styles.code}>{currentLocale.toUpperCase()}</span>
        <svg width="10" height="6" viewBox="0 0 10 6" aria-hidden="true" className={styles.chev}>
          <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" fill="none" />
        </svg>
      </button>
      {open && (
        <ul role="menu" className={styles.menu}>
          {LOCALES.map((l) => (
            <li key={l} role="none">
              <button
                type="button"
                role="menuitemradio"
                aria-checked={currentLocale === l}
                className={`${styles.item} ${currentLocale === l ? styles.active : ''}`}
                onClick={() => pick(l)}
                data-cursor="hover"
              >
                <span className={styles.flag} aria-hidden="true">
                  {l === 'de' ? '🇩🇪' : '🇬🇧'}
                </span>
                <span>{LOCALE_LABELS[l]}</span>
                {currentLocale === l && (
                  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" className={styles.check}>
                    <path d="M3 7l3 3 5-6" stroke="currentColor" strokeWidth="2" fill="none" />
                  </svg>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
