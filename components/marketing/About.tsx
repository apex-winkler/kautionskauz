'use client';

import { useLocale } from '@/lib/i18n/LocaleProvider';
import styles from './About.module.css';

const STATS_DE = [
  { num: '50', suffix: ' Mrd. €', label: 'geparktes Mietkaution-Volumen in Deutschland', isPre: false },
  { num: '4', suffix: ',2 Mio.', label: 'neue Mietverträge pro Jahr', isPre: false },
  { num: '3', suffix: '', label: 'Lösungen für maximale Flexibilität', isPre: false },
  { num: '<24', suffix: ' h', label: 'von Registrierung bis aktiver Kaution', isPre: true },
];
const STATS_EN = [
  { num: '50', suffix: 'bn €', label: 'rental deposit volume in Germany', isPre: false },
  { num: '4', suffix: '.2M', label: 'new rental contracts per year', isPre: false },
  { num: '3', suffix: '', label: 'solutions for maximum flexibility', isPre: false },
  { num: '<24', suffix: ' h', label: 'from signup to active deposit', isPre: true },
];

const VALUES_DE = [
  { num: 'I.', title: 'Fairness', desc: 'Gleiche Rechte und Pflichten für alle Beteiligten. Keine versteckten Kosten.' },
  { num: 'II.', title: 'Transparenz', desc: 'Vollständige Nachvollziehbarkeit aller Prozesse und Kosten. Echtzeit-Einblick.' },
  { num: 'III.', title: 'Innovation', desc: 'Modernste Technologie trifft auf regulatorische Sicherheit – Made in Germany.' },
];
const VALUES_EN = [
  { num: 'I.', title: 'Fairness', desc: 'Equal rights and duties for everyone. No hidden costs.' },
  { num: 'II.', title: 'Transparency', desc: 'Full traceability of all processes and costs. Real-time insight for both sides.' },
  { num: 'III.', title: 'Innovation', desc: 'State-of-the-art technology meets regulatory security – Made in Germany.' },
];

export function About() {
  const { locale } = useLocale();
  const stats = locale === 'en' ? STATS_EN : STATS_DE;
  const values = locale === 'en' ? VALUES_EN : VALUES_DE;
  const eyebrow = locale === 'en' ? 'About us' : 'Über uns';
  const title = locale === 'en' ? 'Innovation needs trust' : 'Innovation braucht Vertrauen';
  const p1 =
    locale === 'en'
      ? 'KautionsKauz was founded with the vision to digitalise the German rental deposit market and make it fairer, safer and more profitable for everyone. With cutting-edge technology and a dedicated team, we work every day to rethink the rental deposit.'
      : 'KautionsKauz wurde mit der Vision gegründet, den deutschen Mietkautionsmarkt zu digitalisieren und für alle Beteiligten fairer, sicherer und rentabler zu machen. Mit modernster Technologie und einem engagierten Team arbeiten wir täglich daran, die Mietkaution neu zu denken.';
  const p2 =
    locale === 'en'
      ? 'We believe: a deposit is not just an obligation – it can also be an opportunity.'
      : 'Wir glauben: Kaution ist nicht nur Pflicht, sondern kann auch Chance sein.';

  return (
    <section id="ueber-uns">
      <div className="container">
        <div className={styles.grid}>
          <div className={`reveal ${styles.text}`}>
            <span className="eyebrow">{eyebrow}</span>
            <h2 style={{ marginTop: 18 }}>{title}</h2>
            <p>{p1}</p>
            <p style={{ marginTop: 14 }}>{p2}</p>
          </div>

          <div className={`reveal delay-1 ${styles.stats}`}>
            {stats.map((stat) => (
              <div
                key={stat.label}
                className={`stat ${styles.stat}`}
                data-count={stat.isPre ? undefined : stat.num}
              >
                <div className={styles.num}>
                  <span className="ticker">{stat.num}</span>
                  <span className={styles.unit}>{stat.suffix}</span>
                </div>
                <div className={styles.label}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.values}>
          {values.map((v, idx) => (
            <div
              key={v.title}
              className={`reveal ${idx === 1 ? 'delay-1' : idx === 2 ? 'delay-2' : ''} ${styles.valueCard}`}
              data-cursor="view"
            >
              <span className={styles.valueNum}>{v.num}</span>
              <h3>{v.title}</h3>
              <p>{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
