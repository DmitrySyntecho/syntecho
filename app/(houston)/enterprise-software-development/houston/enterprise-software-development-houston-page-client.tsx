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
import { enterpriseSoftwareDevelopmentHoustonFaqs } from './content'

const config = {
  hero: {
    breadcrumbLabel: 'Enterprise Software Development in Houston',
    badge: 'Custom Enterprise Software Development · Houston',
    heading: 'Enterprise Software Development Company for Complex Systems in Houston',
    description:
      'Syntecho develops custom enterprise software for organizations in Houston and across Texas with complex systems, operational data, integration requirements, security controls, and long-term operational needs. Senior engineers build and modernize enterprise applications, platforms, and integrations for energy companies, oil and gas operators, industrial enterprises, and healthcare organizations.',
    bullets: [
      'Custom enterprise applications and internal platforms aligned with business and operational processes',
      'Integration across business systems, operational platforms, data sources, and APIs',
      'Legacy modernization with security, governance, and operational continuity in scope',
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
    'Enterprise software delivery in Houston requires coordinated decisions across architecture, business and operational systems integration, security, governance, deployment, long-term maintainability, and ownership.',
  painPoints: {
    title: 'Common Challenges in Enterprise Software Delivery',
    description:
      'Enterprise software projects must account for existing business and operational systems, data dependencies, security controls, governance, operational continuity, and coordination across multiple teams and sites. These factors often determine the delivery approach as much as the application code itself.',
    items: [
      { title: 'Legacy systems constrain change.', description: 'Critical systems may be difficult to modify, support, or integrate without a phased modernization plan.' },
      { title: 'Disconnected business and operational systems.', description: 'Disconnected business applications, operational platforms, SCADA interfaces, and time-series data sources can lead to duplicate work and inconsistent information.' },
      { title: 'Performance and reliability constraints.', description: 'Systems may encounter latency, throughput, availability, or cost constraints as user counts, transaction volumes, operational sites, and data volumes increase.' },
      { title: 'Delivery does not fit enterprise requirements.', description: 'A generic delivery model may overlook architectural governance, security reviews, procurement, release controls, and coordination with internal engineering and operational stakeholders.' },
    ],
    footer:
      'Enterprise software development in Houston must coordinate modernization, business and operational systems integration, architecture, security, governance, deployment, and operations.',
  },
  services: {
    title: 'Our Enterprise Technology Services',
    description:
      'Beyond custom systems — ERP, cloud, data, and security for large-scale operations.',
    items: [
      { title: 'ERP Software Development', description: 'Unify core business operations on a custom ERP platform.', href: '/erp-software-development/houston', icon: Workflow },
      { title: 'Cloud Migration', description: 'Migrate and modernize workloads with enterprise-grade reliability.', href: '/cloud-migration/houston', icon: Cloud },
      { title: 'Data Analytics', description: 'Enterprise reporting, governance, and decision intelligence.', href: '/data-analytics/houston', icon: BarChart3 },
      { title: 'IT Security Services', description: 'Protect applications, data, and infrastructure across the enterprise.', href: '/it-security-services/houston', icon: Shield },
      { title: 'SaaS & Product Engineering', description: 'Multi-tenant platforms engineered to scale across the organization.', href: '/saas-development/houston', icon: Database },
      { title: 'IT Consulting', description: 'Architecture, technology strategy, and delivery advisory.', href: '/it-consulting/houston', icon: Wrench },
    ],
  },
  differentiators: {
    title: 'Why Enterprise Teams Choose Syntecho as Their Enterprise Software Development Agency in Houston',
    items: [
      { title: 'Architecture Planned for Enterprise Workloads', description: 'Architecture is planned around expected users, transaction volumes, operational sites, data volume, latency, availability, and cost targets.' },
      { title: 'Integration With Business and Operational Systems', description: 'Solutions are designed around existing applications, ERP and data platforms, operational systems, SCADA interfaces, APIs, identity systems, infrastructure, and field processes.' },
      { title: 'Security and Governance Requirements', description: 'Security controls, auditability, access management, review processes, and governance requirements are incorporated into the agreed design and delivery scope.' },
      { title: 'Senior Engineering and Maintainability', description: 'Senior engineers remain directly involved, with documentation, testing, code quality, and knowledge transfer defined for long-term maintainability.' },
    ],
  },
  process: {
    title: 'How We Build',
    steps: [
      { number: '01', title: 'Discovery & Architecture', description: 'We map stakeholders, workflows, business and operational systems, data, integrations, security requirements, constraints, and goals. Deliverable: scope and architecture plan.' },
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
      { label: 'Data', items: ['PostgreSQL', 'SQL Server', 'Oracle', 'Kafka', 'time-series', 'data pipelines'] },
      { label: 'Integration', items: ['REST/GraphQL', 'gRPC', 'message queues', 'ESB/iPaaS', 'operational/enterprise APIs'] },
      { label: 'Cloud / Infra', items: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'CI/CD', 'IaC'] },
      { label: 'Security / Identity', items: ['SSO/SAML/OAuth', 'RBAC', 'encryption', 'audit', 'compliance tooling'] },
    ],
  },
  caseStudy: {
    title: 'Review Enterprise Delivery, Operational Integration, and Modernization Work',
    description:
      'See how Syntecho supports complex enterprise systems, operational integrations, modernization programs, and secure engineering delivery.',
    href: '/work',
    ctaLabel: 'View Case Studies',
  },
  faq: {
    title: 'Questions About Enterprise Software Development in Houston',
    items: enterpriseSoftwareDevelopmentHoustonFaqs,
  },
  finalCta: {
    title: 'Build Custom Enterprise Software in Houston for Complex Systems, Operational Integration, and Long-Term Maintainability.',
    description:
      'Tell us about the business need, users, business and operational systems, integrations, data, security requirements, operational constraints, and target outcomes. Senior engineers will help define the right discovery, architecture, modernization, integration, and delivery scope before we prepare a proposal. NDA available on request.',
    ctaLabel: 'Talk to Our Enterprise Team',
  },
}

export function EnterpriseSoftwareDevelopmentHoustonPageClient() {
  return <EnterpriseSoftwareDevelopmentPage config={config} />
}
