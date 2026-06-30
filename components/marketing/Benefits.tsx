'use client';

import { SectionHeader } from '@/components/ui/SectionHeader';
import { useLocale } from '@/lib/i18n/LocaleProvider';
import styles from './Benefits.module.css';

const ICONS = {
  growth: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </svg>
  ),
  flex: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <polyline points="21 8 21 21 3 21 3 8" />
      <rect x="1" y="3" width="22" height="5" />
      <line x1="10" y1="12" x2="14" y2="12" />
    </svg>
  ),
  eye: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  ),
  shield: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <path d="M12 2 4 5v6c0 5 3.5 9 8 11 4.5-2 8-6 8-11V5l-8-3z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  ),
  eur: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <line x1="12" y1="1" x2="12" y2="23" />
      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  ),
  code: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  ),
  clock: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  ),
};

const MIETER_DE = [
  { icon: 'growth', title: 'Wertsteigerung statt Wertverlust', desc: 'Volle Rendite aus dem ETF-Depot verbleibt beim Mieter.' },
  { icon: 'flex', title: 'Maximale Flexibilität', desc: 'Freie Wahl der Kautionslösung; Wechsel während der Mietdauer möglich.' },
  { icon: 'eye', title: 'Transparenz & Kontrolle', desc: 'Einblick in die Performance; Weiterführung des Depots nach Auszug möglich.' },
];
const VERMIETER_DE = [
  { icon: 'shield', title: 'Volle Sicherheit', desc: 'Kautionsversicherung auf erstes Anfordern durch Versicherer.' },
  { icon: 'eur', title: 'Kostenfreiheit & Effizienz', desc: 'Kostenloses Tool, das den gesamten Kautionsprozess digital abbildet.' },
  { icon: 'code', title: 'Nahtlose Integration', desc: 'Bestehende Mietverhältnisse können importiert und zentral verwaltet werden.' },
  { icon: 'clock', title: 'Positiver Anreiz', desc: 'Renditechance motiviert Mieter zu sorgfältigem Umgang der Mietsache.' },
];

const MIETER_EN = [
  { icon: 'growth', title: 'Growth instead of value loss', desc: 'Full yield from the ETF depot stays with the tenant.' },
  { icon: 'flex', title: 'Maximum flexibility', desc: 'Free choice of deposit solution; switching during the tenancy is possible.' },
  { icon: 'eye', title: 'Transparency & control', desc: 'Performance insight; continue the depot after moving out.' },
];
const VERMIETER_EN = [
  { icon: 'shield', title: 'Full security', desc: 'Deposit insurance on first demand by the insurer.' },
  { icon: 'eur', title: 'Cost-free & efficient', desc: 'Free tool that digitises the entire deposit process.' },
  { icon: 'code', title: 'Seamless integration', desc: 'Existing tenancy relationships can be imported and managed centrally.' },
  { icon: 'clock', title: 'Positive incentive', desc: 'Yield opportunity motivates tenants to treat the property with care.' },
];

export function Benefits() {
  const { locale } = useLocale();
  const mieter = locale === 'en' ? MIETER_EN : MIETER_DE;
  const vermieter = locale === 'en' ? VERMIETER_EN : VERMIETER_DE;
  const eyebrow = locale === 'en' ? 'Benefits' : 'Vorteile';
  const title = locale === 'en' ? 'A win for everyone' : 'Für alle ein Gewinn';
  const t1 = locale === 'en' ? 'For tenants' : 'Vorteile für Mieter';
  const t2 = locale === 'en' ? 'For landlords' : 'Vorteile für Vermieter';

  const renderList = (items: typeof MIETER_DE) =>
    items.map((b) => (
      <div key={b.title} className={styles.item} data-cursor="hover">
        <div className={styles.icon}>{ICONS[b.icon as keyof typeof ICONS]}</div>
        <div>
          <h4>{b.title}</h4>
          <p>{b.desc}</p>
        </div>
      </div>
    ));

  return (
    <section className={styles.section} id="vorteile">
      <div className="container">
        <SectionHeader eyebrow={eyebrow} title={title} align="center" />
        <div className={styles.grid}>
          <div className={`reveal ${styles.col}`}>
            <h3>{t1}</h3>
            {renderList(mieter)}
          </div>
          <div className={`reveal delay-1 ${styles.col}`}>
            <h3>{t2}</h3>
            {renderList(vermieter)}
          </div>
        </div>
      </div>
    </section>
  );
}
