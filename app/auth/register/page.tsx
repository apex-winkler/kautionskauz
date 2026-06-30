// app/auth/register/page.tsx
import { RegisterForm } from '@/components/forms/RegisterForm';
import Link from 'next/link';
import { buildMetadata } from '@/lib/seo';
import styles from '../auth.module.css';

export const metadata = buildMetadata({
  title: 'Registrieren',
  description: 'Erstelle dein KautionsKauz-Konto in 2 Minuten.',
  path: '/auth/register',
  noindex: true,
});

export default function RegisterPage() {
  return (
    <section className={styles.section}>
      <div className={styles.wrap}>
        <header className={styles.head}>
          <h1 className={styles.title}>Konto erstellen</h1>
          <p className={styles.sub}>In 2 Minuten startklar. Keine Kreditkarte nötig.</p>
        </header>
        <RegisterForm />
        <p className={styles.switch}>
          Bereits Mitglied? <Link href="/auth/login">Hier anmelden</Link>
        </p>
      </div>
    </section>
  );
}
