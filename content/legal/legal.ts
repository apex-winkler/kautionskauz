// content/legal/legal.ts
// Rechtliche Seiten. Quelle: finale Inhalte von Florian von Grundherr & Bernhard Bauer,
// übernommen am 26.06.2026. Vor Go-Live juristisch finalprüfen lassen.
// Hinweis: Datenschutzerklärung referenziert PostHog + Resend + Netlify —
// sobald die echten Verträge vorliegen, müssen die Daten­schutz­folgen ab­schät­zungen
// aktualisiert werden.

export interface LegalDoc {
  slug: string;
  title: string;
  description: string;
  sections: ReadonlyArray<{ heading: string; body: string }>;
  meta: { stand: string; letzte_aktualisierung: string };
}

export const LEGAL_DOCS: ReadonlyArray<LegalDoc> = [
  {
    slug: 'impressum',
    title: 'Impressum',
    description: 'Angaben gemäß § 5 TMG',
    meta: { stand: 'Mai 2026', letzte_aktualisierung: '26. Juni 2026' },
    sections: [
      {
        heading: 'Angaben gemäß § 5 TMG',
        body: 'KautionsKauz (in Gründung)\nO2 Tower, 34. Stock\nGeorg-Brauchle-Ring 50\n80992 München\nDeutschland',
      },
      {
        heading: 'Vertreten durch',
        body: 'Florian von Grundherr (Co-Gründer)\nBernhard Bauer (Co-Gründer)',
      },
      {
        heading: 'Kontakt',
        body: 'E-Mail: kontakt@kautionskauz.com',
      },
      {
        heading: 'Unternehmensform',
        body: 'KautionsKauz befindet sich derzeit in der Gründungsphase. Die Eintragung ins Handelsregister ist in Vorbereitung. Angaben zur Handelsregisternummer und Umsatzsteuer-ID werden nach Abschluss der Gründung ergänzt.',
      },
      {
        heading: 'Verantwortlich für den Inhalt (§ 55 Abs. 2 RStV)',
        body: 'Florian von Grundherr & Bernhard Bauer\nGeorg-Brauchle-Ring 50\n80992 München',
      },
      {
        heading: 'Hinweis zur Website',
        body: 'Diese Website dient der Vorstellung des geplanten Produkts KautionsKauz sowie der Sammlung von Interessensbekundungen (Warteliste). Es handelt sich nicht um ein reguliertes Finanzdienstleistungsangebot. Alle angezeigten Renditeangaben sind historische Näherungswerte und keine Garantie künftiger Erträge.',
      },
      {
        heading: 'Haftungsausschluss',
        body: 'Die Inhalte dieser Website wurden mit größtmöglicher Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte übernehmen wir keine Gewähr. Als Diensteanbieter sind wir gemäß § 7 Abs. 1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen.',
      },
      {
        heading: 'Urheberrecht',
        body: 'Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung der Betreiber.',
      },
      {
        heading: 'Stand',
        body: 'Mai 2026',
      },
    ],
  },
  {
    slug: 'datenschutz',
    title: 'Datenschutzerklärung',
    description: 'Gemäß DSGVO und BDSG',
    meta: { stand: 'Mai 2026', letzte_aktualisierung: '26. Juni 2026' },
    sections: [
      {
        heading: '1. Verantwortliche Stelle',
        body: 'Verantwortlich für die Datenverarbeitung auf dieser Website im Sinne der Datenschutz-Grundverordnung (DSGVO) ist:\n\nKautionsKauz (in Gründung)\nFlorian von Grundherr & Bernhard Bauer\nGeorg-Brauchle-Ring 50, 80992 München\nE-Mail: kontakt@kautionskauz.com',
      },
      {
        heading: '2. Erhobene Daten und Zweck',
        body: 'Wir erheben und verarbeiten folgende personenbezogene Daten, wenn Sie unsere Website nutzen:\n\n• Warteliste: E-Mail-Adresse, Name (optional), Rolle (Mieter / Vermieter / Hausverwaltung), Unternehmensname (optional), Stadt (optional)\n• Kontaktformular: Name (optional), E-Mail-Adresse, Betreff, Nachrichtentext\n• Server-Logs: IP-Adresse, Browsertyp, aufgerufene Seiten, Uhrzeit des Zugriffs — werden automatisch vom Hosting-Anbieter erfasst\n\nRechtsgrundlage ist Art. 6 Abs. 1 lit. a DSGVO (Einwilligung) für Warteliste-Anmeldungen sowie Art. 6 Abs. 1 lit. b DSGVO (Vertragsanbahnung) für Kontaktanfragen.',
      },
      {
        heading: '3. Cookies und Analyse (PostHog)',
        body: 'Diese Website verwendet das Analyse-Tool PostHog (EU-Cloud, Server in Frankfurt/Deutschland). PostHog erfasst anonymisierte Nutzungsdaten (aufgerufene Seiten, Klicks, Scroll-Tiefe), um die Website zu verbessern.\n\nDie Erfassung erfolgt nur nach Ihrer ausdrücklichen Einwilligung über den Cookie-Banner beim ersten Besuch. Sie können Ihre Einwilligung jederzeit widerrufen, indem Sie die Seite neu laden und im Cookie-Banner „Ablehnen" wählen, oder uns per E-Mail kontaktieren.\n\nRechtsgrundlage: Art. 6 Abs. 1 lit. a DSGVO · Anbieter: PostHog, Inc. · EU-Hosting: Frankfurt · Datenschutzerklärung PostHog',
      },
      {
        heading: '4. E-Mail-Versand (Resend)',
        body: 'Kontaktanfragen und Wartelisten-Anmeldungen werden per E-Mail an uns weitergeleitet. Hierfür nutzen wir den Dienst Resend. Ihre eingegebenen Daten werden dabei einmalig zur Zustellung der E-Mail verarbeitet und nicht dauerhaft bei Resend gespeichert.\n\nAnbieter: Resend, Inc. · Server: EU-West · Datenschutzerklärung Resend',
      },
      {
        heading: '5. Hosting (Netlify)',
        body: 'Diese Website wird über Netlify gehostet. Beim Aufruf der Website werden technische Zugriffsdaten (IP-Adresse, Browser, Zeitstempel) verarbeitet. Wir haben mit Netlify einen Auftragsverarbeitungsvertrag (AVV) abgeschlossen.\n\nAnbieter: Netlify, Inc. · Datenschutzerklärung Netlify',
      },
      {
        heading: '6. Ihre Rechte',
        body: 'Sie haben jederzeit das Recht auf:\n\n• Auskunft über Ihre gespeicherten Daten (Art. 15 DSGVO)\n• Berichtigung unrichtiger Daten (Art. 16 DSGVO)\n• Löschung Ihrer Daten (Art. 17 DSGVO)\n• Einschränkung der Verarbeitung (Art. 18 DSGVO)\n• Datenübertragbarkeit (Art. 20 DSGVO)\n• Widerspruch gegen die Verarbeitung (Art. 21 DSGVO)\n\nZur Ausübung Ihrer Rechte wenden Sie sich bitte an: kontakt@kautionskauz.com\n\nSie haben außerdem das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren. Die zuständige Behörde für Bayern ist das Bayerische Landesamt für Datenschutzaufsicht (BayLDA).',
      },
      {
        heading: '7. Datenlöschung',
        body: 'Personenbezogene Daten werden gelöscht, sobald der Zweck der Verarbeitung entfällt und keine gesetzlichen Aufbewahrungspflichten bestehen. Wartelisten-Daten werden spätestens 24 Monate nach dem geplanten Produktlaunch gelöscht oder auf Anfrage früher.',
      },
      {
        heading: '8. Datensicherheit',
        body: 'Diese Website verwendet HTTPS-Verschlüsselung (TLS). Übertragungen zwischen Ihrem Browser und unseren Servern sind verschlüsselt. Zusätzlich sind Sicherheits-Header (X-Frame-Options, Content-Security-Policy, HSTS) aktiviert.',
      },
      {
        heading: '9. Externe Links',
        body: 'Diese Website enthält Links zu externen Websites. Auf die Inhalte dieser externen Seiten haben wir keinen Einfluss und übernehmen daher keine Haftung.',
      },
      {
        heading: 'Stand',
        body: 'Mai 2026 · Bei Fragen zum Datenschutz: kontakt@kautionskauz.com',
      },
    ],
  },
  {
    slug: 'agb',
    title: 'Allgemeine Geschäftsbedingungen',
    description: 'Unsere AGB für die Nutzung von KautionsKauz',
    meta: { stand: 'Juni 2026', letzte_aktualisierung: '26. Juni 2026' },
    sections: [
      {
        heading: '§ 1 Geltungsbereich',
        body: 'Diese AGB gelten für alle Verträge zwischen KautionsKauz (in Gründung) und Nutzern der KautionsKauz-Plattform.',
      },
      {
        heading: '§ 2 Vertragsschluss',
        body: 'Der Vertrag kommt durch Registrierung und Bestätigung der E-Mail-Adresse zustande.',
      },
      {
        heading: '§ 3 Leistungen',
        body: 'KautionsKauz stellt digitale Werkzeuge zur Verwaltung von Mietkautionen zur Verfügung. Die Auswahl des konkreten Kautionsprodukts (Konto, Depot oder Bürgschaft) erfolgt durch den Nutzer.',
      },
      {
        heading: '§ 4 Pflichten des Nutzers',
        body: 'Der Nutzer ist verpflichtet, wahrheitsgemäße Angaben zu machen und die Plattform nicht missbräuchlich zu nutzen.',
      },
      {
        heading: '§ 5 Haftung',
        body: 'Die Haftung ist auf Vorsatz und grobe Fahrlässigkeit beschränkt, soweit gesetzlich zulässig.',
      },
      {
        heading: '§ 6 Kündigung',
        body: 'Der Vertrag kann von beiden Seiten mit einer Frist von 30 Tagen zum Monatsende gekündigt werden.',
      },
      {
        heading: '§ 7 Schlussbestimmungen',
        body: 'Es gilt deutsches Recht. Gerichtsstand ist München.',
      },
    ],
  },
  {
    slug: 'widerruf',
    title: 'Widerrufsbelehrung',
    description: 'Widerrufsrecht für Verbraucher',
    meta: { stand: 'Juni 2026', letzte_aktualisierung: '26. Juni 2026' },
    sections: [
      {
        heading: 'Widerrufsrecht',
        body: 'Sie können Ihre Vertragserklärung innerhalb von 14 Tagen ohne Angabe von Gründen widerrufen. Die Frist beginnt mit Vertragsschluss.',
      },
      {
        heading: 'Folgen des Widerrufs',
        body: 'Im Falle eines wirksamen Widerrufs sind die beiderseits empfangenen Leistungen zurückzugewähren.',
      },
      {
        heading: 'Adresse für den Widerruf',
        body: 'KautionsKauz (in Gründung)\nFlorian von Grundherr & Bernhard Bauer\nGeorg-Brauchle-Ring 50, 80992 München\nkontakt@kautionskauz.com',
      },
    ],
  },
] as const;