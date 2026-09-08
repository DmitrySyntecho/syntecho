'use client'

import { BarChart3, Cloud, Database, Headphones, ShieldCheck, Users } from 'lucide-react'
import { ITCompanyHero } from '@/components/it-company/it-company-hero'
import { CityHubTrustLine } from '@/components/city/city-hub-trust-line'
import { CityHubPainPoints } from '@/components/city/city-hub-pain-points'
import { CityHubServices } from '@/components/city/city-hub-services'
import { CityHubDifferentiators } from '@/components/city/city-hub-differentiators'
import { CityHubProcess } from '@/components/city/city-hub-process'
import { CityHubTechStack } from '@/components/city/city-hub-tech-stack'
import { CityHubCaseStudies } from '@/components/city/city-hub-case-studies'
import { CityHubFaqSection } from '@/components/city/city-hub-faq'
import { itCompanyClevelandFaqs } from './content'

const trustStats = [
  { value: '50+', label: 'Projects Delivered', sub: 'Across software, infrastructure, and support' },
  {
    value: 'NE Ohio',
    label: 'Local Partner',
    sub: 'Regional delivery and support rooted in Northeast Ohio',
  },
  {
    value: 'Same Team',
    label: 'Long-Term Support',
    sub: 'The same engineers stay involved beyond launch',
  },
  {
    value: 'Single Point of Accountability',
    label: 'One Partner',
    sub: 'No fragmented vendor ownership across your stack',
    valueClassName: 'text-lg md:text-xl',
  },
]

const painPoints = [
  {
    title: 'Finger-pointing when something breaks',
    description:
      'Each vendor points to another, while your team is left coordinating every call.',
  },
  {
    title: 'A new face every renewal',
    description:
      'Vendor teams change over time, so no one remembers why your systems were built the way they were, and your team has to keep explaining the same context.',
  },
  {
    title: "Nothing's built to fit together",
    description:
      'Separate vendors build separate components, so integrations become an afterthought and data falls out of sync.',
  },
  {
    title: 'Slower delivery, more overhead',
    description:
      'Managing multiple contracts and SLAs takes time away from delivery.',
  },
]

const services = [
  {
    title: 'IT Outsourcing',
    description: 'Dedicated engineering teams that extend your in-house capacity.',
    href: '/it-outsourcing/cleveland',
    icon: Users,
  },
  {
    title: 'IT Support',
    description: 'Ongoing technical support to keep your systems running.',
    href: '/it-support/cleveland',
    icon: Headphones,
  },
  {
    title: 'IT Security Services',
    description: 'Protect your applications, data, and infrastructure end to end.',
    href: '/it-security-services/cleveland',
    icon: ShieldCheck,
  },
  {
    title: 'Cloud Migration',
    description: 'Move workloads to the cloud and modernize your infrastructure.',
    href: '/cloud-migration/cleveland',
    icon: Cloud,
  },
  {
    title: 'Data Analytics',
    description: 'Turn data into dashboards, insights, and decision-ready reporting.',
    href: '/data-analytics/cleveland',
    icon: BarChart3,
  },
  {
    title: 'ERP Software Development',
    description: 'Custom ERP systems and integrations for core business operations.',
    href: '/erp-software-development/cleveland',
    icon: Database,
  },
]

const differentiators = [
  {
    title: 'One Point of Accountability',
    description:
      'One team owns the outcome, so there is no vendor blame game.',
  },
  {
    title: 'The Same Team, Long-Term',
    description:
      'The engineers who build your systems continue supporting them into years two and three, so critical knowledge stays with the team.',
  },
  {
    title: 'Local Cleveland Partner',
    description:
      'On-site support is available when needed, with a team operating in your time zone and rooted in Northeast Ohio.',
  },
  {
    title: 'Built to Fit Together',
    description:
      'Software, infrastructure, and support are designed to work as one environment, not stitched together by separate vendors.',
  },
]

