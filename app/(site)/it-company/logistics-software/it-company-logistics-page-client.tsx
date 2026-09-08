'use client'

import { BarChart3, Bot, Boxes, Cloud, Route, Truck } from 'lucide-react'
import { ITCompanyHero } from '@/components/it-company/it-company-hero'
import { CityHubTrustLine } from '@/components/city/city-hub-trust-line'
import { CityHubPainPoints } from '@/components/city/city-hub-pain-points'
import { CityHubServices } from '@/components/city/city-hub-services'
import { CityHubDifferentiators } from '@/components/city/city-hub-differentiators'
import { CityHubProcess } from '@/components/city/city-hub-process'
import { CityHubTechStack } from '@/components/city/city-hub-tech-stack'
import { CityHubCaseStudies } from '@/components/city/city-hub-case-studies'
import { CityHubFaqSection } from '@/components/city/city-hub-faq'
import { itCompanyLogisticsFaqs } from './content'

const trustStats = [
  { value: '50+', label: 'Logistics Projects', sub: 'Across IT operations, integrations, and custom platforms' },
  {
    value: 'Continuous Operations',
    label: 'Designed For',
    sub: 'Built for transportation, warehouse, and shift-based workflows',
  },
  {
    value: 'TMS, WMS & EDI',
    label: 'Integration Experience',
    sub: 'Hands-on delivery across trading-partner, carrier, and ERP connectivity',
  },
  {
    value: 'IT Services + Software',
    label: 'One Partner',
    sub: 'Managed IT and custom logistics software under one accountable team',
    valueClassName: 'text-lg md:text-xl',
  },
]

const painPoints = [
  {
    title: 'Limited real-time visibility',
    description:
      'Tracking data is distributed across disconnected systems, making it difficult to maintain a consistent view of load and inventory status.',
  },
  {
    title: 'Unreliable EDI and carrier integrations',
    description:
      'Trading-partner connections may fail or process data inconsistently, delaying orders and status updates.',
  },
  {
    title: 'System downtime during active operations',
    description:
      'A TMS or WMS becomes unavailable during a shift, disrupting transportation or warehouse workflows.',
  },
  {
    title: 'Software that does not match operational requirements',
    description:
      'Standard TMS or WMS software may not support the required workflows, leading teams to rely on spreadsheets and manual workarounds.',
  },
]

const services = [
  {
    title: 'Logistics Software Development',
    description: 'Custom platforms for fleet, freight, and supply chain operations.',
    href: '/logistics-software-development',
    icon: Truck,
  },
  {
    title: 'ERP for Logistics',
    description: 'Unify inventory, orders, and operations on one system.',
    href: '/erp/logistics-software',
    icon: Boxes,
  },
  {
    title: 'Data Analytics for Logistics',
    description: 'Route, cost, and delivery performance reporting in real time.',
    href: '/data-analytics/logistics-software',
    icon: BarChart3,
  },
  {
    title: 'Mobile App Development',
    description: 'Driver, warehouse, and last-mile delivery apps.',
    href: '/mobile-app-development',
    icon: Route,
  },
  {
    title: 'AI Software Development',
    description: 'Route optimization, demand forecasting, and intelligent dispatch.',
    href: '/ai-software-development',
    icon: Bot,
  },
  {
    title: 'Cloud Migration',
    description: 'Scale and modernize logistics infrastructure with reliability.',
    href: '/cloud-migration',
    icon: Cloud,
  },
]

const differentiators = [
  {
    title: 'Real-Time Visibility',
    description:
      'We unify tracking and operational data to provide a consistent view of load and inventory status.',
  },
  {
    title: 'Carrier, EDI & ERP Integration',
    description:
      'We connect supported carriers and trading partners through EDI and API integrations, and integrate ERP, TMS, and WMS platforms with the broader logistics technology environment.',
  },
  {
    title: 'Designed for Continuous Operations',
    description:
      'Systems designed for availability across transportation and warehouse operations.',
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
      'We assess your systems, integrations, and visibility requirements. Deliverable: documented assessment and recommendations.',
  },
  {
    number: '02',
    title: 'Plan & Architecture',
    description:
      'We design IT services or software around carrier, EDI, ERP, TMS, and WMS requirements. Deliverable: implementation plan and documented scope.',
  },
  {
    number: '03',
    title: 'Build / Onboard',
    description:
      'We build software or onboard managed IT with a plan to minimize disruption to transportation and warehouse operations. Deliverable: working, reviewable increments or connected systems.',
  },
  {
    number: '04',
    title: 'QA & Integration',
    description:
      'Quality assurance and validation of EDI, carrier, ERP, TMS, and WMS integrations. Deliverable: a tested release with verified connections.',
  },
  {
    number: '05',
    title: 'Run & Support',
    description:
      'Ongoing support and maintenance for continuous operations. Deliverable: defined SLA, monitoring, and on-call support.',
  },
]

