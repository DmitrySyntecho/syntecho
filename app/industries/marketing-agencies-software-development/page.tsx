import Link from 'next/link'
import type { Metadata } from 'next'
import { Megaphone, ArrowRight, CheckCircle2, Clock, Users, FileText, TrendingUp, AlertCircle, BarChart3, Zap } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  alternates: {
    canonical: '/industries/marketing-agencies-software-development',
  },
  title: 'Software Development for Marketing Agencies | Syntecho',
  description: 'Custom software development for marketing agencies — client reporting portals, campaign management systems, approval workflows, and operational platforms built for agency scale.',
  keywords: 'software development for marketing agencies, marketing agency software, agency management software, client reporting portal for agencies, campaign management software, agency operations software, custom software for marketing agencies',
  openGraph: {
    title: 'Software Development for Marketing Agencies | Syntecho',
    description: 'Custom operational systems, client portals, and campaign management tools built for agency operations.',
    type: 'website',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What software do marketing agencies typically need?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Marketing agencies typically need client reporting portals, campaign tracking dashboards, project and workflow management systems, approval and feedback tools, resource scheduling platforms, and billing automation. The specific tools depend on the agency type — media buying agencies need spend tracking and campaign reporting; creative agencies need review and approval workflows; full-service agencies need integrated operations platforms covering all of these.',
      },
    },
    {
      '@type': 'Question',
      name: 'Why do marketing agencies need custom software instead of off-the-shelf tools?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Generic project management and reporting tools aren\'t built for agency-specific workflows like multi-client campaign management, white-labeled client portals, tiered approval processes, or retainer-based billing. Custom software is built around your agency\'s service model, client communication preferences, and internal processes — reducing tool sprawl and improving team and client experience.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can you build a white-labeled client portal for our agency?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We build branded client portals where clients log in under your agency\'s domain and branding to view campaign performance, access reports, approve deliverables, and communicate with your team. Portals give clients real-time visibility without requiring manual reporting, and they reinforce your agency\'s brand in every client interaction.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can you integrate our agency software with marketing platforms?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We build integrations with advertising platforms (Google Ads, Meta, LinkedIn), analytics tools (Google Analytics, Looker Studio), CRM systems (HubSpot, Salesforce), project management tools, and accounting software. Integration pulls data automatically into dashboards and reports so your team isn\'t manually assembling client reports.',
      },
    },
    {
      '@type': 'Question',
      name: 'How does agency software development improve client retention?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Clients who have real-time access to campaign performance, clear visibility into project status, and smooth communication with your team feel more confident in the agency relationship. Self-service portals reduce the "what\'s going on" emails, and automated reporting reinforces the value your agency is delivering. Better transparency and communication directly support client retention.',
      },
    },
    {
      '@type': 'Question',
      name: 'What does the development process look like for agency software?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We start by mapping your agency\'s workflows — how clients are onboarded, how campaigns are managed, how approvals happen, how reports are generated, and how billing works. We then design and build in iterative sprints, integrating with your existing tools and getting your team\'s feedback throughout. Most agency software projects run 8–16 weeks depending on complexity.',
      },
    },
  ],
}

const problems = [
  {
    icon: BarChart3,
    title: 'Client Reporting Is Slow and Manual',
    description: 'Teams spend hours every week pulling data from ad platforms, assembling slide decks, and emailing reports. It\'s not scalable.',
  },
  {
    icon: AlertCircle,
    title: 'Approval Workflows Are Fragmented',
    description: 'Creative reviews happen over email and comment threads. It\'s hard to track versions, collect sign-offs, and keep projects moving.',
  },
  {
    icon: Users,
    title: 'Resource Planning Is Opaque',
    description: 'No clear picture of who is on which account, who has capacity, or where the team is over-allocated until it becomes a problem.',
  },
  {
    icon: Clock,
    title: 'Billing and Retainer Tracking Is Inconsistent',
    description: 'Retainer hours, ad spend reconciliation, and invoice generation are managed inconsistently across account managers.',
  },
  {
    icon: FileText,
    title: 'Client Onboarding Takes Too Long',
    description: 'Collecting briefs, brand assets, access credentials, and approval contacts happens in email chains. Each new client takes significant coordination time.',
  },
  {
    icon: TrendingUp,
    title: 'Growing the Agency Doesn\'t Scale Well',
    description: 'Adding clients multiplies the manual work — more reports to build, more approvals to chase, more invoices to send by hand.',
  },
]

