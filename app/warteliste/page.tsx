// app/warteliste/page.tsx
// Eigene Anlaufstelle für Interessenten. Phase 1: Mock-Backend.
// Phase 3: Convex + Resend (siehe Brain #53).

import { WaitlistForm } from '@/components/forms/WaitlistForm';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { buildMetadata } from '@/lib/seo';
import styles from './warteliste.module.css';

export const metadata = buildMetadata({
  title: 'Warteliste',
  description:
    'Trage dich auf die KautionsKauz-Warteliste ein und erfahre als Erste:r, wenn die Plattform live geht.',
  path: '/warteliste',
});

export default function WartelistePage() {
  return (
    <section className={styles.section}>
      <div className="container-narrow">
        <SectionHeader
          as="h1"
          eyebrow="Warteliste"
          title="Sichere dir deinen Platz"
          description="KautionsKauz startet in Kürze. Trag dich jetzt ein und erhalte als Erste:r Zugang."
        />

        <WaitlistForm variant="card" />

        <div className={styles.assurances}>
          <p className={styles.assuranceItem}>✓ Kostenlos und unverbindlich</p>
          <p className={styles.assuranceItem}>✓ Jederzeit abbestellbar</p>
          <p className={styles.assuranceItem}>✓ DSGVO-konform, keine Weitergabe</p>
        </div>

        <p className={styles.note}>
          Du hast bereits einen Account? <a href="/auth/login">Hier anmelden</a>.
        </p>
      </div>
    </section>
  );
}
