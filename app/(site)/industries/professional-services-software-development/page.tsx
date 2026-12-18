import type { Metadata } from 'next'
import { Briefcase, Clock, Users, FileText, TrendingUp, AlertCircle, BarChart3, Zap } from 'lucide-react'
import { PageHero } from '@/components/redesign/kit/page-hero'
import { Section, FeatureGrid, CheckList, Steps, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'
import { FaqList } from '@/components/redesign/kit/faq'
import { Reveal } from '@/components/redesign/motion'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/industries/professional-services-software-development',
  },
  title: 'Software Development for Professional Services Firms | Syntecho',
  description: 'Custom software for professional services firms — law firms, consulting practices, staffing agencies, and advisory businesses that need scalable operational systems.',
  keywords: 'software development for professional services, professional services software, law firm software development, consulting firm software, professional services operations software, custom software for professional services firms',
  openGraph: {
    images: ogImage('Software Development for Professional Services Firms | Syntecho', '/industries/professional-services-software-development'),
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

      <PageHero
        kicker="Professional Services"
        title="Software Development for Professional Services Firms"
        description="We build custom software for law firms, consulting practices, staffing agencies, accounting firms, and advisory businesses — operational systems that support how your firm actually runs."
        cta={{ label: 'Book a Strategy Call', href: '/qualify?type=home-qualification' }}
        secondary={{ label: 'Explore Our Services', href: '/services' }}
        bullets={[
          'Engagement and project management',
          'Client portals and self-service',
          'Billing and time tracking automation',
          'Resource scheduling and utilization',
          'CRM and pipeline systems',
        ]}
      />

      <Section tone="white" kicker="The Challenge" title="Operational Challenges Professional Services Firms Face" lead={<>Professional services firms operate on relationships, expertise, and execution. When the operational systems don't support the work — billing is slow, client visibility is poor, resources are untracked — it limits the firm's ability to grow and serve clients well. Software development for professional services firms addresses these operational gaps directly.</>}>
        <FeatureGrid items={problems.map((p) => ({ title: p.title, description: p.description }))} />
      </Section>

      <Section tone="paper" kicker="What We Build" title="Custom Software Solutions for Professional Services" lead={<>We build the systems that professional services firms need to operate efficiently, serve clients well, and scale without adding proportional overhead. Each solution is designed around your firm's specific engagement model, service lines, and workflows.</>}>
        <FeatureGrid cols={2} items={solutions.map((sv) => ({ title: sv.title, description: sv.description }))} />
      </Section>

      <Section tone="white" kicker="Who We Work With" title="Professional Services Firms We Support" lead="Custom software development for professional services covers a wide range of firm types. While every firm has unique needs, many operational challenges are shared across the sector.">
        <FeatureGrid
          items={[
            { name: 'Law Firms', detail: 'Matter management, document workflows, client communication portals, billing integration' },
            { name: 'Consulting Firms', detail: 'Engagement tracking, deliverable management, utilization dashboards, proposal-to-project workflows' },
            { name: 'Staffing and Recruiting Agencies', detail: 'Candidate tracking, placement management, client portals, timesheet and billing automation' },
            { name: 'Accounting and CPA Firms', detail: 'Client portals, document collection workflows, deadline tracking, billing systems' },
            { name: 'Financial Advisory Firms', detail: 'Client relationship systems, reporting portals, compliance document management, scheduling' },
            { name: 'IT and Technology Consulting', detail: 'SOW management, ticketing integration, project dashboards, client reporting portals' },
          ].map((item) => ({ title: item.name, description: item.detail }))}
        />
      </Section>

      <Section tone="dark" kicker="Our Approach" title="How We Approach Software Development for Professional Services">
        <Steps
          items={[
            { title: 'Start with your engagement model', description: 'Every professional services firm has a unique way of structuring and delivering work. We begin by understanding your service lines, engagement types, client relationship structure, and billing model before designing anything.' },
            { title: 'Map the operational workflows', description: 'We document the full lifecycle — from prospect to engagement to delivery to billing to renewal. We identify where work gets delayed, where information gets lost, and where manual work is filling the gaps.' },
            { title: 'Design around the team, not just the software', description: 'Professional services software must be adopted by professionals who have limited patience for clunky tools. We design for usability and practical adoption, not just feature completeness.' },
            { title: 'Integrate with existing systems', description: 'Most firms already have billing software, a CRM, document storage, and communication tools. We build systems that connect to what you have rather than requiring wholesale replacement.' },
            { title: 'Build incrementally with real feedback', description: 'We develop in iterative sprints so you see working software early, can provide feedback, and can adjust priorities as needs become clearer during the project.' },
          ]}
        />
      </Section>

      <Section tone="white" kicker="Business Impact" title="What Better Software Means for Your Firm">
        <CheckList
          items={[
            'Faster billing cycles and reduced revenue leakage from unbilled work',
            'Better client experience through self-service portals and visibility',
            'Improved resource utilization and capacity planning',
            'Reduced administrative burden on billable professionals',
            'Cleaner data across CRM, billing, and project systems',
            'Scalable operations that don\'t require proportional headcount increases',
          ]}
        />
      </Section>

      <Section
        tone="paper"
        title={<>Ready to Talk About Your Firm's Software Needs?</>}
        lead={<>We'll help you identify the highest-impact operational improvements and the right approach to building them.</>}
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

      <Section tone="paper" kicker="Related Services" title="Services We Use to Build These Solutions">
        <FeatureGrid
          items={relatedServices.map((service) => ({ title: service.title, description: 'Learn more about this service', href: service.href }))}
        />
      </Section>

      <CtaBand
        title={<>Let's Build Software That Supports How Your Firm Operates</>}
        text={<>Disconnected systems, manual billing processes, and limited client visibility slow firms down. Let's define the right software strategy for your practice and build it properly.</>}
        action={<CtaLink href="/qualify?type=home-qualification">Book a Strategy Call</CtaLink>}
        secondary={{ label: 'View All Industries', href: '/industries' }}
      />
    </>
  )
}
