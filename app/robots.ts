// app/robots.ts
// robots.txt für SEO.

import type { MetadataRoute } from 'next';
import { brand } from '@/lib/design-tokens';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/api/', '/auth/'] },
    ],
    sitemap: `https://${brand.domain}/sitemap.xml`,
  };
}