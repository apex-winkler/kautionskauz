// lib/i18n/server.ts
// Server-seitige Locale-Detection aus Cookie (kk_locale) oder Accept-Language.
// Wird in Server Components genutzt, um Initial-Locale an den Provider zu geben.

import { cookies, headers } from 'next/headers';
import { DEFAULT_LOCALE, LOCALES, type Locale } from './config';

export async function detectServerLocale(): Promise<Locale> {
  try {
    const ck = (await cookies()).get('kk_locale')?.value;
    if (ck && LOCALES.includes(ck as Locale)) return ck as Locale;

    const accept = (await headers()).get('accept-language') ?? '';
    const first = accept.split(',')[0]?.slice(0, 2).toLowerCase();
    if (first && LOCALES.includes(first as Locale)) return first as Locale;
  } catch {
    // Im Build oder Edge-Runtime: keine Cookies verfügbar
  }
  return DEFAULT_LOCALE;
}