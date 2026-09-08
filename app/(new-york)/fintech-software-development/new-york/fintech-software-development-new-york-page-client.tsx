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
import { fintechSoftwareDevelopmentNewYorkFaqs } from './content'

const config = {
  hero: {
    breadcrumbLabel: 'Fintech Software Development in New York',
    badge: 'Fintech Software Development · New York',
    heading: 'Fintech Software Development Company in New York',
    description:
      'Syntecho is a fintech software development company in New York that designs, builds, integrates, and modernizes custom software for fintech startups, banks, lenders, payment-service providers, wealthtech companies, and other financial-services organizations. Senior engineers support payment workflows, banking and lending platforms, trading and investment products, KYC/AML integrations, transaction accuracy, and technical controls for systems that handle financial data.',
    bullets: [
      'Custom fintech software for payments, banking, lending, trading, and wealthtech',
      'Engineering for documented PCI DSS and SOC 2 requirements, KYC/AML workflows, and financial-data safeguards',
      'Banking APIs, payment rails, open-banking integrations, and reconciliation workflows',
    ],
    ctaLabel: 'Talk to Our Fintech Team',
    ctaMicrocopy:
      'Direct senior engineer involvement  ·  Fintech architecture and integrations  ·  Free fintech scoping consultation',
    trustStats: [
      { value: '50+ Fintech Products Delivered', valueClassName: 'text-xl md:text-2xl' },
      { value: 'Financial Data Security · PCI DSS · SOC 2 Requirements', valueClassName: 'text-base md:text-lg' },
      { value: 'Payments · Banking · Lending · Trading', valueClassName: 'text-base md:text-lg' },
      { value: 'Senior Engineers: Direct Project Involvement', valueClassName: 'text-base md:text-lg' },
    ],
  },
  trustLine:
    'Fintech software must account for financial-data security, transaction accuracy, PCI DSS and SOC 2 requirements, KYC/AML workflows, integrations, and operational controls from the beginning.',
  painPoints: {
    title: 'Common Challenges in Fintech Software Development',
    description:
      'Fintech software projects must account for financial-data safeguards, transaction integrity, reconciliation, provider dependencies, regulatory requirements, KYC/AML workflows, and operational controls. These factors often shape the delivery approach as much as the application code itself.',
    items: [
      { title: 'Security and compliance responsibilities are unclear.', description: 'Technical controls, organizational responsibilities, evidence requirements, and provider obligations may not be defined early enough for the intended PCI DSS, SOC 2, or KYC/AML scope.' },
      { title: 'Integration constraints are discovered late.', description: 'The product may depend on banking APIs, payment rails, open-banking providers, processors, or data aggregators with different capabilities, credentials, testing environments, and operating rules.' },
      { title: 'Transaction logic and reconciliation are incomplete.', description: 'Payment flows, ledger behavior, idempotency, retries, reversals, fees, settlements, and reconciliation may not be modeled or tested for expected workloads and failure scenarios.' },
      { title: 'Delivery lacks fintech and financial-services context.', description: 'A generic delivery model may overlook payment operations, lending workflows, transaction controls, financial-data sensitivity, audit evidence, and coordination with compliance and risk stakeholders.' },
    ],
    footer:
      'Fintech software development in New York must coordinate architecture, financial-data safeguards, transaction integrity, reconciliation, provider integrations, validation, deployment, and long-term operations.',
  },
  services: {
    title: 'Our FinTech Technology Services in New York',
    description: 'Secure, scalable software, apps, data, and AI for New York financial products.',
    items: [
      { title: 'Web Development', description: 'Web apps and dashboards for payments, lending, and financial products.', href: '/web-development/new-york', icon: Globe },
      { title: 'Mobile App Development', description: 'Payment, wallet, and banking apps for the New York market.', href: '/mobile-app-development/new-york', icon: Smartphone },
      { title: 'AI Software Development', description: 'Fraud detection, credit scoring, and intelligent automation.', href: '/ai-software-development/new-york', icon: Bot },
      { title: 'Data Analytics', description: 'Transaction, risk, and portfolio performance reporting.', href: '/data-analytics/new-york', icon: BarChart3 },
      { title: 'IT Security Services', description: 'Protect financial data and meet regulatory and compliance demands.', href: '/it-security-services/new-york', icon: Shield },
      { title: 'Ecommerce Software Development', description: 'Payments, checkout, and embedded commerce platforms.', href: '/ecommerce-software-development/new-york', icon: Lock },
    ],
  },
  differentiators: {
    title: 'Why Fintech Companies Choose Syntecho for Custom Fintech Software Development in New York',
    items: [
      { title: 'Fintech and Financial-Services Context', description: 'Senior engineers work with product, operations, risk, compliance, and technical stakeholders to understand payment, banking, lending, trading, and financial-data requirements.' },
      { title: 'Security and Compliance Requirements', description: 'Security controls, data flows, access management, auditability, tokenization, and KYC/AML workflows are addressed in the agreed architecture and scope.' },
      { title: 'Transaction Integrity & Reconciliation', description: 'Transaction models can include ledger rules, idempotency, retries, reversals, fees, settlements, reconciliation, and audit trails based on the product requirements.' },
      { title: 'Provider & Financial-System Integrations', description: 'The integration scope can include banking APIs, payment rails, processors, open-banking providers, data aggregators, identity services, and other financial platforms where technically available.' },
    ],
  },
  process: {
    title: 'How We Build',
    steps: [
      { number: '01', title: 'Discovery, Money Flows & Compliance Scope', description: 'We map stakeholders, product flows, money movement, transaction states, integrations, security requirements, documented PCI DSS and SOC 2 responsibilities, KYC/AML workflows, constraints, and goals. Deliverable: scope, risk register, and architecture direction.' },
      { number: '02', title: 'UX/UI & Architecture', description: 'We design the key user flows, transaction model, data exchanges, access model, interfaces, deployment architecture, and capacity assumptions. Deliverable: product designs and architecture plan.' },
      { number: '03', title: 'Build & Integrate', description: 'Senior engineers build the application, transaction logic, technical controls, and integrations within the agreed scope. Deliverable: testable, integrated software build.' },
      { number: '04', title: 'QA, Security & Validation', description: 'We complete functional, integration, security, performance, transaction, reconciliation, and user-acceptance testing for the agreed scope. Deliverable: production release candidate and deployment plan.' },
      { number: '05', title: 'Deploy & Support', description: 'We support deployment, provider rollout, knowledge transfer, documentation, operational handoff, and the agreed post-launch services. Deliverable: deployed software and separately scoped support components.' },
    ],
  },
  techStack: {
    title: 'Technologies and Platforms We Use for Fintech Products',
    tabs: [
      { label: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'React Native (mobile)'] },
      { label: 'Backend', items: ['Node.js', 'Python', 'Go', 'Java', 'REST/GraphQL'] },
      { label: 'Payments / Banking', items: ['Payment processors such as Stripe and financial-data APIs such as Plaid', 'payment rails', 'banking APIs', 'open-banking interfaces'] },
      { label: 'Data / Accuracy', items: ['PostgreSQL', 'ledgers', 'idempotency', 'event sourcing', 'reconciliation'] },
      { label: 'Security / Compliance', items: ['Encryption', 'tokenization', 'access control', 'audit logging', 'tooling selected for documented PCI DSS, SOC 2, and KYC/AML requirements'] },
      { label: 'Cloud / Infra', items: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'CI/CD'] },
    ],
  },
  caseStudy: {
    title: 'Review Fintech Product Delivery and Platform Engineering Work',
    description:
      'See how Syntecho supports fintech teams with payment workflows, banking platforms, secure financial-data handling, provider integrations, and long-term product delivery ownership.',
    href: '/work',
    ctaLabel: 'View Case Studies',
  },
  faq: {
    title: 'Questions About Fintech Software Development in New York',
    items: fintechSoftwareDevelopmentNewYorkFaqs,
  },
  finalCta: {
    title: 'Build Fintech Software in New York for Secure Financial Workflows, Reliable Integrations, and Transaction Accuracy.',
    description:
      'Tell us about the product, users, money flows, transaction types, financial data, integrations, technical environment, security and compliance requirements, constraints, expected workloads, and goals. Senior engineers will help define the right discovery, architecture, development, integration, modernization, or validation engagement before we prepare a proposal.',
    ctaLabel: 'Talk to Our Fintech Team',
  },
}

export function FintechSoftwareDevelopmentNewYorkPageClient() {
  return <FintechSoftwareDevelopmentPage config={config} />
}
