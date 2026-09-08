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
import { fintechSoftwareDevelopmentClevelandFaqs } from './content'

const config = {
  hero: {
    breadcrumbLabel: 'Fintech Software Development in Cleveland',
    badge: 'Fintech Software Development · Cleveland',
    heading: 'Fintech Software Development Company in Cleveland',
    description:
      'Syntecho is a fintech software development company in Cleveland that designs, builds, integrates, and modernizes custom software for regional banks, credit unions, lenders, insurers, insurtech companies, fintech startups, and other financial-services organizations in NE Ohio. Senior engineers support payment and banking workflows, lending systems, insurance platforms, core banking and provider integrations, KYC/AML workflows, transaction accuracy, and technical controls for systems that handle financial data.',
    bullets: [
      'Custom fintech software for payments, banking, lending, insurance, and insurtech',
      'Engineering for documented PCI DSS and SOC 2 requirements, KYC/AML workflows, and financial-data safeguards',
      'Core banking, banking API, payment rail, and provider integrations aligned with measurable business goals',
    ],
    ctaLabel: 'Talk to Our Fintech Team',
    ctaMicrocopy:
      'Direct senior engineer involvement  ·  Fintech architecture and integrations  ·  Free fintech scoping consultation',
    trustStats: [
      { value: '50+ Fintech Products Delivered', valueClassName: 'text-xl md:text-2xl' },
      { value: 'Financial Data Security · PCI DSS · SOC 2 Requirements', valueClassName: 'text-base md:text-lg' },
      { value: 'Payments · Banking · Lending · Insurtech', valueClassName: 'text-base md:text-lg' },
      { value: 'Senior Engineers: Direct Project Involvement', valueClassName: 'text-base md:text-lg' },
    ],
  },
  trustLine:
    'Fintech software must account for financial-data security, transaction accuracy, PCI DSS and SOC 2 requirements, KYC/AML workflows, integrations, operational controls, and a clearly defined business case from the beginning.',
  painPoints: {
    title: 'Common Challenges in Fintech Software Development',
    description:
      'Fintech software projects must account for financial-data safeguards, transaction integrity, reconciliation, core banking and provider dependencies, regulatory requirements, KYC/AML workflows, insurance and lending processes, and operational controls. These factors often shape the delivery approach as much as the application code itself.',
    items: [
      { title: 'Security and compliance responsibilities are unclear.', description: 'Technical controls, organizational responsibilities, evidence requirements, and provider obligations may not be defined early enough for the intended PCI DSS, SOC 2, or KYC/AML scope.' },
      { title: 'Integration constraints are discovered late.', description: 'The product may depend on banking APIs, payment rails, core banking platforms, processors, identity providers, insurance systems, or data aggregators with different capabilities, credentials, testing environments, and operating rules.' },
      { title: 'Transaction and reconciliation logic is incomplete.', description: 'Payment flows, ledger behavior, idempotency, retries, reversals, fees, settlements, servicing events, and reconciliation may not be modeled or tested for expected workloads and failure scenarios.' },
      { title: 'Delivery lacks banking, lending, and insurance context.', description: 'A generic delivery model may overlook core banking constraints, lending and servicing workflows, policy and claims processes, transaction controls, financial-data sensitivity, audit evidence, and coordination with compliance, risk, and operations stakeholders.' },
    ],
    footer:
      'Fintech software development in Cleveland must coordinate architecture, financial-data safeguards, transaction integrity, reconciliation, core banking and provider integrations, insurance and lending workflows, validation, deployment, and long-term operations.',
  },
  services: {
    title: 'Our FinTech Technology Services in Cleveland',
    description: 'Secure, scalable software, apps, data, and AI for Cleveland financial products.',
    items: [
      { title: 'Web Development', description: 'Web apps and dashboards for payments, lending, and financial products.', href: '/web-development/cleveland', icon: Globe },
      { title: 'Mobile App Development', description: 'Payment, wallet, and banking apps for the Cleveland market.', href: '/mobile-app-development/cleveland', icon: Smartphone },
      { title: 'AI Software Development', description: 'Fraud detection, credit scoring, and intelligent automation.', href: '/ai-software-development/cleveland', icon: Bot },
      { title: 'Data Analytics', description: 'Transaction, risk, and portfolio performance reporting.', href: '/data-analytics/cleveland', icon: BarChart3 },
      { title: 'IT Security Services', description: 'Protect financial data and meet regulatory and compliance demands.', href: '/it-security-services/cleveland', icon: Shield },
      { title: 'Ecommerce Software Development', description: 'Payments, checkout, and embedded commerce platforms.', href: '/ecommerce-software-development/cleveland', icon: Lock },
    ],
  },
  differentiators: {
    title: 'Why Fintech Companies Choose Syntecho for Custom Fintech Software Development in Cleveland',
    items: [
      { title: 'Banking, Lending & Insurance Context', description: 'Senior engineers work with product, operations, risk, compliance, and technical stakeholders to understand payment, banking, lending, insurance, servicing, and financial-data requirements.' },
      { title: 'Security and Compliance Requirements', description: 'Security controls, data flows, access management, auditability, tokenization, and KYC/AML workflows are addressed in the agreed architecture and scope.' },
      { title: 'Transaction Integrity & Reconciliation', description: 'Transaction models can include ledger rules, idempotency, retries, reversals, fees, settlements, servicing events, reconciliation, and audit trails based on the product requirements.' },
      { title: 'Practical Scope & Business Case Alignment', description: 'The delivery scope is tied to defined operational goals, constraints, integration requirements, adoption needs, and measurable business outcomes rather than unnecessary feature expansion.' },
    ],
  },
  process: {
    title: 'How We Build',
    steps: [
      { number: '01', title: 'Discovery, Money Flows & Compliance Scope', description: 'We map stakeholders, product flows, money movement, lending or insurance workflows where relevant, integrations, security requirements, documented PCI DSS and SOC 2 responsibilities, KYC/AML workflows, operational constraints, and business goals. Deliverable: scope, risk register, and architecture direction.' },
      { number: '02', title: 'UX/UI & Architecture', description: 'We design the key user flows, transaction model, data exchanges, access model, interfaces, deployment architecture, core banking or provider dependencies, and capacity assumptions. Deliverable: product designs and architecture plan.' },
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
      { label: 'Payments / Banking', items: ['Payment processors such as Stripe', 'financial-data APIs such as Plaid', 'payment rails', 'banking APIs', 'core banking integrations'] },
      { label: 'Data / Accuracy', items: ['PostgreSQL', 'ledgers', 'idempotency', 'event sourcing', 'reconciliation'] },
      { label: 'Security / Compliance', items: ['Encryption', 'tokenization', 'access control', 'audit logging', 'tooling selected for documented PCI DSS, SOC 2, and KYC/AML requirements'] },
      { label: 'Cloud / Infra', items: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'CI/CD', 'observability', 'capacity planning'] },
    ],
  },
  caseStudy: {
    title: 'Review Fintech Product Delivery and Platform Engineering Work',
    description:
      'See how Syntecho supports fintech teams with banking integrations, lending and insurance workflows, secure financial-data handling, and long-term product delivery ownership.',
    href: '/work',
    ctaLabel: 'View Case Studies',
  },
  faq: {
    title: 'Questions About Fintech Software Development in Cleveland',
    items: fintechSoftwareDevelopmentClevelandFaqs,
  },
  finalCta: {
    title: 'Build Fintech Software in Cleveland for Secure Financial Workflows, Core Banking Integrations, and Practical Business Goals.',
    description:
      'Tell us about the product, users, money flows, lending or insurance workflows, financial data, integrations, technical environment, security and compliance requirements, operational constraints, expected workloads, adoption needs, and business goals. Senior engineers will help define the right discovery, architecture, development, integration, modernization, or validation engagement before we prepare a proposal.',
    ctaLabel: 'Talk to Our Fintech Team',
  },
}

export function FintechSoftwareDevelopmentClevelandPageClient() {
  return <FintechSoftwareDevelopmentPage config={config} />
}
