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
import { itCompanyDallasFaqs } from './content'

const trustStats = [
  { value: '50+', label: 'Projects Delivered', sub: 'Across software, infrastructure, and support' },
  {
    value: 'DFW: Startup to Enterprise',
    label: 'Regional Coverage',
    sub: 'Supporting companies across the Dallas-Fort Worth market',
    valueClassName: 'text-base md:text-lg',
  },
  {
    value: 'End-to-End: We Own Delivery',
    label: 'Delivery Model',
    sub: 'One team accountable from build through launch and support',
    valueClassName: 'text-base md:text-lg',
  },
  {
    value: 'One Partner: Single Point of Accountability',
    label: 'One Partner',
    sub: 'No fragmented vendor ownership across your stack',
    valueClassName: 'text-base md:text-lg',
  },
]

const painPoints = [
  {
    title: 'No one owns the result',
    description:
      'Each vendor points to another while the deadline slips and your team is left coordinating the response.',
  },
  {
    title: 'The vendor disappears after delivery',
    description:
      'A vendor delivers the initial build and steps away just as your business is scaling and needs ongoing support.',
  },
  {
    title: "Nothing's built to fit together",
    description:
      'Separate vendors build separate components, so integrations become an afterthought and data falls out of sync.',
  },
  {
    title: 'Slower delivery, more overhead',
    description:
      'Managing multiple contracts and SLAs takes time away from delivery and growth.',
  },
]

const services = [
  {
    title: 'IT Outsourcing',
    description: 'Dedicated engineering teams that extend your in-house capacity.',
    href: '/it-outsourcing/dallas',
    icon: Users,
  },
  {
    title: 'IT Support',
    description: 'Ongoing technical support to keep your systems running.',
    href: '/it-support/dallas',
    icon: Headphones,
  },
  {
    title: 'IT Security Services',
    description: 'Protect your applications, data, and infrastructure end to end.',
    href: '/it-security-services/dallas',
    icon: ShieldCheck,
  },
  {
    title: 'Cloud Migration',
    description: 'Move workloads to the cloud and modernize your infrastructure.',
    href: '/cloud-migration/dallas',
    icon: Cloud,
  },
  {
    title: 'Data Analytics',
    description: 'Turn data into dashboards, insights, and decision-ready reporting.',
    href: '/data-analytics/dallas',
    icon: BarChart3,
  },
  {
    title: 'ERP Software Development',
    description: 'Custom ERP systems and integrations for core business operations.',
    href: '/erp-software-development/dallas',
    icon: Database,
  },
]

const differentiators = [
  {
    title: 'We Own the Outcome',
    description:
      'One team remains accountable for delivery from start to finish, so there is no vendor blame game when a deadline is at risk.',
  },
  {
    title: 'We Stay Involved After Launch',
    description:
      'We remain involved through launch and ongoing support rather than stepping away after the initial release.',
  },
  {
    title: 'Built to Scale With Growth',
    description:
      'Whether you are a Series A company or an enterprise organization, your technology environment can scale without requiring a new vendor at every stage.',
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
      'One roadmap covers the entire engagement with clear ownership. Deliverable: a unified project plan and fixed-price proposal.',
  },
  {
    number: '03',
    title: 'Build / Deliver',
    description:
      'Agile delivery is managed by one accountable team. Deliverable: working increments at the end of each sprint.',
  },
  {
    number: '04',
    title: 'Launch & QA',
    description:
      'We remain responsible through launch instead of handing the project off before go-live. Deliverable: a validated release and formal sign-off.',
  },
  {
    number: '05',
    title: 'Run & Support',
    description:
      'We remain involved after launch. Deliverable: ongoing support under an SLA from the same team.',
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

export function ITCompanyDallasPageClient() {
  return (
    <>
      <ITCompanyHero
        breadcrumbLabel="IT Company in Dallas"
        badge="Full-Service IT Company · Dallas"
        heading="IT Solutions & Services Company in Dallas"
        description="Most companies end up coordinating one vendor for software, another for infrastructure, and another for support, with no single team accountable for the outcome. Syntecho brings software development, IT services, and ongoing support together with one partner in Dallas, providing clear ownership from initial development through launch and long-term support."
        bullets={[
          'Software development, IT services, and support from one company',
          'One partner and one point of accountability, not five separate vendors',
          'We remain accountable through delivery, launch, and ongoing support',
        ]}
        ctaLabel="Get a Free Consultation"
        ctaMicrocopy="Free IT consultation · Response within 1 business day"
        trustStats={trustStats}
      />
      <CityHubTrustLine text="Many IT companies in Dallas specialize in individual parts of the technology stack. Syntecho brings development, operations, and ongoing support together with one accountable partner." />
      <CityHubPainPoints
        title="One Accountable IT Partner for Dallas, Not Five Vendors"
        description="As companies grow, they often accumulate several IT vendors: one for the application, one for hosting, and one for support. When delivery slips, no single team owns the outcome. Here is where that fragmentation starts to cost you."
        items={painPoints}
        footer="One accountable partner eliminates handoff gaps. That is the value of working with a full-service IT company."
      />
      <CityHubServices
        title="What We Do for Dallas Companies"
        description="Explore our core capabilities, with a dedicated page for each service."
        services={services}
      />
      <CityHubDifferentiators
        title="Why One Accountable Partner Beats Five Vendors"
        items={differentiators}
      />
      <CityHubProcess title="How We Work" steps={processSteps} />
      <CityHubTechStack title="Technologies and Platforms We Support Across Your Stack" tabs={techTabs} />
      <CityHubCaseStudies
        title="One Accountable IT Company for Your Whole Technology Stack in Dallas"
        description="Tell us whether you need a new build, ongoing support, or both. We’ll define the right combination of services with one team that remains accountable through delivery, launch, and ongoing support."
        href="/work"
        ctaLabel="View Case Studies"
      />
      <CityHubFaqSection
        title="Questions About Working With a Full-Service IT Company in Dallas"
        faqs={itCompanyDallasFaqs}
      />
    </>
  )
}
