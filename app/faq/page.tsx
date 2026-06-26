import { SectionHeader } from '@/components/ui/SectionHeader';
import { FAQ_DATA } from '@/content/faq/faq';
import { buildMetadata } from '@/lib/seo';
import styles from './faq.module.css';

export const metadata = buildMetadata({
  title: 'FAQ – Häufige Fragen',
  description: 'Antworten auf die häufigsten Fragen rund um das KautionsKauzdepot, Kautionskonten und Kautionsbürgschaften.',
  path: '/faq',
});

export default function FAQPage() {
  return (
    <>
      <header className={styles.hero}>
        <div className="container-narrow">
          <span className="eyebrow">FAQ</span>
          <h1>
            Fragen. <em style={{ fontStyle: 'italic', color: 'var(--emerald-700)' }}>Antworten.</em>
          </h1>
          <p>
            Hier findest du Antworten auf die häufigsten Fragen rund um das KautionsKauzdepot,
            Kautionskonten und Kautionsbürgschaften.
          </p>
        </div>
      </header>

      <section>
        <div className="container-narrow">
          {FAQ_DATA.map((category) => (
            <div key={category.id} className={styles.category}>
              <SectionHeader eyebrow={category.title} title={category.title} />
              <div className={styles.list}>
                {category.faqs.map((item, idx) => (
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
          ))}
        </div>
      </section>
    </>
  );
}