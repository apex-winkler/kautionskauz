# KautionsKauz Web App

Status-Datum: 26. Juni 2026.

Next.js 16 + React 19 + TypeScript 5 Marketing-Site und Plattform-Backend für **KautionsKauz** – die digitale Mietkaution.

## Schnellstart

```bash
# Voraussetzung: Node.js 20+
cd /home/workspace/kauzionskauz/web
npm install
npm run dev          # http://localhost:3000

# Build (Production)
npm run build
npm start            # http://localhost:3000

# Quality Gates
npm run typecheck    # TypeScript strict
npm run lint         # ESLint
npm run check        # typecheck + lint + build
```

## Architektur-Überblick

```
web/
├── app/                         # Next.js App Router Routen
│   ├── layout.tsx               # Root-Layout (Fonts, Nav, Footer, Cursor)
│   ├── page.tsx                 # Home / Landingpage
│   ├── mieter/page.tsx          # Produkt-Detailseite Mieter
│   ├── vermieter/page.tsx       # Produkt-Detailseite Vermieter
│   ├── faq/page.tsx             # FAQ-Volltextseite
│   ├── kontakt/page.tsx         # Kontakt-Formular
│   ├── auth/login/page.tsx      # Login-Formular (Phase 1: Mock)
│   ├── auth/register/page.tsx   # Register-Formular
│   ├── legal/[slug]/page.tsx    # Generator für 4 Rechtliches-Seiten
│   ├── api/                     # API-Routes (contact, newsletter, waitlist, health)
│   ├── sitemap.ts               # Auto-sitemap.xml
│   ├── robots.ts                # robots.txt
│   └── not-found.tsx            # Custom 404
│
├── components/
│   ├── layout/                  # Navbar, Footer, CustomCursor
│   ├── marketing/               # Hero, Marquee, HowItWorks, Solutions, Benefits, About, FAQ, CTABanner, PhoneMockup
│   ├── ui/                      # Button, Pill, SectionHeader, ScrollReveal
│   └── forms/                   # Field, ContactForm, RegisterForm, LoginForm, AuthForm-Styles
│
├── content/                     # Single Source of Truth für Content
│   ├── mieter/products.ts       # Drei Kautions-Produkte (Konto, Depot, Bürgschaft)
│   ├── faq/faq.ts               # FAQ-Kategorien + Items
│   └── legal/legal.ts           # Vier Rechts-Dokumente
│
├── lib/
│   ├── design-tokens.ts         # TS-Version des Design-Systems (Farben, Spacing, Brand)
│   ├── seo.ts                   # Konsistente Metadata-Builder
│   ├── utils.ts                 # Pure Utils (cn, formatEUR, slugify)
│   ├── clsx.ts                  # Mini-clsx ohne externe Abhängigkeit
│   └── validation/              # Zod-Schemas
│       ├── contact.ts
│       ├── auth.ts
│       ├── newsletter.ts
│       └── waitlist.ts
│
├── styles/
│   ├── globals.css              # Design-Tokens + Reset + Typografie
│   ├── animations.css           # Reveal, Marquee, Scroll-Pulse
│   └── cursor.css               # Awwwards-Custom-Cursor
│
├── public/                      # Statische Assets (Logos, Fonts, OG-Bilder)
│
├── next.config.ts               # Security-Header, Redirects
├── tsconfig.json
├── eslintrc.json
└── package.json
```

## Routen

