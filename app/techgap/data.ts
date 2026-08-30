/* ── Gap Scanner — data model & option lists (Copy v2 FINAL) ────────────────
   The questionnaire is a lead + questionnaire + honest async handoff. Every
   answer PATCHes immediately in a real backend; here we persist to localStorage
   and POST the assembled payload at the end. */

import { getCtmEmbedUrl, getCtmVisitorSid } from '@/lib/ctm-client'

/** Browser IANA timezone, empty when unavailable. */
function resolveTimezone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || ''
  } catch {
    return ''
  }
}

export type Answers = {
  // Screen 1 — Website (required)
  hasWebsite: boolean
  website: string
  businessName: string
  city: string
  // Screen 2 — Contacts (required)
  name: string
  phone: string
  email: string
  // Screen 3 — Industry (required, no skip)
  industry: string
  // Screen 4 — Team size
  teamSize: string
  // Screen 5 — CRM
  crm: string
  crmOther: string
  // Screen 6 — Accounting
  accounting: string
  accountingOther: string
  // Screen 7 — Lead sources (multi)
  leadSources: string[]
  // Screen 8 — Contact handling
  contactHandling: string
  // Screen 9 — Manual work (free text)
  manualWork: string
  // Screen 10 — Visibility
  visibility: string
  // Screen 11 — Priority (free text, verbatim to report headline)
  priority: string
  // Screen 11a — AI status
  aiStatus: string
  // Screen 12 — Scale
  monthlyVolume: string
  jobValue: string
  // Meta
  screensSkipped: string[]
}

export const emptyAnswers: Answers = {
  hasWebsite: true,
  website: '',
  businessName: '',
  city: '',
  name: '',
  phone: '',
  email: '',
  industry: '',
  teamSize: '',
  crm: '',
  crmOther: '',
  accounting: '',
  accountingOther: '',
  leadSources: [],
  contactHandling: '',
  manualWork: '',
  visibility: '',
  priority: '',
  aiStatus: '',
  monthlyVolume: '',
  jobValue: '',
  screensSkipped: [],
}

export const STORAGE_KEY = 'techgap_scan_v2'
export const STORAGE_TTL_MS = 24 * 60 * 60 * 1000 // 24h resume

/* Console status lines — loop ~2.5s each. isGap lines render in accent italic.
   Kept as an atmospheric scan visual during the questionnaire. */
export const CONSOLE_LINES: { text: string; isGap?: boolean }[] = [
  { text: 'Reading your homepage…' },
  { text: 'Counting your pages and services…' },
  { text: 'Checking your Google reviews…' },
  { text: 'Measuring your site speed…' },
  { text: 'Detecting your technology stack…' },
  { text: 'Finding who outranks you locally…' },
  { text: 'Comparing you to your top competitors…' },
  { text: 'Mapping the manual work…', isGap: true },
  { text: 'Still scanning… your report is getting longer.' },
]

/* ── Screen 3 — Industry: 22 options across 5 groups (searchable). ── */
export type IndustryGroup = { group: string; items: string[] }
export const INDUSTRY_GROUPS: IndustryGroup[] = [
  {
    group: 'Home & Field Services',
    items: [
      'HVAC',
      'Plumbing',
      'Electrical',
      'Roofing & Construction',
      'Landscaping & Lawn Care',
      'Cleaning Services',
      'Pest Control',
    ],
  },
  {
    group: 'Health & Wellness',
    items: [
      'Dental & Orthodontics',
      'Medical & Healthcare',
      'Med Spa & Aesthetics',
      'Fitness & Gyms',
      'Salon & Beauty',
    ],
  },
  {
    group: 'Professional Services',
    items: [
      'Legal',
      'Accounting & Bookkeeping',
      'Real Estate',
      'Insurance',
      'Marketing & Creative Agency',
      'IT & Managed Services',
    ],
  },
  {
    group: 'Product & Retail',
    items: ['Retail & Ecommerce', 'Restaurants & Hospitality', 'Automotive & Repair'],
  },
  {
    group: 'Other',
    items: ['Other'],
  },
]

export const ALL_INDUSTRIES: string[] = INDUSTRY_GROUPS.flatMap((g) => g.items)

/* ── Screen 4 — Team size ── */
export const TEAM_SIZES = ['1–4', '5–14', '15–49', '50+']

/* ── Screen 5 — CRM. A base list always shown, plus industry-specific systems
   that get prepended (reordered to the top) for the matching industry. ── */
const CRM_BASE = [
  'GoHighLevel',
  'HubSpot',
  'Salesforce',
  'Pipedrive',
  'Zoho',
  'Monday',
  'Airtable',
  'Excel / Sheets',
  'Notion',
]

const CRM_BY_INDUSTRY: { match: (i: string) => boolean; systems: string[] }[] = [
  {
    match: (i) =>
      /hvac|plumb|electric|roof|construction|landscap|cleaning|pest/i.test(i),
    systems: ['ServiceTitan', 'Jobber', 'Housecall Pro', 'FieldEdge', 'Workiz'],
  },
  {
    match: (i) => /med spa|aesthetic|salon|beauty|fitness|gym|wellness/i.test(i),
    systems: ['Boulevard', 'Mindbody', 'Zenoti'],
  },
  { match: (i) => /legal/i.test(i), systems: ['Clio', 'MyCase'] },
  { match: (i) => /real estate|property/i.test(i), systems: ['Follow Up Boss', 'AppFolio'] },
  { match: (i) => /auto/i.test(i), systems: ['Shopmonkey', 'Tekmetric'] },
  { match: (i) => /restaurant|hospitality/i.test(i), systems: ['Toast', 'Square'] },
  { match: (i) => /insurance/i.test(i), systems: ['AgencyZoom', 'EZLynx'] },
]

