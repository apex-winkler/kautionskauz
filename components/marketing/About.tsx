import { SectionHeader } from '@/components/ui/SectionHeader';
import styles from './About.module.css';

const STATS = [
  { num: '50', suffix: ' Mrd. €', label: 'geparktes Mietkautionen-Volumen in Deutschland', isPre: false },
  { num: '24', suffix: ' Mio.', label: 'Mietverhältnisse profitieren potenziell', isPre: false },
  { num: '3', suffix: '', label: 'Lösungen für maximale Flexibilität', isPre: false },
  { num: '<24', suffix: ' h', label: 'von Registrierung bis aktiver Kaution', isPre: true },
];

const VALUES = [
  {
    num: 'I.',
    title: 'Fairness',
    desc: 'Gleiche Rechte und Pflichten für alle Beteiligten. Keine versteckten Kosten, keine Provisionen.',
  },
  {
    num: 'II.',
    title: 'Transparenz',
    desc: 'Vollständige Nachvollziehbarkeit aller Prozesse und Kosten. Echtzeit-Einblick für beide Seiten.',
  },
  {
    num: 'III.',
    title: 'Innovation',
    desc: 'Modernste Technologie trifft auf regulatorische Sicherheit – Made in Germany.',
  },
];

export function About() {
  return (
    <section id="ueber-uns">
      <div className="container">
        <div className={styles.grid}>
          <div className={`reveal ${styles.text}`}>
            <span className="eyebrow">Über uns</span>
            <h2 style={{ marginTop: 18 }}>Innovation braucht Vertrauen</h2>
            <p>
              KautionsKauz wurde mit der Vision gegründet, den deutschen Mietkautionsmarkt zu
              digitalisieren und für alle Beteiligten fairer, sicherer und rentabler zu machen. Mit
              modernster Technologie und einem engagierten Team arbeiten wir täglich daran, die
              Mietkaution neu zu denken.
            </p>
            <p style={{ marginTop: 14 }}>
              Wir glauben: Kaution ist nicht nur Pflicht, sondern kann auch Chance sein.
            </p>
          </div>

          <div className={`reveal delay-1 ${styles.stats}`}>
            {STATS.map((stat) => (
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
          {VALUES.map((v, idx) => (
            <div key={v.title} className={`reveal ${idx === 1 ? 'delay-1' : idx === 2 ? 'delay-2' : ''} ${styles.valueCard}`} data-cursor="view">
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