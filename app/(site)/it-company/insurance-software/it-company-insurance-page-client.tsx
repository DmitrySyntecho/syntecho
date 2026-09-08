'use client'

import { BarChart3, Bot, ClipboardList, ShieldCheck, Users, Workflow } from 'lucide-react'
import { ITCompanyHero } from '@/components/it-company/it-company-hero'
import { CityHubTrustLine } from '@/components/city/city-hub-trust-line'
import { CityHubPainPoints } from '@/components/city/city-hub-pain-points'
import { CityHubServices } from '@/components/city/city-hub-services'
import { CityHubDifferentiators } from '@/components/city/city-hub-differentiators'
import { CityHubProcess } from '@/components/city/city-hub-process'
import { CityHubTechStack } from '@/components/city/city-hub-tech-stack'
import { CityHubCaseStudies } from '@/components/city/city-hub-case-studies'
import { CityHubFaqSection } from '@/components/city/city-hub-faq'
import { itCompanyInsuranceFaqs } from './content'

const trustStats = [
  { value: '50+', label: 'Insurance Projects', sub: 'Across modernization, integration, and long-lived core systems' },
  {
    value: 'Phased Legacy Modernization',
    label: 'Delivery Model',
    sub: 'Designed to reduce disruption while policy and claims operations continue',
    valueClassName: 'text-base md:text-lg',
  },
  {
    value: 'Policy · Claims · Underwriting',
    label: 'Domain Experience',
    sub: 'Built for accurate data, traceability, and insurance workflows',
    valueClassName: 'text-base md:text-lg',
  },
  {
    value: 'IT Services + Software',
    label: 'One Partner',
    sub: 'Managed IT and custom insurance software under one accountable team',
    valueClassName: 'text-lg md:text-xl',
  },
]

const painPoints = [
  {
    title: 'Legacy systems that are difficult to modify',
    description:
      'Long-lived core platforms may require specialized knowledge, careful integration, and phased changes to reduce operational risk.',
  },
  {
    title: 'Inconsistent data across core systems',
    description:
      'Policy, claims, and rating data may remain separated across platforms, creating reconciliation issues and additional audit preparation work.',
  },
  {
    title: 'Manual underwriting and claims workflows',
    description:
      'Workflows that rely on spreadsheets and email can slow decisions, increase rework, and limit traceability.',
  },
  {
    title: 'Gaps in security and compliance controls',
    description:
      'State regulatory requirements and PII handling controls may not be consistently incorporated into systems and delivery processes, increasing security, compliance, and audit risk.',
  },
]

const services = [
  {
    title: 'Insurance Software Development',
    description: 'Custom platforms for policy, claims, and underwriting workflows.',
    href: '/insurance-software-development',
    icon: ClipboardList,
  },
  {
    title: 'ERP for Insurance',
    description: 'Unify policy, finance, and operations on one system.',
    href: '/erp/insurance-software',
    icon: Workflow,
  },
  {
    title: 'Data Analytics',
    description: 'Risk scoring, claims trends, and portfolio performance reporting.',
    href: '/data-analytics',
    icon: BarChart3,
  },
  {
    title: 'AI Software Development',
    description: 'Automated underwriting, fraud detection, and claims triage.',
    href: '/ai-software-development',
    icon: Bot,
  },
  {
    title: 'Custom CRM Development',
    description: 'Policyholder, lead, and broker relationship management.',
    href: '/custom-crm-development',
    icon: Users,
  },
  {
    title: 'IT Security Services',
    description: 'Protect sensitive policyholder data and meet compliance demands.',
    href: '/it-security-services',
    icon: ShieldCheck,
  },
]

const differentiators = [
  {
    title: 'Phased Legacy Modernization',
    description:
      'We modernize core systems through phased delivery designed to reduce operational disruption.',
  },
  {
    title: 'ACORD, Carrier & Core-System Integration',
    description:
      'We integrate supported policy, rating, claims, and carrier systems using applicable ACORD standards, APIs, and EDI.',
  },
  {
    title: 'Data Integrity & Auditability',
    description:
      'We design data flows and controls to support reconciliation across policy, claims, and rating systems, with traceable audit logs.',
  },
  {
    title: 'IT Services + Software, One Partner',
    description:
      'Managed IT and custom development under one accountable team.',
  },
]

