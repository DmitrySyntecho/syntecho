'use client'

import {
  BarChart3,
  Cloud,
  Database,
  Shield,
  Workflow,
  Wrench,
} from 'lucide-react'
import { EnterpriseSoftwareDevelopmentPage } from '@/components/enterprise-software-development/enterprise-software-development-page'
import { enterpriseSoftwareDevelopmentClevelandFaqs } from './content'

const config = {
  hero: {
    breadcrumbLabel: 'Enterprise Software Development in Cleveland',
    badge: 'Custom Enterprise Software Development · Cleveland',
    heading: 'Enterprise Software Development Company for Complex Systems in Cleveland',
    description:
      'Syntecho develops custom enterprise software for organizations in Cleveland and Northeast Ohio with complex systems, integration requirements, security controls, and long-term operational needs. Senior engineers build and modernize enterprise applications, platforms, and integrations for manufacturers, healthcare organizations, and other established enterprises.',
    bullets: [
      'Custom enterprise applications and internal platforms aligned with business and operational processes',
      'Integration across existing systems, ERP platforms, plant-floor data, and APIs',
      'Legacy modernization with security, governance, and business-case priorities included in the scope',
    ],
    ctaLabel: 'Talk to Our Enterprise Team',
    ctaMicrocopy:
      'Direct senior engineer involvement  ·  Enterprise architecture and integration  ·  NDA on request',
    trustStats: [
      { value: '50+ Enterprise Systems Delivered', valueClassName: 'text-xl md:text-2xl' },
      { value: 'Enterprise Architecture: Integrated · Secure · Maintainable', valueClassName: 'text-base md:text-lg' },
      { value: 'Custom Applications · Integration · Modernization', valueClassName: 'text-base md:text-lg' },
      { value: 'Senior Engineers: Direct Project Involvement', valueClassName: 'text-base md:text-lg' },
    ],
  },
  trustLine:
    'Enterprise software delivery in Cleveland requires coordinated decisions across architecture, ERP and systems integration, security, governance, deployment, long-term maintainability, and ownership.',
  painPoints: {
    title: 'Common Challenges in Enterprise Software Delivery',
    description:
      'Enterprise software projects must account for existing systems, ERP and plant-floor data dependencies, security controls, governance, operational continuity, and coordination across multiple teams and facilities. These factors often determine the delivery approach as much as the application code itself.',
    items: [
      { title: 'Legacy systems constrain change.', description: 'Critical systems may be difficult to modify, support, or integrate without a phased modernization plan.' },
      { title: 'Disconnected systems, ERP platforms, and plant-floor data.', description: 'Disconnected applications, ERP systems, operational data sources, and plant-floor workflows can create duplicate work, inconsistent information, and delays.' },
      { title: 'Performance and reliability constraints.', description: 'Systems may encounter latency, throughput, availability, or cost constraints as user counts, transaction volumes, operating sites, and data volumes increase.' },
      { title: 'Delivery does not fit enterprise requirements.', description: 'A generic delivery model may overlook architectural governance, security reviews, procurement, release controls, and coordination with internal engineering and operational stakeholders.' },
    ],
    footer:
      'Enterprise software development in Cleveland must coordinate modernization, ERP and systems integration, architecture, security, governance, deployment, and operations.',
  },
  services: {
    title: 'Our Enterprise Technology Services in Cleveland',
    description:
      'Beyond custom systems — ERP, cloud, data, and security for large-scale operations.',
    items: [
      { title: 'ERP Software Development', description: 'Unify core business operations on a custom ERP platform.', href: '/erp-software-development/cleveland', icon: Workflow },
      { title: 'Cloud Migration', description: 'Migrate and modernize workloads with enterprise-grade reliability.', href: '/cloud-migration/cleveland', icon: Cloud },
      { title: 'Data Analytics', description: 'Enterprise reporting, governance, and decision intelligence.', href: '/data-analytics/cleveland', icon: BarChart3 },
      { title: 'IT Security Services', description: 'Protect applications, data, and infrastructure across the enterprise.', href: '/it-security-services/cleveland', icon: Shield },
      { title: 'SaaS & Product Engineering', description: 'Multi-tenant platforms engineered to scale across the organization.', href: '/saas-development/cleveland', icon: Database },
      { title: 'IT Consulting', description: 'Architecture, technology strategy, and delivery advisory.', href: '/it-consulting/cleveland', icon: Wrench },
    ],
  },
  differentiators: {
    title: 'Why Enterprise Teams Choose Syntecho as Their Enterprise Software Development Agency in Cleveland',
    items: [
      { title: 'Architecture Planned for Enterprise Workloads', description: 'Architecture is planned around expected users, transaction volumes, operating sites, data volume, latency, availability, and cost targets.' },
      { title: 'Integration With Existing ERP and Systems', description: 'Solutions are designed around existing applications, ERP platforms, data sources, APIs, identity systems, infrastructure, and plant-floor processes.' },
      { title: 'Security and Governance Requirements', description: 'Security controls, auditability, access management, review processes, and governance requirements are incorporated into the agreed design and delivery scope.' },
      { title: 'Practical Delivery and Maintainability', description: 'Senior engineers remain directly involved, with maintainability, documentation, testing, knowledge transfer, and business-case priorities defined in the scope.' },
    ],
  },
  process: {
    title: 'How We Build',
    steps: [
      { number: '01', title: 'Discovery & Architecture', description: 'We map stakeholders, workflows, systems, ERP platforms, data, integrations, security requirements, constraints, and business goals. Deliverable: scope and architecture plan.' },
      { number: '02', title: 'Design & Plan', description: 'We define the solution design, interfaces, migration approach, release sequence, dependencies, and phased delivery plan. Deliverable: design and implementation roadmap.' },
      { number: '03', title: 'Build & Integrate', description: 'Senior engineers build the application and integrations within the agreed architecture and delivery controls. Deliverable: testable, integrated system.' },
      { number: '04', title: 'QA, Security & UAT', description: 'We complete functional, integration, security, performance, and user-acceptance testing for the agreed scope. Deliverable: production release candidate and deployment plan.' },
      { number: '05', title: 'Deploy & Support', description: 'We support deployment, knowledge transfer, documentation, and the agreed post-launch services. Deliverable: deployed system and separately scoped support components.' },
    ],
  },
  techStack: {
    title: 'Technologies and Platforms We Use for Enterprise Systems',
    tabs: [
      { label: 'Languages / Backend', items: ['Java', '.NET/C#', 'Python', 'Go', 'Node.js'] },
      { label: 'Frontend', items: ['React', 'Angular', 'TypeScript'] },
      { label: 'Data', items: ['PostgreSQL', 'SQL Server', 'Oracle', 'Kafka', 'data pipelines'] },
      { label: 'Integration', items: ['REST/GraphQL', 'gRPC', 'message queues', 'ESB/iPaaS', 'ERP/enterprise APIs'] },
      { label: 'Cloud / Infra', items: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'CI/CD', 'IaC'] },
      { label: 'Security / Identity', items: ['SSO/SAML/OAuth', 'RBAC', 'encryption', 'audit', 'compliance tooling'] },
    ],
  },
  caseStudy: {
    title: 'Review Enterprise Delivery, ERP Integration, and Modernization Work',
    description:
      'See how Syntecho supports enterprise teams with ERP integrations, modernization programs, secure delivery, and long-term maintainability planning.',
    href: '/work',
    ctaLabel: 'View Case Studies',
  },
  faq: {
    title: 'Questions About Enterprise Software Development in Cleveland',
    items: enterpriseSoftwareDevelopmentClevelandFaqs,
  },
  finalCta: {
    title: 'Build Custom Enterprise Software in Cleveland for Complex Systems, ERP Integration, and Long-Term Maintainability.',
    description:
      'Tell us about the business need, users, systems, ERP platforms, integrations, data, security requirements, operational constraints, and target outcomes. Senior engineers will help define the right discovery, architecture, modernization, integration, and delivery scope before we prepare a proposal. NDA available on request.',
    ctaLabel: 'Talk to Our Enterprise Team',
  },
}

export function EnterpriseSoftwareDevelopmentClevelandPageClient() {
  return <EnterpriseSoftwareDevelopmentPage config={config} />
}
