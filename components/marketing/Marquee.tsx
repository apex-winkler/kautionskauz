'use client';

import { useLocale } from '@/lib/i18n/LocaleProvider';
import styles from './Marquee.module.css';

export function Marquee() {
  const { locale } = useLocale();
  const items =
    locale === 'en'
      ? [
          { text: 'Yield', highlight: 'for tenants' },
          { text: 'Security', highlight: 'for landlords' },
          { text: 'Transparency', highlight: 'no fine print' },
          { text: '100%', highlight: 'invested in ETFs' },
          { text: 'Active in <24 h', highlight: 'Active' },
          { text: 'BMWK', highlight: 'supported' },
        ]
      : [
          { text: 'Rendite', highlight: 'für Mieter' },
          { text: 'Sicherheit', highlight: 'für Vermieter' },
          { text: 'Transparenz', highlight: 'ohne Kleingedrucktes' },
          { text: '100 %', highlight: 'in ETFs investiert' },
          { text: 'Aktiv in <24 h', highlight: 'Aktiv' },
          { text: 'BMWK', highlight: '-gefördert' },
        ];
  const repeated = [...items, ...items];
  return (
    // Dekorative Endlos-Animation: für Screenreader ausblenden.
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {repeated.map((item, idx) => (
          <span key={idx} className={styles.item}>
            <span className={styles.text}>{item.text}</span> <em>{item.highlight}</em>
            <span className="dot" />
          </span>
        ))}
      </div>
    </div>
  );
}
