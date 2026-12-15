/* ── Homepage v3 content ───────────────────────────────────────────────────
   v3 keeps v2's copy and links (lib/home-v2.ts) and adds the content the new
   interactive pieces need: the four directions the hero core opens into, the
   case studies for the 3D gallery (from /work), and the systems map. */

export { HERO, STATS, TESTIMONIALS, PROBLEM, SOLUTION, SERVICES, PROCESS, FAQS, CTA } from './home-v2'
import { INDUSTRIES as V2_INDUSTRIES } from './home-v2'

/** The hero core splits into these layers on scroll — one per practice. */
export const DIRECTIONS = [
  { key: 'software', label: 'Custom software', body: 'Platforms shaped around how you actually work.' },
  { key: 'ai', label: 'AI automation', body: 'Agents and models that take the repetitive work.' },
  { key: 'integrations', label: 'Integrations', body: 'Every tool you own, talking to every other one.' },
  { key: 'data', label: 'Data & visibility', body: 'One source of truth, live on a dashboard.' },
] as const

const INDUSTRY_IMAGES = [
  '/images/home-v3/ind-professional.webp',
  '/images/home-v3/ind-marketing.webp',
  '/images/home-v3/ind-healthcare.webp',
  '/images/home-v3/ind-finance.webp',
  '/images/home-v3/ind-construction.webp',
  '/images/home-v3/ind-events.webp',
]

export const INDUSTRIES = V2_INDUSTRIES.map((x, i) => ({ ...x, image: INDUSTRY_IMAGES[i] }))

/** Case studies (copy from app/(site)/work). */
export const PROJECTS = [
  {
    slug: 'operations',
    title: 'Unified Operations Platform',
    client: 'Mid-market consulting firm',
    industry: 'Professional services',
    results: ['60% reduction in admin time', '3x faster invoicing', 'Single source of truth for all client data'],
    stack: ['Odoo', 'Stripe', 'QuickBooks'],
    image: '/images/home-v3/work-operations.webp',
  },
  {
    slug: 'reporting',
    title: 'Multi-Client Reporting Engine',
    client: 'Digital marketing agency',
    industry: 'Marketing agencies',
    results: ['15+ hours a week saved on reporting', 'Real-time campaign visibility', 'Automated budget pacing alerts'],
    stack: ['HubSpot', 'Google Ads', 'Meta Ads', 'Next.js'],
    image: '/images/home-v3/work-reporting.webp',
  },
  {
    slug: 'intake',
    title: 'Patient Intake & Scheduling',
    client: 'Multi-location healthcare group',
    industry: 'Healthcare',
    results: ['90% digital intake adoption', '40% fewer no-shows', 'Zero HIPAA incidents'],
    stack: ['React', 'Node.js', 'AWS (HIPAA)', 'Twilio'],
    image: '/images/home-v3/work-intake.webp',
  },
  {
    slug: 'lending',
    title: 'Loan Origination Automation',
    client: 'Fintech lending company',
    industry: 'Finance',
    results: ['5x faster application processing', '70% less manual review', 'Real-time compliance tracking'],
    stack: ['Odoo', 'Stripe', 'Plaid', 'OpenAI'],
    image: '/images/home-v3/work-lending.webp',
  },
  {
    slug: 'field',
    title: 'Field-to-Office Workflow',
    client: 'Regional general contractor',
    industry: 'Construction',
    results: ['Invoices out 2 days faster', 'Real-time job profitability', 'Paper field reports eliminated'],
    stack: ['Odoo', 'QuickBooks', 'React Native'],
    image: '/images/home-v3/work-field.webp',
  },
  {
    slug: 'venues',
    title: 'Venue Management Platform',
    client: 'Event management company',
    industry: 'Events',
    results: ['50% fewer scheduling conflicts', 'Automated vendor onboarding', 'Real-time event P&L'],
    stack: ['Next.js', 'Stripe', 'Twilio', 'PostgreSQL'],
    image: '/images/home-v3/work-venues.webp',
  },
]

/* ── Systems map ──────────────────────────────────────────────────────────
   The network section is not decoration: each scenario is a real flow we
   build, drawn as packets moving through the nodes it touches, in order. */

export type NodeKind = 'source' | 'core' | 'ai' | 'output'
export const NET_NODES: { id: string; label: string; kind: NodeKind; x: number; y: number }[] = [
  // x, y are a 0..1 layout hint; the physics settles them from there.
  { id: 'web', label: 'Web forms', kind: 'source', x: 0.08, y: 0.22 },
  { id: 'email', label: 'Inbox', kind: 'source', x: 0.08, y: 0.5 },
  { id: 'phone', label: 'Calls', kind: 'source', x: 0.08, y: 0.78 },
  { id: 'crm', label: 'CRM', kind: 'core', x: 0.32, y: 0.3 },
  { id: 'api', label: 'API layer', kind: 'core', x: 0.5, y: 0.5 },
  { id: 'erp', label: 'ERP', kind: 'core', x: 0.32, y: 0.72 },
  { id: 'agent', label: 'AI agent', kind: 'ai', x: 0.62, y: 0.22 },
  { id: 'docs', label: 'Doc AI', kind: 'ai', x: 0.66, y: 0.78 },
  { id: 'billing', label: 'Billing', kind: 'core', x: 0.8, y: 0.5 },
  { id: 'dash', label: 'Dashboards', kind: 'output', x: 0.93, y: 0.25 },
  { id: 'portal', label: 'Client portal', kind: 'output', x: 0.93, y: 0.75 },
]

export const NET_EDGES: [string, string][] = [
  ['web', 'crm'], ['email', 'agent'], ['email', 'crm'], ['phone', 'crm'],
  ['crm', 'api'], ['erp', 'api'], ['api', 'agent'], ['api', 'docs'],
  ['api', 'billing'], ['agent', 'crm'], ['docs', 'erp'], ['billing', 'dash'],
  ['billing', 'portal'], ['api', 'dash'], ['erp', 'portal'], ['agent', 'dash'],
]

export const NET_SCENARIOS = [
  {
    key: 'lead',
    label: 'Lead to cash',
    body: 'A form fill becomes a qualified deal, a contract, an invoice and a paid line on the dashboard — no one retypes anything.',
    path: ['web', 'crm', 'api', 'agent', 'crm', 'api', 'billing', 'dash'],
    metric: { value: '3x', label: 'faster invoicing' },
  },
  {
    key: 'docs',
    label: 'Document processing',
    body: 'Emailed PDFs are read by a document model, checked, and posted to the ERP — a person only sees the exceptions.',
    path: ['email', 'agent', 'api', 'docs', 'erp', 'portal'],
    metric: { value: '70%', label: 'less manual review' },
  },
  {
    key: 'support',
    label: 'Support triage',
    body: 'Calls and emails are summarised, routed to the right owner with full history, and the client sees status in their portal.',
    path: ['phone', 'crm', 'api', 'agent', 'crm', 'api', 'dash'],
    metric: { value: '24/7', label: 'routing' },
  },
  {
    key: 'reporting',
    label: 'Live reporting',
    body: 'ERP, CRM and billing stream into one model, so the numbers on the dashboard are the numbers in the business — today.',
    path: ['erp', 'api', 'billing', 'dash', 'portal'],
    metric: { value: '15h', label: 'saved weekly' },
  },
] as const