const solutions = [
  {
    title: 'Client Reporting Portals',
    description: 'Branded portals where clients log in to view live campaign performance, download reports, and track KPIs — without your team assembling anything manually.',
    icon: BarChart3,
  },
  {
    title: 'Campaign and Project Management Systems',
    description: 'Custom platforms that track campaigns, deliverables, deadlines, budgets, and team assignments across every client account.',
    icon: Megaphone,
  },
  {
    title: 'Creative Review and Approval Workflows',
    description: 'Structured review flows where clients comment on, request revisions to, and approve deliverables inside a single platform — with version tracking and sign-off audit trails.',
    icon: FileText,
  },
  {
    title: 'Agency Operations Dashboards',
    description: 'Internal dashboards showing resource utilization, account profitability, retainer burn rates, and team capacity across the agency.',
    icon: TrendingUp,
  },
  {
    title: 'Client Onboarding Platforms',
    description: 'Self-service onboarding flows that collect briefs, brand assets, access credentials, and account information in a structured way, reducing manual coordination.',
    icon: Users,
  },
  {
    title: 'Billing and Retainer Automation',
    description: 'Automated invoice generation, retainer tracking, ad spend reconciliation, and billing workflows connected to your accounting system.',
    icon: Clock,
  },
  {
    title: 'Marketing Platform Integrations',
    description: 'Direct connections to Google Ads, Meta, LinkedIn, HubSpot, and analytics platforms so data flows into dashboards automatically.',
    icon: Zap,
  },
  {
    title: 'White-Label Client Platforms',
    description: 'Fully branded portals and tools that look and feel like your agency\'s product — not a third-party tool your clients log into.',
    icon: Megaphone,
  },
]

const relatedServices = [
  { title: 'Custom Software Development Services', href: '/services/custom-software-development-services' },
  { title: 'Portal Development Services', href: '/services/portal-development-services' },
  { title: 'API Integration Services', href: '/services/api-integration-services' },
  { title: 'AI Automation Services', href: '/services/ai-automation-services' },
  { title: 'Custom Application Development', href: '/services/custom-application-development' },
  { title: 'Software Development Consulting', href: '/services/software-development-consulting' },
]

const faqs = [
  {
    question: 'What software do marketing agencies typically need?',
    answer: 'Marketing agencies typically need client reporting portals, campaign tracking dashboards, project and workflow management systems, approval and feedback tools, resource scheduling platforms, and billing automation. The specific tools depend on the agency type — media buying agencies need spend tracking and campaign reporting; creative agencies need review and approval workflows; full-service agencies need integrated operations platforms covering all of these.',
  },
  {
    question: 'Why do marketing agencies need custom software instead of off-the-shelf tools?',
    answer: 'Generic project management and reporting tools aren\'t built for agency-specific workflows like multi-client campaign management, white-labeled client portals, tiered approval processes, or retainer-based billing. Custom software is built around your agency\'s service model, client communication preferences, and internal processes — reducing tool sprawl and improving team and client experience.',
  },
  {
    question: 'Can you build a white-labeled client portal for our agency?',
    answer: 'Yes. We build branded client portals where clients log in under your agency\'s domain and branding to view campaign performance, access reports, approve deliverables, and communicate with your team. Portals give clients real-time visibility without requiring manual reporting, and they reinforce your agency\'s brand in every client interaction.',
  },
  {
    question: 'Can you integrate our agency software with marketing platforms?',
    answer: 'Yes. We build integrations with advertising platforms (Google Ads, Meta, LinkedIn), analytics tools (Google Analytics, Looker Studio), CRM systems (HubSpot, Salesforce), project management tools, and accounting software. Integration pulls data automatically into dashboards and reports so your team isn\'t manually assembling client reports.',
  },
  {
    question: 'How does agency software development improve client retention?',
    answer: 'Clients who have real-time access to campaign performance, clear visibility into project status, and smooth communication with your team feel more confident in the agency relationship. Self-service portals reduce the "what\'s going on" emails, and automated reporting reinforces the value your agency is delivering. Better transparency and communication directly support client retention.',
  },
  {
    question: 'What does the development process look like for agency software?',
    answer: 'We start by mapping your agency\'s workflows — how clients are onboarded, how campaigns are managed, how approvals happen, how reports are generated, and how billing works. We then design and build in iterative sprints, integrating with your existing tools and getting your team\'s feedback throughout. Most agency software projects run 8–16 weeks depending on complexity.',
  },
]

