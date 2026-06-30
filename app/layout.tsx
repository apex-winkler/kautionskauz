// app/layout.tsx: jetzt mit JSON-LD Organization-Schema
// Im <head> eingebunden, damit Suchmaschinen die Brand-Identität erkennen.

import type { Metadata, Viewport } from 'next';
import { Fraunces, Inter } from 'next/font/google';
import Script from 'next/script';
import { brand } from '@/lib/design-tokens';
import { detectServerLocale } from '@/lib/i18n/server';
import { LocaleProvider } from '@/lib/i18n/LocaleProvider';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { CustomCursor } from '@/components/layout/CustomCursor';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { CookieBanner } from '@/components/legal/CookieBanner';

const fraunces = Fraunces({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-display',
  weight: ['400', '500', '600', '700'],
});

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
  weight: ['400', '500', '600', '700'],
});

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: brand.legalName,
  url: `https://${brand.domain}`,
  logo: `https://${brand.domain}/logos/logo-green.png`,
  description: brand.tagline,
  email: brand.contactEmail,
  address: {
    '@type': 'PostalAddress',
    streetAddress: brand.address.street,
    postalCode: brand.address.postal,
    addressLocality: brand.address.city,
    addressCountry: 'DE',
  },
  foundingDate: '2026',
  founders: brand.founders.map((name) => ({ '@type': 'Person', name })),
};

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: brand.name,
  url: `https://${brand.domain}`,
  inLanguage: ['de-DE', 'en-US'],
};

export const metadata: Metadata = {
  title: {
    default: `${brand.name} – ${brand.tagline}`,
    template: `%s · ${brand.name}`,
  },
  description: brand.tagline,
  applicationName: brand.name,
  authors: [{ name: brand.legalName }],
  publisher: brand.legalName,
  metadataBase: new URL(`https://${brand.domain}`),
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any', type: 'image/x-icon' },
      { url: '/logos/logo-green.png', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/manifest.webmanifest',
  openGraph: {
    type: 'website',
    siteName: brand.name,
    locale: 'de_DE',
    title: `${brand.name} – ${brand.tagline}`,
    description: brand.tagline,
    url: `https://${brand.domain}`,
  },
};

export const viewport: Viewport = {
  themeColor: '#0a1714',
  colorScheme: 'light',
  width: 'device-width',
  initialScale: 1,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const initialLocale = await detectServerLocale();
  return (
    <html lang={initialLocale} className={`${fraunces.variable} ${inter.variable}`}>
      <body>
        <a href="#main" className="skip-link">Zum Inhalt springen</a>
        <Script
          id="ld-json-org"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <Script
          id="ld-json-website"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <LocaleProvider initialLocale={initialLocale}>
          <CustomCursor />
          <ScrollReveal />
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <CookieBanner />
        </LocaleProvider>
      </body>
    </html>
  );
}