| Pfad | Typ | Beschreibung |
|---|---|---|
| `/` | Page | Landingpage (Hero, Marquee, Steps, Solutions, Benefits, About, FAQ, CTA) |
| `/mieter` | Page | Produkt-Detailseite Mieter (3 Kautionsvarianten) |
| `/vermieter` | Page | Produkt-Detailseite Vermieter (6 Features, 4 Schritte) |
| `/faq` | Page | FAQ-Volltextseite (5 Kategorien) |
| `/kontakt` | Page | Kontakt-Formular + Kontakt-Box |
| `/auth/login` | Page | Login (Phase 1: Mock) |
| `/auth/register` | Page | Registrierung (Phase 1: Mock) |
| `/legal/impressum` | Page | Rechtliche Seite (statisch) |
| `/legal/datenschutz` | Page | DSGVO-konform (statisch) |
| `/legal/agb` | Page | AGB (statisch) |
| `/legal/widerruf` | Page | Widerrufsbelehrung (statisch) |
| `/api/health` | API | Healthcheck-JSON |
| `/api/contact` | API | POST: Kontakt-Formular-Submit |
| `/api/newsletter` | API | POST: Newsletter-Subscribe |
| `/api/waitlist` | API | POST: Waitlist-Eintrag |
| `/sitemap.xml` | API | Auto-generated |
| `/robots.txt` | API | Auto-generated |

## Design-System

Single Source of Truth liegt in `styles/globals.css` als CSS-Variablen. TypeScript-Mirror für Komponenten in `lib/design-tokens.ts`.

| Token | Wert | Verwendung |
|---|---|---|
| `--paper` | `#f4f1ea` | Body-Hintergrund |
| `--ink-900` | `#0a1714` | Dunkle Sections, primäre Buttons |
| `--emerald-700` | `#155d44` | Marken-Akzent, Links, Buttons |
| `--emerald-500` | `#2a9d72` | Trust-Pills, Charts |
| `--gold` | `#b99457` | Seltene Akzente (Innovation-Badge) |

### Typografie
- **Fraunces** (Serif) – Headlines, Editorial-Typo
- **Inter** (Sans) – Body, UI

### Komponenten-Style
- BEM-artig: `.btn`, `.btn__variant-primary`, `.btn__size-md`
- Komponenten-eigene `.module.css` neben `.tsx`
- Globale Utility-Klassen: `.container`, `.eyebrow`, `.reveal`

## Tech-Stack

| Layer | Tech | Version |
|---|---|---|
| Framework | Next.js | 16.2.9 |
| UI | React | 19.2.4 |
| Language | TypeScript | 5.x |
| Validation | Zod | 4.x |
| Fonts | Fraunces + Inter | next/font/google |

## Phase-1 / Phase-2 Roadmap

| Feature | Phase | Status |
|---|---|---|
| Marketing-Site (Home/Mieter/Vermieter/FAQ/Kontakt) | 1 | ✅ Live |
| Auth-UI (Login/Register) | 1 | ✅ UI fertig, Backend = Mock |
| API-Stubs (contact/newsletter/waitlist) | 1 | ✅ Live (log-to-console) |
| Echte Backend-Anbindung (Convex) | 2 | 🔜 Geplant |
| Email-Versand (Resend) | 2 | 🔜 Geplant |
| Dashboard (Mieter & Vermieter) | 2 | 🔜 Geplant |
| Kautions-Status-Tracking | 2 | 🔜 Geplant |
| ETN-Partner-Integration | 3 | 🔜 Geplant |

## Verwandte Doku

- [`/root/kautionskauz/docs/`](../docs/) – Strategie, Branding, Hosting, Claims
- [`/root/digital-relax-fixed/`](../../../root/digital-relax-fixed/) – Referenz-Architektur

## Maintainer-Hinweise

- **Inhalte ändern**: `content/*` editieren, kein TSX nötig
- **Rechtliches updaten**: `content/legal/legal.ts` editieren
- **Eine Farbe ändern**: `--emerald-700` in `styles/globals.css` einmal ändern, überall wirksam
- **Eine Sektion ergänzen**: Komponente in `components/marketing/`, Daten in `content/*`, einbinden in `app/page.tsx`
- **Eine Route hinzufügen**: `app/[name]/page.tsx` + optional `route.ts`; Link im Footer + Navbar ergänzen
- **Mock-Backend ersetzen**: In `components/forms/RegisterForm.tsx` den TODO-Block durch Convex-Mutation ersetzen