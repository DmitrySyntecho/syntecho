/** @type {import('next').NextConfig} */
const nextConfig = {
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
    // City page redirects — old /locations/ URLs to new /custom-software-development/[city]/
    {
      source: '/locations/custom-software-development-west-palm-beach',
      destination: '/custom-software-development/west-palm-beach/',
      permanent: true,
    },
    {
      source: '/locations/custom-software-development-orlando',
      destination: '/custom-software-development/orlando/',
      permanent: true,
    },
    {
      source: '/locations/custom-software-development-tampa',
      destination: '/custom-software-development/tampa/',
      permanent: true,
    },
    {
      source: '/locations/custom-software-development-raleigh',
      destination: '/custom-software-development/raleigh/',
      permanent: true,
    },
    {
      source: '/locations/custom-software-development-nashville',
      destination: '/custom-software-development/nashville/',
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
  ],
}

export default nextConfig
