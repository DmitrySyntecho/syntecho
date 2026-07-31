'use client'

import {
  BadgeAlert,
  BarChart3,
  Cloud,
  Database,
  Shield,
  Workflow,
} from 'lucide-react'
import { AreasWeServe } from '@/components/areas-we-serve'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { EnterpriseSoftwareDevelopmentPage } from '@/components/enterprise-software-development/enterprise-software-development-page'
import { enterpriseSoftwareDevelopmentFaqs } from './content'

const relatedServices: RelatedItem[] = [
  {
    title: 'Custom Software Development',
    description:
      'Commission custom applications and internal platforms built around your exact workflows, stakeholders, and operating constraints.',
    href: '/',
  },
  {
    title: 'ERP Software Development',
    description:
      'Design or extend ERP capabilities that connect finance, operations, inventory, procurement, and reporting across the organization.',
    href: '/erp-software-development/',
  },
  {
    title: 'Cloud Migration',
    description:
      'Move legacy enterprise workloads to modern cloud infrastructure with phased migration, resilience, and governance in scope.',
    href: '/cloud-migration/',
  },
]

const areasWeServeLocations = [
  { name: 'Chicago', href: '/enterprise-software-development/chicago' },
  { name: 'Cleveland', href: '/enterprise-software-development/cleveland' },
  { name: 'Dallas', href: '/enterprise-software-development/dallas' },
  { name: 'Houston', href: '/enterprise-software-development/houston' },
  { name: 'New York', href: '/enterprise-software-development/new-york' },
]