const processSteps = [
  {
    number: '01',
    title: 'Discovery & Assessment',
    description:
      'We assess your systems, data flows, and compliance requirements. Deliverable: documented findings, recommendations, and a modernization roadmap.',
  },
  {
    number: '02',
    title: 'Plan & Architecture',
    description:
      'We design IT services or software around supported ACORD integration, data requirements, security controls, and applicable compliance obligations. Deliverable: implementation plan and documented scope.',
  },
  {
    number: '03',
    title: 'Build / Modernize',
    description:
      'We build or modernize systems through phased delivery intended to minimize disruption to daily insurance operations. Deliverable: working, reviewable increments or migrated system components.',
  },
  {
    number: '04',
    title: 'QA & Compliance',
    description:
      'Quality assurance, data validation, security testing, and review against agreed compliance requirements. Deliverable: a tested release with documented controls and migration results.',
  },
  {
    number: '05',
    title: 'Run & Support',
    description:
      'Ongoing support and maintenance. Deliverable: defined SLA and monitoring.',
  },
]

const techTabs = [
  {
    label: 'Insurance Standards & Integrations',
    items: ['ACORD standards', 'EDI', 'Carrier APIs', 'Rating system integrations', 'Policy system integrations'],
  },
  {
    label: 'Software / Backend',
    items: ['Node.js', 'Python', 'Java', '.NET', 'PostgreSQL', 'COBOL and mainframe integration'],
  },
  {
    label: 'Frontend / Portals',
    items: ['React', 'Angular', 'TypeScript', 'Responsive policyholder portals', 'Broker interfaces'],
  },
  {
    label: 'Data / Automation',
    items: ['Data pipelines', 'Rules engines', 'Underwriting automation', 'Claims automation', 'OCR'],
  },
  {
    label: 'Security / Compliance',
    items: ['PII protection', 'IAM', 'Encryption', 'Audit logging', 'SOC 2-aligned practices'],
  },
  {
    label: 'Cloud / AI',
    items: ['AWS', 'Azure', 'GCP', 'Risk modeling', 'Fraud detection', 'Analytics', 'AI / ML'],
  },
]

export function ITCompanyInsurancePageClient() {
  return (
    <>
      <ITCompanyHero
        breadcrumbLabel="IT Company for Insurance"
        badge="Insurance IT Services & Software"
        heading="IT Company for Insurance Software Development in the USA"
        description="Insurance organizations depend on accurate data, reliable operations, and core systems that may have been in place for decades. Syntecho provides IT services for insurance, including managed IT, security, compliance support, legacy modernization, and custom policy administration, claims, underwriting, and portal solutions for carriers, agencies, MGAs, MGUs, and insurtech companies."
        bullets={[
          'Managed IT, security, and compliance support for insurance teams',
          'Custom insurance software: policy administration, claims, underwriting, and portals',
          'Legacy modernization and integration with the core systems already in place',
        ]}
        ctaLabel="Get a Free Consultation"
        ctaMicrocopy="Free insurance IT assessment · Response within 1 business day"
        trustStats={trustStats}
      />
      <CityHubTrustLine text="IT services for the insurance industry, including managed IT, compliance support, modernization, and custom software designed for accurate data and long-lived core systems. Insurance IT for carriers, agencies, MGAs, MGUs, and insurtech companies, delivered by one team across managed IT, modernization, integration, and custom software." />
      <CityHubPainPoints
        title="Common Insurance IT, Data, and Modernization Challenges"
        description="In insurance, aging systems, inconsistent data, and manual workflows can slow quoting, delay claims, and increase operational and compliance risk. These are some of the challenges we are often asked to address."
        items={painPoints}
        footer="Each challenge involves insurance-specific requirements around legacy systems, data integrity, automation, and compliance. An experienced insurance IT partner should address all four through a coordinated approach."
      />
      <CityHubServices
        title="Our Insurance IT Services & Software"
        description="Software for carriers, brokers, and insurtech across claims, data, and core systems."
        services={services}
      />
      <CityHubDifferentiators
        title="Why Insurance Companies Choose Syntecho"
        items={differentiators}
      />
      <CityHubProcess title="How We Work" steps={processSteps} />
      <CityHubTechStack title="Technologies and Platforms We Use for Insurance Systems" tabs={techTabs} />
      <CityHubCaseStudies
        title="Review Delivery Work Across Insurance Platforms, Modernization, and Data Flows"
        description="Review our work to see how we approach insurance delivery across legacy modernization, integrations, and compliance-aware custom software."
        href="/work"
        ctaLabel="View Case Studies"
      />
      <CityHubFaqSection
        title="Questions About Insurance IT Services and Software"
        faqs={itCompanyInsuranceFaqs}
      />
    </>
  )
}
