'use client'

import {
  Building2,
  Cloud,
  Globe,
  Shield,
  Sparkles,
  Users,
} from 'lucide-react'
import { MobileAppDevelopmentPage } from '@/components/mobile-app/mobile-app-development-page'
import { mobileAppDevelopmentEnterpriseFaqs } from './content'

const config = {
  hero: {
    breadcrumbLabel: 'Enterprise Mobile App Development',
    badge: 'Enterprise Mobile App Development',
    heading: 'Enterprise Mobile App Development Services in the USA',
    description:
      'Enterprise mobile apps often need to integrate with existing systems, support security review and controlled distribution, and scale with user demand. Syntecho builds iOS, Android, and cross-platform enterprise apps with senior engineers involved from architecture through release.',
    bullets: [
      'Enterprise iOS and Android apps for employee and customer workflows',
      'Designed to support security review, SSO, and controlled MDM or MAM distribution where required',
      'Integration with enterprise backends, including SAP, Salesforce, and internal APIs where required',
    ],
    ctaLabel: 'Talk to Our Enterprise Team',
    ctaMicrocopy:
      'NDA on request · Senior engineering involvement · Delivery aligned with security and procurement requirements',
    trustStats: [
      {
        value: '50+Enterprise Apps Released',
        valueClassName: 'text-lg md:text-xl',
      },
      {
        value: 'Security & Identity: Planned from the Start',
        valueClassName: 'text-base md:text-lg',
      },
      {
        value: 'Integration Options: SAP · Salesforce · APIs · MDM',
        valueClassName: 'text-sm md:text-base',
      },
      {
        value: 'Senior Engineers: Direct Project Involvement',
        valueClassName: 'text-base md:text-lg',
      },
    ],
  },
  trustLine:
    'Enterprise mobile delivery requires coordination across architecture, security, identity, integration, distribution, performance, and governance.',
  painPoints: {
    title: 'Common Risks in Enterprise Mobile App Projects',
    description:
      'Enterprise mobile projects can lose momentum when security requirements, integrations, distribution, performance, or stakeholder ownership are addressed too late. These are common areas where organizations ask us to help.',
    items: [
      {
        title: 'Security review delays',
        description:
          'Security and documentation requirements may be addressed too late, creating rework and delays during internal review.',
      },
      {
        title: 'Integration gaps',
        description:
          'The app may lack a clear integration plan for SSO, enterprise platforms, data sources, or internal APIs.',
      },
      {
        title: 'Distribution planning gaps',
        description:
          'MDM, MAM, internal distribution, or public-store requirements may not be defined early enough.',
      },
      {
        title: 'Limited enterprise delivery capacity',
        description:
          'Complex integrations, security requirements, user scale, and stakeholder coordination require clear technical ownership.',
      },
    ],
    footer:
      'These risks are easier to manage when architecture, security, identity, integration, distribution, QA, and governance are coordinated from the start.',
  },
  services: {
    title: 'Our Enterprise Mobile App Development Services',
    description:
      'Beyond the app — web, platforms, and advisory built for scale and integration.',
    items: [
      {
        title: 'Web Development',
        description: 'Enterprise web applications that pair with your mobile products.',
        href: '/web-development/enterprise',
        icon: Globe,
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
        icon: Users,
      },
      {
        title: 'IT Security Services',
        description: 'Protect mobile apps, APIs, and data across the enterprise.',
        href: '/it-security/enterprise',
        icon: Shield,
      },
      {
        title: 'Cloud Migration',
        description: 'Migrate and modernize app backends with enterprise-grade reliability.',
        href: '/cloud-migration',
        icon: Cloud,
      },
    ],
  },
  differentiators: {
    title: 'Why Enterprises Choose Syntecho',
    items: [
      {
        title: 'Security Requirements from the Start',
        description:
          'Security, identity, data protection, and review requirements are considered during architecture and delivery planning.',
      },
      {
        title: 'Integrates With Enterprise Systems',
        description:
          'Connections to SSO, internal APIs, and enterprise platforms are planned and implemented according to the project requirements.',
      },
      {
        title: 'Architecture for Growth',
        description:
          'Capacity, performance, monitoring, and distribution are planned around expected user volumes and usage patterns.',
      },
      {
        title: 'Aligned With Enterprise Governance',
        description:
          'Delivery can be coordinated with security, procurement, governance, and stakeholder review processes.',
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
          'We assess users, integrations, security requirements, distribution, governance, and stakeholders. Deliverable: architecture and a delivery plan.',
      },
      {
        number: '02',
        title: 'UX/UI Design',
        description:
          'We design user flows and interfaces for employee or customer use cases. Deliverable: approved designs and an interactive prototype.',
      },
      {
        number: '03',
        title: 'Build & Integrate',
        description:
          'Senior engineers build using a native or cross-platform approach and implement the approved integrations. Deliverable: testable builds.',
      },
      {
        number: '04',
        title: 'Security, QA & Review',
        description:
          'Security requirements, QA, performance, and distribution readiness are validated against the agreed acceptance criteria. Deliverable: a release candidate and review materials.',
      },
      {
        number: '05',
        title: 'Distribute & Scale',
        description:
          'Store or managed distribution is coordinated, followed by monitoring, scaling, and iteration. Deliverable: release support and an agreed post-launch support model.',
      },
    ],
  },
  techStack: {
    title: 'Technologies and Platforms We Use for Mobile Products',
    tabs: [
      {
        label: 'iOS / Android',
        items: ['Swift', 'SwiftUI', 'Kotlin', 'Jetpack Compose'],
      },
      {
        label: 'Cross-Platform',
        items: ['React Native and Flutter for multi-platform delivery'],
      },
      {
        label: 'Security / Identity',
        items: ['SSO (SAML/OIDC)', 'MFA', 'encryption', 'secure storage', 'biometrics'],
      },
      {
        label: 'Integration',
        items: ['SAP', 'Salesforce', 'REST/GraphQL APIs', 'enterprise backends'],
      },
      {
        label: 'Distribution / MDM',
        items: ['MDM/MAM (Intune, Jamf)', 'enterprise distribution', 'app config'],
      },
      {
        label: 'Cloud / DevOps',
        items: [
          'AWS',
          'Azure',
          'GCP',
          'CI/CD with Fastlane',
          'monitoring',
          'crash reporting',
          'analytics',
        ],
      },
    ],
  },
  caseStudy: {
    title: 'Enterprise Mobile Planned for Integration, Security, and Scale.',
    description:
      'Tell us about your app, integrations, users, and delivery requirements. Senior engineers will help define the architecture, security considerations, distribution model, and implementation approach. An NDA can be arranged where required.',
    href: '/work',
    ctaLabel: 'View Case Studies',
  },
  faq: {
    title: 'Questions About Enterprise Mobile App Development',
    items: mobileAppDevelopmentEnterpriseFaqs,
  },
  finalCta: {
    title: 'Enterprise Mobile Planned for Integration, Security, and Scale.',
    description:
      'Tell us about your app, integrations, users, and delivery requirements. Senior engineers will help define the architecture, security considerations, distribution model, and implementation approach. An NDA can be arranged where required.',
  },
}

export function MobileAppDevelopmentEnterprisePageClient() {
  return <MobileAppDevelopmentPage config={config} />
}
