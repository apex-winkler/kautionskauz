'use client';

import { SectionHeader } from '@/components/ui/SectionHeader';
import styles from './FAQ.module.css';

const FAQS = [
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

/**
 * FAQ – Accordion mit Single-Open-Verhalten.
 * Client-Komponente, weil `<details open>`-Toggle JS-Logik braucht.
 */
export function FAQ() {
  return (
    <section className={styles.section} id="faq-inline">
      <div className="container-narrow">
        <SectionHeader
          eyebrow="FAQ"
          title="Häufig gestellte Fragen"
          description="Hier findest du Antworten auf die häufigsten Fragen rund um das KautionsKauzdepot."
          align="center"
        />
        <div className={styles.list}>
          {FAQS.map((item, idx) => (
            <details key={item.q} className={`reveal ${idx === 0 ? '' : `delay-${Math.min(idx, 3)}`}`}>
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