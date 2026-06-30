'use client';

import { Button } from '@/components/ui/Button';
import { useLocale } from '@/lib/i18n/LocaleProvider';
import styles from './CTABanner.module.css';

export function CTABanner() {
  const { locale } = useLocale();
  const eyebrow = locale === 'en' ? 'Get started' : 'Loslegen';
  const title = (
    <>
      {locale === 'en' ? (
        <>
          Ready for the <em style={{ fontStyle: 'italic' }}>digital deposit</em>?
        </>
      ) : (
        <>
          Bereit für die <em style={{ fontStyle: 'italic' }}>digitale Kaution</em>?
        </>
      )}
    </>
  );
  const desc =
    locale === 'en'
      ? 'Register for free and get early access – in under 3 minutes.'
      : 'Kostenlos registrieren und als Erste Zugang erhalten – in unter 3 Minuten.';
  const ctaLabel = locale === 'en' ? 'Sign up now' : 'Jetzt registrieren';

  return (
    <section style={{ padding: '60px 0 120px' }}>
      <div className="container">
        <div className={`reveal ${styles.banner}`}>
          <span className="eyebrow" style={{ color: 'var(--emerald-300)' }}>
            {eyebrow}
          </span>
          <h2 style={{ marginTop: 18 }}>{title}</h2>
          <p>{desc}</p>
          <Button variant="emerald" href="/auth/register" data-cursor="hover">
            {ctaLabel}
          </Button>
        </div>
      </div>
    </section>
  );
}
