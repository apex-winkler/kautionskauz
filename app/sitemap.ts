// app/sitemap.ts
// Auto-generierte sitemap.xml basierend auf allen Pages.

import type { MetadataRoute } from 'next';
import { brand } from '@/lib/design-tokens';
import { LEGAL_DOCS } from '@/content/legal/legal';

const STATIC_PATHS = [
  '/',
  '/mieter',
  '/vermieter',
  '/faq',
  '/kontakt',
  '/warteliste',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = `https://${brand.domain}`;
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = STATIC_PATHS.map((p) => ({
    url: `${base}${p}`,
    lastModified: now,
    changeFrequency: p === '/' ? 'weekly' : 'monthly',
    priority: p === '/' ? 1 : 0.8,
  }));

  const legalEntries: MetadataRoute.Sitemap = LEGAL_DOCS.map((d) => ({
    url: `${base}/legal/${d.slug}`,
    lastModified: now,
    changeFrequency: 'yearly',
    priority: 0.3,
  }));

  return [...staticEntries, ...legalEntries];
}