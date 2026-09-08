'use client'

import {
  BarChart3,
  Bot,
  Building2,
  Cloud,
  Globe,
  Smartphone,
} from 'lucide-react'
import { SaaSDevelopmentPage } from '@/components/saas-development/saas-development-page'
import { saasDevelopmentDallasFaqs } from './content'

const config = {
  hero: {
    breadcrumbLabel: 'SaaS Development in Dallas',
    badge: 'SaaS Development · Dallas',
    heading: 'SaaS Development Agency in Dallas',
    description:
      'Syntecho develops multi-tenant SaaS products for companies in Dallas and across the Dallas-Fort Worth metroplex, with subscription billing, onboarding, integrations, and an architecture designed for growth. Senior engineers support the full product lifecycle for growth-stage and enterprise B2B and vertical SaaS teams, from MVP validation and launch through modernization, scaling, and ongoing development.',
    bullets: [
      'Multi-tenant SaaS products developed from MVP validation through growth',
      'Subscription billing, onboarding, tenant management, integrations, and SaaS architecture',
      'Senior engineers directly involved in architecture, delivery, and growth planning',
    ],
    ctaLabel: 'Talk to Our SaaS Team',
    ctaMicrocopy:
      'Direct senior engineer involvement  ·  Continuity from MVP through product growth  ·  Free SaaS scoping consultation',
    trustStats: [
      {
        value: '50+ SaaS Products Shipped',
        valueClassName: 'text-xl md:text-2xl',
      },
      {
        value: 'MVP to Growth: One Engineering Team',
        valueClassName: 'text-base md:text-lg',
      },
      {
        value: 'Multi-Tenancy · Subscription Billing · Integrations',
        valueClassName: 'text-base md:text-lg',
      },
      {
        value: 'Senior Engineers: Direct Project Involvement',
        valueClassName: 'text-base md:text-lg',
      },
    ],
  },
  trustLine:
    'SaaS development requires coordinated decisions about product design, architecture, tenant isolation, billing, security, integrations, operations, and growth from the beginning.',
  painPoints: {
    title: 'Common Challenges in SaaS Product Development',
    description:
      'Early product and architecture decisions can create costly constraints as a SaaS platform adds customers, pricing models, integrations, data volume, and operational requirements. These are common challenges companies bring to a SaaS development engagement.',
    items: [
      {
        title: 'An MVP that is difficult to extend.',
        description:
          'The initial release may validate demand but require architectural changes as tenant count, usage, data volume, and product complexity increase.',
      },
      {
        title: 'Multi-tenancy introduced after the product is established.',
        description:
          'Adding tenant isolation, permissions, data separation, and tenant-aware operations later can increase migration complexity and security risk.',
      },
      {
        title: 'Billing requirements are more complex than expected.',
        description:
          'Plans, subscriptions, metering, usage-based pricing, proration, taxes, invoicing, and payment workflows can become major product dependencies.',
      },
      {
        title: 'Performance constraints emerge as the product grows.',
        description:
          'A product that performs well at low usage levels may encounter latency, throughput, reliability, or cost constraints as customer demand and data volume increase.',
      },
    ],
    footer:
      'These challenges require coordinated product and engineering work across architecture, multi-tenancy, billing, security, integrations, operations, and the customer lifecycle.',
  },
  services: {
    title: 'Our SaaS Development Services in Dallas',
    description:
      'SaaS products designed, developed, integrated, and supported with senior engineers directly involved throughout the engagement.',
    items: [
      {
        title: 'Web Development',
        description: 'Web applications and platforms at the core of your SaaS product.',
        href: '/web-development/dallas',
        icon: Globe,
      },
      {
        title: 'Mobile App Development',
        description: 'Native and cross-platform apps to extend your SaaS across devices.',
        href: '/mobile-app-development/dallas',
        icon: Smartphone,
      },
      {
        title: 'AI Software Development',
        description: 'Build intelligent features and automation into your product.',
        href: '/ai-software-development/dallas',
        icon: Bot,
      },
      {
        title: 'Enterprise Software Development',
        description: 'Scale your SaaS into large-scale systems and integrations.',
        href: '/enterprise-software-development/dallas',
        icon: Building2,
      },
      {
        title: 'Cloud Migration',
        description: 'Reliable, scalable cloud infrastructure for multi-tenant products.',
        href: '/cloud-migration/dallas',
        icon: Cloud,
      },
      {
        title: 'Data Analytics',
        description: 'Product usage, retention, and performance reporting.',
        href: '/data-analytics/dallas',
        icon: BarChart3,
      },
    ],
  },
  differentiators: {
    title: 'Why Dallas Product Teams Choose Syntecho for SaaS Development',
    items: [
      {
        title: 'Architecture Planned for Product Growth',
        description:
          'Architecture, tenant isolation, data boundaries, permissions, and operational requirements are considered early in the engagement.',
      },
      {
        title: 'Subscription and Billing Workflows',
        description:
          'Plans, subscriptions, entitlements, metering, usage, proration, invoicing, and payment events are designed around the business model.',
      },
      {
        title: 'Continuity From MVP Through Growth',
        description:
          'The same senior engineering team stays involved as the product moves from validation through launch, modernization, and growth.',
      },
      {
        title: 'Performance and Operational Readiness',
        description:
          'Architecture, infrastructure, observability, and deployment practices are planned around expected usage, reliability, and cost targets.',
      },
    ],
  },
  process: {
    title: 'How We Build',
    steps: [
      {
        number: '01',
        title: 'Discovery & Product',
        description:
          'We define the product, users, tenant model, roles, billing model, integrations, constraints, and success criteria. Deliverable: scope and architecture plan.',
      },
      {
        number: '02',
        title: 'UX/UI & MVP Scope',
        description:
          'We design the key user, tenant administration, onboarding, and billing flows and define the MVP scope. Deliverable: product designs and MVP plan.',
      },
      {
        number: '03',
        title: 'Build and Integrate',
        description:
          'Senior engineers build the multi-tenant product, billing workflows, integrations, and operational tooling. Deliverable: testable, integrated SaaS build.',
      },
      {
        number: '04',
        title: 'QA & Launch',
        description:
          'We complete functional, integration, security, performance, and release testing for the agreed scope. Deliverable: production release candidate and launch plan.',
      },
      {
        number: '05',
        title: 'Scale & Iterate',
        description:
          'We support feature development, performance work, observability, reliability improvements, and operational maturity. Deliverable: the agreed growth roadmap, engineering work, and support components.',
      },
    ],
  },
  techStack: {
    title: 'Technologies and Platforms We Use for SaaS Products',
    tabs: [
      {
        label: 'Frontend',
        items: ['React', 'Next.js', 'TypeScript', 'Vue'],
      },
      {
        label: 'Backend',
        items: ['Node.js', 'Python', 'Go', '.NET', 'REST/GraphQL'],
      },
      {
        label: 'Multi-Tenancy / Data',
        items: [
          'PostgreSQL',
          'tenant isolation patterns',
          'Redis',
          'row/schema/database-level tenancy',
        ],
      },
      {
        label: 'Billing / Subscriptions',
        items: ['Stripe', 'usage-based billing', 'plans', 'metering', 'webhooks'],
      },
      {
        label: 'Cloud / Scale',
        items: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'autoscaling', 'CI/CD'],
      },
      {
        label: 'Auth / Integrations',
        items: ['SSO/OAuth', 'RBAC', 'third-party integrations', 'public API'],
      },
    ],
  },
  caseStudy: {
    title: 'Review SaaS Product Delivery Examples and Related Engineering Work',
    description:
      'See how Syntecho supports product teams with SaaS engineering, platform delivery, and related web, mobile, AI, enterprise, cloud, and analytics engagements.',
    href: '/work',
    ctaLabel: 'View Case Studies',
  },
  faq: {
    title: 'Questions About SaaS Development in Dallas',
    items: saasDevelopmentDallasFaqs,
  },
  finalCta: {
    title: 'Build a Multi-Tenant SaaS Product in Dallas With Subscription Billing and a Foundation for Growth.',
    description:
      'Tell us about your product, users, current stage, tenant model, pricing and billing, integrations, technical environment, constraints, and goals. Senior engineers will help define the right discovery, MVP, product development, modernization, or scaling engagement before we prepare a proposal.',
    ctaLabel: 'Talk to Our SaaS Team',
  },
}

export function SaaSDevelopmentDallasPageClient() {
  return <SaaSDevelopmentPage config={config} />
}
