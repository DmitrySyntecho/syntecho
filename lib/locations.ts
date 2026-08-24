export interface City {
  slug: string
  name: string
  state: string
}

/**
 * Primary cities surfaced in the region switcher.
 * Every city below uses an explicit supported-service list so the switcher can
 * fall back to the city hub when a city/service combo page does not exist.
 */
export const CITIES: City[] = [
  { slug: 'chicago', name: 'Chicago', state: 'Illinois' },
  { slug: 'cleveland', name: 'Cleveland', state: 'Ohio' },
  { slug: 'dallas', name: 'Dallas', state: 'Texas' },
  { slug: 'houston', name: 'Houston', state: 'Texas' },
  { slug: 'new-york', name: 'New York', state: 'New York' },
  { slug: 'nashville', name: 'Nashville', state: 'Tennessee' },
  { slug: 'orlando', name: 'Orlando', state: 'Florida' },
  { slug: 'tampa', name: 'Tampa', state: 'Florida' },
  { slug: 'raleigh', name: 'Raleigh', state: 'North Carolina' },
  { slug: 'west-palm-beach', name: 'West Palm Beach', state: 'Florida' },
]

/**
 * Services that participate in the region-aware city switching system.
 * Slug -> display name.
 */
export const REGION_SERVICES: Record<string, string> = {
  'it-company': 'IT Company',
  'web-development': 'Web Development',
  'mobile-app-development': 'Mobile App Development',
  'ai-software-development': 'AI Software Development',
  'ai-agent-development': 'AI Agent Development',
  'ai-automation': 'AI Automation',
  'ai-integration': 'AI Integration',
  'erp-software-development': 'ERP Software Development',
  'it-consulting': 'IT Consulting',
  'it-outsourcing': 'IT Outsourcing',
  'it-support': 'IT Support',
  'it-security-services': 'IT Security Services',
  'cloud-migration': 'Cloud Migration',
  'data-analytics': 'Data Analytics',
  'data-analytics-consulting': 'Data Analytics Consulting',
  'software-consulting': 'Software Consulting',
  'enterprise-software-development': 'Enterprise Software Development',
  'saas-development': 'SaaS Development',
  'healthcare-software-development': 'Healthcare Software Development',
  'fintech-software-development': 'Fintech Software Development',
  'logistics-software-development': 'Logistics Software Development',
  'offshore-software-development': 'Offshore Software Development',
  'ecommerce-software-development': 'Ecommerce Software Development',
  'education-software-development': 'Education Software Development',
  'embedded-software-development': 'Embedded Software Development',
  'energy-software-development': 'Energy Software Development',
  'insurance-software-development': 'Insurance Software Development',
  'real-estate-software-development': 'Real Estate Software Development',
  'edtech-software-development': 'EdTech Software Development',
  'telemedicine-software-development': 'Telemedicine Software Development',
  'travel-software-development': 'Travel Software Development',
  'accounting-software-development': 'Accounting Software Development',
  'netsuite-development': 'NetSuite Development',
  'odoo-development': 'Odoo Development',
  'odoo-integration': 'Odoo Integration',
}

