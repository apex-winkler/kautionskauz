'use client';

import { SectionHeader } from '@/components/ui/SectionHeader';
import Link from 'next/link';
import { useLocale } from '@/lib/i18n/LocaleProvider';
import styles from './Solutions.module.css';

const ICON = {
  konto: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <rect x="3" y="6" width="18" height="13" rx="2" />
      <path d="M3 10h18" />
      <path d="M7 15h4" />
    </svg>
  ),
  depot: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </svg>
  ),
  buergschaft: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <path d="M12 2 4 5v6c0 5 3.5 9 8 11 4.5-2 8-6 8-11V5l-8-3z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  ),
};

const Check = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const SOLUTIONS_DE = [
  {
    tag: 'Kautionskonto',
    icon: 'konto' as const,
    title: 'Klassisch. Sicher. Bewährt.',
    desc: 'Die klassische Variante: Kaution auf separatem Treuhandkonto.',
    features: ['Gesetzlich vorgeschrieben', 'Kein Kapitalrisiko', 'Einfache Verwaltung', 'Keine laufenden Kosten'],
    cta: '/mieter#kautionskonto',
    ctaLabel: 'Mehr erfahren',
    featured: false,
  },
  {
    tag: 'Neuartig',
    icon: 'depot' as const,
    title: 'KautionsKauzdepot',
    desc: 'Kaution in ETFs investiert + Bürgschaft für den Vermieter.',
    features: ['100 % in ETFs investiert', 'Bürgschaft für Vermieter', 'Volle Rendite für dich', '5 Risikoprofile wählbar'],
    cta: '/mieter#depot',
    ctaLabel: 'Mehr erfahren',
    featured: true,
  },
  {
    tag: 'Kautionsbürgschaft',
    icon: 'buergschaft' as const,
    title: 'Flexibel. Schnell. Unkompliziert.',
    desc: 'Kein Kapital blockiert – jährliche Prämie statt Einmalzahlung.',
    features: ['Keine Kapitalbindung', 'Sofort verfügbar', 'Flexible Laufzeit', 'Liquidität bleibt erhalten'],
    cta: '/mieter#buergschaft',
    ctaLabel: 'Mehr erfahren',
    featured: false,
  },
];

const SOLUTIONS_EN = [
  {
    tag: 'Deposit account',
    icon: 'konto' as const,
    title: 'Classic. Safe. Proven.',
    desc: 'The classic option: deposit held in a separate trust account.',
    features: ['Legally required', 'No capital risk', 'Simple administration', 'No recurring costs'],
    cta: '/en/mieter#account',
    ctaLabel: 'Learn more',
    featured: false,
  },
  {
    tag: 'New',
    icon: 'depot' as const,
    title: 'KautionsKauz Depot',
    desc: 'Deposit invested in ETFs + guarantee for the landlord.',
    features: ['100% invested in ETFs', 'Landlord guarantee', 'Full yield for you', '5 risk profiles available'],
    cta: '/en/mieter#depot',
    ctaLabel: 'Learn more',
    featured: true,
  },
  {
    tag: 'Rental guarantee',
    icon: 'buergschaft' as const,
    title: 'Flexible. Fast. Simple.',
    desc: 'No capital tied up – annual premium instead of one-off payment.',
    features: ['No capital lock-up', 'Available immediately', 'Flexible term', 'Liquidity preserved'],
    cta: '/en/mieter#guarantee',
    ctaLabel: 'Learn more',
    featured: false,
  },
];

export function Solutions() {
  const { locale } = useLocale();
  const list = locale === 'en' ? SOLUTIONS_EN : SOLUTIONS_DE;
  const eyebrow = locale === 'en' ? 'Innovation' : 'Innovation';
  const headline =
    locale === 'en' ? (
      <>The <em style={{ fontStyle: 'italic' }}>KautionsKauz Depot</em></>
    ) : (
      <>
        Das <em style={{ fontStyle: 'italic' }}>KautionsKauzdepot</em>
      </>
    );
  const description =
    locale === 'en'
      ? 'The new way of rental deposits: depot + guarantee = win-win for everyone.'
      : 'Die neue Art der Mietkaution: Depot + Bürgschaft = Win-Win für alle Beteiligten.';
  return (
    <section className={styles.section}>
      <div className="container">
        <SectionHeader eyebrow={eyebrow} title={headline} description={description} align="center" />
        <div className={styles.grid}>
          {list.map((sol, idx) => (
            <article
              key={sol.tag}
              className={`reveal ${sol.featured ? `delay-1 ${styles.featured}` : idx === 2 ? 'delay-2' : ''} ${styles.card}`}
              data-cursor="view"
            >
              <span className={`${styles.tag} ${sol.featured ? styles.neu : ''}`}>{sol.tag}</span>
              <div className={styles.icon}>{ICON[sol.icon]}</div>
              <h3>{sol.title}</h3>
              <p className={styles.desc}>{sol.desc}</p>
              <ul className={styles.features}>
                {sol.features.map((f) => (
                  <li key={f}>
                    {Check} {f}
                  </li>
                ))}
              </ul>
              <div className={styles.cta}>
                <Link href={sol.cta} data-cursor="hover">
                  {sol.ctaLabel} →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
