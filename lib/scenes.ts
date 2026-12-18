/**
 * Higgsfield scene picture (public/images/scenes/<name>.webp) for any page,
 * picked from the first path segment. City pages (/web-development/dallas)
 * use their service's scene; bare city hubs use the map.
 */
const BY_SEGMENT: Record<string, string> = {
  'web-development': 'web',
  'mobile-app-development': 'mobile',
  'ai-software-development': 'ai',
  'ai-automation': 'ai-automation',
  'ai-agent-development': 'ai-agent',
  'ai-integration': 'ai-integration',
  'ai-consulting': 'ai-consulting',
  'nearshore-ai-development': 'nearshore',
  'cloud-migration': 'cloud',
  'data-analytics': 'data',
  'data-analytics-consulting': 'data',
  'custom-software-development': 'custom-software',
  'custom-crm-development': 'custom-crm',
  'saas-development': 'saas',
  'saas-brand-identity': 'saas-brand',
  'enterprise-software-development': 'enterprise',
  'erp-software-development': 'erp',
  erp: 'erp-implementation',
  'odoo-development': 'odoo',
  'odoo-integration': 'odoo',
  'netsuite-development': 'netsuite',
  'it-services': 'it-services',
  'it-consulting': 'consulting',
  'it-outsourcing': 'outsourcing',
  'it-support': 'it-support',
  'it-security': 'it-security',
  'it-security-services': 'it-security',
  security: 'security',
  'it-company': 'it-company',
  'offshore-software-development': 'offshore',
  'dedicated-development-team': 'dedicated-team',
  'staff-augmentation': 'staff-augmentation',
  'software-consulting': 'software-consulting',
  'software-product-development': 'product-development',
  'embedded-software-development': 'embedded',
  'iot-software-development': 'iot',
  'hr-management-software': 'hr',
  'inventory-management-software': 'inventory',
  'healthcare-software-development': 'healthcare',
  'ehr-software-development': 'ehr',
  'telemedicine-software-development': 'telemedicine',
  'fintech-software-development': 'fintech',
  'accounting-software-development': 'accounting',
  'logistics-software-development': 'logistics',
  'energy-software-development': 'energy',
  'ecommerce-software-development': 'ecommerce',
  'real-estate-software-development': 'realestate',
  'insurance-software-development': 'insurance',
  'education-software-development': 'education',
  'edtech-software-development': 'education',
  'automotive-software-development': 'automotive',
  'travel-software-development': 'travel',
  'for-consulting-firms': 'consulting-firms',
  'how-we-work': 'how-we-work',
  locations: 'locations',
  integrations: 'integrations',
  platforms: 'platforms',
  services: 'services',
  solutions: 'solutions',
  industries: 'industries',
  assessment: 'assessment',
  qualify: 'assessment',
  tools: 'tools',
  comparisons: 'compare',
  work: 'cases',
  resources: 'blog',
  about: 'about',
  team: 'team',
  careers: 'careers',
  contact: 'contact',
  'privacy-policy': 'legal',
  'terms-of-service': 'legal',
  'sitemap-page': 'services',
}

const SOLUTIONS: Record<string, string> = {
  'sales-automation-system': 'sales',
  'operations-management-system': 'operations',
  'business-intelligence-dashboard': 'bi',
  'ai-business-automation-system': 'ai-automation',
  'client-portal-system': 'portal',
  'erp-system-implementation': 'erp-implementation',
}

const CITY_HUBS = new Set([
  'nashville', 'orlando', 'raleigh', 'tampa', 'west-palm-beach',
  'chicago', 'cleveland', 'dallas', 'houston', 'new-york',
])

export function sceneForPath(pathname: string): string {
  const parts = pathname.split('/').filter(Boolean)
  const first = parts[0] ?? ''
  if (first === 'solutions' && parts[1] && SOLUTIONS[parts[1]]) return SOLUTIONS[parts[1]]
  if (first.startsWith('odoo-integration')) return 'odoo'
  if (BY_SEGMENT[first]) return BY_SEGMENT[first]
  if (CITY_HUBS.has(first)) return 'locations'
  return 'services'
}

export function sceneSrc(name: string) {
  return `/images/scenes/${name}.webp`
}
