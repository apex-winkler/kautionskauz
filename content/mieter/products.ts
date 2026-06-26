// content/mieter/products.ts
// Datenquelle für /mieter-Seite. Wird auch im Hero-CTA und in /vermieter referenziert.

import type { ReactNode } from 'react';

export interface Product {
  id: 'kautionskonto' | 'depot' | 'buergschaft';
  badge: string;
  badgeTone: 'default' | 'gold';
  icon: 'wallet' | 'chart' | 'shield';
  title: string;
  lead: ReactNode;
  benefits: ReadonlyArray<{ title: string; desc: string }>;
  process: ReadonlyArray<{ title: string; desc: string }>;
  cta: { label: string; href: string };
}

export const PRODUCTS: ReadonlyArray<Product> = [
  {
    id: 'kautionskonto',
    badge: 'Klassisch',
    badgeTone: 'default',
    icon: 'wallet',
    title: 'Mietkautionskonto',
    lead: 'Die bewährte Standardlösung – gesetzlich konform und komplett kostenfrei für Mieter und Vermieter.',
    benefits: [
      { title: 'Gesetzlich konform', desc: 'Erfüllt § 551 BGB. Kaution auf separatem Treuhandkonto.' },
      { title: 'Kein Risiko', desc: 'Kein Kapitalrisiko für Mieter und Vermieter.' },
      { title: 'Keine Kosten', desc: 'Kontoführungsgebühren übernimmt KautionsKauz.' },
      { title: 'Digitale Verwaltung', desc: 'Übersicht über alle Mietverhältnisse an einem Ort.' },
    ],
    process: [
      { title: 'Registrieren', desc: 'Mieter und Vermieter erstellen kostenlose Konten.' },
      { title: 'Verknüpfen', desc: 'Mietverhältnis verbinden und Kautionskonto gemeinsam eröffnen.' },
      { title: 'Aktivieren', desc: 'Kaution wird auf das Treuhandkonto eingezahlt – fertig.' },
    ],
    cta: { label: 'Kautionskonto eröffnen', href: '/auth/register?product=kautionskonto' },
  },
  {
    id: 'depot',
    badge: 'Innovation',
    badgeTone: 'gold',
    icon: 'chart',
    title: 'KautionsKauzdepot',
    lead: 'Unsere Innovation: deine Kaution wird in nachhaltige ETFs investiert. Du profitierst von der Rendite, dein Vermieter von der Bürgschaft.',
    benefits: [
      { title: 'ETF-Rendite', desc: 'Volle Wertentwicklung des Depots bleibt beim Mieter.' },
      { title: 'Bürgschaft', desc: 'Versicherer garantiert die volle Kautionssumme.' },
      { title: 'Nachhaltig', desc: 'Ausschließlich ESG-konforme ETFs.' },
      { title: '5 Risikoprofile', desc: 'Von konservativ bis wachstumsorientiert – du entscheidest.' },
    ],
    process: [
      { title: 'Profil wählen', desc: 'Wähle dein Risikoprofil (konservativ bis wachstumsorientiert).' },
      { title: 'KYC abschließen', desc: 'Identitätsprüfung digital in unter 5 Minuten.' },
      { title: 'Depot aktivieren', desc: 'Kaution fließt ins Depot, Bürgschaft deckt den Vermieter ab.' },
    ],
    cta: { label: 'Depot jetzt starten', href: '/auth/register?product=depot' },
  },
  {
    id: 'buergschaft',
    badge: 'Flexibel',
    badgeTone: 'default',
    icon: 'shield',
    title: 'Kautionsbürgschaft',
    lead: 'Kein eigenes Kapital blockiert. Dein Vermieter erhält eine Versicherungsbürgschaft, du behältst deine Liquidität.',
    benefits: [
      { title: 'Keine Kapitalbindung', desc: 'Kaution muss nicht bar hinterlegt werden.' },
      { title: 'Sofort verfügbar', desc: 'Bürgschaftsurkunde in unter 24 h.' },
      { title: 'Flexibel kündbar', desc: 'Bei Auszug läuft die Bürgschaft automatisch aus.' },
      { title: 'Anerkannt', desc: 'Bürgschaft wird von allen gängigen Versicherern anerkannt.' },
    ],
    process: [
      { title: 'Antrag stellen', desc: 'Online-Antrag mit wenigen Angaben.' },
      { title: 'Bürgschaft erhalten', desc: 'Versicherer stellt die Bürgschaftsurkunde aus.' },
      { title: 'Aktivieren', desc: 'Bürgschaftsurkunde an Vermieter übergeben – fertig.' },
    ],
    cta: { label: 'Bürgschaft beantragen', href: '/auth/register?product=buergschaft' },
  },
] as const;