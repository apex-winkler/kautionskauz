// styles/tokens.ts
// TypeScript-Version der Design-Tokens für Komponenten, die programmatisch darauf zugreifen
// (z. B. Hero-Gradient-Berechnung, SEO-Theme-Color, OG-Image-Background)

export const colors = {
  ink: {
    900: '#0a1714',
    800: '#10221b',
    700: '#1d3329',
    600: '#2c4a3d',
    500: '#4d6960',
    400: '#7d8c87',
  },
  paper: {
    DEFAULT: '#f4f1ea',
    2: '#ece7dc',
    3: '#e3ddce',
  },
  emerald: {
    900: '#0c3d2e',
    700: '#155d44',
    600: '#1d7a58',
    500: '#2a9d72',
    300: '#7fc7ad',
    100: '#d8efe5',
  },
  gold: '#b99457',
} as const;

export const typography = {
  fontSerif: "'Fraunces', 'Times New Roman', serif",
  fontSans: "'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
} as const;

export const spacing = {
  container: '1240px',
  containerNarrow: '880px',
  sectionPadding: '140px',
  sectionPaddingMobile: '80px',
} as const;

export const brand = {
  name: 'KautionsKauz',
  domain: 'kautionskauz.com',
  tagline: 'Deine Mietkaution. Digital, fair & transparent.',
  legalName: 'KautionsKauz GmbH',
  city: 'München',
  contactEmail: 'kontakt@kautionskauz.com',
  address: {
    street: 'Georg-Brauchle-Ring 50',
    postal: '80992',
    city: 'München',
    country: 'DE',
  },
  founders: [
    'Florian von Grundherr',
    'Bernhard Bauer',
  ],
  social: {
    linkedin: 'https://www.linkedin.com/company/kautionskauz',
  } as Record<string, string>,
} as const;