const CRM_TAIL = ['Other — type it in', "We don't use one"]

/* Returns the CRM option list with industry-specific systems moved to the top. */
export function crmListForIndustry(industry: string): string[] {
  const match = CRM_BY_INDUSTRY.find((c) => c.match(industry))
  const lead = match ? match.systems : []
  // De-dupe in case a base entry ever overlaps a lead entry.
  const seen = new Set(lead.map((s) => s.toLowerCase()))
  const base = CRM_BASE.filter((s) => !seen.has(s.toLowerCase()))
  return [...lead, ...base, ...CRM_TAIL]
}

/* ── Screen 6 — Accounting ── */
export const ACCOUNTING = [
  'QuickBooks',
  'Xero',
  'FreshBooks',
  'Wave',
  'Excel / Sheets',
  'My accountant handles it',
  'Other — type it in',
  'Not sure',
]

/* ── Screen 7 — Lead sources (multi) ── */
export const LEAD_SOURCES = [
  'Phone calls',
  'Website form',
  'Referrals',
  'Social media',
  'Walk-ins',
  'Paid ads',
  'Not sure',
]

/* ── Screen 8 — Contact handling (single) ── */
export const CONTACT_HANDLING = [
  'Someone answers right away',
  'We call back within a day',
  'Honestly, sometimes we miss them',
  'Not sure',
]

/* ── Screen 10 — Visibility (single) ── */
export const VISIBILITY = [
  'Any time, on my phone',
  'I ask someone and wait',
  'When my bookkeeper closes the month',
  'I mostly go by feel',
]

/* ── Screen 11a — AI status (single) ── */
export const AI_STATUS = [
  "We're using it somewhere",
  "We tried, it didn't stick",
  'Not yet, but I keep hearing about it',
  'Not a priority',
]

/* ── Screen 12 — Scale ── */
export const MONTHLY_VOLUME = ['<20', '20–100', '100–500', '500+']
export const JOB_VALUE = ['<$500', '$500–2K', '$2K–10K', '$10K+']

/* Free-text sentinel used by the CRM/accounting "Other — type it in" reveal. */
export const OTHER_OPTION = 'Other — type it in'

/* ── Value stack shown on the final handoff screen (market cost, bought
   separately, struck through — the only prices on the page). ── */
export const VALUE_STACK = [
  { label: 'Systems & Integration Audit', price: 1500 },
  { label: 'Manual Work Map', price: 1200 },
  { label: 'Lead Flow Review', price: 800 },
  { label: 'Automation Opportunity Map', price: 1200 },
  { label: 'AI Readiness Assessment', price: 600 },
]
export const VALUE_STACK_TOTAL = VALUE_STACK.reduce((s, v) => s + v.price, 0) // 5300

/* ── Intake payload contract ─────────────────────────────────────────────────
   Single source of truth for the field set POSTed to the Syntecho portal's
   intake endpoint (via our server-side proxy). */
export type IntakePayload = {
  source: 'techgap-scanner'
  submittedAt: string
  contact: { name: string; email: string; phone: string }
  business: {
    hasWebsite: boolean
    website: string
    businessName: string
    city: string
    industry: string
    teamSize: string
  }
  assessment: {
    crm: string
    crmOther: string
    accounting: string
    accountingOther: string
    leadSources: string[]
    contactHandling: string
    manualWork: string
    visibility: string
    priority: string
    aiStatus: string
    monthlyVolume: string
    jobValue: string
  }
  meta: {
    pagePath: string
    referrer: string
    userAgent: string
    screensSkipped: string[]
    cardSrc: string
    /** CTM visitor session id — binds the lead to its Session Data (SOP §5.1). */
    visitorSid: string
    /** Page URL the scan was completed on, for CTM embed_url attribution. */
    embedUrl: string
    /** IANA timezone — the portal stores it on the onboarding record. */
    timezone: string
  }
}

export function buildIntakePayload(a: Answers): IntakePayload {
  return {
    source: 'techgap-scanner',
    submittedAt: new Date().toISOString(),
    contact: {
      name: a.name.trim(),
      email: a.email.trim(),
      phone: a.phone.trim(),
    },
    business: {
      hasWebsite: a.hasWebsite,
      website: a.website.trim(),
      businessName: a.businessName.trim(),
      city: a.city.trim(),
      industry: a.industry,
      teamSize: a.teamSize,
    },
    assessment: {
      crm: a.crm,
      crmOther: a.crmOther.trim(),
      accounting: a.accounting,
      accountingOther: a.accountingOther.trim(),
      leadSources: a.leadSources,
      contactHandling: a.contactHandling,
      manualWork: a.manualWork.trim(),
      visibility: a.visibility,
      priority: a.priority.trim(), // verbatim to report headline
      aiStatus: a.aiStatus,
      monthlyVolume: a.monthlyVolume,
      jobValue: a.jobValue,
    },
    meta: {
      pagePath: '/techgap/scan',
      referrer: typeof document !== 'undefined' ? document.referrer : '',
      userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : '',
      screensSkipped: a.screensSkipped,
      // QR attribution captured on the card page, read back at submit time.
      cardSrc:
        typeof localStorage !== 'undefined' ? localStorage.getItem('techgap_src') || '' : '',
      visitorSid: getCtmVisitorSid() ?? '',
      embedUrl: getCtmEmbedUrl() ?? '',
      timezone: resolveTimezone(),
    },
  }
}
