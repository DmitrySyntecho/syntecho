import Link from 'next/link'
import type { Metadata } from 'next'
import { Briefcase, ArrowRight, CheckCircle2, Clock, Users, FileText, TrendingUp, AlertCircle, BarChart3, Zap, Shield } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  alternates: {
    canonical: '/industries/professional-services-software-development',
  },
  title: 'Software Development for Professional Services Firms | Syntecho',
  description: 'Custom software development for professional services firms — law firms, consulting practices, staffing agencies, accounting firms, and advisory businesses. Build the operational systems your firm needs to scale.',
  keywords: 'software development for professional services, professional services software, law firm software development, consulting firm software, professional services operations software, custom software for professional services firms',
  openGraph: {
    title: 'Software Development for Professional Services Firms | Syntecho',
    description: 'Custom operational systems, client portals, and workflow software built for professional services businesses.',
    type: 'website',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What software do professional services firms typically need?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Professional services firms typically need project and engagement management systems, client portals for document sharing and communication, time tracking and billing automation, resource scheduling, and reporting dashboards. The specific needs depend on the firm type — law firms need matter management and document workflows; consulting firms need engagement tracking and deliverable management; staffing agencies need candidate and placement tracking.',
      },
    },
    {
      '@type': 'Question',
      name: 'Why do professional services firms need custom software instead of off-the-shelf tools?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Most off-the-shelf tools are built for generic workflows, not the specific engagement models, billing structures, and client management nuances of professional services. Custom software is built around how your firm actually operates — your service lines, engagement types, approval workflows, and client communication preferences. This reduces workarounds, improves efficiency, and gives clients a better experience.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can you build a client portal for our professional services firm?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We build secure client portals tailored to professional services firms — document sharing and e-signature, engagement status tracking, invoice and payment history, communication threads, and role-based access so each client sees only their own information. Portals reduce the back-and-forth of email communication and give clients self-service visibility.',
      },
    },
    {
      '@type': 'Question',
      name: 'What systems can you integrate with for professional services firms?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We commonly integrate with CRM platforms (Salesforce, HubSpot), accounting and billing software (QuickBooks, Xero, NetSuite), document management systems, ERP platforms, project management tools, and communication platforms. Integration ensures data flows between systems without manual export and re-entry.',
      },
    },
    {
      '@type': 'Question',
      name: 'How do you handle data security for professional services software?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Professional services firms handle confidential client data, so security is built into our approach from the start. This includes role-based access control, encrypted data storage and transmission, audit logging, secure document storage, and access monitoring. We design systems that protect sensitive information while remaining practical to use.',
      },
    },
    {
      '@type': 'Question',
      name: 'What does the software development process look like for a professional services firm?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We start with a discovery session to understand your workflows, engagement types, pain points, and reporting needs. We then design the solution architecture, build in iterative sprints with your feedback, handle integration with existing systems, and support launch. Most professional services projects run 8–20 weeks depending on scope.',
      },
    },
  ],
}

const problems = [
  {
    icon: Clock,
    title: 'Billing and Time Tracking Is Manual',
    description: 'Time gets logged inconsistently, billing takes days to process, and revenue leakage from unbilled work is a persistent problem.',
  },
  {
    icon: FileText,
    title: 'Client Communication Is Fragmented',
    description: 'Documents, approvals, status updates, and deliverables scattered across email threads. Clients don\'t have self-service visibility.',
  },
  {
    icon: Users,
    title: 'Resource Utilization Is Hard to Manage',
    description: 'No clear view of who is working on what, who has capacity, and how utilization trends are affecting profitability.',
  },
  {
    icon: AlertCircle,
    title: 'Engagement Oversight Is Reactive',
    description: 'Project status, milestone tracking, and scope creep are managed manually. Issues surface late instead of being caught early.',
  },
  {
    icon: BarChart3,
    title: 'Reporting Requires Manual Assembly',
    description: 'KPIs like utilization, realization rate, and revenue per engagement require pulling data from multiple systems and building reports by hand.',
  },
  {
    icon: TrendingUp,
    title: 'Scaling Adds Process Complexity',
    description: 'What works at 20 people breaks at 60. Systems that were manageable become bottlenecks as the firm grows.',
  },
]

