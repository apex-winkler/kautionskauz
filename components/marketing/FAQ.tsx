'use client';

import { SectionHeader } from '@/components/ui/SectionHeader';
import { useLocale } from '@/lib/i18n/LocaleProvider';
import styles from './FAQ.module.css';

const FAQS_DE = [
  {
    q: 'Was ist das KautionsKauzdepot?',
    a: 'Das KautionsKauzdepot ist eine innovative Form der Mietkaution, bei der dein Kautionsbetrag in nachhaltige ETFs investiert wird. Dein Vermieter erhält gleichzeitig eine Bürgschaft über die volle Kautionssumme.',
  },
  {
    q: 'Wer haftet, wenn mein Depot an Wert verliert?',
    a: 'Dein Vermieter ist durch die Bürgschaft zu jedem Zeitpunkt abgesichert. Bei negativer Wertentwicklung greift die Bürgschaft und stellt die volle Kautionssumme sicher.',
  },
  {
    q: 'Wie schnell ist meine Kaution aktiv?',
    a: 'Nach erfolgreicher Registrierung und Identitätsprüfung (KYC) ist die Kaution in weniger als 24 Stunden aktiv.',
  },
  {
    q: 'Ist die digitale Kaution rechtlich sicher?',
    a: 'Ja. Unsere Lösungen sind vollständig konform mit § 551 BGB und werden von einer deutschen Versicherung verbürgt.',
  },
  {
    q: 'Was kostet die Nutzung?',
    a: 'Die Nutzung von KautionsKauz ist für Mieter und Vermieter kostenlos. Eventuelle Depot-Gebühren sind transparent ausgewiesen.',
  },
  {
    q: 'Kann ich bestehende Mietverhältnisse importieren?',
    a: 'Ja, bestehende Mietverhältnisse können problemlos importiert und zentral verwaltet werden.',
  },
];
const FAQS_EN = [
  {
    q: 'What is the KautionsKauz depot?',
    a: 'The KautionsKauz depot is an innovative form of rental deposit where your deposit amount is invested in sustainable ETFs. Your landlord receives a guarantee for the full deposit amount at the same time.',
  },
  {
    q: 'Who covers losses if my depot loses value?',
    a: 'Your landlord is secured by the guarantee at all times. In case of negative performance, the guarantee kicks in and ensures the full deposit amount.',
  },
  {
    q: 'How quickly is my deposit active?',
    a: 'After successful registration and identity verification (KYC), the deposit is active in less than 24 hours.',
  },
  {
    q: 'Is the digital deposit legally secure?',
    a: 'Yes. Our solutions are fully compliant with § 551 BGB and are backed by a German insurer.',
  },
  {
    q: 'What does it cost?',
    a: 'Using KautionsKauz is free for tenants and landlords. Any depot fees are transparently disclosed.',
  },
  {
    q: 'Can I import existing tenancy agreements?',
    a: 'Yes, existing tenancy agreements can be imported easily and managed centrally.',
  },
];

export function FAQ() {
  const { locale } = useLocale();
  const faqs = locale === 'en' ? FAQS_EN : FAQS_DE;
  const eyebrow = locale === 'en' ? 'FAQ' : 'FAQ';
  const title = locale === 'en' ? 'Frequently asked questions' : 'Häufig gestellte Fragen';
  const desc =
    locale === 'en'
      ? 'Find answers to the most common questions about the KautionsKauz depot.'
      : 'Hier findest du Antworten auf die häufigsten Fragen rund um das KautionsKauzdepot.';

  return (
    <section className={styles.section} id="faq-inline">
      <div className="container-narrow">
        <SectionHeader eyebrow={eyebrow} title={title} description={desc} align="center" />
        <div className={styles.list}>
          {faqs.map((item, idx) => (
            <details
              key={item.q}
              className={`reveal ${idx === 0 ? '' : `delay-${Math.min(idx, 3)}`}`}
            >
              <summary>
                {item.q}
                <span className={styles.toggle} aria-hidden="true" />
              </summary>
              <div className={styles.answer}>
                <p>{item.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
