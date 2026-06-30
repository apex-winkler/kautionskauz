import Link from 'next/link';
import { brand } from '@/lib/design-tokens';
import { Pill } from '@/components/ui/Pill';
import { LanguageSwitcher } from './LanguageSwitcher';
import styles from './Footer.module.css';

const PRODUCT_LINKS = [
  { href: '/mieter', label: 'Für Mieter' },
  { href: '/vermieter', label: 'Für Vermieter' },
  { href: '/#how-it-works', label: "So funktioniert's" },
  { href: '/faq', label: 'FAQ' },
] as const;

const COMPANY_LINKS = [
  { href: '/#ueber-uns', label: 'Über uns' },
  { href: `mailto:${brand.contactEmail}`, label: brand.contactEmail },
  { href: '/#kontakt', label: 'Kontakt' },
] as const;

// Legal-Links müssen unter /legal/[slug] liegen (siehe app/legal/[slug]/page.tsx).
// Hinweis: Footer-Links sollten juristisch in maximal 1 Klick erreichbar sein
// (§ 5 TMG / Art. 13 DSGVO). Daher hier explizit /legal/.
const LEGAL_LINKS = [
  { href: '/legal/impressum', label: 'Impressum' },
  { href: '/legal/datenschutz', label: 'Datenschutz' },
  { href: '/legal/agb', label: 'AGB' },
  { href: '/legal/widerruf', label: 'Widerrufsbelehrung' },
] as const;

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.brand}>
            <img src="/logos/logo-white.png" alt="KautionsKauz" className={styles.logo} width={120} height={28} />
            <p>{brand.tagline}</p>
            <div className={styles.trust}>
              <Pill variant="dark">EXIST-gefördert</Pill>
              <Pill variant="dark">BMWK</Pill>
            </div>
          </div>

          <FooterColumn title="Produkt" links={PRODUCT_LINKS} />
          <FooterColumn title="Unternehmen" links={COMPANY_LINKS} />
          <FooterColumn title="Rechtliches" links={LEGAL_LINKS} />
        </div>

        <div className={styles.bottom}>
          <span>
            © {new Date().getFullYear()} {brand.legalName} · Made with ❤ in {brand.city}
          </span>
          <div className={styles.bottomLinks}>
            <LanguageSwitcher />
            <span className={styles.divider} aria-hidden="true">·</span>
            <Link href="/legal/impressum">Impressum</Link>
            <Link href="/legal/datenschutz">Datenschutz</Link>
            <Link href="/legal/agb">AGB</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: ReadonlyArray<{ href: string; label: string }>;
}) {
  return (
    <nav aria-label={title}>
      <h2>{title}</h2>
      <ul>
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} data-cursor="hover">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
