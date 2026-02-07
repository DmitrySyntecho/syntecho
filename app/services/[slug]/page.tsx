import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { ArrowRight, Check, ChevronDown, Globe, Users, Phone, CreditCard, Workflow, Shield } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'
import { ServiceFAQ } from '@/components/service-faq'

type ServiceData = {
  icon: typeof Globe
  title: string
  subtitle: string
  description: string
  benefits: string[]
  useCases: { title: string; description: string }[]
  integrations: string[]
  process: { step: string; description: string }[]
  faqs: { question: string; answer: string }[]
}

const servicesData: Record<string, ServiceData> = {
  'custom-software-development': {
    icon: Globe,
    title: 'Custom Software Development',
    subtitle: 'Web apps and platforms built for your business',
    description: 'We build custom web applications from the ground up using modern frameworks and best practices. Whether you need an MVP, a SaaS platform, or a complex enterprise system, we deliver software that scales.',
    benefits: [
      'Modern tech stack (React, Next.js, Node.js)',
      'Responsive, mobile-first design',
      'Scalable architecture from day one',
      'Full ownership of code and IP',
      'Post-launch support and iteration',
    ],
    useCases: [
      { title: 'SaaS Platforms', description: 'Multi-tenant applications with subscriptions, user management, and analytics dashboards.' },
      { title: 'E-Commerce', description: 'Custom storefronts with payment processing, inventory management, and fulfillment integrations.' },
      { title: 'Internal Tools', description: 'Admin panels, reporting dashboards, and workflow tools that save your team hours daily.' },
      { title: 'Customer Portals', description: 'Self-service portals for clients to manage accounts, view data, and interact with your business.' },
    ],
    integrations: ['React', 'Next.js', 'Node.js', 'TypeScript', 'PostgreSQL', 'AWS', 'Vercel', 'Docker'],
    process: [
      { step: 'Discovery & Scoping', description: 'We define requirements, user stories, and technical architecture together.' },
      { step: 'Design & Prototyping', description: 'UI/UX design with interactive prototypes for feedback before development.' },
      { step: 'Agile Development', description: 'Two-week sprints with demos and continuous delivery of working features.' },
      { step: 'QA & Launch', description: 'Comprehensive testing, performance optimization, and monitored deployment.' },
      { step: 'Post-Launch', description: 'Bug fixes, monitoring, and feature iteration based on real user feedback.' },
    ],
    faqs: [
      { question: 'How long does a typical project take?', answer: 'Most projects take 8-16 weeks depending on scope. MVPs can be delivered in 6-8 weeks, while complex platforms may take 4-6 months.' },
      { question: 'Do we own the code?', answer: 'Yes, 100%. You own all code, designs, and intellectual property we create for you.' },
      { question: 'What technologies do you use?', answer: 'We primarily work with React/Next.js for frontend, Node.js for backend, and PostgreSQL for databases. We choose the best tools for each project.' },
      { question: 'Can you work with our existing team?', answer: 'Absolutely. We can augment your team or work independently, integrating with your existing workflows and tools.' },
    ],
  },
  'crm-integration': {
    icon: Users,
    title: 'CRM Integration',
    subtitle: 'HubSpot & Salesforce integrations that actually work',
    description: 'We connect your CRM to every system in your stack so leads flow automatically, data stays clean, and your sales team can focus on closing deals instead of data entry.',
    benefits: [
      'Automated lead capture from all sources',
      'Bi-directional data sync',
      'Custom objects and workflows',
      'Clean, deduplicated data',
      'Full funnel attribution',
    ],
    useCases: [
      { title: 'Multi-Channel Lead Capture', description: 'Automatically route leads from forms, calls, chat, and ads into your CRM with proper attribution.' },
      { title: 'Sales Pipeline Automation', description: 'Automate deal creation, task assignment, and follow-up sequences based on lead behavior.' },
      { title: 'Data Enrichment', description: 'Pull company and contact data from third-party sources to enrich your CRM records.' },
      { title: 'Reporting & Analytics', description: 'Custom dashboards that show real pipeline metrics, not vanity numbers.' },
    ],
    integrations: ['HubSpot', 'Salesforce', 'Marketo', 'Pardot', 'Zapier', 'Segment', 'Google Ads', 'Meta Ads'],
    process: [
      { step: 'CRM Audit', description: 'We review your current CRM setup, data quality, and integration gaps.' },
      { step: 'Integration Design', description: 'Map data flows, field mappings, and automation rules across all systems.' },
      { step: 'Build & Configure', description: 'Implement integrations, custom objects, workflows, and automation.' },
      { step: 'Data Migration', description: 'Clean and migrate existing data without losing history or breaking references.' },
      { step: 'Training & Support', description: 'Train your team and provide ongoing support to ensure adoption.' },
    ],
    faqs: [
      { question: 'Do you work with both HubSpot and Salesforce?', answer: 'Yes, we are experienced with both platforms and can help you choose the right one or integrate them together.' },
      { question: 'Can you migrate data between CRMs?', answer: 'Yes, we handle full data migrations including contacts, companies, deals, activities, and custom objects.' },
      { question: 'How do you handle data quality?', answer: 'We implement deduplication, validation rules, and automated cleanup processes to keep your data clean.' },
      { question: 'What about custom integrations?', answer: 'We build custom API integrations for any system that needs to connect to your CRM, including proprietary tools.' },
    ],
  },
  'call-tracking-attribution': {
    icon: Phone,
    title: 'Call Tracking & Attribution',
    subtitle: 'Connect every call to the campaign that drove it',
    description: 'Stop guessing which marketing efforts drive phone calls. We implement call tracking solutions that give you full visibility into call attribution, quality, and ROI.',
    benefits: [
      'Dynamic number insertion',
      'Campaign-level attribution',
      'CRM integration for calls',
      'Call recording and scoring',
      'ROI reporting by channel',
    ],
    useCases: [
      { title: 'Marketing Attribution', description: 'Track which ads, keywords, and campaigns generate phone calls and revenue.' },
      { title: 'Lead Routing', description: 'Route calls to the right team based on campaign source, location, or IVR selections.' },
      { title: 'Sales Analytics', description: 'Measure call quality, conversion rates, and rep performance.' },
      { title: 'Multi-Location Tracking', description: 'Track calls across multiple business locations with unique numbers.' },
    ],
    integrations: ['CallRail', 'Google Ads', 'Google Analytics', 'HubSpot', 'Salesforce', 'Meta Ads', 'Bing Ads'],
    process: [
      { step: 'Audit & Planning', description: 'Review current tracking, identify gaps, and plan the implementation.' },
      { step: 'Number Setup', description: 'Configure tracking numbers, pools, and dynamic number insertion.' },
      { step: 'Integration', description: 'Connect call data to your CRM, analytics, and ad platforms.' },
      { step: 'Testing', description: 'Verify attribution accuracy across all channels and devices.' },
      { step: 'Reporting Setup', description: 'Build custom dashboards and automated reports for your team.' },
    ],
    faqs: [
      { question: 'Will call tracking affect our SEO?', answer: 'No. Dynamic number insertion (DNI) is implemented client-side and does not affect your Google Business Profile or NAP consistency.' },
      { question: 'Can we keep our existing phone numbers?', answer: 'Yes, we can port your existing numbers or use them alongside tracking numbers.' },
      { question: 'How accurate is the attribution?', answer: 'With proper setup, attribution accuracy is 95%+ for digital campaigns. We also handle offline and cross-device scenarios.' },
      { question: 'What call tracking platform do you recommend?', answer: 'We typically recommend CallRail for most businesses, but we also work with other platforms depending on your needs.' },
    ],
  },
  'payments-accounting': {
    icon: CreditCard,
    title: 'Payments & Accounting',
    subtitle: 'Stripe + QuickBooks automation that saves hours daily',
    description: 'We build the bridge between your payment processor and accounting software. No more manual reconciliation, missed invoices, or data entry errors.',
    benefits: [
      'Automated Stripe-to-QuickBooks sync',
      'Invoice generation and delivery',
      'Revenue recognition automation',
      'Subscription billing management',
      'Real-time financial reporting',
    ],
    useCases: [
      { title: 'Payment Processing', description: 'Custom Stripe integrations for one-time payments, subscriptions, and marketplace payouts.' },
      { title: 'Invoice Automation', description: 'Auto-generate and send invoices based on orders, subscriptions, or milestones.' },
      { title: 'Financial Reconciliation', description: 'Automatically match Stripe transactions with QuickBooks entries.' },
      { title: 'Subscription Management', description: 'Handle upgrades, downgrades, proration, and dunning automatically.' },
    ],
    integrations: ['Stripe', 'QuickBooks Online', 'QuickBooks Desktop', 'Xero', 'PayPal', 'Square', 'Plaid'],
    process: [
      { step: 'Financial Audit', description: 'Map your current payment and accounting workflows and pain points.' },
      { step: 'Integration Architecture', description: 'Design the data flow between payment and accounting systems.' },
      { step: 'Implementation', description: 'Build and configure all integrations with proper error handling.' },
      { step: 'Reconciliation Testing', description: 'Verify every transaction type flows correctly with accurate amounts.' },
      { step: 'Go Live & Monitor', description: 'Deploy with real-time monitoring and alerting for any sync issues.' },
    ],
    faqs: [
      { question: 'Can you handle complex pricing models?', answer: 'Yes, we build integrations for usage-based pricing, tiered subscriptions, marketplace splits, and custom billing logic.' },
      { question: 'What if a sync fails?', answer: 'We build retry logic, error queues, and alerting so nothing falls through the cracks. Failed syncs are automatically retried.' },
      { question: 'Do you work with international payments?', answer: 'Yes, we handle multi-currency payments, tax calculations, and international compliance requirements.' },
      { question: 'Can you migrate from another payment processor?', answer: 'Yes, we handle migrations from PayPal, Square, Authorize.net, and other processors to Stripe.' },
    ],
  },
  'api-integrations': {
    icon: Workflow,
    title: 'API Integrations & Automation',
    subtitle: 'Connect any system, automate any workflow',
    description: 'We build custom API integrations and automated workflows that eliminate manual data entry, reduce errors, and keep your entire tech stack in sync.',
    benefits: [
      'Custom REST and GraphQL APIs',
      'Webhook-based event processing',
      'ETL pipelines for data migration',
      'Workflow automation with error handling',
      'Real-time data synchronization',
    ],
    useCases: [
      { title: 'System Integration', description: 'Connect CRM, ERP, accounting, and custom tools into a unified data ecosystem.' },
      { title: 'Data Migration', description: 'Move data between systems with transformation, validation, and deduplication.' },
      { title: 'Workflow Automation', description: 'Automate repetitive tasks like data entry, notifications, and report generation.' },
      { title: 'Third-Party APIs', description: 'Integrate with any third-party service using their API, from shipping to social media.' },
    ],
    integrations: ['REST APIs', 'GraphQL', 'Webhooks', 'Zapier', 'Make', 'n8n', 'AWS Lambda', 'Message Queues'],
    process: [
      { step: 'Integration Mapping', description: 'Document all systems, data flows, and transformation requirements.' },
      { step: 'API Design', description: 'Design scalable API architecture with proper authentication and rate limiting.' },
      { step: 'Development', description: 'Build integrations with comprehensive error handling and logging.' },
      { step: 'Testing', description: 'End-to-end testing of all data flows, edge cases, and failure scenarios.' },
      { step: 'Monitoring', description: 'Set up real-time monitoring, alerting, and dashboards for all integrations.' },
    ],
    faqs: [
      { question: 'Can you integrate with legacy systems?', answer: 'Yes, we work with legacy APIs, SOAP services, FTP transfers, and even screen scraping when necessary.' },
      { question: 'How do you handle API rate limits?', answer: 'We implement queuing, backoff strategies, and caching to work within rate limits while maximizing throughput.' },
      { question: 'What about data security?', answer: 'All integrations use encrypted connections, proper authentication, and follow data protection best practices.' },
      { question: 'Can you replace our Zapier workflows?', answer: 'Yes, we often replace fragile Zapier/Make workflows with robust, custom-built integrations that are faster and more reliable.' },
    ],
  },
  'cloud-performance-security': {
    icon: Shield,
    title: 'Cloud, Performance & Security',
    subtitle: 'Keep your systems fast, secure, and always available',
    description: 'We harden your infrastructure with Cloudflare protection, cloud optimization, and performance tuning so your systems handle any traffic load while staying secure.',
    benefits: [
      'Cloudflare DDoS protection',
      'CDN and edge caching',
      'Auto-scaling infrastructure',
      'Security audits and hardening',
      'Performance monitoring and optimization',
    ],
    useCases: [
      { title: 'High-Traffic Events', description: 'Prepare your site for product launches, campaigns, and viral traffic spikes.' },
      { title: 'Security Hardening', description: 'Protect against DDoS attacks, SQL injection, XSS, and other common threats.' },
      { title: 'Performance Optimization', description: 'Reduce page load times, optimize Core Web Vitals, and improve user experience.' },
      { title: 'Cloud Migration', description: 'Migrate to AWS, Azure, or GCP with proper architecture and cost optimization.' },
    ],
    integrations: ['Cloudflare', 'AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'Terraform', 'DataDog'],
    process: [
      { step: 'Security Audit', description: 'Comprehensive review of your infrastructure, code, and configurations.' },
      { step: 'Architecture Review', description: 'Identify bottlenecks, single points of failure, and optimization opportunities.' },
      { step: 'Implementation', description: 'Deploy CDN, WAF, auto-scaling, and security hardening measures.' },
      { step: 'Load Testing', description: 'Simulate traffic spikes and attack scenarios to verify resilience.' },
      { step: 'Ongoing Monitoring', description: 'Set up 24/7 monitoring with automated alerting and incident response.' },
    ],
    faqs: [
      { question: 'How quickly can you respond to an incident?', answer: 'With our monitoring setup, most issues are detected and auto-remediated. For manual issues, our response time is under 30 minutes.' },
      { question: 'Do you offer 24/7 support?', answer: 'Yes, our monitoring runs 24/7 with automated alerts. We offer on-call support for critical systems.' },
      { question: 'Can you optimize our cloud costs?', answer: 'Absolutely. We typically reduce cloud costs by 30-50% through right-sizing, reserved instances, and architecture optimization.' },
      { question: 'What compliance standards do you support?', answer: 'We help with SOC 2, HIPAA, PCI-DSS, and GDPR compliance requirements at the infrastructure level.' },
    ],
  },
}

export async function generateStaticParams() {
  return Object.keys(servicesData).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const service = servicesData[slug]
  if (!service) return {}
  return {
    title: `${service.title} - Vectris`,
    description: service.description,
  }
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = servicesData[slug]
  if (!service) notFound()

  const Icon = service.icon

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-20 lg:pt-44 lg:pb-28">
        <div className="pointer-events-none absolute inset-0">
          <div className="grid-pattern absolute inset-0" />
          <div className="absolute top-20 left-1/3 h-[500px] w-[500px] rounded-full bg-primary/15 blur-[160px]" />
          <div className="vignette absolute inset-0" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6">
          <FadeIn>
            <Link href="/services" className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary">
              <ArrowRight className="h-3.5 w-3.5 rotate-180" /> Back to Services
            </Link>
            <div className="flex items-start gap-5">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-primary/10 ring-1 ring-primary/20">
                <Icon className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h1 className="text-3xl font-bold leading-tight tracking-tight text-foreground md:text-4xl lg:text-5xl text-balance">
                  {service.title}
                </h1>
                <p className="mt-2 text-lg text-primary">{service.subtitle}</p>
                <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">{service.description}</p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <FadeIn>
              <div>
                <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Benefits</span>
                <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">What you get</h2>
              </div>
            </FadeIn>
            <FadeIn delay={100}>
              <ul className="space-y-4">
                {service.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <span className="text-foreground/90">{benefit}</span>
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Use Cases</span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">Common applications</h2>
          </FadeIn>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {service.useCases.map((useCase, index) => (
              <FadeIn key={useCase.title} delay={index * 80}>
                <div className="card-glow rounded-2xl border border-border/50 bg-card p-6">
                  <h3 className="text-lg font-semibold text-foreground">{useCase.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{useCase.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Integrations */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Integrations</span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">Technologies we work with</h2>
          </FadeIn>
          <FadeIn delay={100}>
            <div className="mt-8 flex flex-wrap gap-3">
              {service.integrations.map((integration) => (
                <span
                  key={integration}
                  className="rounded-xl border border-border/50 bg-card px-4 py-2 text-sm font-medium text-foreground/80 transition-colors hover:border-primary/30 hover:text-primary"
                >
                  {integration}
                </span>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Process */}
      <section className="py-20">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-1/2 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-[160px]" />
        </div>
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Our Process</span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">How we deliver</h2>
          </FadeIn>
          <div className="mt-12 space-y-6">
            {service.process.map((step, index) => (
              <FadeIn key={step.step} delay={index * 80}>
                <div className="card-glow flex items-start gap-6 rounded-2xl border border-border/50 bg-card p-6">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-sm font-bold text-primary">
                    {String(index + 1).padStart(2, '0')}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">{step.step}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-6">
          <FadeIn>
            <div className="text-center">
              <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">FAQs</span>
              <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">Frequently asked questions</h2>
            </div>
          </FadeIn>
          <FadeIn delay={100}>
            <ServiceFAQ faqs={service.faqs} />
          </FadeIn>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        </div>
        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground md:text-4xl text-balance">
              Ready to get started with {service.title.toLowerCase()}?
            </h2>
            <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted-foreground">
              Let&apos;s talk about your project. We&apos;ll provide a clear plan, timeline, and budget.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-accent/80 px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30"
              >
                Talk to an Engineer <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
