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
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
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
      source: '/industries/iot',
      destination: '/iot-software-development/',
      permanent: true,
    },
    // Old city homepages (SEO Core) → new city location pages
    { source: '/dallas', destination: '/locations/dallas', permanent: true },
    { source: '/new-york', destination: '/locations/new-york', permanent: true },
    { source: '/chicago', destination: '/locations/chicago', permanent: true },
    { source: '/houston', destination: '/locations/houston', permanent: true },
    { source: '/cleveland', destination: '/', permanent: true },
    // Old service+city pages for retired cities → city location page
    // NOTE: exclude `locations` from :service so we don't redirect the real
    // /locations/<city> pages onto themselves (infinite 308 loop).
    { source: '/:service((?!locations)[^/]+)/new-york', destination: '/locations/new-york', permanent: true },
    { source: '/:service((?!locations)[^/]+)/chicago', destination: '/locations/chicago', permanent: true },
    { source: '/:service((?!locations)[^/]+)/houston', destination: '/locations/houston', permanent: true },
    { source: '/:service((?!locations)[^/]+)/dallas', destination: '/locations/dallas', permanent: true },
    { source: '/:service((?!locations)[^/]+)/cleveland', destination: '/:service', permanent: true },
    // /custom-software-development/city → root city hub pages
    { source: '/custom-software-development/west-palm-beach', destination: '/west-palm-beach', permanent: true },
    { source: '/custom-software-development/orlando', destination: '/orlando', permanent: true },
    { source: '/custom-software-development/tampa', destination: '/tampa', permanent: true },
    { source: '/custom-software-development/raleigh', destination: '/raleigh', permanent: true },
    { source: '/custom-software-development/nashville', destination: '/nashville', permanent: true },
  ],
}

export default nextConfig
