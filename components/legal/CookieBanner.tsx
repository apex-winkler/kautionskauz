'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useLocale } from '@/lib/i18n/LocaleProvider';
import styles from './CookieBanner.module.css';

const STORAGE_KEY = 'kk_consent_v1';

type Consent = {
  necessary: true; // immer true
  analytics: boolean;
  marketing: boolean;
};

const DEFAULT_CONSENT: Consent = { necessary: true, analytics: false, marketing: false };

export function CookieBanner() {
  const [open, setOpen] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [consent, setConsent] = useState<Consent>(DEFAULT_CONSENT);
  const { t } = useLocale();

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) {
        // Erst nach kurzem Delay einblenden, damit es nicht mit Page-Animation kollidiert.
        const t = setTimeout(() => setOpen(true), 1200);
        return () => clearTimeout(t);
      }
    } catch {
      // localStorage gesperrt – still bleiben.
    }
  }, []);

  // Body-Klasse togglen, damit Footer/main Platz für den fixierten Banner lassen.
  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (open) document.body.classList.add('cookie-open');
    else document.body.classList.remove('cookie-open');
    return () => {
      document.body.classList.remove('cookie-open');
    };
  }, [open]);

  function persist(next: Consent) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }

  function acceptAll() {
    const next: Consent = { necessary: true, analytics: true, marketing: true };
    persist(next);
    setConsent(next);
    setOpen(false);
  }

  function rejectAll() {
    persist(DEFAULT_CONSENT);
    setConsent(DEFAULT_CONSENT);
    setOpen(false);
  }

  function saveSelection() {
    persist(consent);
    setOpen(false);
  }

  if (!open) return null;

  return (
    <div className={styles.banner} role="dialog" aria-modal="false" aria-labelledby="cookie-title">
      <div className={`container ${styles.inner}`}>
        {!showSettings ? (
          <>
            <div className={styles.text}>
              <h2 id="cookie-title" className={styles.title}>
                {t('cookie.title')}
              </h2>
              <p className={styles.desc}>
                {t('cookie.desc')}{' '}
                <Link href="/legal/datenschutz">{t('cookie.link')}</Link>.
              </p>
            </div>
            <div className={styles.actions}>
              <button
                type="button"
                className={`${styles.btn} ${styles.btnGhost}`}
                onClick={() => setShowSettings(true)}
                data-cursor="hover"
              >
                {t('cookie.settings')}
              </button>
              <button
                type="button"
                className={`${styles.btn} ${styles.btnGhost}`}
                onClick={rejectAll}
                data-cursor="hover"
              >
                {t('cookie.necessary_only')}
              </button>
              <button
                type="button"
                className={`${styles.btn} ${styles.btnPrimary}`}
                onClick={acceptAll}
                data-cursor="hover"
              >
                {t('cookie.accept_all')}
              </button>
            </div>
          </>
        ) : (
          <>
            <div className={styles.text}>
              <h2 id="cookie-title" className={styles.title}>
                {t('cookie.settings_title')}
              </h2>
              <ul className={styles.options}>
                <li>
                  <label className={styles.option}>
                    <span>
                      <strong>{t('cookie.label_necessary')}</strong>
                      <small>{t('cookie.label_necessary_desc')}</small>
                    </span>
                    <input
                      type="checkbox"
                      checked
                      disabled
                      readOnly
                      aria-label={`${t('cookie.label_necessary')} (${t('cookie.always_on')})`}
                    />
                  </label>
                </li>
                <li>
                  <label className={styles.option}>
                    <span>
                      <strong>{t('cookie.label_analytics')}</strong>
                      <small>{t('cookie.label_analytics_desc')}</small>
                    </span>
                    <input
                      type="checkbox"
                      checked={consent.analytics}
                      onChange={(e) => setConsent({ ...consent, analytics: e.target.checked })}
                      aria-label={t('cookie.label_analytics')}
                    />
                  </label>
                </li>
                <li>
                  <label className={styles.option}>
                    <span>
                      <strong>{t('cookie.label_marketing')}</strong>
                      <small>{t('cookie.label_marketing_desc')}</small>
                    </span>
                    <input
                      type="checkbox"
                      checked={consent.marketing}
                      onChange={(e) => setConsent({ ...consent, marketing: e.target.checked })}
                      aria-label={t('cookie.label_marketing')}
                    />
                  </label>
                </li>
              </ul>
            </div>
            <div className={styles.actions}>
              <button
                type="button"
                className={`${styles.btn} ${styles.btnPrimary}`}
                onClick={saveSelection}
                data-cursor="hover"
              >
                {t('cookie.save')}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