const CITY_SERVICE_OVERRIDES: Partial<Record<string, string[]>> = {
  chicago: [
    'it-company',
    'web-development',
    'mobile-app-development',
    'ai-software-development',
    'ai-agent-development',
    'ai-automation',
    'ai-integration',
    'erp-software-development',
    'it-outsourcing',
    'it-support',
    'it-security-services',
    'cloud-migration',
    'data-analytics',
    'data-analytics-consulting',
    'software-consulting',
    'accounting-software-development',
    'ecommerce-software-development',
    'education-software-development',
    'embedded-software-development',
    'energy-software-development',
    'insurance-software-development',
    'real-estate-software-development',
    'telemedicine-software-development',
    'it-consulting',
    'enterprise-software-development',
    'saas-development',
    'healthcare-software-development',
    'fintech-software-development',
    'logistics-software-development',
    'offshore-software-development',
    'travel-software-development',
    'netsuite-development',
    'odoo-integration',
  ],
  cleveland: [
    'it-company',
    'web-development',
    'mobile-app-development',
    'ai-software-development',
    'ai-agent-development',
    'ai-automation',
    'ai-integration',
    'erp-software-development',
    'it-outsourcing',
    'it-support',
    'it-security-services',
    'cloud-migration',
    'data-analytics',
    'data-analytics-consulting',
    'software-consulting',
    'accounting-software-development',
    'ecommerce-software-development',
    'education-software-development',
    'embedded-software-development',
    'energy-software-development',
    'insurance-software-development',
    'real-estate-software-development',
    'telemedicine-software-development',
    'it-consulting',
    'enterprise-software-development',
    'saas-development',
    'healthcare-software-development',
    'fintech-software-development',
    'logistics-software-development',
    'offshore-software-development',
    'travel-software-development',
    'netsuite-development',
    'odoo-integration',
  ],
  dallas: [
    'it-company',
    'web-development',
    'mobile-app-development',
    'ai-software-development',
    'ai-agent-development',
    'ai-automation',
    'ai-integration',
    'erp-software-development',
    'it-outsourcing',
    'it-security-services',
    'it-support',
    'cloud-migration',
    'data-analytics',
    'data-analytics-consulting',
    'software-consulting',
    'accounting-software-development',
    'ecommerce-software-development',
    'education-software-development',
    'embedded-software-development',
    'energy-software-development',
    'insurance-software-development',
    'real-estate-software-development',
    'telemedicine-software-development',
    'it-consulting',
    'enterprise-software-development',
    'saas-development',
    'healthcare-software-development',
    'fintech-software-development',
    'logistics-software-development',
    'offshore-software-development',
    'travel-software-development',
    'netsuite-development',
    'odoo-integration',
  ],
  houston: [
    'it-company',
    'web-development',
    'mobile-app-development',
    'ai-software-development',
    'ai-agent-development',
    'ai-automation',
    'ai-integration',
    'erp-software-development',
    'it-outsourcing',
    'it-support',
    'it-security-services',
    'cloud-migration',
    'data-analytics',
    'data-analytics-consulting',
    'software-consulting',
    'accounting-software-development',
    'ecommerce-software-development',
    'education-software-development',
    'embedded-software-development',
    'energy-software-development',
    'insurance-software-development',
    'real-estate-software-development',
    'telemedicine-software-development',
    'it-consulting',
    'enterprise-software-development',
    'saas-development',
    'healthcare-software-development',
    'fintech-software-development',
    'logistics-software-development',
    'offshore-software-development',
    'travel-software-development',
    'netsuite-development',
    'odoo-integration',
  ],
  nashville: [
    'web-development',
    'mobile-app-development',
    'ai-software-development',
    'ai-automation',
    'erp-software-development',
    'it-consulting',
    'it-outsourcing',
    'it-support',
    'it-security-services',
    'cloud-migration',
    'data-analytics',
    'data-analytics-consulting',
    'software-consulting',
    'enterprise-software-development',
    'healthcare-software-development',
    'fintech-software-development',
    'logistics-software-development',
    'ecommerce-software-development',
    'real-estate-software-development',
    'edtech-software-development',
    'telemedicine-software-development',
    'travel-software-development',
    'netsuite-development',
    'odoo-development',
    'odoo-integration',
  ],
  'new-york': [
    'it-company',
    'web-development',
    'mobile-app-development',
    'ai-software-development',
    'ai-agent-development',
    'ai-integration',
    'erp-software-development',
    'it-outsourcing',
    'it-security-services',
    'cloud-migration',
    'data-analytics',
    'data-analytics-consulting',
    'software-consulting',
    'accounting-software-development',
    'ecommerce-software-development',
    'education-software-development',
    'embedded-software-development',
    'energy-software-development',
    'insurance-software-development',
    'real-estate-software-development',
    'telemedicine-software-development',
    'it-consulting',
    'enterprise-software-development',
    'saas-development',
    'healthcare-software-development',
    'fintech-software-development',
    'logistics-software-development',
    'offshore-software-development',
    'travel-software-development',
    'netsuite-development',
    'odoo-integration',
  ],
  orlando: [
    'web-development',
    'mobile-app-development',
    'ai-software-development',
    'erp-software-development',
    'it-consulting',
    'it-outsourcing',
    'it-security-services',
    'cloud-migration',
    'data-analytics',
    'data-analytics-consulting',
    'software-consulting',
    'enterprise-software-development',
    'healthcare-software-development',
    'fintech-software-development',
    'logistics-software-development',
    'ecommerce-software-development',
    'real-estate-software-development',
    'edtech-software-development',
    'telemedicine-software-development',
    'travel-software-development',
    'netsuite-development',
    'odoo-development',
    'odoo-integration',
  ],
  raleigh: [
    'web-development',
    'mobile-app-development',
    'ai-software-development',
    'erp-software-development',
    'it-consulting',
    'it-outsourcing',
    'it-security-services',
    'cloud-migration',
    'data-analytics',
    'data-analytics-consulting',
    'software-consulting',
    'enterprise-software-development',
    'healthcare-software-development',
    'fintech-software-development',
    'logistics-software-development',
    'ecommerce-software-development',
    'real-estate-software-development',
    'edtech-software-development',
    'telemedicine-software-development',
    'travel-software-development',
    'netsuite-development',
    'odoo-development',
    'odoo-integration',
  ],
  tampa: [
    'web-development',
    'mobile-app-development',
    'ai-software-development',
    'erp-software-development',
    'it-consulting',
    'it-outsourcing',
    'it-security-services',
    'cloud-migration',
    'data-analytics',
    'data-analytics-consulting',
    'software-consulting',
    'enterprise-software-development',
    'healthcare-software-development',
    'fintech-software-development',
    'logistics-software-development',
    'ecommerce-software-development',
    'real-estate-software-development',
    'edtech-software-development',
    'telemedicine-software-development',
    'travel-software-development',
    'netsuite-development',
    'odoo-development',
    'odoo-integration',
  ],
  'west-palm-beach': [
    'web-development',
    'mobile-app-development',
    'ai-software-development',
    'erp-software-development',
    'it-consulting',
    'it-outsourcing',
    'it-security-services',
    'cloud-migration',
    'data-analytics',
    'data-analytics-consulting',
    'software-consulting',
    'enterprise-software-development',
    'healthcare-software-development',
    'fintech-software-development',
    'logistics-software-development',
    'ecommerce-software-development',
    'real-estate-software-development',
    'edtech-software-development',
    'telemedicine-software-development',
    'travel-software-development',
    'netsuite-development',
    'odoo-development',
    'odoo-integration',
  ],
}

