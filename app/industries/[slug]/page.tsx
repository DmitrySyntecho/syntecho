import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { ArrowRight, Check, Briefcase, Megaphone, Stethoscope, DollarSign, HardHat, CalendarCheck, ShieldCheck } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

type IndustryData = {
  icon: typeof Briefcase
  title: string
  subtitle: string
  description: string
  problems: string[]
  systemsBuilt: { title: string; description: string }[]
  automationExamples: string[]
  platforms: string[]
  ctaLabel: string
}

const industriesData: Record<string, IndustryData> = {
  'professional-services-software-development': {
    icon: Briefcase,
    title: 'Professional Services',
    subtitle: 'Systems engineering for consulting, accounting, and advisory firms',
    description: 'Professional services firms run on relationships and data. We build the systems that connect your CRM, project management, time tracking, and billing into a unified platform so your team focuses on clients, not admin.',
    problems: [
      'CRM data disconnected from project and billing systems',
      'Manual time entry and invoice generation eating hours',
      'No real-time visibility into project profitability',
      'Client onboarding processes that rely on email chains',
      'Scattered data across spreadsheets, drives, and tools',
      'Proposal-to-invoice pipeline requires manual handoffs',
    ],
    systemsBuilt: [
      { title: 'Client Portals', description: 'Self-service portals where clients view project status, approve deliverables, and access documents.' },
      { title: 'Resource & Capacity Planning', description: 'Dashboards that show team availability, utilization rates, and upcoming capacity gaps.' },
      { title: 'Proposal-to-Invoice Automation', description: 'End-to-end workflow from proposal approval to time tracking to invoice generation.' },
      { title: 'CRM + Project Management Integration', description: 'Unified pipeline from lead capture through project delivery and retention.' },
    ],
    automationExamples: [
      'Auto-generate SOWs from CRM deal data',
      'AI-powered time entry from calendar and email activity',
      'Automated client onboarding sequences',
      'Real-time profitability alerts per project',
      'AI classification of support tickets and requests',
    ],
    platforms: ['Odoo', 'Salesforce', 'HubSpot', 'Stripe', 'QuickBooks', 'Harvest', 'Asana'],
    ctaLabel: 'Get a Professional Services Assessment',
  },
  'marketing-agencies-software-development': {
    icon: Megaphone,
    title: 'Marketing Agencies',
    subtitle: 'Scale your agency with connected systems and AI automation',
    description: 'Marketing agencies juggle multiple clients, campaigns, and platforms. We build the systems that unify your reporting, automate campaign operations, and give you real-time visibility into agency performance.',
    problems: [
      'Client reporting takes hours of manual data pulling',
      'Campaign data scattered across ad platforms and CRMs',
      'No single source of truth for client performance',
      'Resource allocation done in spreadsheets',
      'Onboarding new clients requires manual setup in 5+ tools',
      'Proposal and billing workflows are disconnected',
    ],
    systemsBuilt: [
      { title: 'Unified Client Reporting', description: 'Automated dashboards pulling from Google Ads, Meta, HubSpot, and analytics into one view.' },
      { title: 'Client Onboarding Automation', description: 'Single trigger sets up CRM records, project boards, reporting, and billing for new clients.' },
      { title: 'Campaign Management Portals', description: 'Internal tools for managing campaign workflows, approvals, and asset delivery.' },
      { title: 'Agency Operations Dashboard', description: 'Real-time view of revenue, capacity, margins, and pipeline across all accounts.' },
    ],
    automationExamples: [
      'AI-generated campaign performance summaries',
      'Automated cross-platform reporting pipelines',
      'Lead scoring and routing from multi-channel campaigns',
      'AI-powered content briefs from campaign data',
      'Automated budget pacing and alerts',
    ],
    platforms: ['HubSpot', 'GoHighLevel', 'Google Ads', 'Meta Ads', 'Salesforce', 'Stripe', 'Asana'],
    ctaLabel: 'Get an Agency Systems Assessment',
  },
  'healthcare-software-development': {
    icon: Stethoscope,
    title: 'Healthcare',
    subtitle: 'HIPAA-compliant systems for non-clinical healthcare operations',
    description: 'We build operational systems for healthcare organizations -- not clinical software. Patient portals, scheduling automation, EHR integrations, and operations dashboards that are HIPAA-compliant from day one.',
    problems: [
      'Patient intake still runs on paper and PDFs',
      'Scheduling systems disconnected from billing and EHR',
      'No patient portal for self-service tasks',
      'HIPAA compliance concerns with current integrations',
      'Manual data entry between systems creates errors',
      'Reporting requires pulling from 4+ disconnected sources',
    ],
    systemsBuilt: [
      { title: 'Patient Self-Service Portals', description: 'Secure portals for intake, scheduling, document upload, and billing -- all HIPAA-compliant.' },
      { title: 'EHR Integration Layer', description: 'Connect your EHR to scheduling, billing, and communications without vendor lock-in.' },
      { title: 'Scheduling & Automation', description: 'Automated appointment reminders, waitlist management, and provider availability sync.' },
      { title: 'Operations Dashboard', description: 'Real-time metrics for patient volume, no-show rates, revenue cycle, and capacity.' },
    ],
    automationExamples: [
      'AI-powered patient intake form processing',
      'Automated appointment reminders and follow-ups',
      'Smart scheduling based on provider availability',
      'AI document classification and routing',
      'Automated insurance verification workflows',
    ],
    platforms: ['Odoo', 'Salesforce Health Cloud', 'Stripe', 'Twilio', 'AWS (HIPAA)', 'PostgreSQL'],
    ctaLabel: 'Get a Healthcare Systems Assessment',
  },
  'finance-lending-operations-software': {
    icon: DollarSign,
    title: 'Finance & Lending',
    subtitle: 'Operations software for lending, fintech, and financial services',
    description: 'We build operational systems for finance and lending companies -- loan origination platforms, compliance workflows, payment automation, and financial dashboards that keep you fast and compliant.',
    problems: [
      'Loan origination relies on manual document collection',
      'Compliance workflows are tracked in spreadsheets',
      'Payment processing disconnected from accounting',
      'No real-time visibility into loan pipeline health',
      'Customer onboarding takes days instead of minutes',
      'Reporting requires manual data aggregation',
    ],
    systemsBuilt: [
      { title: 'Loan Origination Platforms', description: 'Digital applications, document upload, automated underwriting workflows, and status tracking.' },
      { title: 'Compliance & Audit Systems', description: 'Automated compliance checks, audit trail logging, and regulatory reporting dashboards.' },
      { title: 'Payment Automation', description: 'Stripe and ACH integrations for loan disbursement, repayment, and reconciliation.' },
      { title: 'Financial Reporting Dashboards', description: 'Real-time portfolio health, delinquency tracking, and revenue forecasting.' },
    ],
    automationExamples: [
      'AI document verification and data extraction',
      'Automated compliance screening workflows',
      'Smart loan application routing and scoring',
      'AI-generated financial summaries and risk alerts',
      'Automated payment reconciliation with QuickBooks',
    ],
    platforms: ['Odoo', 'Stripe', 'Plaid', 'QuickBooks', 'Salesforce', 'AWS', 'PostgreSQL'],
    ctaLabel: 'Get a Finance Systems Assessment',
  },
  'construction-trades-software': {
    icon: HardHat,
    title: 'Construction & Trades',
    subtitle: 'Field-to-office systems for contractors and trade businesses',
    description: 'We build the bridge between your field crews and back office. Job management, estimating, scheduling, dispatch, and billing automation that keeps your projects on track and profitable.',
    problems: [
      'Estimating done in spreadsheets with no connection to billing',
      'Scheduling and dispatch managed via phone calls and texts',
      'No real-time job costing or profitability visibility',
      'Paper-based field reports and change orders',
      'Invoicing delayed because field data arrives late',
      'Subcontractor management is manual and error-prone',
    ],
    systemsBuilt: [
      { title: 'Job Management Platforms', description: 'End-to-end from estimate to final invoice, with real-time job costing and status tracking.' },
      { title: 'Scheduling & Dispatch', description: 'Drag-and-drop scheduling, crew assignment, and automated dispatch notifications.' },
      { title: 'Field Reporting Apps', description: 'Mobile-friendly daily logs, photo documentation, change orders, and time tracking.' },
      { title: 'Estimating & Proposal Tools', description: 'Template-based estimating with material pricing, labor rates, and auto-generated proposals.' },
    ],
    automationExamples: [
      'Auto-generate invoices from completed job milestones',
      'AI-powered material takeoff from plans',
      'Automated schedule-to-dispatch notifications',
      'Smart crew assignment based on skills and availability',
      'Automated subcontractor payment workflows',
    ],
    platforms: ['Odoo', 'QuickBooks', 'Stripe', 'Google Maps API', 'Twilio', 'AWS'],
    ctaLabel: 'Get a Construction Systems Assessment',
  },
  'events-operations-software': {
    icon: CalendarCheck,
    title: 'Events & Operations',
    subtitle: 'Technology platforms for venues, events, and operations teams',
    description: 'We build the systems that power event operations -- venue management, scheduling, vendor coordination, ticketing, and attendee engagement. From small venues to large-scale event companies.',
    problems: [
      'Event coordination relies on email chains and spreadsheets',
      'No centralized view of venue availability and bookings',
      'Vendor management is fragmented across tools',
      'Ticketing and payment data disconnected from CRM',
      'Post-event reporting requires manual data compilation',
      'Attendee communications are manual and inconsistent',
    ],
    systemsBuilt: [
      { title: 'Venue Management Platforms', description: 'Booking calendars, availability management, and space configuration tools.' },
      { title: 'Vendor Coordination Portals', description: 'Vendor onboarding, contract management, scheduling, and payment tracking.' },
      { title: 'Ticketing & Registration', description: 'Custom ticketing systems with payment processing, check-in, and attendee management.' },
      { title: 'Event Operations Dashboards', description: 'Real-time event status, staffing, budget tracking, and post-event analytics.' },
    ],
    automationExamples: [
      'Automated vendor onboarding and contract workflows',
      'AI-powered attendee communication sequences',
      'Smart scheduling based on resource availability',
      'Automated post-event survey and reporting',
      'Real-time budget tracking with alert thresholds',
    ],
    platforms: ['Odoo', 'Stripe', 'Eventbrite API', 'HubSpot', 'Twilio', 'AWS'],
    ctaLabel: 'Get an Events Systems Assessment',
  },
  'logistics-software-development': {
    icon: HardHat,
    title: 'Logistics & Supply Chain',
    subtitle: 'Real-time visibility and automation for logistics operations',
    description: 'We build operational systems for logistics and supply chain companies -- shipment tracking, fleet management, warehouse automation, and carrier coordination. Real-time visibility across your entire operation.',
    problems: [
      'Shipment tracking data scattered across carrier platforms',
      'Manual exception handling for delays and issues',
      'Warehouse and fleet management systems disconnected',
      'No real-time visibility into delivery status and ETA',
      'Billing and billing reconciliation is manual and error-prone',
      'Lack of integration between TMS, WMS, and customer-facing tools',
    ],
    systemsBuilt: [
      { title: 'Shipment Tracking Portals', description: 'Customer-facing portals with real-time shipment status, delivery ETA, and delivery proof.' },
      { title: 'Fleet Management Systems', description: 'Vehicle tracking, route optimization, driver communication, and maintenance scheduling.' },
      { title: 'Warehouse Automation', description: 'Pick/pack/ship workflows, inventory management, and real-time warehouse visibility.' },
      { title: 'Carrier & Billing Integration', description: 'Unified carrier rate shopping, label generation, and automated billing reconciliation.' },
    ],
    automationExamples: [
      'AI-powered route optimization based on real-time traffic',
      'Automated exception alerts and customer notifications',
      'Smart carrier selection based on cost and delivery time',
      'Automated billing and invoice reconciliation',
      'Predictive maintenance alerts for fleet vehicles',
    ],
    platforms: ['Odoo', 'ShipStation', 'Stripe', 'Google Maps API', 'Twilio', 'AWS'],
    ctaLabel: 'Get a Logistics Systems Assessment',
  },
  'real-estate-software-development': {
    icon: Briefcase,
    title: 'Real Estate',
    subtitle: 'Platforms for brokerages, property management, and development',
    description: 'We build systems for real estate companies -- listing management, transaction workflows, property management dashboards, and investor reporting. From small brokerages to multi-office operations.',
    problems: [
      'MLS data disconnected from CRM and transaction management',
      'Document management requires manual file organization',
      'Commission calculations and payouts are manual and error-prone',
      'Property management and sales data live in separate systems',
      'Investor reporting requires pulling from multiple sources',
      'Client communication workflows are fragmented',
    ],
    systemsBuilt: [
      { title: 'Listing & Transaction Management', description: 'Unified pipeline from listing creation through closing, with automated document generation.' },
      { title: 'Property Management Portals', description: 'Tenant communication, maintenance requests, rent collection, and occupancy dashboards.' },
      { title: 'Commission & Accounting', description: 'Automated commission calculations, agent payouts, and reconciliation with accounting systems.' },
      { title: 'Investor Reporting', description: 'Real-time dashboards showing portfolio performance, occupancy, revenue, and maintenance costs.' },
    ],
    automationExamples: [
      'AI-powered property valuation based on market data',
      'Automated lead scoring and routing to agents',
      'Smart task assignment based on agent availability',
      'Automated tenant communication sequences',
      'Real-time occupancy and revenue reporting',
    ],
    platforms: ['Odoo', 'Stripe', 'Zillow/Trulia APIs', 'DocuSign', 'HubSpot', 'AWS'],
    ctaLabel: 'Get a Real Estate Systems Assessment',
  },
  'insurance-software-development': {
    icon: ShieldCheck,
    title: 'Insurance',
    subtitle: 'Operations systems for brokers, carriers, and agencies',
    description: 'We build operational systems for insurance companies -- quote management, policy administration, claims tracking, and agent portals. Connect your entire insurance value chain.',
    problems: [
      'Quote systems disconnected from policy management',
      'Claims tracking and communication is manual',
      'Agent portal lacks self-service capabilities',
      'Underwriting workflow requires multiple system entries',
      'Commission tracking and agent statements are manual',
      'Customer communication about policies and claims is inconsistent',
    ],
    systemsBuilt: [
      { title: 'Quote & Policy Management', description: 'End-to-end quote creation, proposal generation, and policy administration.' },
      { title: 'Claims Management Systems', description: 'Claims intake, status tracking, document management, and settlement workflow.' },
      { title: 'Agent Portals', description: 'Self-service tools for quotes, policy lookup, commissions, and leads.' },
      { title: 'Customer Self-Service', description: 'Policy lookup, payment, document access, and support chat interfaces.' },
    ],
    automationExamples: [
      'AI-powered quote accuracy and fraud detection',
      'Automated underwriting workflow triggers',
      'Smart claims triage based on risk assessment',
      'Automated policy renewal reminders and upsell opportunities',
      'Real-time commission calculation and reporting',
    ],
    platforms: ['Odoo', 'Stripe', 'InsurTech APIs', 'Twilio', 'HubSpot', 'AWS'],
    ctaLabel: 'Get an Insurance Systems Assessment',
  },
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const data = industriesData[slug]
  if (!data) return { title: 'Industry Not Found' }
  return {
    title: `${data.title} Software Development - Syntheco`,
    description: data.description,
  }
}

