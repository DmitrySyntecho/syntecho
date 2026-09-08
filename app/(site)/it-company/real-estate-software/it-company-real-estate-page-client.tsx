'use client'

import { BarChart3, Building2, Database, Home, Smartphone, Waypoints } from 'lucide-react'
import { ITCompanyHero } from '@/components/it-company/it-company-hero'
import { CityHubTrustLine } from '@/components/city/city-hub-trust-line'
import { CityHubPainPoints } from '@/components/city/city-hub-pain-points'
import { CityHubServices } from '@/components/city/city-hub-services'
import { CityHubDifferentiators } from '@/components/city/city-hub-differentiators'
import { CityHubProcess } from '@/components/city/city-hub-process'
import { CityHubTechStack } from '@/components/city/city-hub-tech-stack'
import { CityHubCaseStudies } from '@/components/city/city-hub-case-studies'
import { CityHubFaqSection } from '@/components/city/city-hub-faq'
import { itCompanyRealEstateFaqs } from './content'

const trustStats = [
  { value: '50+', label: 'Real Estate Projects', sub: 'Across software, integrations, and operations' },
  {
    value: 'MLS / IDX',
    label: 'Integration Experience',
    sub: 'Hands-on work with listing feeds, listing sync, and connected workflows',
  },
  {
    value: 'Property Management · Brokerage · Proptech',
    label: 'Industry Coverage',
    sub: 'Built for brokerages, property managers, and product teams',
    valueClassName: 'text-base md:text-lg',
  },
  {
    value: 'IT Services + Software',
    label: 'One Partner',
    sub: 'Managed IT and custom software under one accountable team',
    valueClassName: 'text-lg md:text-xl',
  },
]

const painPoints = [
  {
    title: 'Limited synchronization across listings, MLS, and CRM systems',
    description:
      'Data is distributed across systems that do not exchange information effectively, creating duplicate entry and outdated listing information.',
  },
  {
    title: 'Property management software that does not match operational needs',
    description:
      'Standard software may not support the portfolio structure or workflows, leading teams to rely on manual workarounds.',
  },
  {
    title: 'System downtime during active transactions',
    description:
      'Email, CRM, or transaction systems become unavailable without a clearly accountable team and defined response process.',
  },
  {
    title: 'A proptech product that did not reach launch',
    description:
      'The application or portal was not designed for expected growth or required integrations, preventing a successful production launch.',
  },
]

const services = [
  {
    title: 'Real Estate Software Development',
    description: 'Custom platforms for listings, transactions, and property operations.',
    href: '/real-estate-software-development',
    icon: Home,
  },
  {
    title: 'Web Development for Real Estate',
    description: 'Listing portals, agent sites, and tenant-facing web platforms.',
    href: '/web-development/real-estate-software',
    icon: Building2,
  },
  {
    title: 'Mobile App Development',
    description: 'Apps for agents, tenants, and on-the-go property management.',
    href: '/mobile-app-development',
    icon: Smartphone,
  },
  {
    title: 'Custom CRM Development',
    description: 'Lead, contact, and deal management built for real estate workflows.',
    href: '/custom-crm-development',
    icon: Waypoints,
  },
  {
    title: 'Data Analytics for Real Estate',
    description: 'Valuations, market trends, and portfolio performance reporting.',
    href: '/data-analytics/real-estate-software',
    icon: BarChart3,
  },
  {
    title: 'ERP for Real Estate',
    description: 'Unify property, finance, and operations on one system.',
    href: '/erp/real-estate-software',
    icon: Database,
  },
]

