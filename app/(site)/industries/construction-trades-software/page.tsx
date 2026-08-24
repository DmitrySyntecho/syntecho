import Link from 'next/link'
import type { Metadata } from 'next'
import { HardHat, ArrowRight, CheckCircle2, Clock, Users, FileText, TrendingUp, AlertCircle, BarChart3, Zap, MapPin } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  alternates: {
    canonical: '/industries/construction-trades-software',
  },
  title: 'Software Development for Construction and Trades Businesses | Syntecho',
  description: 'Custom software for construction and trade businesses — field operations, project management, subcontractor portals, estimating systems, and job tracking platforms.',
  keywords: 'software development for construction, construction operations software, field operations software, subcontractor management software, construction project management software, job tracking software, trades business software, contractor software development',
  openGraph: {
    title: 'Software Development for Construction and Trades Businesses | Syntecho',
    description: 'Field operations software, project management tools, subcontractor portals, and estimating systems for construction and trade businesses.',
    type: 'website',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What software does Syntecho build for construction and trade businesses?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We build field operations platforms, project management systems, subcontractor and vendor portals, estimating and bid management tools, job costing dashboards, scheduling and dispatch systems, and document and drawing management solutions for construction companies, general contractors, specialty contractors, and trades businesses.',
      },
    },
    {
      '@type': 'Question',
      name: 'Why do construction businesses need custom software?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Construction businesses operate across field teams, subcontractors, owners, and office staff — often across multiple active projects simultaneously. Generic project management tools aren\'t built for the job costing, change order tracking, subcontractor coordination, and compliance documentation specific to construction. Custom software matches your trade specialization, contract types, and field workflows rather than forcing you to adapt.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can you build a subcontractor management portal?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We build subcontractor portals where subs can receive work packages, submit bids, access drawings and specifications, log progress, submit change order requests, upload compliance documentation, and process invoices — all in a structured workflow that reduces back-and-forth and keeps records clean for each project.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can you build a field operations app for our crews?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We build mobile-friendly field apps where crews can clock in and out, view daily assignments, submit daily reports, upload photos, log materials and equipment, and flag issues — all synced to your back-office systems in real time. Field tools are designed to be simple enough that crews actually use them, not tools that get abandoned after week one.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can construction software integrate with accounting systems like QuickBooks or Sage?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We build integrations with QuickBooks, Sage, Foundation, and other accounting platforms so job costs, payroll, and invoicing flow between your field systems and accounting without manual re-entry. Integration keeps job costing accurate and reduces the accounting team\'s administrative work.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the typical timeline for a construction software development project?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Construction software projects typically run 10–20 weeks depending on scope. A focused field operations or subcontractor portal may take 10–14 weeks. A comprehensive project management and job costing platform with accounting integration typically takes 16–20 weeks. We scope each project carefully before committing to a timeline.',
      },
    },
  ],
}

const problems = [
  {
    icon: MapPin,
    title: 'Field and Office Are Disconnected',
    description: 'Field crews report progress on paper or via text. Data reaches the office late, inconsistently, and without the structure needed for job costing and reporting.',
  },
  {
    icon: Users,
    title: 'Subcontractor Coordination Is Fragmented',
    description: 'Scope assignments, drawings, RFIs, and change orders go back and forth over email and phone. It\'s impossible to maintain a clean record across a large project.',
  },
  {
    icon: FileText,
    title: 'Job Costing Is Inaccurate or Delayed',
    description: 'Labor, material, and equipment costs trickle in slowly. By the time a job is costed, it\'s too late to adjust the approach on the current project.',
  },
  {
    icon: AlertCircle,
    title: 'Change Orders and Scope Are Hard to Track',
    description: 'Change requests happen informally, approvals are verbal, and the paper trail is thin. Disputes about what was approved and what was charged become common.',
  },
  {
    icon: Clock,
    title: 'Scheduling Is Manual and Reactive',
    description: 'Crew and equipment scheduling happens in spreadsheets or people\'s heads. Conflicts surface late and cause costly delays.',
  },
  {
    icon: BarChart3,
    title: 'Project Profitability Is Hard to See in Real Time',
    description: 'Understanding whether a project is tracking to margin requires manual data assembly. By the time problems are visible, it\'s often too late to course-correct.',
  },
]