const processSteps = [
  {
    number: '01',
    title: 'Discovery',
    description:
      'We assess your software, infrastructure, and support needs. Deliverable: a written assessment and project scope.',
  },
  {
    number: '02',
    title: 'Plan & Architecture',
    description:
      'One roadmap covers the entire engagement. Deliverable: a unified project plan and fixed-price proposal.',
  },
  {
    number: '03',
    title: 'Build / Deliver',
    description:
      'Agile delivery is managed by one coordinated team. Deliverable: working increments at the end of each sprint.',
  },
  {
    number: '04',
    title: 'Launch & QA',
    description:
      'Testing and validation take place before go-live. Deliverable: a validated release and formal sign-off.',
  },
  {
    number: '05',
    title: 'Run & Support (Long-Term)',
    description:
      'The same team remains involved for support and enhancements. Deliverable: ongoing support under an SLA from the people who built the system.',
  },
]

const techTabs = [
  {
    label: 'Software / Backend',
    items: ['Node.js', 'Python', 'Java', '.NET', 'Go', 'PostgreSQL'],
  },
  {
    label: 'Frontend / Mobile',
    items: ['React', 'Angular', 'Vue', 'React Native', 'TypeScript'],
  },
  {
    label: 'Cloud / DevOps',
    items: ['AWS', 'Azure', 'GCP', 'Kubernetes', 'Docker', 'Terraform', 'CI/CD'],
  },
  {
    label: 'Data / AI',
    items: ['Snowflake', 'Databricks', 'dbt', 'OpenAI/LLM', 'TensorFlow'],
  },
  {
    label: 'IT Services / Support',
    items: ['Monitoring', 'ITSM', 'Helpdesk tooling', 'SSO (Auth0/Okta)'],
  },
  {
    label: 'Security',
    items: ['RBAC', 'Encryption', 'Audit logging', 'SOC 2-aligned practices'],
  },
]

export function ITCompanyClevelandPageClient() {
  return (
    <>
      <ITCompanyHero
        breadcrumbLabel="IT Company in Cleveland"
        badge="Full-Service IT Company · Cleveland"
        heading="IT Solutions & Services Company in Cleveland"
        description="Most companies end up coordinating one vendor for software, another for infrastructure, and another for support, only to deal with a new team at every renewal. Syntecho brings software development, IT services, and ongoing support together through one local partner in Cleveland, with the same team supporting those systems year after year."
        bullets={[
          'Software development, IT services, and support from one company',
          'A local Cleveland partner with one point of accountability, not five separate vendors',
          'The same engineers remain involved over the long term, an ongoing partnership, not a one-off project',
        ]}
        ctaLabel="Get a Free Consultation"
        ctaMicrocopy="Free IT consultation · Response within 1 business day"
        trustStats={trustStats}
      />
      <CityHubTrustLine text="As an IT company serving Cleveland businesses, Syntecho provides software development, infrastructure services, and ongoing support through one team that stays involved, so you do not need a separate vendor for each part of your technology stack. Many Cleveland IT companies focus on individual parts of the stack. Syntecho brings development, operations, and ongoing support together with one local partner." />
      <CityHubPainPoints
        title="One IT Partner for Cleveland, Not Five Vendors"
        description="Companies rarely plan to work with a patchwork of IT vendors. It usually happens over time: one for the application, one for hosting, and one for support, with staff changing at each vendor along the way. Here is where that fragmentation starts to cost you."
        items={painPoints}
        footer="One consistent local partner eliminates handoff gaps. That is the value of working with a full-service IT company."
      />
      <CityHubServices
        title="What We Do for Cleveland Companies"
        description="Explore our core capabilities, with a dedicated page for each service."
        services={services}
      />
      <CityHubDifferentiators title="Why One Partner Beats Five Vendors" items={differentiators} />
      <CityHubProcess title="How We Work" steps={processSteps} />
      <CityHubTechStack title="Technologies and Platforms We Support Across Your Stack" tabs={techTabs} />
      <CityHubCaseStudies
        title="Review Delivery Work Across Software, Infrastructure, and Operations"
        description="Review our work to see how we approach full-stack technology delivery, long-term support, and operational continuity for Cleveland businesses."
        href="/work"
        ctaLabel="View Case Studies"
      />
      <CityHubFaqSection
        title="Questions About Working With a Full-Service IT Company in Cleveland"
        faqs={itCompanyClevelandFaqs}
      />
    </>
  )
}
