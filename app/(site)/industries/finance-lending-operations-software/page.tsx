import Link from 'next/link'
import type { Metadata } from 'next'
import { TrendingUp, ArrowRight, CheckCircle2, Clock, Users, FileText, AlertCircle, BarChart3, Zap, Shield, DollarSign } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  alternates: {
    canonical: '/industries/finance-lending-operations-software',
  },
  title: 'Software Development for Finance and Lending Operations | Syntecho',
  description: 'Custom software for lenders and financial services firms — loan origination platforms, borrower portals, underwriting tools, and compliance workflow automation.',
  keywords: 'software development for finance, lending operations software, loan origination software development, borrower portal development, fintech software development, financial services software, custom lending software, underwriting software development',
  openGraph: {
    title: 'Software Development for Finance and Lending Operations | Syntecho',
    description: 'Loan origination platforms, borrower portals, underwriting tools, and compliance workflows for lenders and financial services firms.',
    type: 'website',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What types of finance and lending software does Syntecho build?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We build loan origination systems, borrower portals, underwriting workflow tools, compliance management platforms, financial reporting dashboards, payment and billing automation, and operations software for lenders, private credit firms, fintech companies, and financial advisory businesses. We focus on operational and client-facing software, not regulated trading or core banking systems.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can you build a loan origination system for our lending business?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We build custom loan origination systems tailored to your loan products, underwriting criteria, and workflow requirements. This includes borrower-facing application flows, document collection and verification, underwriting decision workflows, compliance checklist automation, and pipeline management for your lending team. We design the system around your specific products rather than forcing you into a generic LOS template.',
      },
    },
    {
      '@type': 'Question',
      name: 'How do you handle compliance requirements in financial software?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We build compliance considerations into the architecture of financial software — audit trails, access logging, data retention controls, and workflow enforcement that ensures required steps aren\'t skipped. We work with your compliance team to understand the specific requirements for your loan products and jurisdictions. We are not a compliance or legal firm, but we build systems that support compliant operations and document the workflows for your compliance review.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can you build a borrower or client portal for our financial services firm?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We build secure portals where borrowers or clients can submit applications, upload documents, track application and loan status, view statements and payment history, and communicate with your team. Portals reduce manual back-and-forth, improve the client experience, and give your team less administrative work per account.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can you integrate our lending software with credit bureaus, payment processors, or our LOS?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We build integrations with credit bureau APIs (Equifax, Experian, TransUnion), payment processors, bank verification services (Plaid), document signing platforms (DocuSign), and core LOS systems where APIs are available. Integration reduces manual data entry and creates a more automated, consistent origination and servicing workflow.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the difference between custom lending software and off-the-shelf loan origination systems?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Off-the-shelf LOS platforms are built for conventional loan products and standard underwriting workflows. If your lending business has non-standard products, complex underwriting criteria, unique borrower experiences, or specialized compliance requirements, a generic LOS often requires significant workarounds or expensive customization. Custom software is built around your exact products, workflows, and growth plans from the start.',
      },
    },
  ],
}

const problems = [
  {
    icon: FileText,
    title: 'Application and Origination Workflows Are Manual',
    description: 'Loan applications arrive by email, documents are collected over phone and fax, and underwriting teams work through spreadsheets and manual checklists.',
  },
  {
    icon: Clock,
    title: 'Closing Times Are Slower Than They Should Be',
    description: 'Manual document collection, approval routing, and compliance steps stretch timelines and create borrower frustration.',
  },
  {
    icon: AlertCircle,
    title: 'Compliance Tracking Is Inconsistent',
    description: 'Compliance steps depend on individuals following checklists rather than systems that enforce required actions before advancing a loan.',
  },
  {
    icon: Users,
    title: 'Borrower Experience Is Fragmented',
    description: 'Borrowers don\'t have visibility into application status, are asked for documents repeatedly, and communicate through email with no structured flow.',
  },
  {
    icon: BarChart3,
    title: 'Portfolio Visibility Is Limited',
    description: 'Pipeline reporting, portfolio performance, and operational KPIs require manual data assembly from multiple disconnected systems.',
  },
  {
    icon: Shield,
    title: 'Systems Don\'t Support Your Specific Products',
    description: 'Off-the-shelf LOS platforms are built for conventional products. Specialized or non-standard loan products require constant workarounds.',
  },
]

