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
import { itCompanyHoustonFaqs } from './content'

const trustStats = [
  { value: '50+', label: 'Projects Delivered', sub: 'Across software, infrastructure, and support' },
  {
    value: 'Energy · Healthcare · Logistics',
    label: 'Houston Industries',
    sub: 'Serving uptime-sensitive teams across major local sectors',
    valueClassName: 'text-base md:text-lg',
  },
  {
    value: 'Dev + Services + Support',
    label: 'End-to-End Coverage',
    sub: 'One partner across delivery, managed services, and support',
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
      'Each vendor points to another, while your team is left coordinating every call during a production outage.',
  },
  {
    title: "Support and development don't talk",
    description:
      'The help desk cannot resolve issues in systems built by the development vendor, so tickets move between providers without being resolved.',
  },
  {
    title: "Nothing's built to fit together",
    description:
      'Separate vendors build separate components, so integrations become an afterthought and data falls out of sync.',
  },
  {
    title: 'Slower response, more overhead',
    description:
      'Managing multiple contracts and SLAs slows response times, especially when a site needs immediate support.',
  },
]

const services = [
  {
    title: 'IT Outsourcing',
    description: 'Dedicated engineering teams that extend your in-house capacity.',
    href: '/it-outsourcing/houston',
    icon: Users,
  },
  {
    title: 'IT Support',
    description: 'Ongoing technical support to keep your systems running.',
    href: '/it-support/houston',
    icon: Headphones,
  },
  {
    title: 'IT Security Services',
    description: 'Protect your applications, data, and infrastructure end to end.',
    href: '/it-security-services/houston',
    icon: ShieldCheck,
  },
  {
    title: 'Cloud Migration',
    description: 'Move workloads to the cloud and modernize your infrastructure.',
    href: '/cloud-migration/houston',
    icon: Cloud,
  },
  {
    title: 'Data Analytics',
    description: 'Turn data into dashboards, insights, and decision-ready reporting.',
    href: '/data-analytics/houston',
    icon: BarChart3,
  },
  {
    title: 'ERP Software Development',
    description: 'Custom ERP systems and integrations for core business operations.',
    href: '/erp-software-development/houston',
    icon: Database,
  },
]

const differentiators = [
  {
    title: 'One Point of Accountability',
    description:
      'Development, operations, and support stay with one team, so support can resolve issues in systems developed by that same team instead of passing tickets between vendors.',
  },
  {
    title: 'Built to Fit Together',
    description:
      'Software, infrastructure, and support are designed to work as one environment, not stitched together by separate vendors.',
  },
  {
    title: 'Local Houston Partner',
    description:
      'On-site support is available when a location needs it, with a team operating in your time zone and familiar with Houston industries.',
  },
  {
    title: 'Scales With You',
    description:
      'Add services or support coverage as you grow without onboarding a new vendor each time.',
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
      'The same team provides ongoing managed services and support. Deliverable: a service-level agreement, monitoring plan, and help desk coverage.',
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
    label: 'Managed Services / Support',
    items: ['Monitoring (Datadog/Grafana)', 'ITSM', 'Helpdesk tooling', 'SSO (Auth0/Okta)'],
  },
  {
    label: 'Data / AI',
    items: ['Snowflake', 'Databricks', 'dbt', 'OpenAI/LLM', 'TensorFlow'],
  },
  {
    label: 'Security',
    items: ['RBAC', 'Encryption', 'Audit logging', 'SOC 2-aligned practices'],
  },
]

export function ITCompanyHoustonPageClient() {
  return (
    <>
      <ITCompanyHero
        breadcrumbLabel="IT Company in Houston"
        badge="Full-Service IT Company · Houston"
        heading="IT Solutions & Services Company in Houston"
        description="Most companies end up coordinating one vendor for software, another for infrastructure, and another for IT support. Syntecho brings development, IT services, and ongoing support together with one local partner for Houston businesses."
        bullets={[
          'Software development, IT services, and support from one company',
          'A local Houston partner with one point of accountability, not five separate vendors',
          'Managed IT services and support, plus custom builds when you need them',
        ]}
        ctaLabel="Get a Free Consultation"
        ctaMicrocopy="Free IT consultation · Response within 1 business day"
        trustStats={trustStats}
      />
      <CityHubTrustLine text="As an IT company serving Houston, Syntecho provides software development, managed services, and ongoing support through one team, so you do not need a separate vendor for each. Many IT companies in Houston specialize in one part of the technology stack. Syntecho brings development, managed services, and ongoing support together with one local partner." />
      <CityHubPainPoints
        title="One IT Partner for Houston, Not Five Vendors"
        description="Companies rarely plan to work with a patchwork of IT vendors. It usually happens over time: one builds the application, another hosts it, and another handles support tickets. Here is where that fragmentation starts to cost you."
        items={painPoints}
        footer="A single local partner across development, operations, and support eliminates handoff gaps. That is the value of working with a full-service IT company."
      />
      <CityHubServices
        title="What We Do as an IT Services Company in Houston"
        description="Explore our core capabilities, with a dedicated page for each service."
        services={services}
      />
      <CityHubDifferentiators title="Why One Partner Beats Five Vendors" items={differentiators} />
      <CityHubProcess title="How We Work" steps={processSteps} />
      <CityHubTechStack title="Technologies and Platforms We Support Across Your Stack" tabs={techTabs} />
      <CityHubCaseStudies
        title="Review Delivery Work Across Software, Infrastructure, and Operations"
        description="Review our work to see how we approach full-stack technology delivery, managed services, and ongoing support for Houston businesses."
        href="/work"
        ctaLabel="View Case Studies"
      />
      <CityHubFaqSection
        title="Questions About Working With a Full-Service IT Company in Houston"
        faqs={itCompanyHoustonFaqs}
      />
    </>
  )
}
