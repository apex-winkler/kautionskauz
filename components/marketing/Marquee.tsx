import styles from './Marquee.module.css';

const ITEMS = [
  { text: 'Rendite', highlight: 'für Mieter' },
  { text: 'Sicherheit', highlight: 'für Vermieter' },
  { text: 'Transparenz', highlight: 'ohne Kleingedrucktes' },
  { text: '100 %', highlight: 'in ETFs investiert' },
  { text: 'Aktiv in <24 h', highlight: 'Aktiv' },
  { text: 'BMWK', highlight: '-gefördert' },
];

export function Marquee() {
  // Inhalt 2x duplizieren für nahtlosen Endlos-Loop
  const repeated = [...ITEMS, ...ITEMS];
  return (
    <div className="marquee">
      <div className="marquee-track">
        {repeated.map((item, idx) => (
          <span key={idx} className={styles.item}>
            <span className={styles.text}>{item.text}</span>{' '}
            <em>{item.highlight}</em>
            <span className="dot" />
          </span>
        ))}
      </div>
    </div>
  );
}