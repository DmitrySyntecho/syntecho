'use client'

import { Cloud, Database, Landmark, ShieldCheck, Users, Waypoints } from 'lucide-react'
import { ITCompanyHero } from '@/components/it-company/it-company-hero'
import { CityHubTrustLine } from '@/components/city/city-hub-trust-line'
import { CityHubPainPoints } from '@/components/city/city-hub-pain-points'
import { CityHubServices } from '@/components/city/city-hub-services'
import { CityHubDifferentiators } from '@/components/city/city-hub-differentiators'
import { CityHubProcess } from '@/components/city/city-hub-process'
import { CityHubTechStack } from '@/components/city/city-hub-tech-stack'
import { CityHubCaseStudies } from '@/components/city/city-hub-case-studies'
import { CityHubFaqSection } from '@/components/city/city-hub-faq'
import { itCompanyEnterpriseFaqs } from './content'

const trustStats = [
  { value: '50+', label: 'Enterprise Projects Delivered', sub: 'Across software, infrastructure, and support' },
  {
    value: 'SOC 2-Aligned',
    label: 'Security Practices',
    sub: 'Governance, access control, and audit-minded delivery',
  },
  {
    value: 'Dev + Infra + Support',
    label: 'One Partner',
    sub: 'One accountable team across the enterprise environment',
    valueClassName: 'text-lg md:text-xl',
  },
]

const painPoints = [
  {
    title: 'Security review gaps',
    description:
      'The vendor code or delivery process did not meet security and compliance requirements, delaying approval and deployment.',
  },
  {
    title: 'Limited compatibility with legacy systems',
    description:
      'New systems could not connect effectively to the mainframe, ERP, or other core platforms that remain essential to operations.',
  },
  {
    title: 'Architecture that was not designed for enterprise scale',
    description:
      'What worked for a pilot struggled when expanded across business units, regions, and production transaction volumes.',
  },
  {
    title: 'Fragmented vendor ownership',
    description:
      'Multiple specialized vendors without a single owner can create coordination gaps and unclear responsibility during incidents.',
  },
]

const services = [
  {
    title: 'IT Consulting',
    description: 'Technology strategy, architecture, and delivery advisory for complex organizations.',
    href: '/it-consulting/enterprise',
    icon: Users,
  },
  {
    title: 'IT Security Services',
    description: 'Protect applications, data, and infrastructure across the enterprise.',
    href: '/it-security/enterprise',
    icon: ShieldCheck,
  },
  {
    title: 'Enterprise Software Development',
    description: 'Large-scale systems, custom integrations, and legacy modernization.',
    href: '/enterprise-software-development',
    icon: Waypoints,
  },
  {
    title: 'ERP Software Development',
    description: 'Custom ERP platforms that unify core business operations.',
    href: '/erp-software-development',
    icon: Database,
  },
  {
    title: 'NetSuite Development',
    description: 'Implementation, customization, and integration of NetSuite at scale.',
    href: '/netsuite-development',
    icon: Landmark,
  },
  {
    title: 'Cloud Migration',
    description: 'Migrate and modernize workloads with enterprise-grade reliability.',
    href: '/cloud-migration',
    icon: Cloud,
  },
]

const differentiators = [
  {
    title: 'One Accountable Partner',
    description:
      'Development, infrastructure, and support under one team provide a single point of accountability across the enterprise environment.',
  },
  {
    title: 'Security & Compliance First',
    description:
      'SOC 2-aligned practices, governance, and audit readiness are incorporated into delivery from the beginning.',
  },
  {
    title: 'Legacy-Ready',
    description:
      'We integrate with mainframes, ERP platforms, and other core systems that remain essential to enterprise operations.',
  },
  {
    title: 'Scales With the Organization',
    description:
      'Designed to support multiple business units, regions, and production transaction volumes.',
  },
]