const solutions = [
  {
    title: 'Loan Origination Systems',
    description: 'End-to-end origination platforms tailored to your loan products — application intake, document collection, underwriting workflow, compliance checklists, and closing coordination.',
    icon: DollarSign,
  },
  {
    title: 'Borrower and Client Portals',
    description: 'Secure portals where borrowers submit applications, upload documents, track status, view loan details, and communicate with your team — reducing manual back-and-forth.',
    icon: Users,
  },
  {
    title: 'Underwriting Workflow Tools',
    description: 'Structured underwriting workflows with decision support, condition tracking, document checklist enforcement, and approval routing built for your criteria.',
    icon: FileText,
  },
  {
    title: 'Compliance Management Platforms',
    description: 'Workflow systems that enforce required compliance steps, maintain audit trails, manage document retention, and support examination readiness.',
    icon: Shield,
  },
  {
    title: 'Pipeline and Portfolio Dashboards',
    description: 'Real-time dashboards showing pipeline stage distribution, origination volume, conversion rates, portfolio performance, and operational KPIs.',
    icon: BarChart3,
  },
  {
    title: 'Payment and Servicing Automation',
    description: 'Automated payment processing, billing workflows, payment reminders, delinquency tracking, and servicing communications.',
    icon: Clock,
  },
  {
    title: 'Third-Party Integrations',
    description: 'Integrations with credit bureaus, bank verification services (Plaid), e-signature platforms (DocuSign), payment processors, and core banking systems.',
    icon: Zap,
  },
  {
    title: 'Financial Reporting Tools',
    description: 'Custom reporting platforms that aggregate data across origination, servicing, and operations for investor reporting, regulatory filings, and management dashboards.',
    icon: TrendingUp,
  },
]

const relatedServices = [
  { title: 'Custom Software Development Services', href: '/services/custom-software-development-services' },
  { title: 'Portal Development Services', href: '/services/portal-development-services' },
  { title: 'API Integration Services', href: '/services/api-integration-services' },
  { title: 'Custom Application Development', href: '/services/custom-application-development' },
  { title: 'Software Development Consulting', href: '/services/software-development-consulting' },
  { title: 'Business Systems Engineering' },
]

const faqs = [
  {
    question: 'What types of finance and lending software does Syntecho build?',
    answer: 'We build loan origination systems, borrower portals, underwriting workflow tools, compliance management platforms, financial reporting dashboards, payment and billing automation, and operations software for lenders, private credit firms, fintech companies, and financial advisory businesses. We focus on operational and client-facing software, not regulated trading or core banking systems.',
  },
  {
    question: 'Can you build a loan origination system for our lending business?',
    answer: 'Yes. We build custom loan origination systems tailored to your loan products, underwriting criteria, and workflow requirements. This includes borrower-facing application flows, document collection and verification, underwriting decision workflows, compliance checklist automation, and pipeline management for your lending team. We design the system around your specific products rather than forcing you into a generic LOS template.',
  },
  {
    question: 'How do you handle compliance requirements in financial software?',
    answer: 'We build compliance considerations into the architecture of financial software — audit trails, access logging, data retention controls, and workflow enforcement that ensures required steps aren\'t skipped. We work with your compliance team to understand the specific requirements for your loan products and jurisdictions. We are not a compliance or legal firm, but we build systems that support compliant operations and document the workflows for your compliance review.',
  },
  {
    question: 'Can you build a borrower or client portal for our financial services firm?',
    answer: 'Yes. We build secure portals where borrowers or clients can submit applications, upload documents, track application and loan status, view statements and payment history, and communicate with your team. Portals reduce manual back-and-forth, improve the client experience, and give your team less administrative work per account.',
  },
  {
    question: 'Can you integrate our lending software with credit bureaus, payment processors, or our LOS?',
    answer: 'Yes. We build integrations with credit bureau APIs (Equifax, Experian, TransUnion), payment processors, bank verification services (Plaid), document signing platforms (DocuSign), and core LOS systems where APIs are available. Integration reduces manual data entry and creates a more automated, consistent origination and servicing workflow.',
  },
  {
    question: 'What is the difference between custom lending software and off-the-shelf loan origination systems?',
    answer: 'Off-the-shelf LOS platforms are built for conventional loan products and standard underwriting workflows. If your lending business has non-standard products, complex underwriting criteria, unique borrower experiences, or specialized compliance requirements, a generic LOS often requires significant workarounds or expensive customization. Custom software is built around your exact products, workflows, and growth plans from the start.',
  },
]

