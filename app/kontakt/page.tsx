// app/kontakt/page.tsx
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ContactForm } from '@/components/forms/ContactForm';
import { buildMetadata } from '@/lib/seo';
import { brand } from '@/lib/design-tokens';
import { Pill } from '@/components/ui/Pill';
import styles from './kontakt.module.css';

export const metadata = buildMetadata({
  title: 'Kontakt',
  description: 'Sprechen Sie mit uns – Demo, Partnerschaft oder einfach Fragen.',
  path: '/#kontakt',
});

export default function KontaktPage() {
  return (
    <section className={styles.section} id="kontakt">
      <div className="container">
        <SectionHeader
          as="h1"
          eyebrow="Kontakt"
          title="Sprechen Sie mit uns"
          description="Demo, Partnerschaft oder einfach Fragen – wir freuen uns, von Ihnen zu hören."
          align="center"
        />
        <div className={styles.grid}>
          <div className={`reveal ${styles.formCol}`}>
            <ContactForm topic="general" />
          </div>
          <div className={`reveal delay-1 ${styles.contactCol}`}>
            <div className={styles.box}>
              <h2>Direkter Draht</h2>
              <p>
                <strong>E-Mail:</strong>{' '}
                <a href={`mailto:${brand.contactEmail}`}>{brand.contactEmail}</a>
              </p>
              <p>
                <strong>Standort:</strong> {brand.city}
              </p>
            </div>
            <div className={styles.tags}>
              <Pill>EXIST-gefördert</Pill>
              <Pill>BMWK</Pill>
              <Pill>Made in Germany</Pill>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