const solutions = [
  {
    title: 'Field Operations and Mobile Crew Apps',
    description: 'Mobile-friendly tools for field crews — clock-in/out, daily reports, photo capture, material logging, equipment tracking, and issue flagging synced to back-office in real time.',
    icon: MapPin,
  },
  {
    title: 'Project Management Systems',
    description: 'Custom project management platforms tracking milestones, schedules, budgets, change orders, and team assignments across all active projects.',
    icon: HardHat,
  },
  {
    title: 'Subcontractor and Vendor Portals',
    description: 'Portals where subcontractors access work packages, submit bids, log progress, upload compliance documents, submit change order requests, and process invoices.',
    icon: Users,
  },
  {
    title: 'Estimating and Bid Management Tools',
    description: 'Custom estimating platforms that assemble bids from labor, material, and equipment databases and track bid status through award or loss.',
    icon: FileText,
  },
  {
    title: 'Job Costing and Profitability Dashboards',
    description: 'Real-time dashboards showing actual vs. budgeted costs by job, trade, and cost category — so project managers can see profitability while there\'s still time to act.',
    icon: BarChart3,
  },
  {
    title: 'Scheduling and Dispatch Systems',
    description: 'Visual scheduling tools for crews and equipment across multiple projects with conflict detection and automatic notification of changes.',
    icon: Clock,
  },
  {
    title: 'Change Order and RFI Tracking',
    description: 'Structured workflows for submitting, reviewing, approving, and documenting change orders and RFIs — with complete audit trails for each project.',
    icon: AlertCircle,
  },
  {
    title: 'Accounting System Integrations',
    description: 'Integrations with QuickBooks, Sage, Foundation, and other accounting platforms so job costs and invoicing flow automatically between field and finance.',
    icon: Zap,
  },
]

const relatedServices = [
  { title: 'Custom Software Development Services', href: '/services/custom-software-development-services' },
  { title: 'Portal Development Services', href: '/services/portal-development-services' },
  { title: 'Custom Application Development', href: '/services/custom-application-development' },
  { title: 'API Integration Services', href: '/services/api-integration-services' },
  { title: 'Business Systems Engineering' },
  { title: 'AI Automation Services', href: '/services/ai-automation-services' },
]

const faqs = [
  {
    question: 'What software does Syntecho build for construction and trade businesses?',
    answer: 'We build field operations platforms, project management systems, subcontractor and vendor portals, estimating and bid management tools, job costing dashboards, scheduling and dispatch systems, and document and drawing management solutions for construction companies, general contractors, specialty contractors, and trades businesses.',
  },
  {
    question: 'Why do construction businesses need custom software?',
    answer: 'Construction businesses operate across field teams, subcontractors, owners, and office staff — often across multiple active projects simultaneously. Generic project management tools aren\'t built for the job costing, change order tracking, subcontractor coordination, and compliance documentation specific to construction. Custom software matches your trade specialization, contract types, and field workflows rather than forcing you to adapt.',
  },
  {
    question: 'Can you build a subcontractor management portal?',
    answer: 'Yes. We build subcontractor portals where subs can receive work packages, submit bids, access drawings and specifications, log progress, submit change order requests, upload compliance documentation, and process invoices — all in a structured workflow that reduces back-and-forth and keeps records clean for each project.',
  },
  {
    question: 'Can you build a field operations app for our crews?',
    answer: 'Yes. We build mobile-friendly field apps where crews can clock in and out, view daily assignments, submit daily reports, upload photos, log materials and equipment, and flag issues — all synced to your back-office systems in real time. Field tools are designed to be simple enough that crews actually use them, not tools that get abandoned after week one.',
  },
  {
    question: 'Can construction software integrate with accounting systems like QuickBooks or Sage?',
    answer: 'Yes. We build integrations with QuickBooks, Sage, Foundation, and other accounting platforms so job costs, payroll, and invoicing flow between your field systems and accounting without manual re-entry. Integration keeps job costing accurate and reduces the accounting team\'s administrative work.',
  },
  {
    question: 'What is the typical timeline for a construction software development project?',
    answer: 'Construction software projects typically run 10–20 weeks depending on scope. A focused field operations or subcontractor portal may take 10–14 weeks. A comprehensive project management and job costing platform with accounting integration typically takes 16–20 weeks. We scope each project carefully before committing to a timeline.',
  },
]

