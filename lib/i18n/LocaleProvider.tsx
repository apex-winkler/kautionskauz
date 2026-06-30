'use client';

import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import { DEFAULT_LOCALE, type Locale } from './config';
import { t as translate } from './dictionary';

interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string) => string;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

interface LocaleProviderProps {
  children: ReactNode;
  initialLocale?: Locale;
}

/**
 * LocaleProvider – Client-seitiger Context für die aktuelle Sprache.
 *
 * Datenschutz: Das `kk_locale`-Cookie wird ausschließlich für die
 * Sprach-Präferenz gesetzt (funktional). Es enthält keine personenbezogenen
 * Daten, läuft nach 30 Tagen ab und respektiert Do-Not-Track.
 * Details siehe /legal/datenschutz.
 */
export function LocaleProvider({ children, initialLocale = DEFAULT_LOCALE }: LocaleProviderProps) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    if (typeof document !== 'undefined') {
      // html lang synchron setzen (Screen-Reader profitieren)
      document.documentElement.lang = next;
      // Cookie nur setzen, wenn DNT nicht aktiv ist (Respekt vor User-Wahl)
      const dnt = navigator.doNotTrack === '1' || (window as unknown as { doNotTrack?: string }).doNotTrack === '1';
      if (dnt) return;
      const secure = window.location.protocol === 'https:' ? '; Secure' : '';
      document.cookie = `kk_locale=${next}; path=/; max-age=${60 * 60 * 24 * 30}; SameSite=Lax${secure}`;
    }
  }, []);

  const t = useCallback(
    (key: string) => translate(key, locale),
    [locale]
  );

  return (
    <LocaleContext.Provider value={{ locale, setLocale, t }}>{children}</LocaleContext.Provider>
  );
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error('useLocale must be used inside <LocaleProvider>');
  return ctx;
}
