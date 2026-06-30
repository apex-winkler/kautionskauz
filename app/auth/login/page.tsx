// app/auth/login/page.tsx
import { LoginForm } from '@/components/forms/LoginForm';
import Link from 'next/link';
import { buildMetadata } from '@/lib/seo';
import styles from '../auth.module.css';

export const metadata = buildMetadata({
  title: 'Anmelden',
  description: 'Melde dich bei KautionsKauz an.',
  path: '/auth/login',
  noindex: true,
});

export default function LoginPage() {
  return (
    <section className={styles.section}>
      <div className={styles.wrap}>
        <header className={styles.head}>
          <h1 className={styles.title}>Willkommen zurück</h1>
          <p className={styles.sub}>Melde dich an, um auf dein KautionsKauz-Konto zuzugreifen.</p>
        </header>
        <LoginForm />
        <p className={styles.switch}>
          Noch kein Konto? <Link href="/auth/register">Jetzt registrieren</Link>
        </p>
      </div>
    </section>
  );
}
