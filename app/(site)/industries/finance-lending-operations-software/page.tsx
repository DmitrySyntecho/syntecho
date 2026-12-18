import type { Metadata } from 'next'
import { TrendingUp, Clock, Users, FileText, AlertCircle, BarChart3, Zap, Shield, DollarSign } from 'lucide-react'
import { PageHero } from '@/components/redesign/kit/page-hero'
import { Section, FeatureGrid, CheckList, Steps, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'
import { FaqList } from '@/components/redesign/kit/faq'
import { Reveal } from '@/components/redesign/motion'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/industries/finance-lending-operations-software',
  },
  title: 'Software Development for Finance and Lending Operations | Syntecho',
  description: 'Custom software for lenders and financial services firms — loan origination platforms, borrower portals, underwriting tools, and compliance workflow automation.',
  keywords: 'software development for finance, lending operations software, loan origination software development, borrower portal development, fintech software development, financial services software, custom lending software, underwriting software development',
  openGraph: {
    images: ogImage('Software Development for Finance and Lending Operations | Syntecho', '/industries/finance-lending-operations-software'),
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

      <PageHero
        kicker="Finance and Lending"
        title="Software Development for Finance and Lending Operations"
        description="We build custom loan origination platforms, borrower portals, underwriting tools, compliance workflows, and operational systems for lenders, private credit firms, fintech businesses, and financial services organizations."
        cta={{ label: 'Book a Strategy Call', href: '/qualify?type=home-qualification' }}
        secondary={{ label: 'Explore Our Services', href: '/services' }}
        bullets={[
          'Loan origination systems',
          'Borrower and client portals',
          'Underwriting workflow tools',
          'Compliance and audit infrastructure',
          'Portfolio and pipeline dashboards',
        ]}
      />

      <Section tone="white" kicker="The Challenge" title="Operational Challenges Finance and Lending Businesses Face" lead={<>Lending and financial services businesses operate under compliance pressure, competitive speed expectations, and borrower experience demands that generic software tools can't adequately address. Software development for finance and lending must account for both the operational complexity and the compliance environment specific to these businesses.</>}>
        <FeatureGrid items={problems.map((p) => ({ title: p.title, description: p.description }))} />
      </Section>

      <Section tone="paper" kicker="What We Build" title="Finance and Lending Software Solutions We Develop" lead="From loan origination to portfolio management, we build the systems that lending and financial services businesses need to operate efficiently, serve borrowers well, and maintain compliance.">
        <FeatureGrid cols={2} items={solutions.map((sv) => ({ title: sv.title, description: sv.description }))} />
      </Section>

      <Section tone="white" kicker="Who We Work With" title="Finance and Lending Businesses We Support">
        <FeatureGrid
          items={[
            { name: 'Private and Alternative Lenders', detail: 'Origination platforms, underwriting tools, borrower portals, and servicing workflows for non-bank lending businesses' },
            { name: 'Commercial and Real Estate Lenders', detail: 'Deal management systems, borrower portals, document workflows, and portfolio reporting for CRE and commercial lending' },
            { name: 'Consumer Lending Platforms', detail: 'Digital application flows, automated decisioning workflows, borrower self-service portals, and payment automation' },
            { name: 'Financial Advisory and Wealth Management', detail: 'Client portals, reporting dashboards, document management, and CRM tools for advisory practices' },
            { name: 'Fintech and Embedded Finance', detail: 'API-first lending infrastructure, white-label borrower experiences, and financial data integrations' },
            { name: 'Insurance and Specialty Finance', detail: 'Policy management systems, agent portals, claims workflows, and compliance tracking tools' },
          ].map((item) => ({ title: item.name, description: item.detail }))}
        />
      </Section>

      <Section tone="dark" kicker="Our Process" title="How We Build Lending and Finance Software">
        <Steps
          items={[
            { title: 'Map your loan products and workflows', description: 'We start with your specific loan products, underwriting criteria, compliance requirements, and borrower journey. Lending software must match your actual business model, not a generic template.' },
            { title: 'Identify compliance requirements upfront', description: 'We work with your compliance team early to understand what workflows must be enforced, what audit trails are required, and what data retention rules apply. Compliance is designed in, not added on.' },
            { title: 'Design the borrower and team experience together', description: 'Good lending software serves both borrowers (clean application experience, clear status visibility) and your internal team (efficient underwriting tools, clear pipeline management). We design both sides.' },
            { title: 'Build integrations with your existing systems', description: 'Credit bureaus, bank verification services, e-signature platforms, payment processors, and existing LOS tools — we connect what you already have rather than requiring wholesale replacement.' },
            { title: 'Build and test incrementally', description: 'We develop in iterative sprints, testing workflows with your team throughout. Financial software requires careful validation before going live — we build time into the process for this.' },
          ]}
        />
      </Section>

      <Section tone="white" kicker="Business Impact" title="What Better Lending Software Delivers">
        <CheckList
          items={[
            'Faster loan closing cycles through streamlined origination workflows',
            'Improved borrower experience leading to better referrals and conversion',
            'Stronger compliance posture through enforced workflows and audit trails',
            'Better portfolio visibility with real-time reporting dashboards',
            'Reduced operational cost per loan through automation',
            'Scalable origination capacity without proportional staffing increases',
          ]}
        />
      </Section>

      <Section
        tone="paper"
        title="Ready to Modernize Your Lending Operations?"
        lead={<>Let's map your origination workflow, compliance requirements, and borrower experience to define what software would make the biggest impact.</>}
        aside={<CtaLink href="/qualify?type=home-qualification">Book a Strategy Call</CtaLink>}
      />

      <section className="rd rd-white py-24 md:py-28">
        <div className="rd-container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal from="left" className="flex flex-col gap-5 lg:sticky lg:top-32 lg:self-start">
            <span className="rd-kicker">
              <span className="rd-shard" aria-hidden="true" />
              Questions?
            </span>
            <h2 className="rd-h2">Frequently Asked Questions</h2>
          </Reveal>
          <FaqList schema={false} items={faqs.map((f) => ({ q: f.question, a: f.answer }))} />
        </div>
      </section>

      <Section tone="paper" kicker="Related Services" title="Services We Use to Build Finance and Lending Software">
        <FeatureGrid
          items={relatedServices.map((service) => ({ title: service.title, description: 'Learn more about this service', href: service.href }))}
        />
      </Section>

      <CtaBand
        title={<>Let's Build Smarter Lending Operations Together</>}
        text={<>Manual origination, fragmented compliance workflows, and limited portfolio visibility slow lending businesses down. Let's define and build the right software for your operation.</>}
        action={<CtaLink href="/qualify?type=home-qualification">Book a Strategy Call</CtaLink>}
        secondary={{ label: 'View All Industries', href: '/industries' }}
      />
    </>
  )
}
