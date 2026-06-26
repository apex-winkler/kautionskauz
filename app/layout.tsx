import type { Metadata, Viewport } from 'next';
import { Fraunces, Inter } from 'next/font/google';
import { brand } from '@/lib/design-tokens';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { CustomCursor } from '@/components/layout/CustomCursor';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

import '@/styles/globals.css';
import '@/styles/animations.css';
import '@/styles/cursor.css';

const fraunces = Fraunces({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-fraunces',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={`${fraunces.variable} ${inter.variable}`}>
      <body>
        <a href="#main" className="skip-link">Zum Inhalt springen</a>
        <CustomCursor />
        <ScrollReveal />
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}