export default function MarketingAgenciesPage() {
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
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Marketing Agencies</span>
            <h1 className="mt-4 text-4xl font-bold leading-[1.1] tracking-tight text-foreground md:text-5xl lg:text-6xl text-balance">
              Software Development for Marketing Agencies
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-foreground/60">
              We build custom client portals, campaign management systems, approval workflows, and operational platforms for marketing agencies that need to scale delivery without scaling manual work.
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
                'Client reporting portals',
                'Campaign tracking systems',
                'Creative approval workflows',
                'Resource and utilization dashboards',
                'Billing and retainer automation',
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
                Why Marketing Agencies Need Better Software
              </h2>
              <p className="text-lg text-foreground/60 max-w-3xl">
                Agencies grow by winning clients and delivering results. But operational complexity grows with the client roster — more reports to send, more approvals to chase, more accounts to manage. Software development for marketing agencies addresses the operational gaps that limit growth and client experience.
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
                Agency Software Solutions We Develop
              </h2>
              <p className="text-lg text-foreground/60">
                From client-facing portals to internal operations platforms, we build the tools agencies need to deliver better work at scale without adding proportional overhead.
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

      {/* Agency Types */}
      <section className="relative py-24">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <div className="mb-12">
              <span className="text-sm font-semibold uppercase tracking-wider text-primary mb-2 block">Who We Work With</span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
                Types of Marketing Agencies We Support
              </h2>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {[
                { name: 'Digital Marketing Agencies', detail: 'Campaign management, ad spend tracking, performance dashboards, client reporting portals' },
                { name: 'Creative and Design Agencies', detail: 'Review and approval workflows, asset management, project tracking, client feedback systems' },
                { name: 'Media Buying Agencies', detail: 'Media plan management, spend reconciliation, vendor portals, performance reporting' },
                { name: 'PR and Communications Agencies', detail: 'Coverage tracking, campaign reporting, client communication portals, deliverable management' },
                { name: 'SEO and Content Agencies', detail: 'Keyword tracking dashboards, content workflow tools, deliverable approval, performance reporting' },
                { name: 'Full-Service Agencies', detail: 'Integrated agency management platforms covering all service lines, billing, and client communication' },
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
                How We Build Software for Agencies
              </h2>
            </div>
            <div className="space-y-6">
              {[
                { title: 'Map your client delivery model', description: 'We start by understanding how your agency manages accounts, delivers services, communicates with clients, and tracks performance. Every agency operates differently — your software should reflect how you work.' },
                { title: 'Identify the manual work to eliminate', description: 'We map where your team spends time on work that software should handle: report assembly, approval chasing, invoice generation, status updates. These are the highest-impact targets.' },
                { title: 'Design for the client experience too', description: 'Client-facing tools need to be clear, professional, and easy to use. We design portals and reporting tools that your clients will actually engage with.' },
                { title: 'Integrate with your existing tool stack', description: 'We connect to your ad platforms, analytics tools, CRM, and accounting software so data flows automatically rather than requiring manual aggregation.' },
                { title: 'Build and iterate based on real usage', description: 'We build in sprints, get your account managers using early versions, and iterate based on what\'s working and what needs refinement before full rollout.' },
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
                What Better Agency Software Delivers
              </h2>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {[
                'Less time spent on manual reporting each week',
                'Faster client approval cycles and fewer revision rounds',
                'Better visibility into retainer utilization and account profitability',
                'Improved client experience and retention',
                'Consistent, professional client communication',
                'Operational capacity to grow the client roster without growing headcount proportionally',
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
              Ready to Build Smarter Agency Operations?
            </h2>
            <p className="text-foreground/60 mb-6 leading-relaxed">
              Let's talk about your agency's workflow challenges and what software would make the biggest difference.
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
              Let's Build the Operating System for Your Agency
            </h2>
            <p className="text-lg text-foreground/60 mb-8 leading-relaxed">
              Manual reporting, fragmented approvals, and opaque operations limit agency growth. Let's define what software would make the biggest difference and build it properly.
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
