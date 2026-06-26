// lib/seo.ts
// SEO-Helper für konsistente Metadata-Generierung in allen Routen.
// Next.js 16 erwartet ein Metadata-Objekt im Layout/Page-File.
//
// Hinweis: Im Root layout.tsx ist das title-Template '%s · KautionsKauz'
// definiert. Wir geben deshalb HIER nur den reinen Seitentitel zurück
// (ohne Marken-Suffix), sonst gibt's "X · KautionsKauz · KautionsKauz".

import type { Metadata } from 'next';
import { brand } from './design-tokens';

const SITE_URL = `https://${brand.domain}`;

interface PageMetadata {
  title: string;
  description: string;
  path?: string;
  image?: string;
  noindex?: boolean;
}

export function buildMetadata({
  title,
  description,
  path = '/',
  image = '/og/og-default.png',
  noindex = false,
}: PageMetadata): Metadata {
  const url = new URL(path, SITE_URL).toString();
  // Template im Layout macht den "· KautionsKauz"-Suffix — hier NICHT voranstellen.
  const fullTitle = title;
  const ogImage = image.startsWith('http') ? image : new URL(image, SITE_URL).toString();

  return {
    title: fullTitle,
    description,
    metadataBase: new URL(SITE_URL),
    applicationName: brand.name,
    keywords: ['Mietkaution', 'Kautionskonto', 'ETF', 'Bürgschaft', 'Mieter', 'Vermieter', 'KautionsKauz'],
    authors: [{ name: brand.legalName }],
    creator: brand.legalName,
    publisher: brand.legalName,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: 'website',
      url,
      siteName: brand.name,
      title: fullTitle,
      description,
      locale: 'de_DE',
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [ogImage],
    },
    robots: {
      index: !noindex,
      follow: !noindex,
      googleBot: { index: !noindex, follow: !noindex },
    },
  };
}

export const siteUrl = SITE_URL;