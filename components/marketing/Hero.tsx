import { Pill } from '@/components/ui/Pill';
import { Button } from '@/components/ui/Button';
import { PhoneMockup } from './PhoneMockup';
import styles from './Hero.module.css';

/**
 * Hero – Landingpage-Hauptsektion.
 * Editorial-Typografie mit Stroke-Text, Italic-Akzenten und Glassmorphism-Trust-Pills.
 */
export function Hero() {
  return (
    <header className={styles.hero}>
      <div className={`container ${styles.grid}`}>
        <div className={`reveal ${styles.text}`}>
          <span className="eyebrow">Mietkaution, neu gedacht</span>
          <h1 className={styles.headline}>
            Deine Mietkaution.
            <br />
            <em>Drei Wege.</em> <span className={styles.stroke}>Eine Plattform.</span>
          </h1>
          <p className={styles.lead}>
            Investiere deine Mietkaution in nachhaltige ETFs oder nutze klassische Lösungen. Digital,
            fair und transparent – für Mieter und Vermieter.
          </p>
          <div className={styles.cta}>
            <Button variant="primary" href="/auth/register">
              Jetzt kostenlos starten
            </Button>
            <Button variant="ghost" href="#how-it-works">
              Mehr erfahren
            </Button>
          </div>
          <div className={styles.trust}>
            <Pill>Kaution mit Renditechance</Pill>
            <Pill>Rechtssichere Absicherung</Pill>
            <Pill>Aktiv in &lt; 24 h</Pill>
            <Pill>EXIST-gefördert (BMWK)</Pill>
            <Pill>400+ auf der Warteliste</Pill>
          </div>
        </div>

        <div className={`reveal delay-1 ${styles.phoneCol}`}>
          <PhoneMockup />
        </div>
      </div>

      <div className={styles.scrollHint}>
        <span>Scrollen</span>
        <div className="line" />
      </div>
    </header>
  );
}