'use client'

import {
  BarChart3,
  Bot,
  Building2,
  Cloud,
  Globe,
  Smartphone,
} from 'lucide-react'
import { LogisticsSoftwareDevelopmentPage } from '@/components/logistics-software-development/logistics-software-development-page'
import { logisticsSoftwareDevelopmentClevelandFaqs } from './content'

const config = {
  hero: {
    breadcrumbLabel: 'Logistics Software Development in Cleveland',
    badge: 'Logistics Software Development · Cleveland',
    heading: 'Logistics Software Development Company in Cleveland',
    description:
      'Logistics software depends on reliable integrations, real-time data, and a close fit with day-to-day operations. Syntecho is a logistics software development company in Cleveland that builds custom TMS, WMS, fleet management, freight, and last-mile solutions for manufacturers and 3PL providers in Northeast Ohio.',
    bullets: [
      'Custom logistics software: TMS, WMS, fleet, route optimization',
      'Freight, 3PL operations, distribution, and supply-chain visibility',
      'Integrations with carriers, ERP, WMS, and EDI, plus real-time tracking and defined business goals',
    ],
    ctaLabel: 'Talk to Our Logistics Team',
    ctaMicrocopy: 'Senior engineers  ·  Integration-ready  ·  Free logistics scoping consultation',
    trustStats: [
      { value: '50+ Logistics Products Shipped', valueClassName: 'text-xl md:text-2xl' },
      { value: 'Integration-Ready: Carriers · ERP · EDI', valueClassName: 'text-base md:text-lg' },
      { value: 'TMS · WMS · Freight · Distribution', valueClassName: 'text-base md:text-lg' },
      { value: 'Senior Engineers with Logistics Experience', valueClassName: 'text-base md:text-lg' },
    ],
  },
  trustLine:
    'Logistics software must exchange data with carriers, ERP systems, and warehouses in real time while supporting measurable operational goals.',
  painPoints: {
    title: 'Why Logistics Software Is Different',
    description:
      'Logistics software creates distinct operational risks: integrations can fail, data can become outdated, and workflows may not reflect how dispatch, warehouse, and field teams actually work.',
    items: [
      { title: 'Integration gaps.', description: 'The software may not connect reliably to carriers, ERP, WMS, or EDI systems, leading to manual data entry.' },
      { title: 'Outdated operational data.', description: 'Tracking and inventory data may lag behind current conditions, leading to decisions based on outdated information.' },
      { title: 'Poor operational fit.', description: 'The software may not reflect how dispatchers, warehouse teams, and drivers work, creating unnecessary friction.' },
      { title: 'Limited logistics experience.', description: 'Logistics projects require teams that understand routing, freight, distribution, and supply-chain complexity.' },
    ],
    footer:
      'Each issue is a logistics engineering challenge involving integration, real-time data, and operational fit. These are the areas logistics software development in Cleveland should address.',
  },
  services: {
    title: 'Our Logistics Technology Services in Cleveland',
    description: 'Software, apps, data, and AI for Cleveland logistics and supply chain operations.',
    items: [
      { title: 'Web Development', description: 'Tracking portals, dispatch dashboards, and operations platforms.', href: '/web-development/cleveland', icon: Globe },
      { title: 'Mobile App Development', description: 'Driver, warehouse, and last-mile delivery apps.', href: '/mobile-app-development/cleveland', icon: Smartphone },
      { title: 'AI Software Development', description: 'Route optimization, demand forecasting, and intelligent dispatch.', href: '/ai-software-development/cleveland', icon: Bot },
      { title: 'Data Analytics', description: 'Route, cost, and delivery performance reporting in real time.', href: '/data-analytics/cleveland', icon: BarChart3 },
      { title: 'Enterprise Software Development', description: 'Large-scale systems and integrations for complex supply chains.', href: '/enterprise-software-development/cleveland', icon: Building2 },
      { title: 'Cloud Migration', description: 'Scale and modernize logistics infrastructure with reliability.', href: '/cloud-migration/cleveland', icon: Cloud },
    ],
  },
  differentiators: {
    title: 'Why Logistics Companies Choose Our Custom Logistics Software Development Services in Cleveland',
    items: [
      { title: 'Logistics Experience', description: 'Engineers who understand TMS, WMS, routing, and freight.' },
      { title: 'Reliable Integrations', description: 'Designed to connect carriers, ERP, WMS, and EDI systems and reduce manual data entry.' },
      { title: 'Real-Time Visibility', description: 'Tracking, inventory, and status data designed to reflect current operating conditions.' },
      { title: 'Practical and Value-Focused', description: 'Designed around operational needs and scoped against clearly defined business outcomes.' },
    ],
  },
  process: {
    title: 'How We Build',
    steps: [
      { number: '01', title: 'Discovery & Operations', description: 'We map operations, data flows, integrations across carriers, ERP, WMS, and EDI, and the business outcomes the project should support. Deliverable: a project scope and integration plan.' },
      { number: '02', title: 'UX/UI & Architecture', description: 'We design operational workflows and an event-driven, real-time architecture. Deliverable: UX/UI designs and system architecture.' },
      { number: '03', title: 'Build & Integrate', description: 'Senior engineers develop the software and implement integrations and tracking capabilities. Deliverable: a testable, integrated build.' },
      { number: '04', title: 'QA & Field Testing', description: 'We test the software under realistic operational conditions. Deliverable: a production-ready release.' },
      { number: '05', title: 'Deploy & Support', description: 'We deploy the software, support the integration rollout, and provide ongoing support. Deliverable: live software with a support plan or SLA.' },
    ],
  },
  techStack: {
    title: 'Technologies and Platforms We Use for Logistics Products',
    tabs: [
      { label: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'React Native (driver/mobile apps)'] },
      { label: 'Backend', items: ['Node.js', 'Python', 'Go', 'Java', 'REST/GraphQL'] },
      { label: 'Mapping / Routing', items: ['Google Maps', 'Mapbox', 'routing/optimization engines', 'geocoding'] },
      { label: 'Integrations', items: ['Carrier APIs', 'ERP', 'WMS', 'EDI', 'telematics/IoT'] },
      { label: 'Real-Time / Data', items: ['Event streaming (Kafka)', 'webhooks', 'PostgreSQL', 'time-series', 'tracking'] },
      { label: 'Cloud / Infra', items: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'CI/CD'] },
    ],
  },
  caseStudy: {
    title: 'Review Logistics Product Delivery and Operations Platform Work',
    description:
      'See how Syntecho supports logistics teams with 3PL and distribution software, carrier integrations, real-time tracking, and long-term delivery ownership.',
    href: '/work',
    ctaLabel: 'View Case Studies',
  },
  faq: {
    title: 'Questions About Logistics Software Development in Cleveland',
    items: logisticsSoftwareDevelopmentClevelandFaqs,
  },
  finalCta: {
    title: 'Build Logistics Software for Real-Time, Integrated Operations in Cleveland.',
    description:
      'Tell us about your operations and systems. Our senior engineers with logistics experience will define the scope, including integrations with carriers, ERP platforms, WMS, and EDI, plus real-time tracking and measurable business goals.',
    ctaLabel: 'Talk to Our Logistics Team',
  },
}

export function LogisticsSoftwareDevelopmentClevelandPageClient() {
  return <LogisticsSoftwareDevelopmentPage config={config} />
}