const differentiators = [
  {
    title: 'Integrates With Your Stack',
    description:
      'We integrate MLS, IDX, CRM, and property management tools with the broader technology environment.',
  },
  {
    title: 'Built for Your Portfolio',
    description:
      'Software designed around the workflows of your brokerage, property management operation, or proptech business.',
  },
  {
    title: 'Reliable During Active Transactions',
    description:
      'Systems designed for availability during transactions, showings, and daily operations.',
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
      'We assess your systems, data flows, and integration requirements. Deliverable: documented assessment and recommendations.',
  },
  {
    number: '02',
    title: 'Plan & Architecture',
    description:
      'We design IT services or software around your MLS, CRM, portfolio structure, and operational requirements. Deliverable: implementation plan and documented scope.',
  },
  {
    number: '03',
    title: 'Build / Onboard',
    description:
      'We build software or onboard managed IT with a plan to minimize disruption to active transactions and operations. Deliverable: working, reviewable increments or connected systems.',
  },
  {
    number: '04',
    title: 'QA & Integration',
    description:
      'Quality assurance and validation of MLS, IDX, CRM, and related integrations. Deliverable: a tested release with verified connections.',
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
    label: 'Real Estate Data & Listing Standards',
    items: ['MLS and IDX data', 'RESO Web API', 'RETS', 'Listing feeds'],
  },
  {
    label: 'Software / Backend',
    items: ['Node.js', 'Python', 'Java', '.NET', 'PostgreSQL'],
  },
  {
    label: 'Frontend / Mobile',
    items: ['React', 'React Native', 'Agent portals', 'Tenant portals'],
  },
  {
    label: 'Integrations',
    items: ['Salesforce', 'HubSpot', 'Property management systems', 'Payment platforms', 'DocuSign'],
  },
  {
    label: 'Cloud / Infra',
    items: ['AWS', 'Azure', 'GCP', 'Monitoring', 'High-availability architecture'],
  },
  {
    label: 'Data / AI',
    items: ['Data pipelines', 'Analytics', 'Valuation tools', 'Lead-scoring AI / ML'],
  },
]

export function ITCompanyRealEstatePageClient() {
  return (
    <>
      <ITCompanyHero
        breadcrumbLabel="IT Company for Real Estate"
        badge="Real Estate IT Services & Software"
        heading="IT Company for Real Estate Software Development in the USA"
        description="Real estate organizations depend on reliable data, listings, and systems used daily by agents, tenants, owners, and operations teams. Syntecho provides IT services for real estate, including managed IT, support, property management platforms, MLS and IDX integration, and other custom software for brokerages, property managers, and proptech companies."
        bullets={[
          'Managed IT, support, and infrastructure for real estate teams',
          'Custom real estate software: property management platforms, brokerage CRM, and tenant and owner portals',
          'MLS, IDX, and listing integrations with the tools already used by your team',
        ]}
        ctaLabel="Get a Free Consultation"
        ctaMicrocopy="Free real estate IT assessment · Response within 1 business day"
        trustStats={trustStats}
      />
      <CityHubTrustLine text="IT services for the real estate industry, including managed IT, support, and custom software designed to support listing accuracy, data availability, and day-to-day operations. Real estate IT for brokerages, property managers, and proptech companies, delivered by one team across IT services and custom software." />
      <CityHubPainPoints
        title="Common Real Estate IT and Integration Challenges"
        description="In real estate, system downtime and disconnected data can slow transactions, create operational delays, and affect the client experience. These are some of the challenges we are often asked to address."
        items={painPoints}
        footer="Each challenge involves real estate-specific requirements around integration, operational fit, availability, and delivery. An experienced real estate IT partner should address all four through a coordinated approach."
      />
      <CityHubServices
        title="Our Real Estate IT Services & Software"
        description="Real estate IT services and custom software across six dedicated service areas."
        services={services}
      />
      <CityHubDifferentiators
        title="Why Real Estate Companies Choose Syntecho"
        items={differentiators}
      />
      <CityHubProcess title="How We Work" steps={processSteps} />
      <CityHubTechStack title="Technologies and Platforms We Use for Real Estate Systems" tabs={techTabs} />
      <CityHubCaseStudies
        title="Review Delivery Work Across Real Estate Software, Integrations, and Operations"
        description="Review our work to see how we approach property operations, listing integrations, and proptech delivery with one accountable team."
        href="/work"
        ctaLabel="View Case Studies"
      />
      <CityHubFaqSection
        title="Questions About Real Estate IT Services and Software"
        faqs={itCompanyRealEstateFaqs}
      />
    </>
  )
}
