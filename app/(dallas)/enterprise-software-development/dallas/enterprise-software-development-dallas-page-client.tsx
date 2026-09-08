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
import { enterpriseSoftwareDevelopmentDallasFaqs } from './content'

const config = {
  hero: {
    breadcrumbLabel: 'Enterprise Software Development in Dallas',
    badge: 'Custom Enterprise Software Development · Dallas',
    heading: 'Enterprise Software Development Company for Complex Systems in Dallas',
    description:
      'Syntecho develops custom enterprise software for organizations in Dallas and across DFW with complex systems, integration requirements, security controls, and growth plans. Senior engineers build and modernize enterprise applications, platforms, and integrations for financial services firms, telecom companies, large enterprises, and businesses consolidating systems after mergers or acquisitions.',
    bullets: [
      'Custom enterprise applications and internal platforms aligned with business processes and growth plans',
      'Integration across existing and acquired systems, ERP platforms, data sources, and APIs',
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
    'Enterprise software delivery in Dallas requires coordinated decisions across architecture, existing and acquired systems, security, governance, deployment, scalability, long-term maintainability, and ownership.',
  painPoints: {
    title: 'Common Challenges in Enterprise Software Delivery',
    description:
      'Enterprise software projects must account for existing and acquired systems, data dependencies, security controls, governance, operational continuity, growth plans, and coordination across multiple teams and business units. These factors often determine the delivery approach as much as the application code itself.',
    items: [
      { title: 'Legacy systems constrain change.', description: 'Critical systems may be difficult to modify, support, or integrate without a phased modernization plan.' },
      { title: 'Disconnected systems after growth or acquisition.', description: 'Applications, ERP platforms, data sources, and workflows across business units or acquired companies may remain duplicated, inconsistent, or difficult to coordinate.' },
      { title: 'Performance and reliability constraints.', description: 'Systems may encounter latency, throughput, availability, or cost constraints as usage, transaction volumes, organizational complexity, and data volumes increase.' },
      { title: 'Delivery does not fit enterprise requirements.', description: 'A generic delivery model may overlook architectural governance, security reviews, procurement, release controls, and coordination with internal engineering and business stakeholders.' },
    ],
    footer:
      'Enterprise software development in Dallas must coordinate modernization, systems integration, architecture, security, governance, deployment, scalability, and operations.',
  },
  services: {
    title: 'Our Enterprise Technology Services in Dallas',
    description:
      'Beyond custom systems — ERP, cloud, data, and security for large-scale operations.',
    items: [
      { title: 'ERP Software Development', description: 'Unify core business operations on a custom ERP platform.', href: '/erp-software-development/dallas', icon: Workflow },
      { title: 'Cloud Migration', description: 'Migrate and modernize workloads with enterprise-grade reliability.', href: '/cloud-migration/dallas', icon: Cloud },
      { title: 'Data Analytics', description: 'Enterprise reporting, governance, and decision intelligence.', href: '/data-analytics/dallas', icon: BarChart3 },
      { title: 'IT Security Services', description: 'Protect applications, data, and infrastructure across the enterprise.', href: '/it-security-services/dallas', icon: Shield },
      { title: 'SaaS & Product Engineering', description: 'Multi-tenant platforms engineered to scale across the organization.', href: '/saas-development/dallas', icon: Database },
      { title: 'IT Consulting', description: 'Architecture, technology strategy, and delivery advisory.', href: '/it-consulting/dallas', icon: Wrench },
    ],
  },
  differentiators: {
    title: 'Why Enterprise Teams Choose Syntecho as Their Enterprise Software Development Agency in Dallas',
    items: [
      { title: 'Architecture Planned for Enterprise Growth', description: 'Architecture is planned around expected users, transaction volumes, organizational expansion, data volumes, latency, availability, recovery, and cost targets.' },
      { title: 'Integration With Existing and Acquired Systems', description: 'Solutions are designed around existing and acquired applications, ERP platforms, data sources, APIs, identity systems, infrastructure, and business processes.' },
      { title: 'Security and Governance Requirements', description: 'Security controls, auditability, access management, review processes, and governance requirements are incorporated into the agreed design and delivery scope.' },
      { title: 'Senior Engineering and Maintainability', description: 'Senior engineers remain directly involved, with documentation, testing, code quality, and knowledge transfer defined for long-term maintainability.' },
    ],
  },
  process: {
    title: 'How We Build',
    steps: [
      { number: '01', title: 'Discovery & Architecture', description: 'We map stakeholders, business units, workflows, existing and acquired systems, data, integrations, security requirements, constraints, and goals. Deliverable: scope and architecture plan.' },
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
      { label: 'Integration', items: ['REST/GraphQL', 'gRPC', 'message queues', 'ESB/iPaaS', 'enterprise APIs'] },
      { label: 'Cloud / Scale', items: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'autoscaling', 'CI/CD', 'IaC'] },
      { label: 'Security / Identity', items: ['SSO/SAML/OAuth', 'RBAC', 'encryption', 'audit', 'compliance tooling'] },
    ],
  },
  caseStudy: {
    title: 'Review Enterprise Delivery, Post-Merger Integration, and Modernization Work',
    description:
      'See how Syntecho supports enterprise teams with complex integrations, growth-driven modernization, and secure delivery across changing system landscapes.',
    href: '/work',
    ctaLabel: 'View Case Studies',
  },
  faq: {
    title: 'Questions About Enterprise Software Development in Dallas',
    items: enterpriseSoftwareDevelopmentDallasFaqs,
  },
  finalCta: {
    title: 'Build Custom Enterprise Software in Dallas for Complex Systems, Post-Merger Integration, and Long-Term Growth.',
    description:
      'Tell us about the business need, users, existing and acquired systems, integrations, data, security requirements, operational constraints, growth plans, and target outcomes. Senior engineers will help define the right discovery, architecture, modernization, integration, and delivery scope before we prepare a proposal. NDA available on request.',
    ctaLabel: 'Talk to Our Enterprise Team',
  },
}

export function EnterpriseSoftwareDevelopmentDallasPageClient() {
  return <EnterpriseSoftwareDevelopmentPage config={config} />
}
