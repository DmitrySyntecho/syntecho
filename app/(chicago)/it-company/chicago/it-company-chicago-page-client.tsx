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
import { itCompanyChicagoFaqs } from './content'

const trustStats = [
  { value: '50+', label: 'Projects Delivered', sub: 'Across software, infrastructure, and support' },
  {
    value: 'Chicagoland',
    label: 'Local Partner',
    sub: 'Local delivery and support for Chicago-area businesses',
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
    title: 'Knowledge is scattered',
    description:
      'No single team knows your whole environment, so every change means re-explaining context to someone new.',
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
    href: '/it-outsourcing/chicago',
    icon: Users,
  },
  {
    title: 'IT Support',
    description: 'Ongoing technical support to keep your systems running.',
    href: '/it-support/chicago',
    icon: Headphones,
  },
  {
    title: 'IT Security Services',
    description: 'Protect your applications, data, and infrastructure end to end.',
    href: '/it-security-services/chicago',
    icon: ShieldCheck,
  },
  {
    title: 'Cloud Migration',
    description: 'Move workloads to the cloud and modernize your infrastructure.',
    href: '/cloud-migration/chicago',
    icon: Cloud,
  },
  {
    title: 'Data Analytics',
    description: 'Turn data into dashboards, insights, and decision-ready reporting.',
    href: '/data-analytics/chicago',
    icon: BarChart3,
  },
  {
    title: 'ERP Software Development',
    description: 'Custom ERP systems and integrations for core business operations.',
    href: '/erp-software-development/chicago',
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
    title: 'Local Chicago Partner',
    description:
      'On-site support is available when needed, delivered in your time zone by a team familiar with the Chicagoland market.',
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

export function ITCompanyChicagoPageClient() {
  return (
    <>
      <ITCompanyHero
        breadcrumbLabel="IT Company in Chicago"
        badge="Full-Service IT Company · Chicago"
        heading="IT Solutions & Services Company in Chicago"
        description="Most companies end up coordinating one vendor for software, another for infrastructure, and another for support. Syntecho brings development, IT services, and managed support together under one local partner for Chicagoland businesses."
        bullets={[
          'Software development, IT services, and support from one company',
          'A local Chicago partner with one point of accountability, not five separate vendors',
          'From custom software and cloud infrastructure to data solutions and managed support',
        ]}
        ctaLabel="Get a Free Consultation"
        ctaMicrocopy="No obligation · Free IT consultation · Response within 1 business day"
        trustStats={trustStats}
      />
      <CityHubTrustLine text="As a Chicago IT company, Syntecho provides software development, infrastructure services, and ongoing support through one team, so you do not need a separate vendor for each. Many Chicago IT companies specialize in one part of the technology stack. Syntecho brings development, operations, and ongoing support together under one local partner." />
      <CityHubPainPoints
        title="One IT Partner for Chicago, Not Five Vendors"
        description="Companies rarely plan to work with several IT companies in Chicago. It usually happens over time: one for the application, one for hosting, and one for support. Here is where that fragmentation starts to cost you."
        items={painPoints}
        footer="One local company across your technology stack eliminates handoff gaps. That is the value of working with a full-service IT company."
      />
      <CityHubServices
        title="What We Do for Chicago Companies"
        description="Explore our core capabilities, with a dedicated page for each service."
        services={services}
      />
      <CityHubDifferentiators title="Why One Partner Beats Five Vendors" items={differentiators} />
      <CityHubProcess title="How We Work" steps={processSteps} />
      <CityHubTechStack title="Technologies and Platforms We Support Across Your Stack" tabs={techTabs} />
      <CityHubCaseStudies
        title="Review Delivery Work Across Software, Infrastructure, and Operations"
        description="Review our work to see how we approach full-stack technology delivery, multi-service operations, and ongoing support for Chicago-area businesses."
        href="/work"
        ctaLabel="View Case Studies"
      />
      <CityHubFaqSection
        title="Questions About Working With a Full-Service IT Company in Chicago"
        faqs={itCompanyChicagoFaqs}
      />
    </>
  )
}