export function generateStaticParams() {
  return Object.keys(industriesData).map((slug) => ({ slug }))
}

export default async function IndustryDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const data = industriesData[slug]
  if (!data) notFound()

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-20 lg:pt-44 lg:pb-28">
        <div className="pointer-events-none absolute inset-0">
          <div className="grid-pattern absolute inset-0" />
          <div className="absolute top-20 left-1/3 h-[500px] w-[500px] rounded-full bg-primary/15 blur-[160px]" />
          <div className="vignette absolute inset-0" />
        </div>
        <div className="relative mx-auto max-w-4xl px-6">
          <FadeIn>
            <Link href="/industries" className="inline-flex items-center gap-1.5 text-sm text-foreground/50 transition-colors hover:text-primary">
              <ArrowRight className="h-3.5 w-3.5 rotate-180" /> All Industries
            </Link>
            <h1 className="mt-6 text-4xl font-bold leading-[1.1] tracking-tight text-foreground md:text-5xl lg:text-6xl text-balance">
              {data.title}
            </h1>
            <p className="mt-4 text-xl text-primary font-medium">{data.subtitle}</p>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-foreground/60">
              {data.description}
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/tools/ai-readiness-assessment"
                className="group inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90"
              >
                {data.ctaLabel} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-primary/50 px-7 py-3.5 text-sm font-semibold text-primary transition-all hover:bg-primary/10"
              >
                Book a Call
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Problems */}
      <section className="relative py-20">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Common Challenges</span>
              <h2 className="mt-4 text-3xl font-bold text-foreground md:text-4xl text-balance">
                Problems we solve for {data.title.toLowerCase()} companies
              </h2>
            </div>
          </FadeIn>
          <div className="mx-auto mt-12 grid max-w-4xl gap-4 md:grid-cols-2">
            {data.problems.map((problem, i) => (
              <FadeIn key={i} delay={i * 60}>
                <div className="flex items-start gap-3 rounded-xl border border-border/50 bg-card p-4">
                  <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-destructive/15">
                    <div className="h-1.5 w-1.5 rounded-full bg-destructive" />
                  </div>
                  <p className="text-sm leading-relaxed text-foreground/70">{problem}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Systems Built */}
      <section className="relative py-20">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">What We Build</span>
              <h2 className="mt-4 text-3xl font-bold text-foreground md:text-4xl text-balance">
                Systems engineered for {data.title.toLowerCase()}
              </h2>
            </div>
          </FadeIn>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {data.systemsBuilt.map((system, i) => (
              <FadeIn key={i} delay={i * 80}>
                <div className="card-glow rounded-2xl border border-border/50 bg-card p-6">
                  <h3 className="text-lg font-semibold text-foreground">{system.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/60">{system.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* AI & Automation */}
      <section className="relative py-20">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6">
          <FadeIn>
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-sm font-medium uppercase tracking-[0.2em] text-accent">AI & Automation</span>
              <h2 className="mt-4 text-3xl font-bold text-foreground md:text-4xl text-balance">
                Automation examples for {data.title.toLowerCase()}
              </h2>
            </div>
          </FadeIn>
          <div className="mx-auto mt-12 max-w-2xl space-y-3">
            {data.automationExamples.map((example, i) => (
              <FadeIn key={i} delay={i * 60}>
                <div className="flex items-center gap-3 rounded-xl border border-border/50 bg-card p-4">
                  <Check className="h-5 w-5 shrink-0 text-accent" />
                  <p className="text-sm leading-relaxed text-foreground/70">{example}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Platforms */}
      <section className="relative py-20">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Platforms</span>
              <h2 className="mt-4 text-3xl font-bold text-foreground md:text-4xl text-balance">
                Tools and platforms we work with
              </h2>
            </div>
          </FadeIn>
          <FadeIn delay={100}>
            <div className="mx-auto mt-10 flex max-w-3xl flex-wrap items-center justify-center gap-3">
              {data.platforms.map((platform) => (
                <span
                  key={platform}
                  className="rounded-lg border border-border/50 bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground"
                >
                  {platform}
                </span>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="relative py-24">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        </div>
        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground md:text-4xl text-balance">
              Ready to transform your {data.title.toLowerCase()} operations?
            </h2>
            <p className="mx-auto mt-4 max-w-xl leading-relaxed text-foreground/60">
              Get a free industry-specific assessment. We&apos;ll map your current systems
              and show you exactly where automation and AI will have the biggest impact.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/tools/ai-readiness-assessment"
                className="group inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90"
              >
                {data.ctaLabel} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-primary/50 px-7 py-3.5 text-sm font-semibold text-primary transition-all hover:bg-primary/10"
              >
                Book a Call
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
