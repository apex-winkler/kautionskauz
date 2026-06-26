import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';
import { Pill } from '@/components/ui/Pill';
import { buildMetadata } from '@/lib/seo';
import styles from './vermieter.module.css';

export const metadata = buildMetadata({
  title: 'Für Vermieter',
  description:
    'Verwalten Sie Ihre Mietkautionen kostenlos und digital. Volle Absicherung durch Bürgschaft, DSGVO-konform, in unter 24 Stunden aktiv.',
  path: '/vermieter',
});

const FEATURES = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
        <path d="M12 2 4 5v6c0 5 3.5 9 8 11 4.5-2 8-6 8-11V5l-8-3z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
    title: 'Volle Sicherheit',
    desc: 'Kautionsversicherung auf erstes Anfordern – abgesichert durch deutschen Versicherer.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
        <line x1="12" y1="1" x2="12" y2="23" />
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
    title: 'Kostenfrei',
    desc: 'Keine Gebühren für Sie. Keine Provisionen. Vollständig kostenlos.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    title: 'Nahtlose Integration',
    desc: 'Bestehende Mietverhältnisse importieren und zentral verwalten.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    title: 'Schnell aktiv',
    desc: 'Kaution in weniger als 24 Stunden aktiv. Komplett digitaler Prozess.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
      </svg>
    ),
    title: 'Ein Dashboard',
    desc: 'Alle Mietverhältnisse zentral verwalten – mit einem Login.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <line x1="9" y1="9" x2="15" y2="15" />
        <line x1="15" y1="9" x2="9" y2="15" />
      </svg>
    ),
    title: 'DSGVO-konform',
    desc: 'Server in Frankfurt, ISO 27001, keine Datenweitergabe an Dritte.',
  },
];

export default function VermieterPage() {
  return (
    <>
      <header className={styles.hero}>
        <div className="container">
          <span className="eyebrow">Für Vermieter</span>
          <h1>
            Kautionsverwaltung. <em style={{ fontStyle: 'italic', color: 'var(--emerald-700)' }}>Endlich einfach.</em>
          </h1>
          <p>
            Verwalten Sie alle Mietkautionen digital, kostenlos und mit voller Sicherheit durch
            Bürgschaft. Spare Zeit und Aufwand – bei voller Compliance mit § 551 BGB.
          </p>
          <div className={styles.trust}>
            <Pill>Volle Sicherheit durch Bürgschaft</Pill>
            <Pill>100% kostenlos</Pill>
            <Pill>DSGVO-konform</Pill>
            <Pill>In &lt; 24 h aktiv</Pill>
          </div>
          <div style={{ marginTop: 40 }}>
            <Button variant="primary" href="/auth/register?role=vermieter">
              Als Vermieter registrieren
            </Button>
          </div>
        </div>
      </header>

      <section>
        <div className="container">
          <SectionHeader
            eyebrow="Vorteile"
            title="Sechs gute Gründe für KautionsKauz"
            description="Wir haben die Kautionsverwaltung neu gedacht – für Sie als Vermieter:in."
            align="center"
          />
          <div className={styles.grid}>
            {FEATURES.map((f, idx) => (
              <div key={f.title} className={`reveal ${idx % 3 === 1 ? 'delay-1' : idx % 3 === 2 ? 'delay-2' : ''} ${styles.feature}`}>
                <div className={styles.icon}>{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.process}>
        <div className="container-narrow">
          <SectionHeader
            eyebrow="Ablauf"
            title="In 4 Schritten zur digitalen Kautionsverwaltung"
            align="center"
          />
          <ol className={styles.steps}>
            <li>
              <span>1</span>
              <div>
                <h3>Kostenlos registrieren</h3>
                <p>Mit Ihrer E-Mail und einem sicheren Passwort.</p>
              </div>
            </li>
            <li>
              <span>2</span>
              <div>
                <h3>Mietverhältnis anlegen</h3>
                <p>Import oder manuelles Anlegen in Sekunden.</p>
              </div>
            </li>
            <li>
              <span>3</span>
              <div>
                <h3>Mieter:in einladen</h3>
                <p>Mieter:in registriert sich und wählt die Kautionsform.</p>
              </div>
            </li>
            <li>
              <span>4</span>
              <div>
                <h3>Fertig</h3>
                <p>Sie sehen den Kautionsstatus in Echtzeit im Dashboard.</p>
              </div>
            </li>
          </ol>
        </div>
      </section>
    </>
  );
}