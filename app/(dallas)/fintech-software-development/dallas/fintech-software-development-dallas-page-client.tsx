'use client'

import {
  BarChart3,
  Bot,
  Globe,
  Lock,
  Shield,
  Smartphone,
} from 'lucide-react'
import { FintechSoftwareDevelopmentPage } from '@/components/fintech-software-development/fintech-software-development-page'
import { fintechSoftwareDevelopmentDallasFaqs } from './content'

const config = {
  hero: {
    breadcrumbLabel: 'Fintech Software Development in Dallas',
    badge: 'Fintech Software Development · Dallas',
    heading: 'Fintech Software Development Company in Dallas',
    description:
      'Fintech software involves security, compliance, and financial-data requirements that call for specialized engineering experience. Syntecho is a fintech software development company in Dallas that builds secure, compliance-aware payment, banking, and lending software for fintech startups and financial services companies, with scalability in mind.',
    bullets: [
      'Custom fintech software: payments, banking, lending, trading',
      'Development informed by PCI DSS and SOC 2 requirements, with KYC/AML capabilities and secure financial data handling',
      'Integrated with banking APIs and payment rails, built to scale',
    ],
    ctaLabel: 'Talk to Our Fintech Team',
    ctaMicrocopy: 'Senior engineers  ·  Security-first  ·  Free fintech scoping consultation',
    trustStats: [
      { value: '50+ Fintech Products Shipped', valueClassName: 'text-xl md:text-2xl' },
      { value: 'Security-First: PCI DSS- and SOC 2-Aware', valueClassName: 'text-base md:text-lg' },
      { value: 'Payments · Banking · Lending · Trading', valueClassName: 'text-base md:text-lg' },
      { value: 'Fintech-Experienced Senior Engineers', valueClassName: 'text-base md:text-lg' },
    ],
  },
  trustLine:
    'Fintech software moves money and stores financial data, making security, PCI DSS considerations, KYC/AML requirements, and long-term scalability essential.',
  painPoints: {
    title: 'Why Fintech Software Is Different',
    description:
      'Fintech software presents distinct risks: bugs can lead to security gaps, compliance issues, reconciliation errors, or scaling challenges. These are the areas our engineering work is designed to address.',
    items: [
      { title: 'Security and compliance gaps.', description: 'The software handles money and financial data but may not have been designed around PCI, SOC 2, or KYC/AML requirements.' },
      { title: 'Integration challenges.', description: 'The software may not connect reliably to banking APIs, payment rails, or processors.' },
      { title: 'Scaling limitations.', description: 'The software may perform well at low volume but struggle as transactions, users, and data grow.' },
      { title: 'Limited fintech experience.', description: 'Fintech projects require teams that understand financial regulation and security.' },
    ],
    footer:
      'Each issue is a fintech engineering challenge involving security, compliance, integration, or scale. These are the areas fintech software development in Dallas should address.',
  },
  services: {
    title: 'Our FinTech Technology Services in Dallas',
    description: 'Secure, scalable software, apps, data, and AI for Dallas financial products.',
    items: [
      { title: 'Web Development', description: 'Web apps and dashboards for payments, lending, and financial products.', href: '/web-development/dallas', icon: Globe },
      { title: 'Mobile App Development', description: 'Payment, wallet, and banking apps for the Dallas market.', href: '/mobile-app-development/dallas', icon: Smartphone },
      { title: 'AI Software Development', description: 'Fraud detection, credit scoring, and intelligent automation.', href: '/ai-software-development/dallas', icon: Bot },
      { title: 'Data Analytics', description: 'Transaction, risk, and portfolio performance reporting.', href: '/data-analytics/dallas', icon: BarChart3 },
      { title: 'IT Security Services', description: 'Protect financial data and meet regulatory and compliance demands.', href: '/it-security-services/dallas', icon: Shield },
      { title: 'Ecommerce Software Development', description: 'Payments, checkout, and embedded commerce platforms.', href: '/ecommerce-software-development/dallas', icon: Lock },
    ],
  },
  differentiators: {
    title: 'Why Fintech Companies Choose Our Custom Fintech Software Development Services in Dallas',
    items: [
      { title: 'Fintech Experience', description: 'Engineers who understand payments, banking, and financial regulation.' },
      { title: 'Security & Compliance by Design', description: 'PCI DSS, SOC 2, and KYC/AML requirements are considered from the start.' },
      { title: 'Accurate at Scale', description: 'Ledgers, payments, and transactions engineered to reconcile correctly.' },
      { title: 'Built to Scale', description: 'Architecture that holds up as transactions, users, and data grow.' },
    ],
  },
  process: {
    title: 'How We Build',
    steps: [
      { number: '01', title: 'Discovery & Compliance Planning', description: 'We map the product, money flows, integrations, and PCI DSS, SOC 2, and KYC/AML requirements. Deliverable: a project scope and compliance plan.' },
      { number: '02', title: 'UX/UI & Architecture', description: 'We design user flows and a secure, accurate, scalable architecture. Deliverable: UX/UI designs and system architecture.' },
      { number: '03', title: 'Secure Development', description: 'Senior engineers develop the software with security, accuracy, and integration requirements in mind. Deliverable: a secure, testable build.' },
      { number: '04', title: 'QA, Security & Audit-Readiness', description: 'We conduct testing, security reviews, and audit-readiness preparation. Deliverable: a production-ready release.' },
      { number: '05', title: 'Deploy, Scale & Support', description: 'We deploy the software, prepare it for growth, and provide ongoing support. Deliverable: live software with a support plan or SLA.' },
    ],
  },
  techStack: {
    title: 'Technologies and Platforms We Use for Fintech Products',
    tabs: [
      { label: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'React Native (mobile)'] },
      { label: 'Backend', items: ['Node.js', 'Python', 'Go', 'Java', 'REST/GraphQL'] },
      { label: 'Payments / Banking', items: ['Stripe', 'payment rails', 'banking APIs', 'Plaid', 'processors'] },
      { label: 'Data / Accuracy', items: ['PostgreSQL', 'ledgers', 'idempotency', 'event sourcing', 'reconciliation'] },
      { label: 'Security / Compliance', items: ['Encryption', 'tokenization', 'PCI DSS', 'SOC 2', 'KYC/AML tooling', 'audit logging'] },
      { label: 'Cloud / Scale', items: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'autoscaling', 'CI/CD'] },
    ],
  },
  caseStudy: {
    title: 'Review Fintech Product Delivery and Platform Engineering Work',
    description:
      'See how Syntecho supports fintech teams with secure payment systems, banking and lending platforms, financial-data handling, and scalable product delivery ownership.',
    href: '/work',
    ctaLabel: 'View Case Studies',
  },
  faq: {
    title: 'Questions About Fintech Software Development in Dallas',
    items: fintechSoftwareDevelopmentDallasFaqs,
  },
  finalCta: {
    title: 'Build Secure, Compliance-Aware Fintech Software Designed to Scale in Dallas.',
    description:
      'Tell us about your product and its money flows. Our senior fintech engineers will define the scope, including PCI DSS and SOC 2 considerations, KYC/AML requirements, integrations, and scalability.',
    ctaLabel: 'Talk to Our Fintech Team',
  },
}

export function FintechSoftwareDevelopmentDallasPageClient() {
  return <FintechSoftwareDevelopmentPage config={config} />
}
