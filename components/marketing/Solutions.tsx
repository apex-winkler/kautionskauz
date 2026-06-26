import { SectionHeader } from '@/components/ui/SectionHeader';
import Link from 'next/link';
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

const SOLUTIONS = [
  {
    tag: 'Kautionskonto',
    tagVariant: 'default' as const,
    icon: ICON.konto,
    title: 'Klassisch. Sicher. Bewährt.',
    desc: 'Die klassische Variante: Kaution auf separatem Treuhandkonto.',
    features: [
      'Gesetzlich vorgeschrieben',
      'Kein Kapitalrisiko',
      'Einfache Verwaltung',
      'Keine laufenden Kosten',
    ],
    cta: '/mieter#kautionskonto',
    featured: false,
  },
  {
    tag: 'Neuartig',
    tagVariant: 'neu' as const,
    icon: ICON.depot,
    title: 'KautionsKauzdepot',
    desc: 'Kaution in ETFs investiert + Bürgschaft für den Vermieter.',
    features: [
      '100 % in ETFs investiert',
      'Bürgschaft für Vermieter',
      'Volle Rendite für dich',
      '5 Risikoprofile wählbar',
    ],
    cta: '/mieter#depot',
    featured: true,
  },
  {
    tag: 'Kautionsbürgschaft',
    tagVariant: 'default' as const,
    icon: ICON.buergschaft,
    title: 'Flexibel. Schnell. Unkompliziert.',
    desc: 'Kein Kapital blockiert – jährliche Prämie statt Einmalzahlung.',
    features: [
      'Keine Kapitalbindung',
      'Sofort verfügbar',
      'Flexible Laufzeit',
      'Liquidität bleibt erhalten',
    ],
    cta: '/mieter#buergschaft',
    featured: false,
  },
];

/**
 * Solutions – drei Lösungs-Cards: Konto / Depot (featured) / Bürgschaft.
 */
export function Solutions() {
  return (
    <section className={styles.section}>
      <div className="container">
        <SectionHeader
          eyebrow="Innovation"
          title={
            <>
              Das <em style={{ fontStyle: 'italic' }}>KautionsKauzdepot</em>
            </>
          }
          description="Die neue Art der Mietkaution: Depot + Bürgschaft = Win-Win für alle Beteiligten."
          align="center"
        />
        <div className={styles.grid}>
          {SOLUTIONS.map((sol, idx) => (
            <article
              key={sol.tag}
              className={`reveal ${sol.featured ? `delay-1 ${styles.featured}` : idx === 2 ? 'delay-2' : ''} ${styles.card}`}
              data-cursor="view"
            >
              <span className={`${styles.tag} ${sol.tagVariant === 'neu' ? styles.neu : ''}`}>
                {sol.tag}
              </span>
              <div className={styles.icon}>{sol.icon}</div>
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
                  Mehr erfahren →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}