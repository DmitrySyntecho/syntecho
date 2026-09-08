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
import { itCompanyNewYorkFaqs } from './content'

const trustStats = [
  { value: '50+', label: 'Projects Delivered', sub: 'Across software, infrastructure, and support' },
  {
    value: 'NYC Metro to Upstate',
    label: 'Statewide Coverage',
    sub: 'Serving companies across the state through one team',
    valueClassName: 'text-lg md:text-xl',
  },
  {
    value: 'Dev + Services + Support',
    label: 'End-to-End Coverage',
    sub: 'One partner across delivery, operations, and support',
    valueClassName: 'text-lg md:text-xl',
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
    title: "Nothing's built to fit together",
    description:
      'Separate vendors build separate components, so integrations become an afterthought and data falls out of sync.',
  },
  {
    title: 'No one knows your whole setup',
    description:
      'Across locations from New York City to Upstate New York, every change means re-explaining your environment to a new vendor.',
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
    href: '/it-outsourcing/new-york',
    icon: Users,
  },
  {
    title: 'IT Support',
    description: 'Ongoing technical support to keep your systems running.',
    href: '/it-support/new-york',
    icon: Headphones,
  },
  {
    title: 'IT Security Services',
    description: 'Protect your applications, data, and infrastructure end to end.',
    href: '/it-security-services/new-york',
    icon: ShieldCheck,
  },
  {
    title: 'Cloud Migration',
    description: 'Move workloads to the cloud and modernize your infrastructure.',
    href: '/cloud-migration/new-york',
    icon: Cloud,
  },
  {
    title: 'Data Analytics',
    description: 'Turn data into dashboards, insights, and decision-ready reporting.',
    href: '/data-analytics/new-york',
    icon: BarChart3,
  },
  {
    title: 'ERP Software Development',
    description: 'Custom ERP systems and integrations for core business operations.',
    href: '/erp-software-development/new-york',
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
    title: 'Built to Fit Together',
    description:
      'Software, infrastructure, and support are designed to work as one environment, not stitched together by separate vendors.',
  },
  {
    title: 'Statewide Reach',
    description:
      'We support companies across New York through a remote-first model, with on-site service available where needed.',
  },
  {
    title: 'Scales With You',
    description:
      'Add services as you grow without onboarding a new vendor each time.',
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
    title: 'Run & Support',
    description:
      'The same team provides ongoing managed support. Deliverable: a service-level agreement and maintenance plan.',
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

export function ITCompanyNewYorkPageClient() {
  return (
    <>
      <ITCompanyHero
        breadcrumbLabel="IT Company in New York"
        badge="Full-Service IT Company · New York"
        heading="IT Solutions & Services Company in New York"
        description="New York companies, from the NYC metro area and Long Island to the Hudson Valley and Upstate New York, often end up coordinating one vendor for software, another for infrastructure, and another for support. Syntecho brings development, IT services, and managed support together under one partner for businesses across the state."
        bullets={[
          'Software development, IT services, and support from one company',
          'Serving businesses statewide, from the NYC metro area and Long Island to the Hudson Valley, Upstate New York, and Western New York',
          'One partner and one point of accountability, not five separate vendors',
        ]}
        ctaLabel="Get a Free Consultation"
        ctaMicrocopy="No obligation · Free IT consultation · Response within 1 business day"
        trustStats={trustStats}
      />
      <CityHubTrustLine text="As an IT company serving New York, Syntecho covers software, infrastructure, and support through one team, so you do not need a separate vendor for each. Many IT companies in New York specialize in a single layer. Syntecho brings development, operations, and ongoing support together under one partner across the state." />
      <CityHubPainPoints
        title="One IT Partner for New York, Not Five Vendors"
        description="Companies rarely set out to work with a patchwork of IT vendors. It usually happens as they grow across locations: one for the application, one for hosting, and one for support. Here is where that fragmentation starts to cost you."
        items={painPoints}
        footer="One company across your technology stack eliminates handoff gaps. That is the value of working with a full-service IT company across New York."
      />
      <CityHubServices
        title="What We Do for New York Companies"
        description="Explore our core capabilities, with a dedicated page for each service."
        services={services}
      />
      <CityHubDifferentiators title="Why One Partner Beats Five Vendors" items={differentiators} />
      <CityHubProcess title="How We Work" steps={processSteps} />
      <CityHubTechStack title="Technologies and Platforms We Support Across Your Stack" tabs={techTabs} />
      <CityHubCaseStudies
        title="Review Delivery Work Across Software, Infrastructure, and Operations"
        description="Review our work to see how we approach full-stack technology delivery, multi-service operations, and ongoing support across regulated and fast-moving environments."
        href="/work"
        ctaLabel="View Case Studies"
      />
      <CityHubFaqSection
        title="Questions About Working With a Full-Service IT Company in New York"
        faqs={itCompanyNewYorkFaqs}
      />
    </>
  )
}