export default function ConstructionTradesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-20 lg:pt-44 lg:pb-28">
        <div className="pointer-events-none absolute inset-0">
          <div className="grid-pattern absolute inset-0" />
          <div className="absolute top-20 left-1/3 h-[500px] w-[500px] rounded-full bg-primary/15 blur-[160px]" />
          <div className="vignette absolute inset-0" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 text-center">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Construction and Trades</span>
            <h1 className="mt-4 text-4xl font-bold leading-[1.1] tracking-tight text-foreground md:text-5xl lg:text-6xl text-balance">
              Software Development for Construction and Trades Businesses
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-foreground/60">
              We build custom field operations software, project management platforms, subcontractor portals, and job costing tools for general contractors, specialty contractors, and trades businesses.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/qualify?type=home-qualification"
                className="group inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90"
              >
                Book a Strategy Call <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-xl border border-primary/50 px-7 py-3.5 text-sm font-semibold text-primary transition-all hover:bg-primary/10"
              >
                Explore Our Services
              </Link>
            </div>
            <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-5 text-sm">
              {[
                'Field operations and mobile apps',
                'Project and job management',
                'Subcontractor portals',
                'Job costing dashboards',
                'Scheduling and dispatch systems',
              ].map((point) => (
                <div key={point} className="flex items-start gap-2 text-left text-xs md:text-sm">
                  <CheckCircle2 size={16} className="text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground/70">{point}</span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Problems */}
      <section className="relative py-24">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <div className="mb-16">
              <span className="text-sm font-semibold uppercase tracking-wider text-primary mb-2 block">The Challenge</span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
                Operational Challenges Construction and Trades Businesses Face
              </h2>
              <p className="text-lg text-foreground/60 max-w-3xl">
                Construction and trades businesses manage complex operations across field teams, subcontractors, suppliers, and owners — often simultaneously across multiple projects. Software development for construction and trades must bridge the field-to-office gap and give project managers the real-time visibility they need to keep projects profitable.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {problems.map((problem, index) => (
                <FadeIn key={problem.title} delay={index * 50}>
                  <div className="p-6 rounded-xl border border-border/50 bg-card/30 backdrop-blur-sm hover:border-primary/30 transition-colors">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <problem.icon size={24} className="text-primary" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">{problem.title}</h3>
                    <p className="text-sm text-foreground/60 leading-relaxed">{problem.description}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Solutions */}
      <section className="relative py-24 bg-card/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <div className="mb-16 max-w-3xl">
              <span className="text-sm font-semibold uppercase tracking-wider text-primary mb-2 block">What We Build</span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
                Construction Software Solutions We Develop
              </h2>
              <p className="text-lg text-foreground/60">
                We build the operational tools that connect field teams with office operations, give project managers real-time job visibility, and automate the workflows that currently depend on people manually moving information between systems.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {solutions.map((solution, index) => (
                <FadeIn key={solution.title} delay={index * 50}>
                  <div className="p-6 rounded-xl border border-border/50 bg-background/50">
                    <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                      <solution.icon size={18} className="text-primary flex-shrink-0" />
                      {solution.title}
                    </h3>
                    <p className="text-sm text-foreground/60 leading-relaxed">{solution.description}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Who We Work With */}
      <section className="relative py-24">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <div className="mb-12">
              <span className="text-sm font-semibold uppercase tracking-wider text-primary mb-2 block">Who We Work With</span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
                Construction and Trade Businesses We Support
              </h2>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {[
                { name: 'General Contractors', detail: 'Project management platforms, subcontractor portals, RFI and change order tracking, job costing dashboards' },
                { name: 'Specialty Contractors', detail: 'Trade-specific field tools, installation tracking, compliance documentation, material management' },
                { name: 'Residential Builders', detail: 'Buyer portals, selection management, construction progress tracking, punch list workflows' },
                { name: 'Mechanical, Electrical, and Plumbing Contractors', detail: 'Service dispatch, equipment tracking, permit management, field service apps' },
                { name: 'Commercial Construction Firms', detail: 'Multi-project dashboards, owner reporting portals, bid management, subcontractor coordination platforms' },
                { name: 'Property Maintenance and Service Companies', detail: 'Work order management, technician dispatch, customer portals, preventive maintenance scheduling' },
              ].map((item, index) => (
                <FadeIn key={item.name} delay={index * 50}>
                  <div className="p-6 rounded-xl border border-border/50 bg-card/50">
                    <h3 className="font-semibold text-foreground mb-2">{item.name}</h3>
                    <p className="text-sm text-foreground/60 leading-relaxed">{item.detail}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Approach */}
      <section className="relative py-24 bg-card/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <div className="mb-16 max-w-3xl">
              <span className="text-sm font-semibold uppercase tracking-wider text-primary mb-2 block">Our Process</span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
                How We Build Software for Construction and Trades
              </h2>
            </div>
            <div className="space-y-6">
              {[
                { title: 'Walk the workflow end-to-end', description: 'We start by understanding how your projects run from bid to closeout — how field crews report, how subcontractors are managed, how costs are tracked, and how information moves from field to office. Software designed without this context misses the real problems.' },
                { title: 'Design for field usability first', description: 'Field tools only work if crews use them. We design field-facing software to be simple, fast on mobile, and forgiving of the conditions on a jobsite — not just feature-complete.' },
                { title: 'Connect field and office in real time', description: 'The highest-value change for most construction businesses is getting accurate field data into office systems faster. We architect systems around this connection rather than treating field and office as separate tools.' },
                { title: 'Integrate with accounting and payroll', description: 'Job costing only works when field data flows to accounting automatically. We build integrations with your accounting system so costs are current without manual entry.' },
                { title: 'Build around your trade and contract type', description: 'A residential homebuilder has different software needs than a commercial MEP contractor. We build around your specific trade, contract structure, and project types.' },
              ].map((item, index) => (
                <FadeIn key={item.title} delay={index * 50}>
                  <div className="flex gap-6">
                    <div className="flex-shrink-0">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/15 border border-primary/30">
                        <span className="font-semibold text-sm text-primary">{index + 1}</span>
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg text-foreground mb-2">{item.title}</h3>
                      <p className="text-foreground/60 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Benefits */}
      <section className="relative py-24">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <div className="mb-16">
              <span className="text-sm font-semibold uppercase tracking-wider text-primary mb-2 block">Business Impact</span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
                What Better Operations Software Delivers for Construction
              </h2>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {[
                'Real-time job cost visibility so profitability issues surface while there\'s time to act',
                'Less office administrative work through automated field-to-back-office data flow',
                'Cleaner subcontractor records and fewer disputes over scope and change orders',
                'Better project manager visibility across multiple simultaneous projects',
                'Faster billing cycles through automated time and material capture',
                'Reduced rework from clearer communication of daily assignments and expectations',
              ].map((benefit, index) => (
                <FadeIn key={benefit} delay={index * 50}>
                  <div className="flex gap-3">
                    <CheckCircle2 size={20} className="text-primary flex-shrink-0 mt-0.5" />
                    <p className="text-foreground/80 leading-relaxed">{benefit}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Mid CTA */}
      <section className="relative py-20 bg-card/30">
        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <FadeIn>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground text-balance mb-4">
              Ready to Connect Your Field and Office Operations?
            </h2>
            <p className="text-foreground/60 mb-6 leading-relaxed">
              Let's walk through how your projects currently run and identify where software would make the biggest difference.
            </p>
            <Link
              href="/qualify?type=home-qualification"
              className="group inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90"
            >
              Book a Strategy Call <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative py-24">
        <div className="mx-auto max-w-4xl px-6">
          <FadeIn>
            <div className="mb-16 text-center">
              <span className="text-sm font-semibold uppercase tracking-wider text-primary mb-2 block">Questions?</span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
                Frequently Asked Questions
              </h2>
            </div>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <FadeIn key={faq.question} delay={index * 50}>
                  <details className="group rounded-xl border border-border/50 bg-card/30 p-6 hover:border-primary/30 transition-colors cursor-pointer">
                    <summary className="flex items-center justify-between font-semibold text-foreground list-none">
                      {faq.question}
                      <span className="ml-4 flex-shrink-0 transition-transform group-open:rotate-180">
                        <svg className="w-5 h-5 text-foreground/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </span>
                    </summary>
                    <p className="mt-4 text-foreground/70 leading-relaxed">{faq.answer}</p>
                  </details>
                </FadeIn>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Related Services */}
      <section className="relative py-24 bg-card/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <div className="mb-12 text-center">
              <span className="text-sm font-semibold uppercase tracking-wider text-primary mb-2 block">Related Services</span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
                Services We Use to Build Construction Software
              </h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedServices.map((service, index) => (
                <FadeIn key={service.title} delay={index * 50}>
                  {service.href ? (
                    <Link
                      href={service.href}
                      className="group p-6 rounded-xl border border-border/50 bg-background/50 hover:border-primary/30 hover:bg-card/50 transition-all"
                    >
                      <h3 className="font-semibold text-foreground flex items-center justify-between mb-2">
                        {service.title}
                        <ArrowRight size={18} className="opacity-0 group-hover:opacity-100 transition-opacity text-primary" />
                      </h3>
                      <p className="text-sm text-foreground/60">Learn more about this service</p>
                    </Link>
                  ) : (
                    <div className="p-6 rounded-xl border border-border/50 bg-background/50">
                      <h3 className="font-semibold text-foreground mb-2">{service.title}</h3>
                      <p className="text-sm text-foreground/60">Learn more about this service</p>
                    </div>
                  )}
                </FadeIn>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-24">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        </div>
        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance mb-6">
              Let's Build Operations Software That Works on the Jobsite and in the Office
            </h2>
            <p className="text-lg text-foreground/60 mb-8 leading-relaxed">
              Field-to-office disconnects, slow job costing, and manual subcontractor coordination slow construction businesses down. Let's define the right software for your operation.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/qualify?type=home-qualification"
                className="group inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90"
              >
                Book a Strategy Call <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/industries"
                className="inline-flex items-center gap-2 rounded-xl border border-primary/50 px-7 py-3.5 text-sm font-semibold text-primary transition-all hover:bg-primary/10"
              >
                View All Industries
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
