'use client'

import {
  BarChart3,
  Bot,
  CreditCard,
  Globe,
  Shield,
  Sparkles,
} from 'lucide-react'
import { MobileAppDevelopmentPage } from '@/components/mobile-app/mobile-app-development-page'
import { mobileAppDevelopmentFintechFaqs } from './content'

const config = {
  hero: {
    breadcrumbLabel: 'FinTech Mobile App Development',
    badge: 'FinTech Mobile App Development',
    heading: 'Fintech Mobile App Development Company in the USA',
    description:
      'Fintech apps move money and handle sensitive financial data, so security, transaction reliability, integrations, and applicable compliance requirements need to be addressed from the start. Syntecho builds banking, payments, trading, and lending apps with senior engineers involved through architecture, delivery, and release.',
    bullets: [
      'Banking, payments, trading, and lending apps built by senior engineers',
      'Security-first architecture with encryption, biometrics, MFA, and fraud-prevention controls where required',
      'Designed around applicable PCI DSS, SOC 2, KYC/AML, and app-store review requirements',
    ],
    ctaLabel: 'Get a Free Consultation',
    ctaMicrocopy: 'Security-first · Senior engineers · Free fintech app consultation · NDA on request',
    trustStats: [
      {
        value: '50+ FinTech Apps Released',
        valueClassName: 'text-lg md:text-xl',
      },
      {
        value: 'Security-First: Encryption & Fraud Prevention',
        valueClassName: 'text-base md:text-lg',
      },
      {
        value: 'Compliance Requirements: PCI / SOC 2 Where Applicable',
        valueClassName: 'text-sm md:text-base',
      },
      {
        value: 'Senior Engineers: Direct Project Involvement',
        valueClassName: 'text-base md:text-lg',
      },
    ],
  },
  trustLine:
    'In fintech, user trust depends on secure financial flows, reliable transactions, clear data handling, and alignment with applicable requirements.',
  painPoints: {
    title: 'Common Risks in FinTech Mobile App Projects',
    description:
      'Fintech mobile projects can lose momentum when security, transaction reliability, financial-service integrations, store requirements, or compliance responsibilities are addressed too late. These are common areas where companies ask us to help.',
    items: [
      {
        title: 'Security gaps',
        description:
          'The app handles money and sensitive data without proper encryption, secure authentication, or fraud-prevention controls.',
      },
      {
        title: 'Financial app review delays',
        description:
          'Privacy disclosures, data handling, account requirements, financial claims, or submission materials may require additional work during review.',
      },
      {
        title: 'Compliance requirements addressed too late',
        description:
          'Applicable PCI DSS, SOC 2, or KYC/AML responsibilities may create rework and delay launch when they are not defined early.',
      },
      {
        title: 'Transaction reliability under load',
        description:
          'Payment or trading flows may slow down or fail during peak usage if resilience and performance are not tested.',
      },
    ],
    footer:
      'These risks are easier to manage when security, financial workflows, integration, performance, compliance responsibilities, QA, and submission planning are coordinated from the start.',
  },
  services: {
    title: 'Technology Services for FinTech',
    description:
      'Beyond the app — web, data, AI, and secure systems for financial products.',
    items: [
      {
        title: 'FinTech Software Development',
        description: 'Custom platforms for payments, lending, and financial workflows.',
        href: '/fintech-software-development',
        icon: CreditCard,
      },
      {
        title: 'Web Development',
        description: 'Web apps and dashboards that pair with your financial products.',
        href: '/web-development',
        icon: Globe,
      },
      {
        title: 'Data Analytics for FinTech',
        description: 'Transaction, risk, and portfolio performance reporting.',
        href: '/data-analytics/fintech-software-development',
        icon: BarChart3,
      },
      {
        title: 'AI Software Development',
        description: 'Fraud detection, credit scoring, and intelligent automation.',
        href: '/ai-software-development',
        icon: Bot,
      },
      {
        title: 'IT Security Services',
        description: 'Protect financial data and meet regulatory and compliance demands.',
        href: '/it-security-services',
        icon: Shield,
      },
      {
        title: 'SaaS & Product Engineering',
        description: 'Multi-tenant fintech platforms engineered to scale.',
        href: '/saas-development',
        icon: Sparkles,
      },
    ],
  },
  differentiators: {
    title: 'Why FinTech Companies Choose Syntecho',
    items: [
      {
        title: 'Security-First by Design',
        description:
          'Encryption, biometrics, MFA, secure storage, and fraud-prevention controls are planned and implemented according to the product risk and scope.',
      },
      {
        title: 'Compliance Requirements Planned Early',
        description:
          'Applicable PCI DSS, SOC 2, and KYC/AML responsibilities are considered during architecture and delivery planning.',
      },
      {
        title: 'Reliable Transactions',
        description:
          'Payment and trading flows designed and tested for expected transaction patterns and load.',
      },
      {
        title: 'Financial App Review Readiness',
        description:
          'Privacy, data handling, account requirements, financial claims, permissions, and submission materials are considered during delivery.',
      },
    ],
  },
  process: {
    title: 'How We Build',
    steps: [
      {
        number: '01',
        title: 'Discovery & Requirements',
        description:
          'We define users, financial workflows, money and data flows, integrations, security controls, and applicable PCI DSS, KYC/AML, or other compliance responsibilities. Deliverable: scope, architecture, and requirements plan.',
      },
      {
        number: '02',
        title: 'UX/UI Design',
        description:
          'We design clear financial journeys for onboarding, authentication, payments, transfers, trading, lending, or account management. Deliverable: approved designs and an interactive prototype.',
      },
      {
        number: '03',
        title: 'Build & Integrate',
        description:
          'Senior engineers implement the approved architecture, security controls, financial-service integrations, and fraud-prevention workflows. Deliverable: testable builds.',
      },
      {
        number: '04',
        title: 'Security, QA & Submission Prep',
        description:
          'We complete security, transaction, performance, and failure-path testing alongside store submission preparation. Deliverable: a release candidate and review materials.',
      },
      {
        number: '05',
        title: 'Release, Monitor & Scale',
        description:
          'Store submission is coordinated, followed by monitoring, performance work, capacity planning, and optional ongoing support. Deliverable: release support and an agreed post-launch plan.',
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
        items: ['React Native', 'Flutter'],
      },
      {
        label: 'Security',
        items: [
          'Encryption',
          'biometrics',
          'MFA',
          'secure storage',
          'certificate pinning',
          'fraud-detection integrations where required',
        ],
      },
      {
        label: 'Payments / Banking',
        items: [
          'Plaid',
          'Stripe',
          'banking-as-a-service platforms',
          'card networks',
          'ACH integrations where supported',
        ],
      },
      {
        label: 'Compliance',
        items: ['PCI DSS', 'SOC 2', 'KYC/AML flows', 'audit logging (where applicable)'],
      },
      {
        label: 'Backend / Scale',
        items: [
          'Cloud architecture',
          'real-time data',
          'CI/CD',
          'monitoring',
          'crash reporting',
          'analytics',
          'capacity planning',
        ],
      },
    ],
  },
  caseStudy: {
    title: 'Plan a FinTech App Around Security, Reliable Transactions, and Applicable Requirements.',
    description:
      'Tell us about your users, financial workflows, how money and data move through the product, required integrations, target markets, and delivery requirements. Senior engineers will help define the architecture, security controls, applicable compliance responsibilities, and implementation approach. An NDA is available on request.',
    href: '/work',
    ctaLabel: 'View Case Studies',
  },
  faq: {
    title: 'Questions About FinTech Mobile App Development',
    items: mobileAppDevelopmentFintechFaqs,
  },
  finalCta: {
    title: 'Plan a FinTech App Around Security, Reliable Transactions, and Applicable Requirements.',
    description:
      'Tell us about your users, financial workflows, how money and data move through the product, required integrations, target markets, and delivery requirements. Senior engineers will help define the architecture, security controls, applicable compliance responsibilities, and implementation approach. An NDA is available on request.',
  },
}

export function MobileAppDevelopmentFintechPageClient() {
  return <MobileAppDevelopmentPage config={config} />
}
