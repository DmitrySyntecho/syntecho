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
import { fintechSoftwareDevelopmentChicagoFaqs } from './content'

const config = {
  hero: {
    breadcrumbLabel: 'Fintech Software Development in Chicago',
    badge: 'Fintech Software Development · Chicago',
    heading: 'Fintech Software Development Company in Chicago',
    description:
      'Syntecho is a fintech software development company in Chicago that designs, builds, integrates, and modernizes custom software for trading firms, payment service providers, banks, lenders, insurers, insurtech companies, fintech startups, and other financial-services organizations across Chicagoland. Senior engineers support payment and trade workflows, banking and lending platforms, insurance systems, KYC/AML integrations, transaction accuracy, market-data connections, and technical controls for systems that handle financial data.',
    bullets: [
      'Custom fintech software for payments, trading and market platforms, banking, lending, and insurtech',
      'Engineering for documented PCI DSS and SOC 2 requirements, KYC/AML workflows, and financial-data safeguards',
      'Banking APIs, payment rails, market-data integrations, and reconciliation workflows',
    ],
    ctaLabel: 'Talk to Our Fintech Team',
    ctaMicrocopy:
      'Direct senior engineer involvement  ·  Fintech architecture and integrations  ·  Free fintech scoping consultation',
    trustStats: [
      { value: '50+ Fintech Products Delivered', valueClassName: 'text-xl md:text-2xl' },
      { value: 'Financial Data Security · PCI DSS · SOC 2 Requirements', valueClassName: 'text-base md:text-lg' },
      { value: 'Payments · Trading · Banking · Lending', valueClassName: 'text-base md:text-lg' },
      { value: 'Senior Engineers: Direct Project Involvement', valueClassName: 'text-base md:text-lg' },
    ],
  },
  trustLine:
    'Fintech software must account for financial-data security, transaction and trade accuracy, PCI DSS and SOC 2 requirements, KYC/AML workflows, integrations, and operational controls from the beginning.',
  painPoints: {
    title: 'Common Challenges in Fintech Software Development',
    description:
      'Fintech software projects must account for financial-data safeguards, transaction and trade integrity, reconciliation, market-data dependencies, regulatory requirements, KYC/AML workflows, provider constraints, and operational controls. These factors often shape the delivery approach as much as the application code itself.',
    items: [
      { title: 'Security and compliance responsibilities are unclear.', description: 'Technical controls, organizational responsibilities, evidence requirements, and provider obligations may not be defined early enough for the intended PCI DSS, SOC 2, or KYC/AML scope.' },
      { title: 'Integration constraints are discovered late.', description: 'The product may depend on banking APIs, payment rails, processors, market-data vendors, trading platforms, or data aggregators with different capabilities, credentials, testing environments, and operating rules.' },
      { title: 'Transaction and trade logic is incomplete.', description: 'Payment and trade flows, order states, ledger behavior, idempotency, retries, reversals, fees, settlements, market-data timing, and reconciliation may not be modeled or tested for expected workloads and failure scenarios.' },
      { title: 'Delivery lacks fintech, trading, and insurance context.', description: 'A generic delivery model may overlook payment operations, trading workflows, claims and underwriting processes, transaction controls, financial-data sensitivity, audit evidence, and coordination with compliance and risk stakeholders.' },
    ],
    footer:
      'Fintech software development in Chicago must coordinate architecture, financial-data safeguards, transaction and trade integrity, reconciliation, market-data and provider integrations, validation, deployment, and long-term operations.',
  },
  services: {
    title: 'Our FinTech Technology Services in Chicago',
    description: 'Secure, scalable software, apps, data, and AI for Chicago financial products.',
    items: [
      { title: 'Web Development', description: 'Web apps and dashboards for payments, lending, and financial products.', href: '/web-development/chicago', icon: Globe },
      { title: 'Mobile App Development', description: 'Payment, wallet, and banking apps for the Chicago market.', href: '/mobile-app-development/chicago', icon: Smartphone },
      { title: 'AI Software Development', description: 'Fraud detection, credit scoring, and intelligent automation.', href: '/ai-software-development/chicago', icon: Bot },
      { title: 'Data Analytics', description: 'Transaction, risk, and portfolio performance reporting.', href: '/data-analytics/chicago', icon: BarChart3 },
      { title: 'IT Security Services', description: 'Protect financial data and meet regulatory and compliance demands.', href: '/it-security-services/chicago', icon: Shield },
      { title: 'Ecommerce Software Development', description: 'Payments, checkout, and embedded commerce platforms.', href: '/ecommerce-software-development/chicago', icon: Lock },
    ],
  },
  differentiators: {
    title: 'Why Fintech Companies Choose Syntecho for Custom Fintech Software Development in Chicago',
    items: [
      { title: 'Fintech, Trading & Insurance Context', description: 'Senior engineers work with product, operations, risk, compliance, and technical stakeholders to understand payment, trading, banking, lending, insurance, and financial-data requirements.' },
      { title: 'Security and Compliance Requirements', description: 'Security controls, data flows, access management, auditability, tokenization, and KYC/AML workflows are addressed in the agreed architecture and scope.' },
      { title: 'Transaction & Trade Integrity', description: 'Transaction and trade models can include ledger rules, order states, idempotency, retries, reversals, fees, settlements, reconciliation, and audit trails based on the product requirements.' },
      { title: 'Provider, Market-Data & Financial-System Integrations', description: 'The integration scope can include banking APIs, payment rails, processors, market-data providers, trading platforms, data aggregators, identity services, and other financial systems where technically available.' },
    ],
  },
  process: {
    title: 'How We Build',
    steps: [
      { number: '01', title: 'Discovery, Money & Trade Flows, and Compliance Scope', description: 'We map stakeholders, product flows, money movement, order and trade states, policy and claims workflows where relevant, integrations, security requirements, documented PCI DSS and SOC 2 responsibilities, KYC/AML workflows, constraints, and goals. Deliverable: scope, risk register, and architecture direction.' },
      { number: '02', title: 'UX/UI & Architecture', description: 'We design the key user flows, transaction and trade model, data exchanges, access model, interfaces, deployment architecture, latency needs, and capacity assumptions. Deliverable: product designs and architecture plan.' },
      { number: '03', title: 'Build & Integrate', description: 'Senior engineers build the application, transaction and trade logic, technical controls, and integrations within the agreed scope. Deliverable: testable, integrated software build.' },
      { number: '04', title: 'QA, Security & Validation', description: 'We complete functional, integration, security, performance, transaction, trade, reconciliation, and user-acceptance testing for the agreed scope. Deliverable: production release candidate and deployment plan.' },
      { number: '05', title: 'Deploy & Support', description: 'We support deployment, provider rollout, knowledge transfer, documentation, operational handoff, and the agreed post-launch services. Deliverable: deployed software and separately scoped support components.' },
    ],
  },
  techStack: {
    title: 'Technologies and Platforms We Use for Fintech Products',
    tabs: [
      { label: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'React Native (mobile)'] },
      { label: 'Backend', items: ['Node.js', 'Python', 'Go', 'Java', 'REST/GraphQL'] },
      { label: 'Payments / Banking / Market', items: ['Payment processors such as Stripe', 'financial-data APIs such as Plaid', 'payment rails', 'banking APIs', 'market-data feeds', 'trading-platform interfaces'] },
      { label: 'Data / Accuracy', items: ['PostgreSQL', 'ledgers', 'idempotency', 'event sourcing', 'reconciliation'] },
      { label: 'Security / Compliance', items: ['Encryption', 'tokenization', 'access control', 'audit logging', 'tooling selected for documented PCI DSS, SOC 2, and KYC/AML requirements'] },
      { label: 'Cloud / Infra', items: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'CI/CD', 'observability', 'low-latency patterns where required'] },
    ],
  },
  caseStudy: {
    title: 'Review Fintech Product Delivery and Platform Engineering Work',
    description:
      'See how Syntecho supports fintech teams with payment workflows, trading platforms, banking integrations, secure financial-data handling, and long-term product delivery ownership.',
    href: '/work',
    ctaLabel: 'View Case Studies',
  },
  faq: {
    title: 'Questions About Fintech Software Development in Chicago',
    items: fintechSoftwareDevelopmentChicagoFaqs,
  },
  finalCta: {
    title: 'Build Fintech Software in Chicago for Secure Financial Workflows, Market-Data and Provider Integrations, and Transaction Accuracy.',
    description:
      'Tell us about the product, users, money and trade flows, transaction or order types, financial data, market-data needs, integrations, technical environment, security and compliance requirements, constraints, expected workloads, latency needs, and goals. Senior engineers will help define the right discovery, architecture, development, integration, modernization, or validation engagement before we prepare a proposal.',
    ctaLabel: 'Talk to Our Fintech Team',
  },
}

export function FintechSoftwareDevelopmentChicagoPageClient() {
  return <FintechSoftwareDevelopmentPage config={config} />
}
