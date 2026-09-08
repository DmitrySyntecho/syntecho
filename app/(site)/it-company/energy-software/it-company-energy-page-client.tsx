'use client'

import { BarChart3, BatteryCharging, Bot, ShieldCheck, Smartphone, Zap } from 'lucide-react'
import { ITCompanyHero } from '@/components/it-company/it-company-hero'
import { CityHubTrustLine } from '@/components/city/city-hub-trust-line'
import { CityHubPainPoints } from '@/components/city/city-hub-pain-points'
import { CityHubServices } from '@/components/city/city-hub-services'
import { CityHubDifferentiators } from '@/components/city/city-hub-differentiators'
import { CityHubProcess } from '@/components/city/city-hub-process'
import { CityHubTechStack } from '@/components/city/city-hub-tech-stack'
import { CityHubCaseStudies } from '@/components/city/city-hub-case-studies'
import { CityHubFaqSection } from '@/components/city/city-hub-faq'
import { itCompanyEnergyFaqs } from './content'

const trustStats = [
  { value: '50+', label: 'Energy Projects', sub: 'Across OT-aware delivery, integrations, and operations' },
  {
    value: 'OT and IT Security',
    label: 'Coordinated',
    sub: 'Security controls aligned across enterprise and operational environments',
  },
  {
    value: 'SCADA · Asset Management · Field Operations',
    label: 'Domain Experience',
    sub: 'Built for operational reliability and connected field workflows',
    valueClassName: 'text-base md:text-lg',
  },
  {
    value: 'IT Services + Software',
    label: 'One Partner',
    sub: 'Managed IT and custom energy software under one accountable team',
    valueClassName: 'text-lg md:text-xl',
  },
]

const painPoints = [
  {
    title: 'Gaps in OT security controls',
    description:
      'Control systems and SCADA environments may lack the segmentation, access controls, monitoring, or hardening required for the organization risk profile.',
  },
  {
    title: 'Field systems that do not support intermittent connectivity',
    description:
      'Tools designed for office connectivity may not perform reliably at well sites, substations, or remote assets with limited network access.',
  },
  {
    title: 'Operational data distributed across disconnected systems',
    description:
      'Asset, production, and sensor data may remain separated across platforms, limiting visibility and coordinated decision-making.',
  },
  {
    title: 'System downtime during active operations',
    description:
      'An outage at a plant or field site can disrupt operations when there is no clearly accountable team or defined restoration process.',
  },
]

const services = [
  {
    title: 'Energy Software Development',
    description: 'Custom platforms for generation, distribution, and field operations.',
    href: '/energy-software-development',
    icon: Zap,
  },
  {
    title: 'ERP for Energy',
    description: 'Unify assets, field service, and operations on one system.',
    href: '/erp/energy-software',
    icon: BatteryCharging,
  },
  {
    title: 'Data Analytics',
    description: 'Consumption, grid, and asset performance reporting.',
    href: '/data-analytics',
    icon: BarChart3,
  },
  {
    title: 'AI Software Development',
    description: 'Demand forecasting, predictive maintenance, and grid optimization.',
    href: '/ai-software-development',
    icon: Bot,
  },
  {
    title: 'Mobile App Development',
    description: 'Field technician, inspection, and asset management apps.',
    href: '/mobile-app-development',
    icon: Smartphone,
  },
  {
    title: 'IT Security Services',
    description: 'Protect critical infrastructure and operational technology.',
    href: '/it-security-services',
    icon: ShieldCheck,
  },
]

