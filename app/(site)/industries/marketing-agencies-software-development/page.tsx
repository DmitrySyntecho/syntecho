import type { Metadata } from 'next'
import { Megaphone, Clock, Users, FileText, TrendingUp, AlertCircle, BarChart3, Zap } from 'lucide-react'
import { PageHero } from '@/components/redesign/kit/page-hero'
import { Section, FeatureGrid, CheckList, Steps, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'
import { FaqList } from '@/components/redesign/kit/faq'
import { Reveal } from '@/components/redesign/motion'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/industries/marketing-agencies-software-development',
  },
  title: 'Software Development for Marketing Agencies | Syntecho',
  description: 'Custom software for marketing agencies — client reporting portals, campaign management systems, approval workflows, and operational platforms built for agency scale.',
  keywords: 'software development for marketing agencies, marketing agency software, agency management software, client reporting portal for agencies, campaign management software, agency operations software, custom software for marketing agencies',
  openGraph: {
    images: ogImage('Software Development for Marketing Agencies | Syntecho', '/industries/marketing-agencies-software-development'),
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

      <PageHero
        kicker="Marketing Agencies"
        title="Software Development for Marketing Agencies"
        description="We build custom client portals, campaign management systems, approval workflows, and operational platforms for marketing agencies that need to scale delivery without scaling manual work."
        cta={{ label: 'Book a Strategy Call', href: '/qualify?type=home-qualification' }}
        secondary={{ label: 'Explore Our Services', href: '/services' }}
        bullets={[
          'Client reporting portals',
          'Campaign tracking systems',
          'Creative approval workflows',
          'Resource and utilization dashboards',
          'Billing and retainer automation',
        ]}
      />

      <Section tone="white" kicker="The Challenge" title="Why Marketing Agencies Need Better Software" lead="Agencies grow by winning clients and delivering results. But operational complexity grows with the client roster — more reports to send, more approvals to chase, more accounts to manage. Software development for marketing agencies addresses the operational gaps that limit growth and client experience.">
        <FeatureGrid items={problems.map((p) => ({ title: p.title, description: p.description }))} />
      </Section>

      <Section tone="paper" kicker="What We Build" title="Agency Software Solutions We Develop" lead="From client-facing portals to internal operations platforms, we build the tools agencies need to deliver better work at scale without adding proportional overhead.">
        <FeatureGrid cols={2} items={solutions.map((sv) => ({ title: sv.title, description: sv.description }))} />
      </Section>

      <Section tone="white" kicker="Who We Work With" title="Types of Marketing Agencies We Support">
        <FeatureGrid
          items={[
            { name: 'Digital Marketing Agencies', detail: 'Campaign management, ad spend tracking, performance dashboards, client reporting portals' },
            { name: 'Creative and Design Agencies', detail: 'Review and approval workflows, asset management, project tracking, client feedback systems' },
            { name: 'Media Buying Agencies', detail: 'Media plan management, spend reconciliation, vendor portals, performance reporting' },
            { name: 'PR and Communications Agencies', detail: 'Coverage tracking, campaign reporting, client communication portals, deliverable management' },
            { name: 'SEO and Content Agencies', detail: 'Keyword tracking dashboards, content workflow tools, deliverable approval, performance reporting' },
            { name: 'Full-Service Agencies', detail: 'Integrated agency management platforms covering all service lines, billing, and client communication' },
          ].map((item) => ({ title: item.name, description: item.detail }))}
        />
      </Section>

      <Section tone="dark" kicker="Our Process" title="How We Build Software for Agencies">
        <Steps
          items={[
            { title: 'Map your client delivery model', description: 'We start by understanding how your agency manages accounts, delivers services, communicates with clients, and tracks performance. Every agency operates differently — your software should reflect how you work.' },
            { title: 'Identify the manual work to eliminate', description: 'We map where your team spends time on work that software should handle: report assembly, approval chasing, invoice generation, status updates. These are the highest-impact targets.' },
            { title: 'Design for the client experience too', description: 'Client-facing tools need to be clear, professional, and easy to use. We design portals and reporting tools that your clients will actually engage with.' },
            { title: 'Integrate with your existing tool stack', description: 'We connect to your ad platforms, analytics tools, CRM, and accounting software so data flows automatically rather than requiring manual aggregation.' },
            { title: 'Build and iterate based on real usage', description: 'We build in sprints, get your account managers using early versions, and iterate based on what\'s working and what needs refinement before full rollout.' },
          ]}
        />
      </Section>

      <Section tone="white" kicker="Business Impact" title="What Better Agency Software Delivers">
        <CheckList
          items={[
            'Less time spent on manual reporting each week',
            'Faster client approval cycles and fewer revision rounds',
            'Better visibility into retainer utilization and account profitability',
            'Improved client experience and retention',
            'Consistent, professional client communication',
            'Operational capacity to grow the client roster without growing headcount proportionally',
          ]}
        />
      </Section>

      <Section
        tone="paper"
        title="Ready to Build Smarter Agency Operations?"
        lead={<>Let's talk about your agency's workflow challenges and what software would make the biggest difference.</>}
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
        title={<>Let's Build the Operating System for Your Agency</>}
        text={<>Manual reporting, fragmented approvals, and opaque operations limit agency growth. Let's define what software would make the biggest difference and build it properly.</>}
        action={<CtaLink href="/qualify?type=home-qualification">Book a Strategy Call</CtaLink>}
        secondary={{ label: 'View All Industries', href: '/industries' }}
      />
    </>
  )
}