const solutions = [
  {
    title: 'Engagement and Project Management Systems',
    description: 'Custom platforms that track every engagement from proposal to close — milestones, deliverables, scope changes, and team assignments in one place.',
    icon: Briefcase,
  },
  {
    title: 'Client Portals',
    description: 'Secure portals where clients track engagement status, access documents, review invoices, sign approvals, and communicate with your team — all without email chains.',
    icon: Users,
  },
  {
    title: 'Time Tracking and Billing Automation',
    description: 'Integrated time capture connected to billing workflows. Eliminate manual billing prep, reduce unbilled work, and speed up invoicing.',
    icon: Clock,
  },
  {
    title: 'Resource Scheduling and Utilization Dashboards',
    description: 'Visibility into team capacity, project assignments, and utilization rates. Plan staffing across engagements without spreadsheets.',
    icon: BarChart3,
  },
  {
    title: 'Document Workflow and Approval Systems',
    description: 'Structured workflows for document creation, review, approval, and e-signature. Documents move through defined stages without getting lost.',
    icon: FileText,
  },
  {
    title: 'CRM and Pipeline Management',
    description: 'Track prospects, proposals, and client relationships through a pipeline tailored to professional services sales cycles.',
    icon: TrendingUp,
  },
  {
    title: 'Financial Reporting and KPI Dashboards',
    description: 'Real-time dashboards showing realization rate, utilization, revenue per partner, and margin by service line — without manual reports.',
    icon: BarChart3,
  },
  {
    title: 'System Integrations',
    description: 'Connect your CRM, billing software, document management, and ERP so data flows cleanly across your operations.',
    icon: Zap,
  },
]

const relatedServices = [
  { title: 'Custom Software Development Services', href: '/services/custom-software-development-services' },
  { title: 'Portal Development Services', href: '/services/portal-development-services' },
  { title: 'Custom Application Development', href: '/services/custom-application-development' },
  { title: 'API Integration Services', href: '/services/api-integration-services' },
  { title: 'Software Development Consulting', href: '/services/software-development-consulting' },
  { title: 'AI Automation Services', href: '/services/ai-automation-services' },
]

const faqs = [
  {
    question: 'What software do professional services firms typically need?',
    answer: 'Professional services firms typically need project and engagement management systems, client portals for document sharing and communication, time tracking and billing automation, resource scheduling, and reporting dashboards. The specific needs depend on the firm type — law firms need matter management and document workflows; consulting firms need engagement tracking and deliverable management; staffing agencies need candidate and placement tracking.',
  },
  {
    question: 'Why do professional services firms need custom software instead of off-the-shelf tools?',
    answer: 'Most off-the-shelf tools are built for generic workflows, not the specific engagement models, billing structures, and client management nuances of professional services. Custom software is built around how your firm actually operates — your service lines, engagement types, approval workflows, and client communication preferences. This reduces workarounds, improves efficiency, and gives clients a better experience.',
  },
  {
    question: 'Can you build a client portal for our professional services firm?',
    answer: 'Yes. We build secure client portals tailored to professional services firms — document sharing and e-signature, engagement status tracking, invoice and payment history, communication threads, and role-based access so each client sees only their own information. Portals reduce the back-and-forth of email communication and give clients self-service visibility.',
  },
  {
    question: 'What systems can you integrate with for professional services firms?',
    answer: 'We commonly integrate with CRM platforms (Salesforce, HubSpot), accounting and billing software (QuickBooks, Xero, NetSuite), document management systems, ERP platforms, project management tools, and communication platforms. Integration ensures data flows between systems without manual export and re-entry.',
  },
  {
    question: 'How do you handle data security for professional services software?',
    answer: 'Professional services firms handle confidential client data, so security is built into our approach from the start. This includes role-based access control, encrypted data storage and transmission, audit logging, secure document storage, and access monitoring. We design systems that protect sensitive information while remaining practical to use.',
  },
  {
    question: 'What does the software development process look like for a professional services firm?',
    answer: 'We start with a discovery session to understand your workflows, engagement types, pain points, and reporting needs. We then design the solution architecture, build in iterative sprints with your feedback, handle integration with existing systems, and support launch. Most professional services projects run 8–20 weeks depending on scope.',
  },
]