const processSteps = [
  {
    number: '01',
    title: 'Discovery & Assessment',
    description:
      'We assess your environment, security and compliance requirements, and integration constraints. Deliverable: documented assessment and roadmap.',
  },
  {
    number: '02',
    title: 'Architecture & Governance',
    description:
      'We design for scale, security, and alignment with your governance model. Deliverable: architecture, compliance plan, and documented scope.',
  },
  {
    number: '03',
    title: 'Delivery',
    description:
      'Senior engineers deliver in agile sprints, and you review working software at the end of each sprint. Deliverable: working, reviewable increments and a traceable delivery record.',
  },
  {
    number: '04',
    title: 'Security & QA',
    description:
      'Security testing, compliance validation, and quality assurance are completed before production. Deliverable: a validated release with documentation supporting audit readiness.',
  },
  {
    number: '05',
    title: 'Run & Support',
    description:
      'Enterprise managed services and support. Deliverable: defined SLA, monitoring, and ongoing governance.',
  },
]

const techTabs = [
  {
    label: 'Backend / Enterprise',
    items: ['Java', '.NET', 'Node.js', 'Python', 'Go', 'PostgreSQL', 'Oracle', 'Microservices'],
  },
  {
    label: 'Frontend',
    items: ['React', 'Angular', 'TypeScript', 'Micro-frontends', 'Design systems'],
  },
  {
    label: 'Cloud / Infra',
    items: ['AWS', 'Azure', 'GCP', 'Kubernetes', 'Terraform', 'Hybrid cloud', 'Multi-cloud architectures'],
  },
  {
    label: 'Integration / Legacy',
    items: ['SAP', 'Oracle', 'Mainframe integration', 'ESB', 'APIs', 'EDI', 'Kafka'],
  },
  {
    label: 'Security / Compliance',
    items: ['Okta', 'Azure AD', 'Compliance tooling', 'Encryption', 'SIEM', 'Audit logging'],
  },
  {
    label: 'Data / AI',
    items: ['Snowflake', 'Databricks', 'dbt', 'Enterprise data platforms', 'AI / ML'],
  },
]

export function ITCompanyEnterprisePageClient() {
  return (
    <>
      <ITCompanyHero
        breadcrumbLabel="IT Company for Enterprise"
        badge="Enterprise IT Company"
        heading="IT Company for Enterprise Software Solutions in the USA"
        description="Large organizations often need more than a collection of point solutions. They need a partner that coordinates enterprise software development, infrastructure, and support under one accountable team. Syntecho is an enterprise IT company built for scale, security, and integration with the legacy systems already in place."
        bullets={[
          'Software, infrastructure, and support across the enterprise: one accountable partner',
          'Security, compliance, and governance built into how we work',
          'Integrates with your legacy systems and existing vendors as part of the broader enterprise environment',
        ]}
        ctaLabel="Talk to Our Enterprise Team"
        ctaMicrocopy="NDA on request · Free enterprise IT assessment · Response within 1 business day"
        trustStats={trustStats}
      />
      <CityHubTrustLine text="Enterprise IT services across software, infrastructure, and support, delivered by one accountable team for large, regulated environments with substantial legacy systems. An enterprise IT company supporting organizations across financial services, healthcare, manufacturing, retail, telecom, and the public sector with one accountable team for development, operations, and governance." />
      <CityHubPainPoints
        title="Common Enterprise IT Delivery Challenges"
        description="At enterprise scale, delivery issues can compound across systems, teams, and business units. These are some of the challenges we are often asked to address."
        items={painPoints}
        footer="Each challenge comes back to enterprise scale, security, integration, and accountability. An experienced enterprise IT partner should address all four within a coordinated delivery model."
      />
      <CityHubServices
        title="What We Do as an Enterprise IT Solutions Company"
        description="Enterprise capabilities across six service areas."
        services={services}
      />
      <CityHubDifferentiators
        title="Why One Accountable Enterprise IT Partner"
        items={differentiators}
      />
      <CityHubProcess title="How We Work" steps={processSteps} />
      <CityHubTechStack title="Technologies and Platforms We Support at Enterprise Scale" tabs={techTabs} />
      <CityHubCaseStudies
        title="Review Enterprise Delivery Work Across Software, Infrastructure, and Governance"
        description="Review our work to see how we approach large-scale delivery, complex integration, and governed operations across enterprise environments."
        href="/work"
        ctaLabel="View Case Studies"
      />
      <CityHubFaqSection
        title="Questions About Working With an Enterprise IT Company"
        faqs={itCompanyEnterpriseFaqs}
      />
    </>
  )
}
