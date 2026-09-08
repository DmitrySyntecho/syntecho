'use client'

import {
  BarChart3,
  Bot,
  Building2,
  Shield,
  Smartphone,
  Sparkles,
} from 'lucide-react'
import { WebDevelopmentPage, type WebDevelopmentPageConfig } from '@/components/web-development/web-development-page'
import { webDevelopmentEnterpriseFaqs } from './content'

const config: WebDevelopmentPageConfig = {
  hero: {
    breadcrumbLabel: 'Enterprise Web Development',
    badge: 'Enterprise Web Development',
    heading: 'Enterprise Web Development Services in the USA',
    description:
      'At enterprise scale, a website operates as a connected platform that must support integrations, defined traffic and performance requirements, accessibility goals, security review, and governance processes. Syntecho provides enterprise web development with senior engineers delivering enterprise web platforms, design systems, composable architectures, and complex integrations.',
    bullets: [
      'Web platforms, design systems, and multi-site or multi-brand implementations designed around documented scale requirements',
      'Security-review support and accessibility work aligned with agreed WCAG criteria and project requirements',
      'Integration with supported CMS, CRM, DAM, SSO, and marketing platforms',
    ],
    ctaLabel: 'Talk to Our Enterprise Team',
    ctaMicrocopy:
      'NDA available by agreement · Direct senior-engineer involvement · Coordination with agreed security and procurement requirements',
    trustStats: [
      {
        value: '5+',
        label: 'Enterprise Web Platforms',
        sub: 'Programs involving complex architecture, integrations, and delivery coordination',
      },
      {
        value: 'Security-Review & Accessibility Support',
        label: 'Governance Fit',
        sub: 'Planned around review processes, documented accessibility criteria, and QA scope',
        valueClassName: 'text-base md:text-lg',
      },
      {
        value: 'CMS · CRM · SSO · DAM Integration',
        label: 'System Complexity',
        sub: 'Built to work with supported enterprise platforms and workflows',
        valueClassName: 'text-base md:text-lg',
      },
    ],
  },
  trustLine:
    'Enterprise web development services for organizations with complex architecture, integration, accessibility, security-review, and governance requirements. One accountable team coordinates architecture, UX, engineering, integrations, accessibility work, performance, and enterprise delivery processes.',
  painPoints: {
    title: 'Common Enterprise Web Delivery Challenges',
    description:
      'Enterprise web programs can be affected by legacy architecture, complex integrations, accessibility gaps, review requirements, and coordination across multiple teams. These are some of the challenges we are often asked to address.',
    items: [
      {
        title: 'A legacy CMS with architectural or operational constraints',
        description:
          'A tightly coupled or outdated platform can limit performance, publishing workflows, integration options, and future development.',
      },
      {
        title: 'Accessibility gaps and unclear ownership',
        description:
          'Accessibility requirements may be inconsistently implemented, tested, documented, or assigned across design, content, and engineering teams.',
      },
      {
        title: 'Security-review requirements identified late',
        description:
          'Late discovery of security, privacy, vendor, or infrastructure requirements can create rework and delay release readiness.',
      },
      {
        title: 'Complex delivery across systems and stakeholders',
        description:
          'Enterprise programs require coordinated architecture, integrations, design systems, governance, and decision-making across multiple teams.',
      },
    ],
    footer:
      'Each challenge involves architecture, accessibility, security review, integration, governance, and delivery ownership. An enterprise web development company should address these areas through a documented, coordinated process.',
  },
  services: {
    title: 'Our Enterprise Web Development Services',
    description:
      'Enterprise web strategy, architecture, UX, engineering, integration, accessibility work, and performance testing delivered with direct senior-engineer involvement.',
    items: [
      {
        title: 'Mobile App Development',
        description: 'Native and cross-platform apps for enterprise-scale user bases.',
        href: '/mobile-app-development/enterprise',
        icon: Smartphone,
      },
      {
        title: 'Enterprise Software Development',
        description: 'Large-scale systems, custom integrations, and legacy modernization.',
        href: '/enterprise-software-development',
        icon: Building2,
      },
      {
        title: 'SaaS & Product Engineering',
        description: 'Multi-tenant platforms engineered to scale across the organization.',
        href: '/saas-development',
        icon: Sparkles,
      },
      {
        title: 'IT Consulting',
        description: 'Technology strategy, architecture, and delivery advisory.',
        href: '/it-consulting/enterprise',
        icon: BarChart3,
      },
      {
        title: 'IT Security Services',
        description: 'Protect applications, data, and infrastructure across the enterprise.',
        href: '/it-security/enterprise',
        icon: Shield,
      },
      {
        title: 'Cloud Migration',
        description: 'Migrate and modernize workloads with enterprise-grade reliability.',
        href: '/cloud-migration',
        icon: Bot,
      },
    ],
  },
  differentiators: {
    title: 'What Sets Syntecho Apart in Enterprise Web Development',
    items: [
      {
        title: 'Architecture Based on Defined Scale Requirements',
        description:
          'Platforms are designed around agreed traffic, data, publishing, integration, and organizational requirements.',
      },
      {
        title: 'Security-Review and Accessibility Support',
        description:
          'Security-review requirements and agreed accessibility criteria are incorporated into architecture, design, development, and QA planning from the beginning.',
      },
      {
        title: 'Integration With Supported Enterprise Systems',
        description:
          'Supported CMS, CRM, DAM, SSO, APIs, and marketing platforms are integrated according to documented data, identity, workflow, and security requirements.',
      },
      {
        title: 'Enterprise Delivery Coordination',
        description:
          'We coordinate with documented security, procurement, vendor-onboarding, governance, and stakeholder requirements for the engagement.',
      },
    ],
  },
  process: {
    title: 'How We Work',
    steps: [
      {
        number: '01',
        title: 'Discovery & Architecture',
        description:
          'We document business goals, traffic and data assumptions, integrations, accessibility criteria, security-review inputs, governance, and stakeholders. Deliverable: architecture recommendations, requirements, risks, and a delivery plan.',
      },
      {
        number: '02',
        title: 'Design System & UX',
        description:
          'We create or extend the agreed design system and design priority user journeys. Deliverable: approved designs, component specifications, and design-system documentation.',
      },
      {
        number: '03',
        title: 'Build & Integrate',
        description:
          'Senior engineers build the platform and implement supported CMS, CRM, DAM, SSO, API, and marketing integrations. Deliverable: a working, reviewable platform in staging.',
      },
      {
        number: '04',
        title: 'Security, Accessibility & QA',
        description:
          'We perform agreed functional, performance, load, accessibility, and security-related checks and support the client’s review process within the defined QA scope. Deliverable: documented test results, findings, remediation status, and a release candidate.',
      },
      {
        number: '05',
        title: 'Launch & Ongoing Optimization',
        description:
          'We coordinate production launch and, where included, continue monitoring, performance work, remediation, and iterative development. Deliverable: a production release and the support or SLA terms defined in the agreement.',
      },
    ],
  },
  techStack: {
    title: 'Technologies and Platforms We Use for Enterprise Web Platforms',
    tabs: [
      { label: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Design systems', 'Storybook'] },
      { label: 'Headless CMS', items: ['Contentful', 'Sanity', 'Strapi', 'Adobe Experience Manager', 'Headless WordPress'] },
      { label: 'Architecture', items: ['Composable and MACH architectures', 'Micro-frontends', 'Multi-site platforms', 'Edge delivery'] },
      { label: 'Integration', items: ['Salesforce', 'DAM systems', 'SAML / OIDC SSO', 'Marketing platforms', 'APIs'] },
      { label: 'Security / Accessibility', items: ['Security-review support', 'WCAG testing', 'IAM requirements', 'Encryption', 'Audit logging'] },
      { label: 'Cloud / DevOps', items: ['AWS', 'Azure', 'GCP', 'CDN delivery', 'CI/CD', 'Load testing', 'Monitoring'] },
    ],
  },
  caseStudy: {
    title: 'Enterprise Web Designed for Scale, Integration, Accessibility, and Review Requirements',
    description:
      'Tell us about your platforms, integrations, accessibility criteria, security-review inputs, governance, and delivery requirements. Senior engineers will help define the architecture and scope, with an NDA available by agreement.',
    href: '/work',
    ctaLabel: 'View Case Studies',
  },
  faq: {
    title: 'Questions About Enterprise Web Development',
    items: webDevelopmentEnterpriseFaqs,
  },
}

export function WebDevelopmentEnterprisePageClient() {
  return <WebDevelopmentPage config={config} />
}
