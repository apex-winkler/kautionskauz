import { SectionHeader } from '@/components/ui/SectionHeader';
import styles from './HowItWorks.module.css';

const STEPS = [
  {
    num: '01',
    title: 'Registrieren',
    desc: 'Einfache Anmeldung in unter 3 Minuten. Wähle, ob du Mieter oder Vermieter bist.',
  },
  {
    num: '02',
    title: 'Kaution wählen',
    desc: 'Klassisches Konto, flexible Bürgschaft oder innovatives ETF-Depot – du entscheidest.',
  },
  {
    num: '03',
    title: 'Digital abwickeln',
    desc: 'KYC, Signatur und Aktivierung – alles online. Kaution in weniger als 24 Stunden aktiv.',
  },
];

/**
 * HowItWorks – drei Schritte als Editorial-Number-Layout.
 */
export function HowItWorks() {
  return (
    <section id="how-it-works" className={styles.section}>
      <div className="container">
        <SectionHeader
          eyebrow="So einfach geht's"
          title="In 3 Schritten zur digitalen Kaution"
          description="Von der Registrierung bis zur aktiven Kaution – komplett digital und in weniger als 24 Stunden."
          align="center"
        />
        <div className={styles.steps}>
          {STEPS.map((step, idx) => (
            <div key={step.num} className={`reveal ${idx === 1 ? 'delay-1' : idx === 2 ? 'delay-2' : ''} ${styles.step}`}>
              <span className={styles.num}>{step.num}</span>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}