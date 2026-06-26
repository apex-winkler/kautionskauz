// app/auth/login/page.tsx
import { LoginForm } from '@/components/forms/LoginForm';
import Link from 'next/link';
import { buildMetadata } from '@/lib/seo';
import styles from '../auth.module.css';

export const metadata = buildMetadata({
  title: 'Anmelden',
  description: 'Melde dich bei KautionsKauz an und verwalte deine Mietkaution.',
  path: '/auth/login',
  noindex: true,
});

export default function LoginPage() {
  return (
    <section className={styles.section}>
      <div className="container-narrow">
        <div className={styles.wrap}>
          <Link href="/" className={styles.logo}>
            <img src="/logos/logo-green.png" alt="KautionsKauz" />
          </Link>
          <LoginForm />
        </div>
      </div>
    </section>
  );
}