const techTabs = [
  {
    label: 'Logistics Standards',
    items: ['EDI X12', 'EDIFACT', 'API integrations', 'Carrier connections', 'GS1 standards'],
  },
  {
    label: 'Software / Backend',
    items: ['Node.js', 'Python', 'Java', '.NET', 'PostgreSQL', 'Kafka'],
  },
  {
    label: 'Frontend / Mobile',
    items: ['React', 'React Native', 'Responsive web applications', 'Offline-capable mobile workflows'],
  },
  {
    label: 'Tracking / IoT',
    items: ['GPS and telematics', 'Real-time tracking', 'IoT sensors', 'Geofencing'],
  },
  {
    label: 'Cloud / Infra',
    items: ['AWS', 'Azure', 'GCP', 'High-availability architecture', 'Continuous monitoring'],
  },
  {
    label: 'Data / AI',
    items: ['Route optimization', 'Load optimization', 'Demand forecasting', 'Analytics', 'AI / ML'],
  },
]

export function ITCompanyLogisticsPageClient() {
  return (
    <>
      <ITCompanyHero
        breadcrumbLabel="IT Company for Logistics"
        badge="Logistics IT Services & Software"
        heading="IT Company for Logistics Software Development in the USA"
        description="Logistics operations depend on systems that support continuous freight movement, warehouse activity, and real-time data exchange. Syntecho provides IT services for logistics, including managed IT, support, TMS and WMS development, tracking, and other custom software for 3PLs, carriers, warehouses, and logistics technology companies."
        bullets={[
          'Managed IT, support, and infrastructure designed for continuous logistics operations',
          'Custom logistics software: TMS, WMS, tracking, and fleet tools',
          'EDI, carrier, and ERP integrations with the systems already used by your operation',
        ]}
        ctaLabel="Get a Free Consultation"
        ctaMicrocopy="Free logistics IT assessment · Response within 1 business day"
        trustStats={trustStats}
      />
      <CityHubTrustLine text="IT services for the logistics industry, including managed IT, support, and custom software designed to support freight movement, warehouse operations, and reliable data exchange. Logistics IT for 3PLs, carriers, warehouses, and logistics technology companies, delivered by one team across IT services and custom software." />
      <CityHubPainPoints
        title="Common Logistics IT and Integration Challenges"
        description="In logistics, system outages and limited tracking visibility can disrupt pickups, delay status updates, and affect customer service. These are some of the challenges we are often asked to address."
        items={painPoints}
        footer="Each challenge involves logistics-specific requirements around visibility, integration, availability, and operational fit. An experienced logistics IT partner should address all four through a coordinated approach."
      />
      <CityHubServices
        title="Our Logistics IT Services & Software"
        description="Software for carriers, 3PLs, and distribution across tracking, operations, and data."
        services={services}
      />
      <CityHubDifferentiators
        title="Why Logistics Companies Choose Syntecho"
        items={differentiators}
      />
      <CityHubProcess title="How We Work" steps={processSteps} />
      <CityHubTechStack title="Technologies and Platforms We Use for Logistics Systems" tabs={techTabs} />
      <CityHubCaseStudies
        title="Review Delivery Work Across Logistics Platforms, Integrations, and Operations"
        description="Review our work to see how we approach high-availability logistics software, trading-partner integration, and operational support with one accountable team."
        href="/work"
        ctaLabel="View Case Studies"
      />
      <CityHubFaqSection
        title="Questions About Logistics IT Services and Software"
        faqs={itCompanyLogisticsFaqs}
      />
    </>
  )
}
