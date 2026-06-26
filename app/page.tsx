import { Hero } from '@/components/marketing/Hero';
import { Marquee } from '@/components/marketing/Marquee';
import { HowItWorks } from '@/components/marketing/HowItWorks';
import { Solutions } from '@/components/marketing/Solutions';
import { Benefits } from '@/components/marketing/Benefits';
import { About } from '@/components/marketing/About';
import { FAQ } from '@/components/marketing/FAQ';
import { CTABanner } from '@/components/marketing/CTABanner';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'KautionsKauz – Digitale Mietkaution',
  description:
    'Deine Mietkaution. Drei Wege. Eine Plattform. Investiere deine Mietkaution in nachhaltige ETFs oder nutze klassische Lösungen – digital, fair, transparent.',
  path: '/',
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <HowItWorks />
      <Solutions />
      <Benefits />
      <About />
      <CTABanner />
      <FAQ />
    </>
  );
}