export default function ProfessionalServicesPage() {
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
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Professional Services</span>
            <h1 className="mt-4 text-4xl font-bold leading-[1.1] tracking-tight text-foreground md:text-5xl lg:text-6xl text-balance">
              Software Development for Professional Services Firms
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-foreground/60">
              We build custom software for law firms, consulting practices, staffing agencies, accounting firms, and advisory businesses — operational systems that support how your firm actually runs.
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
                'Engagement and project management',
                'Client portals and self-service',
                'Billing and time tracking automation',
                'Resource scheduling and utilization',
                'CRM and pipeline systems',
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
                Operational Challenges Professional Services Firms Face
              </h2>
              <p className="text-lg text-foreground/60 max-w-3xl">
                Professional services firms operate on relationships, expertise, and execution. When the operational systems don't support the work — billing is slow, client visibility is poor, resources are untracked — it limits the firm's ability to grow and serve clients well. Software development for professional services firms addresses these operational gaps directly.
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

      {/* What We Build */}
      <section className="relative py-24 bg-card/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <div className="mb-16 max-w-3xl">
              <span className="text-sm font-semibold uppercase tracking-wider text-primary mb-2 block">What We Build</span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
                Custom Software Solutions for Professional Services
              </h2>
              <p className="text-lg text-foreground/60">
                We build the systems that professional services firms need to operate efficiently, serve clients well, and scale without adding proportional overhead. Each solution is designed around your firm's specific engagement model, service lines, and workflows.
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
                Professional Services Firms We Support
              </h2>
              <p className="text-lg text-foreground/60 max-w-3xl">
                Custom software development for professional services covers a wide range of firm types. While every firm has unique needs, many operational challenges are shared across the sector.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {[
                { name: 'Law Firms', detail: 'Matter management, document workflows, client communication portals, billing integration' },
                { name: 'Consulting Firms', detail: 'Engagement tracking, deliverable management, utilization dashboards, proposal-to-project workflows' },
                { name: 'Staffing and Recruiting Agencies', detail: 'Candidate tracking, placement management, client portals, timesheet and billing automation' },
                { name: 'Accounting and CPA Firms', detail: 'Client portals, document collection workflows, deadline tracking, billing systems' },
                { name: 'Financial Advisory Firms', detail: 'Client relationship systems, reporting portals, compliance document management, scheduling' },
                { name: 'IT and Technology Consulting', detail: 'SOW management, ticketing integration, project dashboards, client reporting portals' },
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

      {/* Our Approach */}
      <section className="relative py-24 bg-card/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <div className="mb-16 max-w-3xl">
              <span className="text-sm font-semibold uppercase tracking-wider text-primary mb-2 block">Our Approach</span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
                How We Approach Software Development for Professional Services
              </h2>
            </div>
            <div className="space-y-6">
              {[
                { title: 'Start with your engagement model', description: 'Every professional services firm has a unique way of structuring and delivering work. We begin by understanding your service lines, engagement types, client relationship structure, and billing model before designing anything.' },
                { title: 'Map the operational workflows', description: 'We document the full lifecycle — from prospect to engagement to delivery to billing to renewal. We identify where work gets delayed, where information gets lost, and where manual work is filling the gaps.' },
                { title: 'Design around the team, not just the software', description: 'Professional services software must be adopted by professionals who have limited patience for clunky tools. We design for usability and practical adoption, not just feature completeness.' },
                { title: 'Integrate with existing systems', description: 'Most firms already have billing software, a CRM, document storage, and communication tools. We build systems that connect to what you have rather than requiring wholesale replacement.' },
                { title: 'Build incrementally with real feedback', description: 'We develop in iterative sprints so you see working software early, can provide feedback, and can adjust priorities as needs become clearer during the project.' },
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
                What Better Software Means for Your Firm
              </h2>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {[
                'Faster billing cycles and reduced revenue leakage from unbilled work',
                'Better client experience through self-service portals and visibility',
                'Improved resource utilization and capacity planning',
                'Reduced administrative burden on billable professionals',
                'Cleaner data across CRM, billing, and project systems',
                'Scalable operations that don\'t require proportional headcount increases',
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

      {/* Mid-page CTA */}
      <section className="relative py-20 bg-card/30">
        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <FadeIn>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground text-balance mb-4">
              Ready to Talk About Your Firm's Software Needs?
            </h2>
            <p className="text-foreground/60 mb-6 leading-relaxed">
              We'll help you identify the highest-impact operational improvements and the right approach to building them.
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
                Services We Use to Build These Solutions
              </h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedServices.map((service, index) => (
                <FadeIn key={service.title} delay={index * 50}>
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
              Let's Build Software That Supports How Your Firm Operates
            </h2>
            <p className="text-lg text-foreground/60 mb-8 leading-relaxed">
              Disconnected systems, manual billing processes, and limited client visibility slow firms down. Let's define the right software strategy for your practice and build it properly.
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
