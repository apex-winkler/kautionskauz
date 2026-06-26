import { Button } from '@/components/ui/Button';
import styles from './CTABanner.module.css';

export function CTABanner() {
  return (
    <section style={{ padding: '60px 0 120px' }}>
      <div className="container">
        <div className={`reveal ${styles.banner}`}>
          <span className="eyebrow" style={{ color: 'var(--emerald-300)' }}>
            Loslegen
          </span>
          <h2 style={{ marginTop: 18 }}>
            Bereit für die <em style={{ fontStyle: 'italic' }}>digitale Kaution</em>?
          </h2>
          <p>
            Kostenlos registrieren und als Erste Zugang erhalten – in unter 3 Minuten.
          </p>
          <Button variant="emerald" href="/auth/register" data-cursor="hover">
            Jetzt registrieren
          </Button>
        </div>
      </div>
    </section>
  );
}