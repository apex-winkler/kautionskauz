import type { NextConfig } from "next";

/**
 * KautionsKauz Next.js-Konfiguration
 *
 * Security-Header folgen digital-relax.de-Pattern (siehe /root/digital-relax-fixed/next.config.ts):
 * - CSP restriktiv, aber Fraunces/Inter von fonts.googleapis.com + fonts.gstatic.com erlaubt
 * - Keine externen Tracker/Analytics (DSGVO-freundlich)
 * - Convex-Pattern vorbereitet (für Phase 2, falls Auth produktiv geht)
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "img-src 'self' data: blob:",
  "font-src 'self' data: https://fonts.gstatic.com",
  "media-src 'self' blob:",
  "connect-src 'self'",
  "frame-src 'self'",
  "worker-src 'self' blob:",
  "manifest-src 'self'",
  "upgrade-insecure-requests",
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  reactStrictMode: true,
  experimental: {
    optimizePackageImports: ["react", "react-dom"],
  },
  async redirects() {
    return [
      { source: '/impressum', destination: '/legal/impressum', permanent: true },
      { source: '/datenschutz', destination: '/legal/datenschutz', permanent: true },
      { source: '/agb', destination: '/legal/agb', permanent: true },
      { source: '/widerruf', destination: '/legal/widerruf', permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: contentSecurityPolicy },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value:
              "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
          },
        ],
      },
      {
        source: "/api/:path*",
        headers: [{ key: "Cache-Control", value: "no-store, max-age=0" }],
      },
    ];
  },
};

export default nextConfig;