export default function FinanceLendingPage() {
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
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Finance and Lending</span>
            <h1 className="mt-4 text-4xl font-bold leading-[1.1] tracking-tight text-foreground md:text-5xl lg:text-6xl text-balance">
              Software Development for Finance and Lending Operations
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-foreground/60">
              We build custom loan origination platforms, borrower portals, underwriting tools, compliance workflows, and operational systems for lenders, private credit firms, fintech businesses, and financial services organizations.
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
                'Loan origination systems',
                'Borrower and client portals',
                'Underwriting workflow tools',
                'Compliance and audit infrastructure',
                'Portfolio and pipeline dashboards',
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
                Operational Challenges Finance and Lending Businesses Face
              </h2>
              <p className="text-lg text-foreground/60 max-w-3xl">
                Lending and financial services businesses operate under compliance pressure, competitive speed expectations, and borrower experience demands that generic software tools can't adequately address. Software development for finance and lending must account for both the operational complexity and the compliance environment specific to these businesses.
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
                Finance and Lending Software Solutions We Develop
              </h2>
              <p className="text-lg text-foreground/60">
                From loan origination to portfolio management, we build the systems that lending and financial services businesses need to operate efficiently, serve borrowers well, and maintain compliance.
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
                Finance and Lending Businesses We Support
              </h2>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {[
                { name: 'Private and Alternative Lenders', detail: 'Origination platforms, underwriting tools, borrower portals, and servicing workflows for non-bank lending businesses' },
                { name: 'Commercial and Real Estate Lenders', detail: 'Deal management systems, borrower portals, document workflows, and portfolio reporting for CRE and commercial lending' },
                { name: 'Consumer Lending Platforms', detail: 'Digital application flows, automated decisioning workflows, borrower self-service portals, and payment automation' },
                { name: 'Financial Advisory and Wealth Management', detail: 'Client portals, reporting dashboards, document management, and CRM tools for advisory practices' },
                { name: 'Fintech and Embedded Finance', detail: 'API-first lending infrastructure, white-label borrower experiences, and financial data integrations' },
                { name: 'Insurance and Specialty Finance', detail: 'Policy management systems, agent portals, claims workflows, and compliance tracking tools' },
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
                How We Build Lending and Finance Software
              </h2>
            </div>
            <div className="space-y-6">
              {[
                { title: 'Map your loan products and workflows', description: 'We start with your specific loan products, underwriting criteria, compliance requirements, and borrower journey. Lending software must match your actual business model, not a generic template.' },
                { title: 'Identify compliance requirements upfront', description: 'We work with your compliance team early to understand what workflows must be enforced, what audit trails are required, and what data retention rules apply. Compliance is designed in, not added on.' },
                { title: 'Design the borrower and team experience together', description: 'Good lending software serves both borrowers (clean application experience, clear status visibility) and your internal team (efficient underwriting tools, clear pipeline management). We design both sides.' },
                { title: 'Build integrations with your existing systems', description: 'Credit bureaus, bank verification services, e-signature platforms, payment processors, and existing LOS tools — we connect what you already have rather than requiring wholesale replacement.' },
                { title: 'Build and test incrementally', description: 'We develop in iterative sprints, testing workflows with your team throughout. Financial software requires careful validation before going live — we build time into the process for this.' },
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
                What Better Lending Software Delivers
              </h2>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {[
                'Faster loan closing cycles through streamlined origination workflows',
                'Improved borrower experience leading to better referrals and conversion',
                'Stronger compliance posture through enforced workflows and audit trails',
                'Better portfolio visibility with real-time reporting dashboards',
                'Reduced operational cost per loan through automation',
                'Scalable origination capacity without proportional staffing increases',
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
              Ready to Modernize Your Lending Operations?
            </h2>
            <p className="text-foreground/60 mb-6 leading-relaxed">
              Let's map your origination workflow, compliance requirements, and borrower experience to define what software would make the biggest impact.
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
                Services We Use to Build Finance and Lending Software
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
              Let's Build Smarter Lending Operations Together
            </h2>
            <p className="text-lg text-foreground/60 mb-8 leading-relaxed">
              Manual origination, fragmented compliance workflows, and limited portfolio visibility slow lending businesses down. Let's define and build the right software for your operation.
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
