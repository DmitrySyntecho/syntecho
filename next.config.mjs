/** @type {import('next').NextConfig} */
const nextConfig = {
  // Pin the workspace root to this project so Next doesn't pick up an
  // unrelated lockfile higher up the tree (e.g. ~/package-lock.json).
  turbopack: {
    root: import.meta.dirname,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    // Optimization is handled by @netlify/plugin-nextjs (Netlify Image CDN).
    // Serve modern formats and a sensible breakpoint set for responsive srcsets.
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  redirects: async () => [
    // /sitemap → /sitemap-page (HTML sitemap)
    { source: '/sitemap', destination: '/sitemap-page', permanent: false },
    // Service page redirects for consistency
    {
      source: '/services/custom-software-development',
      destination: '/custom-software-development/',
      permanent: true,
    },
    {
      source: '/services/web-development',
      destination: '/web-development/',
      permanent: true,
    },
    {
      source: '/services/mobile-development',
      destination: '/mobile-app-development/',
      permanent: true,
    },
    {
      source: '/services/ai-software',
      destination: '/ai-software-development/',
      permanent: true,
    },
    {
      source: '/services/it-services',
      destination: '/it-services/',
      permanent: true,
    },
    {
      source: '/services/it-consulting',
      destination: '/it-consulting/',
      permanent: true,
    },
    // Alternative URL formats
    {
      source: '/services/saas',
      destination: '/saas-development/',
      permanent: true,
    },
    {
      source: '/services/enterprise',
      destination: '/enterprise-software-development/',
      permanent: true,
    },
    {
      source: '/services/erp',
      destination: '/erp-software-development/',
      permanent: true,
    },
    {
      source: '/services/data-analytics',
      destination: '/data-analytics/',
      permanent: true,
    },
    {
      source: '/services/cloud-migration',
      destination: '/cloud-migration/',
      permanent: true,
    },
    {
      source: '/services/offshore',
      destination: '/offshore-software-development/',
      permanent: true,
    },
    // Indexed legacy URLs — 301 to canonical equivalents
    {
      source: '/services/support-scale',
      destination: '/services/ai-automation-services',
      permanent: true,
    },
    // Industry redirects
    {
      source: '/industries/healthcare',
      destination: '/healthcare-software-development/',
      permanent: true,
    },
    {
      source: '/industries/fintech',
      destination: '/fintech-software-development/',
      permanent: true,
    },
    {
      source: '/industries/logistics',
      destination: '/logistics-software-development/',
      permanent: true,
    },
    {
      source: '/industries/real-estate',
      destination: '/real-estate-software-development/',
      permanent: true,
    },
    {
      source: '/industries/insurance',
      destination: '/insurance-software-development/',
      permanent: true,
    },
    {
      // iot-software-development is retired (see netlify.toml) → send to home.
      source: '/industries/iot',
      destination: '/',
      permanent: true,
    },
    // Old city homepages (SEO Core) → active location pages
    { source: '/dallas', destination: '/locations/dallas', permanent: true },
    { source: '/houston', destination: '/locations/houston', permanent: true },
    { source: '/cleveland', destination: '/', permanent: true },
    // Old service+city pages for retired cities → city page
    // NOTE: exclude `locations` from :service so we don't redirect the real
    // /locations/<city> pages onto themselves (infinite 308 loop).
    { source: '/:service((?!locations)[^/]+)/houston', destination: '/locations/houston', permanent: true },
    { source: '/:service((?!locations)[^/]+)/dallas', destination: '/locations/dallas', permanent: true },
    { source: '/:service((?!locations)[^/]+)/cleveland', destination: '/:service', permanent: true },
    // Only Chicago and New York have dedicated SaaS city pages.
    {
      source: '/saas-development/:city((?!new-york$|chicago$)[^/]+)',
      destination: '/saas-development',
      permanent: false,
    },
    {
      source: '/integrations/:integration((?!odoo-integration-services$)[^/]+)',
      destination: '/saas-development',
      permanent: false,
    },
    {
      source: '/services/erp-software-development',
      destination: '/solutions/erp-system-implementation',
      permanent: false,
    },
    {
      source: '/services/automation-integrations',
      destination: '/solutions/ai-business-automation-system',
      permanent: false,
    },
    // NOTE: /custom-software-development/{primary-city} → /{city} and all other
    // page-retirement 301s now live in netlify.toml (literal 301 at the edge).
  ],
};

export default nextConfig;
