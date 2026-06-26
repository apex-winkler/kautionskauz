// lib/utils.ts
// Pure utilities, die auf mehreren Seiten/Components verwendet werden.

import { type ClassValue, clsx } from './clsx';

/** Conditional className-Helper (Mini-Version ohne externe Abhängigkeit). */
export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}

/** Formatiert eine Zahl als deutsche Währung. */
export function formatEUR(amount: number, fractionDigits = 0): string {
  return new Intl.NumberFormat('de-DE', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(amount);
}

/** Slugify – erzeugt URL-konforme Slugs aus beliebigen Strings. */
export function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ß/g, 'ss')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

/** Truncate-Text mit Ellipsis. */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength - 1).trimEnd() + '…';
}

/** Sichere Joining für Klassen-Strings ohne externe Lib. */
export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

/** Berechnet den deutschen ISO-Wochen-Tag-Namen. */
export function getGermanWeekday(date: Date): string {
  return new Intl.DateTimeFormat('de-DE', { weekday: 'long' }).format(date);
}