import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';
import { PRODUCTS } from '@/content/mieter/products';
import { buildMetadata } from '@/lib/seo';
import styles from './mieter.module.css';

export const metadata = buildMetadata({
  title: 'Für Mieter',
  description:
    'Drei Wege für deine Mietkaution: Klassisches Kautionskonto, innovatives KautionsKauzdepot oder flexible Kautionsbürgschaft. Für dich kostenlos.',
  path: '/mieter',
});

export default function MieterPage() {
  return (
    <>
      <header className={styles.hero}>
        <div className="container">
          <span className="eyebrow">Für Mieter</span>
          <h1>
            Deine Mietkaution. <em style={{ fontStyle: 'italic', color: 'var(--emerald-700)' }}>Deine Wahl.</em>
          </h1>
          <p>
            Wähle zwischen klassischem Kautionskonto, dem innovativen KautionsKauzdepot oder der
            flexiblen Kautionsbürgschaft – kostenlos, digital und in unter 24 Stunden aktiv.
          </p>
        </div>
      </header>

      {PRODUCTS.map((product, idx) => (
        <section key={product.id} id={product.id} className={styles.section} data-reverse={idx % 2 === 1}>
          <div className="container">
            <div className={styles.grid}>
              <div className={styles.text}>
                <span className={`${styles.badge} ${product.badgeTone === 'gold' ? styles.gold : ''}`}>
                  {product.badge}
                </span>
                <h2>{product.title}</h2>
                <p className={styles.lead}>{product.lead}</p>

                <ul className={styles.benefits}>
                  {product.benefits.map((b) => (
                    <li key={b.title}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      <div>
                        <h3>{b.title}</h3>
                        <p>{b.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>

                <Button variant="primary" href={product.cta.href}>
                  {product.cta.label}
                </Button>
              </div>

              <div className={styles.process}>
                <h3>So geht's</h3>
                <ol>
                  {product.process.map((step, i) => (
                    <li key={step.title}>
                      <span className={styles.stepNum}>{i + 1}</span>
                      <div>
                        <h4>{step.title}</h4>
                        <p>{step.desc}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className={styles.cta}>
        <div className="container-narrow" style={{ textAlign: 'center' }}>
          <SectionHeader
            eyebrow="Bereit?"
            title="In unter 3 Minuten registriert"
            description="Kostenlos, unverbindlich und in weniger als 24 Stunden aktiv."
            align="center"
          />
          <Button variant="emerald" size="lg" href="/auth/register">
            Jetzt registrieren
          </Button>
        </div>
      </section>
    </>
  );
}