const differentiators = [
  {
    title: 'OT and IT Security',
    description:
      'We coordinate security controls across supported OT environments, control systems, and enterprise IT.',
  },
  {
    title: 'Integrates With SCADA & Control Systems',
    description:
      'We integrate supported SCADA platforms, historians, and operational technology with the broader data and application environment.',
  },
  {
    title: 'Built for the Field',
    description:
      'Offline-capable software and field systems designed for well sites, substations, and remote assets with intermittent connectivity.',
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
      'We assess your IT and OT environments, security posture, and integration requirements. Deliverable: documented findings, recommendations, and a risk map.',
  },
  {
    number: '02',
    title: 'Plan & Architecture',
    description:
      'We design IT services or software around OT security, SCADA integration, field connectivity, and operational requirements. Deliverable: implementation plan and documented scope.',
  },
  {
    number: '03',
    title: 'Build / Onboard',
    description:
      'We build software or onboard managed IT with a plan to minimize disruption to field and operational environments. Deliverable: working, reviewable increments or connected systems.',
  },
  {
    number: '04',
    title: 'Security & QA',
    description:
      'Security testing across agreed IT and OT scope, along with integration validation. Deliverable: a tested release with documented security controls and verified connections.',
  },
  {
    number: '05',
    title: 'Run & Support',
    description:
      'Ongoing support and monitoring for critical operational environments. Deliverable: defined SLA, monitoring, and on-call support.',
  },
]

const techTabs = [
  {
    label: 'Energy & OT Technologies and Standards',
    items: ['SCADA', 'Modbus', 'OPC UA', 'IEC 61850', 'PI System historians', 'NERC CIP-aware practices'],
  },
  {
    label: 'Software / Backend',
    items: ['Node.js', 'Python', 'Java', '.NET', 'PostgreSQL', 'Time-series databases'],
  },
  {
    label: 'Frontend / Field',
    items: ['React', 'React Native', 'Offline-capable field applications'],
  },
  {
    label: 'IoT / Telemetry',
    items: ['Sensor data pipelines', 'MQTT', 'Edge computing', 'Real-time telemetry'],
  },
  {
    label: 'Security',
    items: ['OT and IT segmentation', 'IAM', 'Encryption', 'SIEM', 'Audit logging'],
  },
  {
    label: 'Cloud / Data',
    items: ['AWS', 'Azure', 'GCP', 'Data platforms', 'Forecasting', 'Optimization', 'AI / ML'],
  },
]

export function ITCompanyEnergyPageClient() {
  return (
    <>
      <ITCompanyHero
        breadcrumbLabel="IT Company for Energy"
        badge="Energy IT Services & Software"
        heading="IT Company for Energy Software Development in the USA"
        description="Energy organizations depend on field assets, operational systems, and data environments that require strong availability and security controls. Syntecho provides IT services for the energy industry, including managed IT, OT security, SCADA integration, asset management, and other custom software for oil and gas, utilities, renewables, and energy technology companies."
        bullets={[
          'Managed IT, OT security, and infrastructure designed for continuous energy operations',
          'Custom energy software: asset and production management, field operations, and IoT telemetry',
          'SCADA and control-system integration with the operational systems already in place',
        ]}
        ctaLabel="Get a Free Consultation"
        ctaMicrocopy="Free energy IT assessment · Response within 1 business day"
        trustStats={trustStats}
      />
      <CityHubTrustLine text="IT services for the energy industry, including managed IT, OT security, and custom software designed to support critical assets, operational continuity, and reliable data access. Energy IT for operators and energy technology companies, delivered by one team across managed IT, OT security, SCADA integration, and custom software." />
      <CityHubPainPoints
        title="Common Energy IT, OT, and Integration Challenges"
        description="In energy, system failures and security gaps can disrupt production, field operations, and critical infrastructure environments. These are some of the challenges we are often asked to address."
        items={painPoints}
        footer="Each challenge involves energy-specific requirements around OT security, field reliability, integration, and availability. An experienced energy IT partner should address all four through a coordinated approach."
      />
      <CityHubServices
        title="Our Energy IT Services & Software"
        description="Energy IT services and custom software across six dedicated service areas."
        services={services}
      />
      <CityHubDifferentiators
        title="Why Energy Operators Choose Syntecho"
        items={differentiators}
      />
      <CityHubProcess title="How We Work" steps={processSteps} />
      <CityHubTechStack title="Technologies and Platforms We Use for Energy Systems" tabs={techTabs} />
      <CityHubCaseStudies
        title="Review Delivery Work Across Energy Platforms, Security, and Field Operations"
        description="Review our work to see how we approach OT-aware delivery, SCADA integration, and operational support with one accountable team."
        href="/work"
        ctaLabel="View Case Studies"
      />
      <CityHubFaqSection
        title="Questions About Energy IT Services and Software"
        faqs={itCompanyEnergyFaqs}
      />
    </>
  )
}
