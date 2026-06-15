export interface City {
  slug: string
  name: string
  state: string
}

/** The 5 primary cities that have full /{service}/{city} combo pages + a /{city} hub. */
export const CITIES: City[] = [
  { slug: 'nashville', name: 'Nashville', state: 'Tennessee' },
  { slug: 'orlando', name: 'Orlando', state: 'Florida' },
  { slug: 'tampa', name: 'Tampa', state: 'Florida' },
  { slug: 'raleigh', name: 'Raleigh', state: 'North Carolina' },
  { slug: 'west-palm-beach', name: 'West Palm Beach', state: 'Florida' },
]

/**
 * Services that have valid /{service}/{city} combo pages for all 5 cities,
 * AFTER retirements (excludes the 8 retired services, custom-software-development,
 * and the about/contact/work/careers/resources sections). slug -> display name.
 */
export const REGION_SERVICES: Record<string, string> = {
  'web-development': 'Web Development',
  'mobile-app-development': 'Mobile App Development',
  'ai-software-development': 'AI Software Development',
  'erp-software-development': 'ERP Software Development',
  'it-consulting': 'IT Consulting',
  'it-outsourcing': 'IT Outsourcing',
  'it-security-services': 'IT Security Services',
  'cloud-migration': 'Cloud Migration',
  'data-analytics': 'Data Analytics',
  'data-analytics-consulting': 'Data Analytics Consulting',
  'software-consulting': 'Software Consulting',
  'enterprise-software-development': 'Enterprise Software Development',
  'healthcare-software-development': 'Healthcare Software Development',
  'fintech-software-development': 'Fintech Software Development',
  'logistics-software-development': 'Logistics Software Development',
  'ecommerce-software-development': 'Ecommerce Software Development',
  'real-estate-software-development': 'Real Estate Software Development',
  'edtech-software-development': 'EdTech Software Development',
  'telemedicine-software-development': 'Telemedicine Software Development',
  'travel-software-development': 'Travel Software Development',
  'netsuite-development': 'NetSuite Development',
  'odoo-development': 'Odoo Development',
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

/** Rewrite a service link to carry the active city when a combo exists. */
export function regionAwareHref(href: string, city: City | null): string {
  if (!city) return href
  const slug = href.replace(/^\//, '').replace(/\/$/, '')
  return isRegionService(slug) ? cityServiceHref(slug, city.slug) : href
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
  if (service) return cityServiceHref(service, city.slug)
  return `/${city.slug}`
}
