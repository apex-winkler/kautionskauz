'use client';

import { Pill } from '@/components/ui/Pill';
import { Button } from '@/components/ui/Button';
import { useLocale } from '@/lib/i18n/LocaleProvider';
import { PhoneMockup } from './PhoneMockup';
import styles from './Hero.module.css';

/**
 * Hero – Landingpage-Hauptsektion.
 * Editorial-Typografie mit Stroke-Text, Italic-Akzenten und Glassmorphism-Trust-Pills.
 */
export function Hero() {
  const { t } = useLocale();
  return (
    <header className={styles.hero}>
      <div className={`container ${styles.grid}`}>
        <div className={`reveal ${styles.text}`}>
          <span className="eyebrow">{t('hero.eyebrow')}</span>
          <h1 className={styles.headline}>
            {t('hero.title_a')}
            <br />
            <em>{t('hero.title_b')}</em> <span className={styles.stroke}>{t('hero.title_c')}</span>
          </h1>
          <p className={styles.lead}>{t('hero.description')}</p>
          <div className={styles.cta}>
            <Button variant="primary" href="/auth/register">
              {t('hero.cta_primary')}
            </Button>
            <Button variant="ghost" href="#how-it-works">
              {t('hero.cta_secondary')}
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