// Acronyms / brand words that should not be naively title-cased.
const ACRONYMS: Record<string, string> = {
  ai: 'AI', it: 'IT', hr: 'HR', erp: 'ERP', crm: 'CRM', api: 'API',
  saas: 'SaaS', iot: 'IoT', ehr: 'EHR', ux: 'UX', ui: 'UI',
  netsuite: 'NetSuite', odoo: 'Odoo', edtech: 'EdTech', sap: 'SAP',
}

/** Turn a URL slug into a human label, e.g. "ai-software-development" -> "AI Software Development". */
export function slugToLabel(slug: string): string {
  if (REGION_SERVICES[slug]) return REGION_SERVICES[slug]
  return slug
    .split('-')
    .map((w) => ACRONYMS[w] ?? w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')
}

/** Detect the active city anywhere in the pathname (e.g. /nashville or /web-development/nashville). */
export function findCity(pathname: string): City | null {
  const segs = pathname.split('/').filter(Boolean)
  for (const seg of segs) {
    const c = CITIES.find((x) => x.slug === seg)
    if (c) return c
  }
  return null
}

export function isRegionService(slug: string): boolean {
  return Object.prototype.hasOwnProperty.call(REGION_SERVICES, slug)
}

/** First path segment if it is a known region service, else null. */
export function findService(pathname: string): string | null {
  const first = pathname.split('/').filter(Boolean)[0]
  return first && isRegionService(first) ? first : null
}

export function cityServiceHref(serviceSlug: string, citySlug: string): string {
  return `/${serviceSlug}/${citySlug}`
}

export function citySupportsService(city: City, serviceSlug: string): boolean {
  const override = CITY_SERVICE_OVERRIDES[city.slug]
  if (override) return override.includes(serviceSlug)
  return isRegionService(serviceSlug)
}

/** Rewrite a service link to carry the active city when a combo exists. */
export function regionAwareHref(href: string, city: City | null): string {
  if (!city) return href
  const slug = href.replace(/^\//, '').replace(/\/$/, '')
  return citySupportsService(city, slug) ? cityServiceHref(slug, city.slug) : href
}

/**
 * Where the region switcher should go when the user picks `city`, preserving the
 * current page. `city = null` means "All locations".
 */
export function switchCityHref(pathname: string, city: City | null): string {
  const service = findService(pathname)
  if (!city) {
    return service ? `/${service}` : '/locations'
  }
  if (service) return citySupportsService(city, service) ? cityServiceHref(service, city.slug) : `/${city.slug}`
  return `/${city.slug}`
}
