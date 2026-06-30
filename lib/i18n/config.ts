// lib/i18n/config.ts
// Spracheinstellungen — Single Source of Truth für unterstützte Sprachen,
// Routing und Default-Verhalten.

export const LOCALES = ['de', 'en'] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'de';

export const LOCALE_LABELS: Record<Locale, string> = {
  de: 'Deutsch',
  en: 'English',
};

/** Gibt das Locale aus einem Pathname zurück, oder null wenn keins vorhanden ist. */
export function getLocaleFromPathname(pathname: string): Locale | null {
  const seg = pathname.split('/')[1];
  if (LOCALES.includes(seg as Locale)) return seg as Locale;
  return null;
}

/** Markiert, ob ein Path das Locale-Prefix braucht (Marketing-Pages ja, App-Routes nein). */
export function shouldLocalize(pathname: string): boolean {
  return !pathname.startsWith('/auth') && !pathname.startsWith('/api');
}
