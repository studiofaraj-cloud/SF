import './src/env';
import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./i18n.ts');

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  // Tell Turbopack to use this directory as the workspace root,
  // not c:\Users\Utente where a stray package-lock.json was detected.
  turbopack: {
    root: process.cwd(),
  },
  // Enable compression
  compress: true,
  // Tree-shake commonly-used heavy libs at the import level so Next emits
  // fewer, smaller chunks instead of one chunk per library entry. Cuts the
  // number of JS files loaded on the homepage.
  experimental: {
    // Keep CSS in an external, cacheable stylesheet. inlineCss was tried to avoid
    // the render-blocking request, but Next also serialises the inlined CSS into
    // the RSC payload, so every page shipped the stylesheet twice (+64 KB gzip of
    // HTML on the homepage). With the font-preload fix in place, Lighthouse
    // measured FCP/LCP as equal or better with the external stylesheet.
    inlineCss: false,
    optimizePackageImports: [
      'lucide-react',
      'date-fns',
      '@radix-ui/react-checkbox',
      '@radix-ui/react-dialog',
      '@radix-ui/react-dropdown-menu',
      '@radix-ui/react-label',
      '@radix-ui/react-progress',
      '@radix-ui/react-select',
      '@radix-ui/react-separator',
      '@radix-ui/react-slot',
      '@radix-ui/react-switch',
      '@radix-ui/react-toast',
      '@radix-ui/react-tooltip',
    ],
  },
  // Merge small webpack chunks. Default Next splitChunks creates a chunk per
  // dynamic import boundary, which inflates request count on routes with many
  // lazy components (homepage). Coalesce anything small into the shared bundle.
  webpack: (config, { isServer }) => {
    if (!isServer && config.optimization?.splitChunks) {
      config.optimization.splitChunks = {
        ...config.optimization.splitChunks,
        minSize: 50000, // raise threshold so tiny chunks merge into shared bundle
        maxAsyncRequests: 12,
        maxInitialRequests: 12,
      };
    }
    return config;
  },
  images: {
    // Must be explicit: the Firebase App Hosting adapter forces
    // `unoptimized: true` at build time unless this is set to false.
    unoptimized: false,
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 2592000, // 30 days — uploads get unique URLs, so optimised variants never go stale
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'firebasestorage.googleapis.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'storage.googleapis.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '*.firebasestorage.app',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'studiofarajnext.firebasestorage.app',
        port: '',
        pathname: '/**',
      },
      // Google reviewer profile photos (Google Places API)
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
  // Enforce trailing slash for consistent canonical URLs
  trailingSlash: false,
  // Generate ETags for better caching
  generateEtags: true,
  // Powered-by header removed for security
  poweredByHeader: false,
  // Security + cache headers
  // The privacy and cookie policies used to share /legal: old links (and any
  // stored in external services' settings) land on the privacy policy.
  // All permanent (308): search engines move the old URL's signals over.
  async redirects() {
    const MINICAR = '/it/projects/sito-web-e-gestionale-per-concessionaria-auto-usate-minicar-di-ali-ibrahim';
    return [
      { source: '/:locale(it|en)/legal', destination: '/:locale/privacy', permanent: true },
      { source: '/legal', destination: '/it/privacy', permanent: true },
      // A case study whose slug changed: Google still had the old URL (404).
      { source: '/:locale(it|en)/projects/concessionaria-minicar-di-ali-ibrahim', destination: MINICAR, permanent: true },
      { source: '/projects/concessionaria-minicar-di-ali-ibrahim', destination: MINICAR, permanent: true },
      // A post that competed with the service page for "sviluppo siti web
      // Padova": its useful content moved there (the post is unpublished).
      { source: '/:locale(it|en)/blog/sviluppo-sito-web-padova-studio-faraj', destination: '/it/servizi/sviluppo-web', permanent: true },
      // Its successor (published 2026-04) did the same: 20 impressions and no
      // clicks in three months while the service page sat lower for the same
      // searches. Unpublish it in the admin too, so it leaves the sitemap.
      { source: '/:locale(it|en)/blog/sviluppo-siti-web-padova-studio-faraj', destination: '/it/servizi/sviluppo-web', permanent: true },
      // Company pages were discontinued on 2026-12-01 (none were published):
      // the offer page leads to the website service, the client-area screens
      // to the client area, and the old /c/{slug} route to the homepage.
      { source: '/:locale(it|en)/pagine-aziendali', destination: '/:locale/servizi/sviluppo-web', permanent: true },
      { source: '/pagine-aziendali', destination: '/it/servizi/sviluppo-web', permanent: true },
      { source: '/:locale(it|en)/hub/company-profile/:path*', destination: '/:locale/hub', permanent: true },
      { source: '/c/:slug*', destination: '/it', permanent: true },
      // Posts and case studies exist in Italian only. The /en URLs used to
      // serve the Italian text as an English page; they now lead to the one
      // real page. Drop these rules for a slug once it has a translation.
      { source: '/en/blog/:slug', destination: '/it/blog/:slug', permanent: true },
      { source: '/en/projects/:slug', destination: '/it/projects/:slug', permanent: true },
    ];
  },
  // Addresses that look like files (/foo.xml, /old/file.pdf) skip the
  // middleware, so nothing gives them a locale: Next matched "foo.xml" as the
  // [locale] segment, the locale layout called notFound() and, with no layout
  // above it to draw a 404, production answered 500. `afterFiles` runs after
  // real files and static routes (robots.txt, sitemaps, /public) have had their
  // turn, so only unknown addresses reach the Italian catch-all and its 404.
  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [
        { source: '/:file([^/]*\\.[^/]*)', destination: '/it/not-found' },
        { source: '/:first((?!(?:it|en|admin|api|_next)(?:/|$))[^/]+)/:rest*', destination: '/it/not-found' },
      ],
      fallback: [],
    };
  },
  async headers() {
    const securityHeaders = [
      {
        key: 'X-DNS-Prefetch-Control',
        value: 'on',
      },
      {
        key: 'Strict-Transport-Security',
        value: 'max-age=63072000; includeSubDomains; preload',
      },
      {
        key: 'X-Content-Type-Options',
        value: 'nosniff',
      },
      {
        key: 'X-Frame-Options',
        value: 'SAMEORIGIN',
      },
      {
        key: 'X-XSS-Protection',
        value: '1; mode=block',
      },
      {
        key: 'Referrer-Policy',
        value: 'strict-origin-when-cross-origin',
      },
      {
        key: 'Permissions-Policy',
        value: 'camera=(), microphone=(), geolocation=(self), interest-cohort=()',
      },
    ];
    return [
      {
        // Apply security headers to all routes
        source: '/(.*)',
        headers: securityHeaders,
      },
      {
        source: '/assets/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      // No custom Cache-Control for /_next/static: Next already marks the hashed
      // files immutable, and a custom header here also applied to 404s, so a script
      // requested mid-deploy was cached as "not found" for a year (CDN + browser),
      // which broke the admin dashboard after deploys.
      {
        // Cache fonts aggressively
        source: '/fonts/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
};

export default withNextIntl(nextConfig);
