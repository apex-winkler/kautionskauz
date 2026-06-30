'use client';

import { SectionHeader } from '@/components/ui/SectionHeader';
import { useLocale } from '@/lib/i18n/LocaleProvider';
import styles from './HowItWorks.module.css';

type Step = { num: string; title: string; desc: string };

const STEPS_DE: Step[] = [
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

const STEPS_EN: Step[] = [
  {
    num: '01',
    title: 'Sign up',
    desc: 'Quick registration in under 3 minutes. Choose whether you are a tenant or landlord.',
  },
  {
    num: '02',
    title: 'Choose deposit',
    desc: 'Classic account, flexible rental guarantee, or innovative ETF depot – you decide.',
  },
  {
    num: '03',
    title: 'Go digital',
    desc: 'KYC, signature and activation – everything online. Deposit active in less than 24 hours.',
  },
];

export function HowItWorks() {
  const { t, locale } = useLocale();
  const steps = locale === 'en' ? STEPS_EN : STEPS_DE;
  return (
    <section id="how-it-works" className={styles.section}>
      <div className="container">
        <SectionHeader
          eyebrow={t('how.eyebrow')}
          title={t('how.title')}
          description={
            locale === 'en'
              ? 'From registration to an active deposit – fully digital in less than 24 hours.'
              : 'Von der Registrierung bis zur aktiven Kaution – komplett digital und in weniger als 24 Stunden.'
          }
          align="center"
        />
        <div className={styles.steps}>
          {steps.map((step, idx) => (
            <div
              key={step.num}
              className={`reveal ${idx === 1 ? 'delay-1' : idx === 2 ? 'delay-2' : ''} ${styles.step}`}
            >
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
