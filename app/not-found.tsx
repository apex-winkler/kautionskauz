// app/not-found.tsx
// Custom 404 in Marken-Look.

import Link from 'next/link';

export default function NotFound() {
  return (
    <section style={{ padding: '180px 0', textAlign: 'center', minHeight: '60vh' }}>
      <div className="container-narrow">
        <span className="eyebrow">404</span>
        <h1 style={{ fontSize: 'var(--text-6xl)', marginTop: 18 }}>
          Seite nicht <em style={{ fontStyle: 'italic', color: 'var(--emerald-700)' }}>gefunden</em>
        </h1>
        <p style={{ marginTop: 22, fontSize: 'var(--text-lg)', color: 'var(--ink-700)' }}>
          Diese Seite existiert nicht (mehr). Vielleicht hilft dir eines der Themen weiter:
        </p>
        <div style={{ marginTop: 36, display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/" data-cursor="hover" style={pillStyle}>Startseite</Link>
          <Link href="/mieter" data-cursor="hover" style={pillStyle}>Für Mieter</Link>
          <Link href="/vermieter" data-cursor="hover" style={pillStyle}>Für Vermieter</Link>
          <Link href="/faq" data-cursor="hover" style={pillStyle}>FAQ</Link>
        </div>
      </div>
    </section>
  );
}

const pillStyle: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  padding: '10px 18px',
  borderRadius: 'var(--radius-pill)',
  border: '1px solid var(--line-strong)',
  background: 'var(--paper)',
  fontSize: '0.95rem',
  fontWeight: 500,
};