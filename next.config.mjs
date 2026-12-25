// Security headers sent with every page. nginx (CloudPanel) already adds
// X-Frame-Options, X-Content-Type-Options and Referrer-Policy, so they are not
// repeated here. The only third party the pages load is Google Analytics, and
// only after the visitor accepts cookies.
const isDev = process.env.NODE_ENV !== 'production';
const csp = [
  "default-src 'self'",
  // Next.js adds small inline scripts to hydrate the page; dev mode also needs eval.
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''} https://www.googletagmanager.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://*.google-analytics.com https://*.googletagmanager.com",
  "font-src 'self' data:",
  `connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com${isDev ? ' ws:' : ''}`,
  "frame-src 'none'",
  "frame-ancestors 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "manifest-src 'self'",
  "worker-src 'self' blob:",
  ...(isDev ? [] : ['upgrade-insecure-requests']),
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: csp },
  // HTTPS only for two years. Subdomains are left out so mail or other
  // services on subdomains are never locked out by a missing certificate.
  { key: 'Strict-Transport-Security', value: 'max-age=63072000' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,

  // 90 keeps the large photograph at the top of the home page crisp.
  images: { qualities: [75, 90] },

  // Files in /public have no content hash, so Next.js sends max-age=0 for them.
  // Give them sensible browser caching; stale-while-revalidate lets a visitor
  // see the cached copy instantly while a fresh one is fetched in the background.
  async headers() {
    const day = 86400;
    const cache = (maxAge, swr) => [
      { key: 'Cache-Control', value: `public, max-age=${maxAge}, stale-while-revalidate=${swr}` },
    ];
    return [
      { source: '/:path*',           headers: securityHeaders },
      // Photos, illustrations and blog covers (regenerated rarely).
      { source: '/assets/:path*',    headers: cache(30 * day, 7 * day) },
      // Logo and social image (may be updated, so a shorter window).
      { source: '/brand/:path*',     headers: cache(7 * day, 30 * day) },
      // Company brochure PDF.
      { source: '/downloads/:path*', headers: cache(1 * day, 7 * day) },
    ];
  },

  async redirects() {
    return [
      // Old generic slugs → new SEO-friendly slugs (permanent 301)
      { source: '/business-consulting',        destination: '/website-development',       permanent: true },
      { source: '/boost-productivity',         destination: '/app-development',           permanent: true },
      { source: '/data-analysis',              destination: '/dashboard-development',     permanent: true },
      { source: '/financial-growth-consulting',destination: '/custom-software-development',permanent: true },
      { source: '/creative-brand-strategy',    destination: '/branding-design',           permanent: true },
      { source: '/digital-marketing-solutions',destination: '/digital-marketing-seo',     permanent: true },
      // The portfolio page is retired; send old links to the services overview.
      { source: '/projects',                   destination: '/services',                  permanent: true },
    ];
  },
};

export default nextConfig;
