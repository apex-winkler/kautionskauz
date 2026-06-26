// app/auth/register/page.tsx
import { RegisterForm } from '@/components/forms/RegisterForm';
import Link from 'next/link';
import { buildMetadata } from '@/lib/seo';
import styles from '../auth.module.css';

export const metadata = buildMetadata({
  title: 'Konto erstellen',
  description: 'Erstelle dein kostenloses Konto bei KautionsKauz in unter 3 Minuten.',
  path: '/auth/register',
  noindex: true,
});

export default function RegisterPage() {
  return (
    <section className={styles.section}>
      <div className="container-narrow">
        <div className={styles.wrap}>
          <Link href="/" className={styles.logo}>
            <img src="/logos/logo-green.png" alt="KautionsKauz" />
          </Link>
          <RegisterForm />
        </div>
      </div>
    </section>
  );
}