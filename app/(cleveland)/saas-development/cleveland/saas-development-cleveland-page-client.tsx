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
import { saasDevelopmentClevelandFaqs } from './content'

const config = {
  hero: {
    breadcrumbLabel: 'SaaS Development in Cleveland',
    badge: 'SaaS Development · Cleveland',
    heading: 'SaaS Development Agency in Cleveland',
    description:
      'Syntecho develops multi-tenant SaaS products for companies in Cleveland and Northeast Ohio, with subscription billing, onboarding, integrations, and an architecture designed for growth. Senior engineers support the full product lifecycle for B2B and vertical SaaS teams, from MVP validation and launch through modernization, scaling, and ongoing development.',
    bullets: [
      'Multi-tenant SaaS products developed from MVP validation through growth',
      'Subscription billing, onboarding, tenant management, integrations, and SaaS architecture',
      'Senior engineers directly involved in architecture, delivery, and alignment with business priorities',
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
    'SaaS development requires coordinated decisions about product design, architecture, tenant isolation, billing, security, integrations, operations, and business priorities from the beginning.',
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
        title: 'A delivery approach that treats SaaS as a generic application.',
        description:
          'A generic build may overlook tenant administration, entitlements, billing events, product analytics, operational tooling, and lifecycle management.',
      },
    ],
    footer:
      'These challenges require coordinated product and engineering work across architecture, multi-tenancy, billing, security, integrations, operations, and the customer lifecycle.',
  },
  services: {
    title: 'Our SaaS Development Services in Cleveland',
    description:
      'SaaS products designed, developed, integrated, and supported with senior engineers directly involved throughout the engagement.',
    items: [
      {
        title: 'Web Development',
        description: 'Web applications and platforms at the core of your SaaS product.',
        href: '/web-development/cleveland',
        icon: Globe,
      },
      {
        title: 'Mobile App Development',
        description: 'Native and cross-platform apps to extend your SaaS across devices.',
        href: '/mobile-app-development/cleveland',
        icon: Smartphone,
      },
      {
        title: 'AI Software Development',
        description: 'Build intelligent features and automation into your product.',
        href: '/ai-software-development/cleveland',
        icon: Bot,
      },
      {
        title: 'Enterprise Software Development',
        description: 'Scale your SaaS into large-scale systems and integrations.',
        href: '/enterprise-software-development/cleveland',
        icon: Building2,
      },
      {
        title: 'Cloud Migration',
        description: 'Reliable, scalable cloud infrastructure for multi-tenant products.',
        href: '/cloud-migration/cleveland',
        icon: Cloud,
      },
      {
        title: 'Data Analytics',
        description: 'Product usage, retention, and performance reporting.',
        href: '/data-analytics/cleveland',
        icon: BarChart3,
      },
    ],
  },
  differentiators: {
    title: 'Why Cleveland Product Teams Choose Syntecho for SaaS Development',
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
        title: 'Business Value and Measurable Goals',
        description:
          'The engagement is scoped around a defined use case, measurable success criteria, and the product’s business priorities.',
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
          'We define the product, users, tenant model, roles, billing model, integrations, constraints, business goals, and success criteria. Deliverable: scope and architecture plan.',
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
    title: 'Questions About SaaS Development in Cleveland',
    items: saasDevelopmentClevelandFaqs,
  },
  finalCta: {
    title: 'Build a Multi-Tenant SaaS Product in Cleveland With Subscription Billing and a Clear Growth Plan.',
    description:
      'Tell us about your product, users, current stage, tenant model, pricing and billing, integrations, technical environment, constraints, business goals, and success criteria. Senior engineers will help define the right discovery, MVP, product development, modernization, or scaling engagement before we prepare a proposal.',
    ctaLabel: 'Talk to Our SaaS Team',
  },
}

export function SaaSDevelopmentClevelandPageClient() {
  return <SaaSDevelopmentPage config={config} />
}
