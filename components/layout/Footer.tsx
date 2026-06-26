import Link from 'next/link';
import { brand } from '@/lib/design-tokens';
import { Pill } from '@/components/ui/Pill';
import styles from './Footer.module.css';

const PRODUCT_LINKS = [
  { href: '/mieter', label: 'Für Mieter' },
  { href: '/vermieter', label: 'Für Vermieter' },
  { href: '/#how-it-works', label: "So funktioniert's" },
  { href: '/faq', label: 'FAQ' },
];

const COMPANY_LINKS = [
  { href: '/#ueber-uns', label: 'Über uns' },
  { href: `mailto:${brand.contactEmail}`, label: brand.contactEmail },
  { href: '/#kontakt', label: 'Kontakt' },
];

const LEGAL_LINKS = [
  { href: '/impressum', label: 'Impressum' },
  { href: '/datenschutz', label: 'Datenschutz' },
  { href: '/agb', label: 'AGB' },
  { href: '/widerruf', label: 'Widerrufsbelehrung' },
];

/**
 * Footer – vier Spalten + Trust-Badges + Bottom-Bar.
 */
export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.brand}>
            <img src="/logos/logo-white.png" alt="KautionsKauz" className={styles.logo} />
            <p>
              Die digitale Plattform für Mietkautionen in Deutschland. Fair, transparent und
              renditestark.
            </p>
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
            <Link href="/impressum">Impressum</Link>
            <Link href="/datenschutz">Datenschutz</Link>
            <Link href="/agb">AGB</Link>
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
    <div>
      <h5>{title}</h5>
      <ul>
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} data-cursor="hover">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}