const config = {
  hero: {
    breadcrumbLabel: 'Enterprise Software Development',
    badge: 'Custom Enterprise Software Development',
    heading: 'Enterprise Software Development Company for Complex Systems in United States',
    description:
      'Syntecho develops custom enterprise software for organizations with complex systems, integration requirements, security controls, and long-term operational needs. Senior engineers build and modernize enterprise applications, platforms, and integrations that fit existing architecture, data, governance, and delivery processes.',
    bullets: [
      'Custom enterprise applications and internal platforms aligned with business processes',
      'Integration across existing systems, data sources, and APIs',
      'Legacy modernization with security, governance, and operational continuity in scope',
    ],
    ctaLabel: 'Talk to Our Enterprise Team',
    ctaMicrocopy:
      'Direct senior engineer involvement  ·  Enterprise architecture and integration  ·  NDA on request',
    trustStats: [
      {
        value: '50+ Enterprise Systems Delivered',
        valueClassName: 'text-xl md:text-2xl',
      },
      {
        value: 'Enterprise Architecture: Integrated · Secure · Maintainable',
        valueClassName: 'text-base md:text-lg',
      },
      {
        value: 'Custom Applications · Integration · Modernization',
        valueClassName: 'text-base md:text-lg',
      },
      {
        value: 'Senior Engineers: Direct Project Involvement',
        valueClassName: 'text-base md:text-lg',
      },
    ],
  },
  trustLine:
    'Enterprise software delivery requires coordinated decisions across architecture, integration, security, governance, deployment, long-term maintainability, and ownership.',
  painPoints: {
    title: 'Common Challenges in Enterprise Software Delivery',
    description:
      'Enterprise software projects must account for existing systems, data dependencies, security controls, governance, operational continuity, and coordination across multiple teams. These factors often determine the delivery approach as much as the application code itself.',
    items: [
      {
        title: 'Legacy systems constrain change.',
        description:
          'Critical systems may be difficult to modify, support, or integrate without a phased modernization plan.',
      },
      {
        title: 'Siloed systems and data.',
        description:
          'Disconnected applications, data sources, and workflows can create duplicate work, inconsistent information, and operational delays.',
      },
      {
        title: 'Performance and reliability constraints.',
        description:
          'Systems may encounter latency, throughput, availability, or cost constraints as users, transactions, and data volume increase.',
      },
      {
        title: 'Delivery does not fit enterprise requirements.',
        description:
          'A generic delivery model may overlook architectural governance, security reviews, procurement, release controls, and coordination with internal teams.',
      },
    ],
    footer:
      'These challenges require coordinated product and engineering work across modernization, integration, architecture, security, governance, deployment, and operations.',
  },
  services: {
    title: 'Our Enterprise Technology Services',
    description:
      'Beyond custom systems — ERP, cloud, data, and security for large-scale operations.',
    items: [
      {
        title: 'ERP Software Development',
        description: 'Unify core business operations on a custom ERP platform.',
        href: '/erp-software-development',
        icon: Workflow,
      },
      {
        title: 'Cloud Migration',
        description: 'Migrate and modernize workloads with enterprise-grade reliability.',
        href: '/cloud-migration',
        icon: Cloud,
      },
      {
        title: 'Data Analytics',
        description: 'Enterprise reporting, governance, and decision intelligence.',
        href: '/data-analytics',
        icon: BarChart3,
      },
      {
        title: 'IT Security Services',
        description: 'Protect applications, data, and infrastructure across the enterprise.',
        href: '/it-security-services',
        icon: Shield,
      },
      {
        title: 'SaaS & Product Engineering',
        description: 'Multi-tenant platforms engineered to scale across the organization.',
        href: '/saas-development',
        icon: BadgeAlert,
      },
      {
        title: 'IT Consulting',
        description: 'Architecture, technology strategy, and delivery advisory.',
        href: '/it-consulting',
        icon: Database,
      },
    ],
  },
  differentiators: {
    title: 'Why Enterprise Teams Choose Syntecho for Custom Software Development',
    items: [
      {
        title: 'Architecture Planned for Enterprise Workloads',
        description:
          'Architecture is planned around expected users, transactions, data volume, latency, availability, and operating-cost targets.',
      },
      {
        title: 'Integration With Existing Systems',
        description:
          'Solutions are designed around existing applications, data sources, APIs, identity systems, infrastructure, and operational processes.',
      },
      {
        title: 'Security and Governance Requirements',
        description:
          'Security controls, auditability, access management, review processes, and governance requirements are incorporated into the agreed design and delivery scope.',
      },
      {
        title: 'Senior Engineering and Maintainability',
        description:
          'Senior engineers remain directly involved, with documentation, testing, code quality, and knowledge transfer defined for long-term maintainability.',
      },
    ],
  },
  process: {
    title: 'How We Build',
    steps: [
      {
        number: '01',
        title: 'Discovery & Architecture',
        description:
          'We map stakeholders, workflows, systems, data, integrations, security requirements, constraints, and goals. Deliverable: scope and architecture plan.',
      },
      {
        number: '02',
        title: 'Design & Plan',
        description:
          'We define the solution design, interfaces, migration approach, release sequence, dependencies, and phased delivery plan. Deliverable: design and implementation roadmap.',
      },
      {
        number: '03',
        title: 'Build & Integrate',
        description:
          'Senior engineers build the application and integrations within the agreed architecture and delivery controls. Deliverable: testable, integrated system.',
      },
      {
        number: '04',
        title: 'QA, Security & UAT',
        description:
          'We complete functional, integration, security, performance, and user-acceptance testing for the agreed scope. Deliverable: production release candidate and deployment plan.',
      },
      {
        number: '05',
        title: 'Deploy & Support',
        description:
          'We support deployment, knowledge transfer, documentation, and the agreed post-launch services. Deliverable: deployed system and separately scoped support components.',
      },
    ],
  },
  techStack: {
    title: 'Technologies and Platforms We Use for Enterprise Systems',
    tabs: [
      {
        label: 'Languages / Backend',
        items: ['Java', '.NET/C#', 'Python', 'Go', 'Node.js'],
      },
      {
        label: 'Frontend',
        items: ['React', 'Angular', 'TypeScript'],
      },
      {
        label: 'Data',
        items: ['PostgreSQL', 'SQL Server', 'Oracle', 'Kafka', 'data pipelines'],
      },
      {
        label: 'Integration',
        items: ['REST/GraphQL', 'gRPC', 'message queues', 'ESB/iPaaS', 'enterprise APIs'],
      },
      {
        label: 'Cloud / Infra',
        items: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'CI/CD', 'IaC'],
      },
      {
        label: 'Security / Identity',
        items: ['SSO/SAML/OAuth', 'RBAC', 'encryption', 'audit', 'compliance tooling'],
      },
    ],
  },
  caseStudy: {
    title: 'Review Enterprise Delivery, Integration, and Modernization Work',
    description:
      'See how Syntecho supports enterprise teams with complex application delivery, systems integration, modernization, cloud migration, and security-aware engineering.',
    href: '/work',
    ctaLabel: 'View Case Studies',
  },
  faq: {
    title: 'Questions About Enterprise Software Development',
    items: enterpriseSoftwareDevelopmentFaqs,
  },
  finalCta: {
    title: 'Build Custom Enterprise Software for Complex Systems, Integration, and Long-Term Operations.',
    description:
      'Tell us about the business need, users, systems, integrations, data, security requirements, operational constraints, and target outcomes. Senior engineers will help define the right discovery, architecture, modernization, integration, and delivery scope before we prepare a proposal. NDA available on request.',
    ctaLabel: 'Talk to Our Enterprise Team',
  },
}

export function EnterpriseSoftwareDevelopmentPageClient() {
  return (
    <>
      <EnterpriseSoftwareDevelopmentPage config={config} />
      <RelatedServices items={relatedServices} />
      <AreasWeServe
        locations={areasWeServeLocations}
        subtitle="Explore our enterprise software development coverage across key U.S. markets"
      />
    </>
  )
}
