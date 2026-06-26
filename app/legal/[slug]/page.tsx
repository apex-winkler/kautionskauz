// app/legal/[slug]/page.tsx
// Dynamic-Generator für die vier Rechts-Seiten (impressum, datenschutz, agb, widerruf).
// Quelle: content/legal/legal.ts. Statisch vorgerendert (revalidate = 1 Tag).

import { notFound } from 'next/navigation';
import { LEGAL_DOCS } from '@/content/legal/legal';
import { buildMetadata } from '@/lib/seo';
import { brand } from '@/lib/design-tokens';
import styles from './legal.module.css';

export const dynamic = 'force-static';
export const revalidate = 86400;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return LEGAL_DOCS.map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const doc = LEGAL_DOCS.find((d) => d.slug === slug);
  if (!doc) return {};
  return buildMetadata({
    title: doc.title,
    description: doc.description,
    path: `/legal/${doc.slug}`,
  });
}

export default async function LegalPage({ params }: PageProps) {
  const { slug } = await params;
  const doc = LEGAL_DOCS.find((d) => d.slug === slug);
  if (!doc) notFound();

  return (
    <article className={styles.article}>
      <header className={styles.header}>
        <div className="container-narrow">
          <span className="eyebrow">Rechtliches</span>
          <h1>{doc.title}</h1>
          <p className={styles.description}>{doc.description}</p>
          <p className={styles.meta}>
            Stand: {doc.meta.stand} · Letzte Aktualisierung: {doc.meta.letzte_aktualisierung}
          </p>
        </div>
      </header>

      <section className={styles.section}>
        <div className="container-narrow">
          {doc.sections.map((s, idx) => (
            <div key={s.heading} className={`reveal ${idx > 0 ? `delay-${Math.min(idx, 3)}` : ''}`}>
              <h2>{s.heading}</h2>
              {s.body.split('\n').map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
          ))}
          <p className={styles.footer}>
            Bei Fragen wende dich an <a href={`mailto:${brand.contactEmail}`}>{brand.contactEmail}</a>.
          </p>
        </div>
      </section>
    </article>
  );
}