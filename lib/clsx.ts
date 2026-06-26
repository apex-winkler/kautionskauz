// lib/clsx.ts
// Mini-clsx – schlanke className-Combinator ohne externe Abhängigkeit.
// Bewusst klein gehalten: akzeptiert Strings, Zahlen, Booleans, undefined, null,
// Arrays und verschachtelte Objekte. Genug für unsere Bedürfnisse.

export type ClassValue =
  | string
  | number
  | boolean
  | undefined
  | null
  | ClassValue[]
  | { [key: string]: boolean | undefined | null };

export function clsx(inputs: ClassValue[]): string {
  const out: string[] = [];
  for (const input of inputs) {
    if (!input) continue;
    if (typeof input === 'string' || typeof input === 'number') {
      out.push(String(input));
    } else if (Array.isArray(input)) {
      const nested = clsx(input);
      if (nested) out.push(nested);
    } else if (typeof input === 'object') {
      for (const key of Object.keys(input)) {
        if (input[key]) out.push(key);
      }
    }
  }
  return out.join(' ');
}