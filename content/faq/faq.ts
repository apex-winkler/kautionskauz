// content/faq/faq.ts
// Single Source of Truth für FAQ-Einträge. Verwendet auf /faq und im Marketing-FAQ.

export interface FAQCategory {
  id: string;
  title: string;
  faqs: ReadonlyArray<{ q: string; a: string }>;
}

export const FAQ_DATA: ReadonlyArray<FAQCategory> = [
  {
    id: 'produkt',
    title: 'Produkt & Varianten',
    faqs: [
      {
        q: 'Was ist das KautionsKauzdepot genau?',
        a: 'Das KautionsKauzdepot ist eine innovative Form der Mietkaution. Dein Kautionsbetrag wird in nachhaltige ETFs investiert. Dein Vermieter erhält gleichzeitig eine Bürgschaft über die volle Kautionssumme – er ist also jederzeit abgesichert, du profitierst von der Rendite.',
      },
      {
        q: 'Welche Varianten gibt es?',
        a: 'Drei: das klassische Kautionskonto (treuhänderisch verwahrt), das KautionsKauzdepot (ETF + Bürgschaft) und die Kautionsbürgschaft (Versicherungsbürgschaft ohne eigene Einlage).',
      },
      {
        q: 'Was unterscheidet das Depot vom klassischen Konto?',
        a: 'Beim klassischen Konto wird die Kaution unverzinst treuhänderisch verwahrt. Im Depot wird sie in ETFs investiert – du hast die Chance auf Rendite, der Vermieter die Sicherheit einer Bürgschaft.',
      },
    ],
  },
  {
    id: 'risiko',
    title: 'Risiken & Sicherheit',
    faqs: [
      {
        q: 'Wer haftet, wenn mein Depot an Wert verliert?',
        a: 'Dein Vermieter ist durch die Bürgschaft jederzeit abgesichert. Bei negativer Wertentwicklung greift die Bürgschaft und stellt die volle Kautionssumme sicher.',
      },
      {
        q: 'Ist die digitale Kaution rechtlich sicher?',
        a: 'Ja. Unsere Lösungen sind vollständig konform mit § 551 BGB und werden von einer deutschen Versicherung verbürgt.',
      },
      {
        q: 'Welche ETFs werden verwendet?',
        a: 'Ausschließlich ESG-konforme ETFs mit breiter Streuung. Die genaue Auswahl kannst du vor Vertragsschluss einsehen.',
      },
    ],
  },
  {
    id: 'prozess',
    title: 'Prozess & Geschwindigkeit',
    faqs: [
      {
        q: 'Wie schnell ist meine Kaution aktiv?',
        a: 'Nach erfolgreicher Registrierung und Identitätsprüfung (KYC) ist die Kaution in weniger als 24 Stunden aktiv.',
      },
      {
        q: 'Kann ich bestehende Mietverhältnisse importieren?',
        a: 'Ja, bestehende Mietverhältnisse können problemlos importiert und zentral verwaltet werden.',
      },
      {
        q: 'Was passiert bei Auszug?',
        a: 'Bei Auszug wird die Bürgschaft hinfällig und dein Depot wird zu deinem freien Vermögen – du kannst es weiterführen oder auszahlen lassen.',
      },
    ],
  },
  {
    id: 'kosten',
    title: 'Kosten & Gebühren',
    faqs: [
      {
        q: 'Was kostet die Nutzung?',
        a: 'Die Nutzung von KautionsKauz ist für Mieter und Vermieter kostenlos. Eventuelle Depot-Gebühren sind transparent ausgewiesen.',
      },
      {
        q: 'Gibt es versteckte Kosten?',
        a: 'Nein. Wir verdienen an einem kleinen Anteil der ETF-Verwaltungskosten, die im Ausgabeaufschlag der Fonds bereits enthalten sind. Keine Provisionen, keine Kick-backs.',
      },
    ],
  },
  {
    id: 'sicherheit',
    title: 'Datenschutz & Sicherheit',
    faqs: [
      {
        q: 'Wo werden meine Daten gespeichert?',
        a: 'In Frankfurt am Main, in ISO-27001-zertifizierten Rechenzentren. DSGVO-konform, ohne Datenweitergabe an Dritte zu Werbezwecken.',
      },
      {
        q: 'Wer hat Zugriff auf mein Depot?',
        a: 'Nur du und – soweit für die Bürgschaft erforderlich – der Versicherer. Vermieter sehen ausschließlich die Bürgschaftsurkunde, nicht dein Depot.',
      },
    ],
  },
] as const;