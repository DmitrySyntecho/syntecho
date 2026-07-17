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
import { itCompanyFaqs } from './content'

const trustStats = [
  { value: '50+', label: 'Projects Delivered', sub: 'Across software, infrastructure, and support' },
  {
    value: 'Dev + Services + Support',
    label: 'End-to-End Coverage',
    sub: 'One team across delivery, operations, and managed support',
    valueClassName: 'text-lg md:text-xl',
  },
  {
    value: 'Single Point of Accountability',
    label: 'One Partner',
    sub: 'No fragmented vendor ownership across the stack',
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
      'No single team understands your whole environment, so every change means re-explaining context to someone new.',
  },
  {
    title: 'Slower delivery, more overhead',
    description:
      'Coordinating multiple contracts, SLAs, and roadmaps takes time away from delivery.',
  },
]

const services = [
  {
    title: 'IT Outsourcing',
    description: 'Dedicated engineering teams that extend your in-house capacity.',
    href: '/it-outsourcing',
    icon: Users,
  },
  {
    title: 'IT Support',
    description: 'Ongoing technical support to keep your systems running.',
    href: '/it-services',
    icon: Headphones,
  },
  {
    title: 'IT Security Services',
    description: 'Protect your applications, data, and infrastructure end to end.',
    href: '/it-security-services',
    icon: ShieldCheck,
  },
  {
    title: 'Cloud Migration',
    description: 'Move workloads to the cloud and modernize your infrastructure.',
    href: '/cloud-migration',
    icon: Cloud,
  },
  {
    title: 'Data Analytics',
    description: 'Turn data into dashboards, insights, and decision-ready reporting.',
    href: '/data-analytics',
    icon: BarChart3,
  },
  {
    title: 'ERP Software Development',
    description: 'Custom ERP systems and integrations for core business operations.',
    href: '/erp-software-development',
    icon: Database,
  },
]

const differentiators = [
  {
    title: 'One Point of Accountability',
    description:
      'When something breaks, there is no vendor blame game; one team owns the outcome.',
  },
  {
    title: 'Built to Fit Together',
    description:
      'Software, infrastructure, and support are designed to work as a single environment, not stitched together by separate vendors.',
  },
  {
    title: 'One Team That Knows Your Stack',
    description:
      'The same people understand your whole setup, so changes do not start from scratch.',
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
      'We assess your software, infrastructure, and support needs, including where they intersect. Deliverable: a written assessment and project scope.',
  },
  {
    number: '02',
    title: 'Plan & Architecture',
    description:
      'A single roadmap covers the entire engagement instead of separate vendor plans. Deliverable: a unified project plan and fixed-price proposal.',
  },
  {
    number: '03',
    title: 'Build / Deliver',
    description:
      'Agile delivery across the services you need, managed by one coordinated team. Deliverable: working increments at the end of each sprint.',
  },
  {
    number: '04',
    title: 'Launch & QA',
    description:
      'Testing and validation before go-live. Deliverable: a validated release and formal sign-off.',
  },
  {
    number: '05',
    title: 'Run & Support',
    description:
      'Ongoing managed support from the same team. Deliverable: a service-level agreement and maintenance plan.',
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

export function ITCompanyPageClient() {
  return (
    <>
      <ITCompanyHero
        breadcrumbLabel="IT Company"
        badge="Full-Service IT Company"
        heading="IT Solutions & Services Company in USA"
        description="Most teams end up with one vendor for software, another for infrastructure, and another for support. Syntecho is a full-service IT company that brings software development, IT services, and managed support together, so you can work with one partner instead of coordinating several."
        bullets={[
          'Software development, IT services, and support from one company',
          'One partner and one point of accountability, not five separate vendors',
          'From custom software and cloud infrastructure to data solutions and managed services',
        ]}
        ctaLabel="Get a Free Consultation"
        ctaMicrocopy="No credit card required · Free IT consultation · Response within 1 business day"
        trustStats={trustStats}
      />
      <CityHubTrustLine text="As an IT service company, Syntecho covers development, infrastructure, and support, so you do not have to piece together separate vendors for each. While many IT companies specialize in a single layer, we cover the entire technology stack. A full-service IT company trusted across industries, with one team handling development, operations, and ongoing support." />
      <CityHubPainPoints
        title="One IT Partner Instead of Five Vendors"
        description="Most growing companies do not plan to hire three different IT providers. It simply happens: one for the application, one for hosting, and one for support. Here is where that fragmentation starts to cost you."
        items={painPoints}
        footer="Working with one company across the stack eliminates handoff gaps. That is the value of a full-service IT partner."
      />
      <CityHubServices
        title="What We Do as an IT Solutions Company"
        description="A full-service technology partner across delivery, infrastructure, security, and data."
        services={services}
      />
      <CityHubDifferentiators
        title="Why One IT Partner Works Better Than Multiple Vendors"
        items={differentiators}
      />
      <CityHubProcess title="How We Work" steps={processSteps} />
      <CityHubTechStack title="Technologies and Platforms We Support Across the Stack" tabs={techTabs} />
      <CityHubCaseStudies
        title="Review Delivery Work Across Software, Infrastructure, and Operations"
        description="Review our work to see how we approach full-stack technology delivery, managed services, and long-term operational support."
        href="/work"
        ctaLabel="View Case Studies"
      />
      <CityHubFaqSection title="Questions About Working With a Full-Service IT Company" faqs={itCompanyFaqs} />
    </>
  )
}
