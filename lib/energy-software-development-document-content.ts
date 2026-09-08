import {
  BarChart3,
  Bot,
  Building2,
  Cloud,
  Shield,
  Smartphone,
} from 'lucide-react'
import type { EnergySoftwareDevelopmentPageConfig } from '@/components/energy-software-development/energy-software-development-page'

const trustStats = [
  { value: '50+ - Energy Systems Built', valueClassName: 'text-xl md:text-2xl' },
  { value: 'Custom - Fits Your Operations', valueClassName: 'text-base md:text-lg' },
  { value: 'Integrations - SCADA / Meters / Grid / ERP', valueClassName: 'text-base md:text-lg' },
  { value: 'Real-Time - Reliable at Scale', valueClassName: 'text-base md:text-lg' },
]

const mainPainPoints = [
  { title: 'The platform does not fit your operations.', description: 'Asset hierarchies, tariff structures, dispatch rules, or approval workflows may not align with the system, forcing teams to operate around the software.' },
  { title: 'Real-time data exceeds the original architecture.', description: 'Meter, sensor, and asset telemetry can outgrow reporting-oriented systems, creating delayed views, missing intervals, or unreliable operational signals.' },
  { title: 'Systems maintain conflicting records.', description: 'SCADA, meters, grid and market data, and ERP platforms may each hold a different version of the same operational information, leaving reconciliation to manual processes.' },
  { title: 'Security and compliance requirements are added too late.', description: 'Segmentation, access controls, logging, auditability, and applicable NERC CIP or FERC requirements become expensive to retrofit after the system is already in use.' },
]

const techStackBase = {
  title: 'Technologies and Platforms We Use',
  tabs: [
    { label: 'Backend', items: ['Node.js', 'Python', 'Java', 'Go'] },
    { label: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'operational dashboards'] },
    { label: 'Data / Time-Series', items: ['PostgreSQL', 'TimescaleDB', 'InfluxDB', 'Kafka'] },
    { label: 'Energy Protocols', items: ['Modbus', 'DNP3', 'OPC UA', 'IEC 61850', 'MQTT'] },
    { label: 'Integrations', items: ['SCADA', 'AMI and meters', 'ERP', 'market and grid APIs'] },
    { label: 'Cloud / Security', items: ['AWS', 'Azure', 'GCP', 'encryption', 'role-based access', 'NERC CIP-aware architecture'] },
  ],
}

const chicagoTechStack = {
  title: 'Technologies and Platforms We Use',
  tabs: [
    { label: 'Backend', items: ['Node.js', 'Python', 'Java', 'Go'] },
    { label: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'operational dashboards'] },
    { label: 'Data / Time-Series', items: ['PostgreSQL', 'TimescaleDB', 'InfluxDB', 'Kafka'] },
    { label: 'Energy Protocols', items: ['Modbus', 'BACnet', 'DNP3', 'OPC UA', 'IEC 61850', 'MQTT'] },
    { label: 'Integrations', items: ['SCADA', 'submetering', 'AMI and meters', 'ERP', 'PJM and MISO market APIs'] },
    { label: 'Cloud / Security', items: ['AWS', 'Azure', 'GCP', 'encryption', 'role-based access', 'NERC CIP-aware architecture'] },
  ],
}

const newYorkTechStack = {
  title: 'Technologies and Platforms We Use',
  tabs: [
    { label: 'Backend', items: ['Node.js', 'Python', 'Java', 'Go'] },
    { label: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'operational dashboards'] },
    { label: 'Data / Time-Series', items: ['PostgreSQL', 'TimescaleDB', 'InfluxDB', 'Kafka'] },
    { label: 'Energy Protocols', items: ['Modbus', 'BACnet', 'DNP3', 'OPC UA', 'IEC 61850', 'MQTT'] },
    { label: 'Integrations', items: ['SCADA', 'building management systems', 'AMI and meters', 'ERP', 'NYISO and market APIs'] },
    { label: 'Cloud / Security', items: ['AWS', 'Azure', 'GCP', 'encryption', 'role-based access', 'NERC CIP-aware architecture'] },
  ],
}

function mainServices() {
  return [
    { title: 'ERP for Energy', description: 'Unify assets, field service, finance, and operations on one connected system.', href: '/erp/energy-software', icon: Building2 },
    { title: 'Data Analytics', description: 'Consumption, grid, asset, and operational reporting for better energy decisions.', href: '/data-analytics', icon: BarChart3 },
    { title: 'AI Software Development', description: 'Demand forecasting, predictive maintenance, grid optimization, and intelligent automation.', href: '/ai-software-development', icon: Bot },
    { title: 'Mobile App Development', description: 'Field technician, inspection, asset management, and operations apps.', href: '/mobile-app-development', icon: Smartphone },
    { title: 'Cloud Migration', description: 'Modern cloud infrastructure for energy platforms, data systems, and field operations.', href: '/cloud-migration', icon: Cloud },
    { title: 'IT Security Services', description: 'Protect critical infrastructure, operational technology, applications, and data.', href: '/it-security-services', icon: Shield },
  ]
}

function cityServices(citySlug: string) {
  return [
    { title: 'ERP for Energy', description: 'Unify assets, field service, finance, and operations on one connected system.', href: '/erp/energy-software', icon: Building2 },
    { title: 'Data Analytics', description: 'Consumption, grid, asset, and operational reporting for better energy decisions.', href: `/data-analytics/${citySlug}`, icon: BarChart3 },
    { title: 'AI Software Development', description: 'Demand forecasting, predictive maintenance, grid optimization, and intelligent automation.', href: `/ai-software-development/${citySlug}`, icon: Bot },
    { title: 'Mobile App Development', description: 'Field technician, inspection, asset management, and operations apps.', href: `/mobile-app-development/${citySlug}`, icon: Smartphone },
    { title: 'Cloud Migration', description: 'Modern cloud infrastructure for energy platforms, data systems, and field operations.', href: `/cloud-migration/${citySlug}`, icon: Cloud },
    { title: 'IT Security Services', description: 'Protect critical infrastructure, operational technology, applications, and data.', href: `/it-security-services/${citySlug}`, icon: Shield },
  ]
}

const mainDifferentiators = [
  { title: 'Energy-Domain Engineers', description: 'Engineers who understand assets, intervals, tariffs, grid data, operational workflows, and the software standards used across energy systems.' },
  { title: 'Real-Time Data Architecture', description: 'Time-series storage, streaming, processing, and monitoring are designed around the expected asset count, reporting intervals, latency targets, and retention requirements.' },
  { title: 'Integrated Operations', description: 'SCADA, meters, grid data, ERP systems, market services, and operational tools are connected through defined interfaces and validated data flows.' },
  { title: 'Security & Compliance Requirements', description: 'Segmentation, access controls, logging, auditability, and applicable NERC CIP and FERC requirements are incorporated into the architecture and delivery process.' },
]

const mainProcess = [
  { number: '01', title: 'Discovery & Energy Scope', description: 'We map assets, operational workflows, data sources, integrations, security requirements, reporting needs, and performance targets. Deliverable: a scope document with energy software requirements.' },
  { number: '02', title: 'Architecture & Data Model', description: 'We design the application architecture, time-series data model, integration approach, access model, and deployment strategy. Deliverable: technical architecture and data model.' },
  { number: '03', title: 'Build in Sprints', description: 'We build modules in short review cycles with operations, engineering, market, or compliance stakeholders involved throughout development. Deliverable: working modules at the end of each sprint.' },
  { number: '04', title: 'Integrate & Test', description: 'SCADA, metering, grid, ERP, and external data integrations are implemented and tested against representative data loads and operating scenarios. Deliverable: a connected, tested system.' },
  { number: '05', title: 'Launch & Support', description: 'We complete validation, cutover, launch, monitoring, and ongoing support. Deliverable: a live system with monitoring and an agreed SLA.' },
]

export const energyMainFaqs = [
  {
    question: "What's the difference between custom energy software, off-the-shelf energy platforms, and general software development?",
    answer:
      "Custom energy software is built around an organization's assets, operating model, telemetry, tariff logic, integrations, and security requirements. Off-the-shelf energy platforms can support standard use cases, but they become restrictive when workflows, data volumes, or integration needs fall outside the product's assumptions. General software development covers a broader range of applications, while energy software development requires domain knowledge in SCADA protocols, interval data, metering, grid operations, and energy-market workflows.",
  },
  {
    question: 'When does custom energy software make sense?',
    answer:
      "It makes sense when the platform is shaping operations instead of supporting them. Typical triggers include asset or tariff models the system cannot represent, telemetry volumes it cannot process reliably, integrations that repeatedly fail, or security and compliance requirements added as workarounds. When an off-the-shelf platform still fits, we'll say so, because a custom build should solve a real operational problem rather than replace a working system.",
  },
  {
    question: 'What exactly do you build?',
    answer:
      'We build energy management systems, monitoring and control platforms with SCADA integration, metering and AMI data platforms, trading and risk systems, forecasting tools, and operational analytics. Engagements can cover a complete platform or specific layers within an existing energy technology stack.',
  },
  {
    question: 'What can you integrate with, and which protocols do you support?',
    answer:
      'We integrate SCADA systems, AMI and meters, ERP platforms, market and grid data services, and device or asset APIs. Supported protocols can include Modbus, DNP3, OPC UA, IEC 61850, and MQTT, depending on the equipment and operating environment. Integration scope, data ownership, and validation requirements are defined during discovery.',
  },
  {
    question: 'How do you handle grid security and compliance requirements?',
    answer:
      'We design around applicable NERC CIP and FERC requirements, including segmentation, access controls, logging, auditability, and secure data handling. Compliance depends on the complete operational environment, policies, and controls, so these frameworks are treated as engineering requirements rather than certifications or blanket guarantees.',
  },
  {
    question: 'Can you modernize a legacy energy system?',
    answer:
      'Yes. We migrate or rebuild legacy EMS, monitoring, reporting, and data platforms while preserving historical data and maintaining live operations through the transition. The migration approach, cutover plan, fallback procedures, and validation requirements are defined during discovery.',
  },
  {
    question: 'Can the platform handle real-time data at scale?',
    answer:
      'We design time-series storage, streaming pipelines, processing, and monitoring around the expected number of assets, reporting intervals, latency requirements, and retention periods. Capacity and performance targets are validated against representative data loads before launch.',
  },
  {
    question: 'How do we start?',
    answer:
      'Start with a free scoping consultation. We map your assets, workflows, data sources, integrations, security requirements, and operating constraints, translate them into energy software requirements, and provide an estimate. For organizations comparing custom energy software development options, the consultation helps determine whether a custom build is the right fit.',
  },
]

export const energyMainPageConfig: EnergySoftwareDevelopmentPageConfig = {
  hero: {
    breadcrumbLabel: 'Energy Software Development',
    badge: 'Energy Software Development',
    heading: 'Custom Energy Management Software Development in United States',
    description:
      "Syntecho is an energy software development company that builds custom platforms for energy management, monitoring, metering, grid data, trading, and analytics. Our custom energy software development work is structured around each organization's assets, workflows, integrations, data requirements, security constraints, and long-term ownership needs.",
    bullets: [
      'Energy management, monitoring, metering, trading, and analytics platforms',
      'Integrated with SCADA, AMI and meters, ERP systems, market services, and grid data',
      'Real-time data architecture designed around operational requirements',
    ],
    ctaLabel: 'Talk to Us About Your Build',
    ctaMicrocopy: 'Energy-domain engineers - Grid-security-aware - Free scoping consultation',
    trustStats,
  },
  trustLine:
    'Energy software is only useful if it stays reliable and real-time under load. So we build for data integrity and uptime first.',
  painPoints: {
    title: 'When Off-the-Shelf Energy Platforms Stop Fitting',
    description:
      "Standard platforms can support common monitoring, reporting, and management workflows. Problems emerge when asset models, telemetry volumes, tariff logic, integrations, or security requirements no longer match the product's assumptions. Teams then compensate with spreadsheets, manual reconciliation, and fragile workarounds.",
    items: mainPainPoints,
    footer:
      'Custom energy software addresses these gaps with a platform built around the operating model, connected to authoritative data sources, tested under representative loads, and designed for ongoing ownership.',
  },
  services: {
    title: 'Our Energy Technology Services',
    description:
      'Beyond energy software - the ERP, data, AI, cloud, mobile, and security services that help energy and utility organizations modernize operations.',
    items: mainServices(),
  },
  differentiators: {
    title: 'Why Energy Organizations Choose Syntecho',
    items: mainDifferentiators,
  },
  process: {
    title: 'How We Work',
    steps: mainProcess,
  },
  techStack: techStackBase,
  caseStudy: {
    title: 'Review Energy Platforms, Grid Data Systems, and Operations Delivery Work',
    description:
      'See how Syntecho supports utilities and energy teams with custom platforms for telemetry, analytics, market workflows, and operational reliability.',
    href: '/work',
    ctaLabel: 'View Case Studies',
  },
  faq: {
    title: 'Questions About Energy Software Development',
    items: energyMainFaqs,
  },
  finalCta: {
    title: 'Build Energy Software That Fits Your Operations.',
    description:
      "Tell us where existing platforms fall short. We'll scope your assets, workflows, integrations, data requirements, and security constraints, then build an energy platform designed for reliable operations and long-term ownership.",
    ctaLabel: 'Talk to Us About Your Build',
  },
}

const cityContent = {
  chicago: {
    description:
      "Syntecho provides energy software development in Chicago for utilities, energy companies, manufacturers, trading teams, and organizations managing industrial or distributed assets. Our custom energy software development in Chicago is structured around each organization's assets, plant or market workflows, integrations, data requirements, security constraints, and long-term ownership needs.",
    bullets: [
      'Energy management, plant monitoring, submetering, trading, and analytics platforms',
      'Integrated with SCADA, AMI and submeters, ERP platforms, PJM, MISO, and market data',
      'Real-time data architecture designed around operational requirements',
    ],
    painTitle: 'When Off-the-Shelf Energy Platforms Stop Fitting Chicago Operations',
    painDescription:
      "Standard platforms can support common monitoring, reporting, and management workflows. Problems emerge when industrial assets, interval-data volumes, tariff logic, demand-response programs, trading workflows, integrations, or security requirements no longer match the product's assumptions. Teams then compensate with spreadsheets, manual reconciliation, and fragile workarounds.",
    painItems: [
      { title: 'The platform does not fit your operating model.', description: 'Industrial load profiles, tariff structures, trading workflows, or approval processes may not align with the system, forcing teams to operate around the software.' },
      { title: 'Real-time data exceeds the original architecture.', description: 'Interval data from plants, submeters, and distributed assets can outgrow systems designed for monthly reporting, creating delayed views, missing intervals, or unreliable operational signals.' },
      { title: 'Systems maintain conflicting records.', description: 'SCADA, submeters, AMI, PJM and MISO market data, and ERP platforms may each hold a different version of the same operational information, leaving reconciliation to manual processes.' },
      { title: 'Market, security, and settlement requirements are added too late.', description: 'PJM and MISO data needs, demand-response reporting, segmentation, access controls, logging, auditability, and applicable NERC CIP or FERC requirements can become expensive to retrofit after the system is already in use.' },
    ],
    painFooter:
      'Custom energy software addresses these gaps with a platform built around the operating model, connected to authoritative plant, meter, and market data sources, tested under representative loads, and designed for ongoing ownership.',
    differentiators: [
      { title: 'Energy-Domain Engineers', description: 'Engineers who understand industrial assets, intervals, tariff logic, market data, demand response, and the software standards used across energy systems.' },
      { title: 'Real-Time Data Architecture', description: 'Time-series storage, streaming, processing, and monitoring are designed around the expected plant, meter, and asset count, reporting intervals, latency targets, market-data cycles, and retention requirements.' },
      { title: 'Integrated Industrial & Market Operations', description: 'SCADA, submeters, AMI and meters, PJM and MISO data, ERP platforms, and operational tools are connected through defined interfaces and validated data flows.' },
      { title: 'Security & Settlement Requirements', description: 'Segmentation, access controls, logging, auditability, applicable NERC CIP and FERC requirements, and relevant market and demand-response reporting needs are incorporated into the architecture and delivery process.' },
    ],
    process: [
      { number: '01', title: 'Discovery & Energy Scope', description: 'We map assets, industrial and market workflows, data sources, integrations, security requirements, reporting needs, and performance targets. Deliverable: a scope document with energy software requirements.' },
      { number: '02', title: 'Architecture & Data Model', description: 'We design the application architecture, time-series data model, integration approach, access model, and deployment strategy. Deliverable: technical architecture and data model.' },
      { number: '03', title: 'Build in Sprints', description: 'We build modules in short review cycles with operations, engineering, trading, plant, or compliance stakeholders involved throughout development. Deliverable: working modules at the end of each sprint.' },
      { number: '04', title: 'Integrate & Test', description: 'SCADA, submetering, AMI, ERP, PJM, MISO, and external data integrations are implemented and tested against representative data loads and operating scenarios. Deliverable: a connected, tested system.' },
      { number: '05', title: 'Launch & Support', description: 'We complete validation, cutover, launch, monitoring, and ongoing support. Deliverable: a live system with monitoring and an agreed SLA.' },
    ],
    techStack: chicagoTechStack,
    faq: [
      {
        question: "What's the difference between custom energy software, off-the-shelf energy platforms, and general software development?",
        answer:
          'Custom energy software is built around an organization\'s assets, industrial and market workflows, telemetry, tariff logic, integrations, and security requirements. Off-the-shelf energy platforms can support standard use cases, but they become restrictive when operating models, data volumes, or integration needs fall outside the product\'s assumptions. General software development covers a broader range of applications, while energy software requires domain knowledge in SCADA, interval data, submetering, market operations, demand response, and grid security.',
      },
      {
        question: 'When does custom energy software make sense?',
        answer:
          "It makes sense when the platform is shaping operations instead of supporting them. Typical triggers include industrial load profiles, tariff or trading models the system cannot represent, telemetry volumes it cannot process reliably, integrations that repeatedly fail, or security and settlement requirements added as workarounds. When an off-the-shelf platform still fits, we'll say so, because a custom build should solve a real operational problem rather than replace a working system.",
      },
      {
        question: 'What exactly do you build?',
        answer:
          'We build energy management systems, monitoring and control platforms, submetering and AMI data applications, trading and risk systems, forecasting tools, and operational analytics. Engagements can cover a complete platform or specific layers within an existing energy technology stack.',
      },
      {
        question: 'What can you integrate with, and which protocols do you support?',
        answer:
          'We integrate SCADA systems, submeters, AMI and meters, ERP platforms, PJM and MISO market-data services, and device or asset APIs. Supported protocols can include Modbus, BACnet, DNP3, OPC UA, IEC 61850, and MQTT, depending on the equipment and operating environment. Integration scope, data ownership, and validation requirements are defined during discovery.',
      },
      {
        question: 'How do you handle grid security, market rules, and settlement requirements?',
        answer:
          'We design around applicable NERC CIP and FERC requirements, including segmentation, access controls, logging, auditability, and secure data handling. For Chicago organizations operating across PJM and MISO, market, scheduling, settlement, and demand-response data requirements can also shape the architecture. Compliance depends on the complete operational environment, policies, and controls, so these frameworks are treated as engineering requirements rather than certifications or blanket guarantees.',
      },
      {
        question: 'Can you modernize a legacy energy system?',
        answer:
          'Yes. We migrate or rebuild legacy EMS, monitoring, reporting, industrial-energy applications, and data platforms while preserving historical data and maintaining live operations through the transition. The migration approach, cutover plan, fallback procedures, and validation requirements are defined during discovery.',
      },
      {
        question: 'Can the platform handle real-time data at scale?',
        answer:
          'We design time-series storage, streaming pipelines, processing, and monitoring around the expected number of plants, meters, assets, reporting intervals, latency requirements, market-data cycles, and retention periods. Capacity and performance targets are validated against representative data loads, including peak-demand operating scenarios, before launch.',
      },
      {
        question: 'How do we start?',
        answer:
          'Start with a free scoping consultation. We map your assets, industrial or market workflows, data sources, integrations, security requirements, and operating constraints, translate them into energy software requirements, and provide an estimate. For organizations evaluating an energy software development company in Chicago, the consultation helps determine whether a custom build is the right fit.',
      },
    ],
    finalTitle: 'Build Energy Software That Fits Your Chicago Operations.',
    finalDescription:
      "Tell us where existing platforms fall short. We'll scope your assets, industrial or market workflows, integrations, data requirements, and security constraints, then build an energy platform designed for reliable operations and long-term ownership.",
  },
  cleveland: {
    description:
      "Syntecho provides energy software development in Cleveland for utilities, energy companies, manufacturers, and organizations managing industrial or distributed assets. Our custom energy software development in Cleveland is structured around each organization's assets, industrial or utility workflows, integrations, data requirements, security constraints, and long-term ownership needs.",
    bullets: [
      'Energy management, plant monitoring, metering, trading, and analytics platforms',
      'Integrated with SCADA, AMI and meters, ERP platforms, PJM, and grid data',
      'Real-time data architecture designed around operational requirements',
    ],
    painTitle: 'When Off-the-Shelf Energy Platforms Stop Fitting Cleveland Operations',
    painDescription:
      "Standard platforms can support common monitoring, reporting, and management workflows. Problems emerge when industrial assets, interval-data volumes, tariff logic, demand-response programs, PJM workflows, integrations, or security requirements no longer match the product's assumptions. Teams then compensate with spreadsheets, manual reconciliation, and fragile workarounds.",
    painItems: [
      { title: 'The platform does not fit your operating model.', description: 'Asset portfolios, industrial load profiles, tariff structures, or approval processes may not align with the system, forcing teams to operate around the software.' },
      { title: 'Operational data arrives too late.', description: 'Interval data from plants, meters, and distributed assets can outgrow systems designed for monthly reporting, creating delayed views, missing intervals, or unreliable operational signals.' },
      { title: 'Systems maintain conflicting records.', description: 'SCADA, AMI, meters, PJM data, and ERP platforms may each hold a different version of the same operational information, leaving reconciliation to manual processes.' },
      { title: 'Market, security, and reporting requirements are added too late.', description: 'PJM capacity and settlement data, demand-response reporting, segmentation, access controls, logging, auditability, and applicable NERC CIP or FERC requirements can become expensive to retrofit after the system is already in use.' },
    ],
    painFooter:
      'Custom energy software addresses these gaps with a platform built around the operating model, connected to authoritative plant, meter, and market data sources, tested under representative loads, and designed for ongoing ownership.',
    differentiators: [
      { title: 'Energy-Domain Engineers', description: 'Engineers who understand industrial assets, intervals, tariff logic, PJM data, demand response, and the software standards used across energy systems.' },
      { title: 'Real-Time Data Architecture', description: 'Time-series storage, streaming, processing, and monitoring are designed around the expected plant, meter, and asset count, reporting intervals, latency targets, market-data cycles, and retention requirements.' },
      { title: 'Integrated Utility & Industrial Operations', description: 'SCADA, AMI and meters, PJM data, ERP platforms, and operational tools are connected through defined interfaces and validated data flows.' },
      { title: 'Security & Reporting Requirements', description: 'Segmentation, access controls, logging, auditability, applicable NERC CIP and FERC requirements, and relevant market and demand-response reporting needs are incorporated into the architecture and delivery process.' },
    ],
    process: [
      { number: '01', title: 'Discovery & Energy Scope', description: 'We map assets, industrial and utility workflows, data sources, integrations, security requirements, reporting needs, and performance targets. Deliverable: a scope document with energy software requirements.' },
      { number: '02', title: 'Architecture & Data Model', description: 'We design the application architecture, time-series data model, integration approach, access model, and deployment strategy. Deliverable: technical architecture and data model.' },
      { number: '03', title: 'Build in Sprints', description: 'We build modules in short review cycles with operations, engineering, utility, plant, or compliance stakeholders involved throughout development. Deliverable: working modules at the end of each sprint.' },
      { number: '04', title: 'Integrate & Test', description: 'SCADA, AMI, metering, ERP, PJM, and external data integrations are implemented and tested against representative data loads and operating scenarios. Deliverable: a connected, tested system.' },
      { number: '05', title: 'Launch & Support', description: 'We complete validation, cutover, launch, monitoring, and ongoing support. Deliverable: a live system with monitoring and an agreed SLA.' },
    ],
    techStack: techStackBase,
    faq: [
      {
        question: "What's the difference between custom energy software, off-the-shelf energy platforms, and general software development?",
        answer:
          "Custom energy software is built around an organization's assets, industrial and utility workflows, telemetry, tariff logic, integrations, and security requirements. Off-the-shelf energy platforms can support standard use cases, but they become restrictive when operating models, data volumes, or integration needs fall outside the product's assumptions. General software development covers a broader range of applications, while energy software requires domain knowledge in SCADA, interval data, metering, market operations, demand response, and grid security.",
      },
      {
        question: 'When does custom energy software make sense?',
        answer:
          "It makes sense when the platform is shaping operations instead of supporting them. Typical triggers include an asset mix or tariff model the system cannot represent, telemetry volumes it cannot process reliably, integrations that repeatedly fail, or security and reporting requirements added as workarounds. When an off-the-shelf platform still fits, we'll say so, because a custom build should solve a real operational problem rather than replace a working system.",
      },
      {
        question: 'What exactly do you build?',
        answer:
          'We build energy management systems, monitoring and control platforms, metering and AMI data applications, trading and risk systems, forecasting tools, and operational analytics. Engagements can cover a complete platform or specific layers within an existing energy technology stack.',
      },
      {
        question: 'What can you integrate with, and which protocols do you support?',
        answer:
          'We integrate SCADA systems, AMI and meters, ERP platforms, PJM and other market-data services, and device or asset APIs. Supported protocols can include Modbus, DNP3, OPC UA, IEC 61850, and MQTT, depending on the equipment and operating environment. Integration scope, data ownership, and validation requirements are defined during discovery.',
      },
      {
        question: 'How do you handle grid security, PJM data, and compliance requirements?',
        answer:
          'We design around applicable NERC CIP and FERC requirements, including segmentation, access controls, logging, auditability, and secure data handling. For Cleveland organizations operating in PJM, capacity, scheduling, settlement, and demand-response data requirements can also shape the architecture. Compliance depends on the complete operational environment, policies, and controls, so these frameworks are treated as engineering requirements rather than certifications or blanket guarantees.',
      },
      {
        question: 'Can you modernize a legacy energy system?',
        answer:
          'Yes. We migrate or rebuild legacy EMS, monitoring, reporting, industrial-energy applications, and data platforms while preserving historical data and maintaining live operations through the transition. The migration approach, cutover plan, fallback procedures, and validation requirements are defined during discovery.',
      },
      {
        question: 'Can the platform handle real-time data at scale?',
        answer:
          'We design time-series storage, streaming pipelines, processing, and monitoring around the expected number of plants, meters, assets, reporting intervals, latency requirements, market-data cycles, and retention periods. Capacity and performance targets are validated against representative data loads, including peak-demand and capacity-related operating scenarios, before launch.',
      },
      {
        question: 'How do we start?',
        answer:
          'Start with a free scoping consultation. We map your assets, industrial or utility workflows, data sources, integrations, security requirements, and operating constraints, translate them into energy software requirements, and provide an estimate. For organizations evaluating an energy software development company in Cleveland, the consultation helps determine whether a custom build is the right fit.',
      },
    ],
    finalTitle: 'Build Energy Software That Fits Your Cleveland Operations.',
    finalDescription:
      "Tell us where existing platforms fall short. We'll scope your assets, industrial or utility workflows, integrations, data requirements, and security constraints, then build an energy platform designed for reliable operations and long-term ownership.",
  },
  dallas: {
    description:
      "Syntecho provides energy software development in Dallas for retail energy providers, utilities, energy companies, DER developers, and organizations managing distributed assets. Our custom energy software development in Dallas is structured around each organization's customers, assets, retail or DER workflows, integrations, data requirements, security constraints, and long-term ownership needs.",
    bullets: [
      'Retail energy, billing, DER monitoring, metering, trading, and analytics platforms',
      'Integrated with SCADA, AMI and smart meters, billing and CRM, ERP, ERCOT, and market data',
      'Real-time data architecture designed around operational requirements',
    ],
    painTitle: 'When Off-the-Shelf Energy Platforms Stop Fitting Dallas Operations',
    painDescription:
      "Standard platforms can support common billing, monitoring, reporting, and market workflows. Problems emerge when customer volumes, DER portfolios, interval-data loads, pricing plans, enrollment processes, integrations, or security requirements no longer match the product's assumptions. Teams then compensate with spreadsheets, manual reconciliation, and fragile workarounds.",
    painItems: [
      { title: 'The platform does not fit your operating model.', description: 'Pricing plans, enrollment and switching workflows, billing rules, or DER portfolio structures may not align with the system, forcing teams to operate around the software.' },
      { title: 'Data volumes exceed the original architecture.', description: 'Interval data from customers, smart meters, and DER assets can outgrow systems sized for earlier volumes, creating delayed processing, missing intervals, or unreliable operational views.' },
      { title: 'Systems maintain conflicting records.', description: 'Billing, CRM, AMI, ERCOT data, DER platforms, and ERP systems may each hold a different version of the same customer or operational information, leaving reconciliation to manual processes.' },
      { title: 'Market, security, and reporting requirements are added too late.', description: 'ERCOT enrollment, switching, settlement, and reporting needs, together with segmentation, access controls, logging, auditability, and applicable NERC CIP or FERC requirements, can become expensive to retrofit after the system is already in use.' },
    ],
    painFooter:
      'Custom energy software addresses these gaps with a platform built around the operating model, connected to authoritative customer, meter, asset, and market data sources, tested under representative loads, and designed for ongoing ownership.',
    differentiators: [
      { title: 'Energy-Domain Engineers', description: 'Engineers who understand retail energy, DER operations, interval data, tariff logic, ERCOT workflows, smart metering, and the software standards used across energy systems.' },
      { title: 'Real-Time Data Architecture', description: 'Time-series storage, streaming, processing, and monitoring are designed around the expected customer, meter, and DER asset count, reporting intervals, latency targets, ERCOT data cycles, and retention requirements.' },
      { title: 'Integrated Retail & DER Operations', description: 'SCADA, AMI and smart meters, billing, CRM, ERP, ERCOT data, and DER platforms are connected through defined interfaces and validated data flows.' },
      { title: 'Security & Market Requirements', description: 'Segmentation, access controls, logging, auditability, applicable NERC CIP and FERC requirements, and relevant ERCOT retail, settlement, and reporting needs are incorporated into the architecture and delivery process.' },
    ],
    process: [
      { number: '01', title: 'Discovery & Energy Scope', description: 'We map customers, assets, retail or DER workflows, pricing and enrollment logic, data sources, integrations, security requirements, reporting needs, and performance targets. Deliverable: a scope document with energy software requirements.' },
      { number: '02', title: 'Architecture & Data Model', description: 'We design the application architecture, time-series and transactional data models, integration approach, access model, and deployment strategy. Deliverable: technical architecture and data model.' },
      { number: '03', title: 'Build in Sprints', description: 'We build modules in short review cycles with operations, billing, market, DER, engineering, or compliance stakeholders involved throughout development. Deliverable: working modules at the end of each sprint.' },
      { number: '04', title: 'Integrate & Test', description: 'SCADA, AMI, smart meter, billing, CRM, ERP, ERCOT, and external data integrations are implemented and tested against representative data loads and operating scenarios. Deliverable: a connected, tested system.' },
      { number: '05', title: 'Launch & Support', description: 'We complete validation, cutover, launch, monitoring, and ongoing support. Deliverable: a live system with monitoring and an agreed SLA.' },
    ],
    techStack: techStackBase,
    faq: [
      {
        question: "What's the difference between custom energy software, off-the-shelf energy platforms, and general software development?",
        answer:
          "Custom energy software is built around an organization's customers, assets, DER portfolio, market workflows, telemetry, tariff logic, integrations, and security requirements. Off-the-shelf energy platforms can support standard use cases, but they become restrictive when operating models, data volumes, or integration needs fall outside the product's assumptions. General software development covers a broader range of applications, while energy software requires domain knowledge in SCADA, interval data, smart metering, retail billing, ERCOT workflows, and grid security.",
      },
      {
        question: 'When does custom energy software make sense?',
        answer:
          "It makes sense when the platform is shaping operations instead of supporting them. Typical triggers include pricing plans, enrollment workflows, DER portfolios, or tariff models the system cannot represent, interval-data volumes it cannot process reliably, integrations that repeatedly fail, or market and security requirements added as workarounds. When an off-the-shelf platform still fits, we'll say so, because a custom build should solve a real operational problem rather than replace a working system.",
      },
      {
        question: 'What exactly do you build?',
        answer:
          'We build energy management systems, monitoring and control platforms, retail billing and enrollment applications, AMI and meter-data systems, DER fleet tools, trading and risk platforms, forecasting tools, and operational analytics. Engagements can cover a complete platform or specific layers within an existing energy technology stack.',
      },
      {
        question: 'What can you integrate with, and which protocols do you support?',
        answer:
          'We integrate SCADA systems, AMI and smart meters, billing and CRM platforms, ERP systems, ERCOT and other market-data services, and device or asset APIs. Supported protocols can include Modbus, DNP3, OPC UA, IEC 61850, and MQTT, depending on the equipment and operating environment. Integration scope, data ownership, and validation requirements are defined during discovery.',
      },
      {
        question: 'How do you handle grid security, ERCOT retail workflows, and compliance requirements?',
        answer:
          'We design around applicable NERC CIP and FERC requirements, including segmentation, access controls, logging, auditability, and secure data handling. For Dallas organizations operating in the ERCOT retail market, enrollment, switching, settlement, and reporting requirements can also shape the data model and integrations. Compliance depends on the complete operational environment, policies, and controls, so these frameworks are treated as engineering requirements rather than certifications or blanket guarantees.',
      },
      {
        question: 'Can you modernize a legacy energy system?',
        answer:
          'Yes. We migrate or rebuild legacy EMS, billing, enrollment, monitoring, reporting, DER management, and data platforms while preserving historical data and maintaining live operations through the transition. The migration approach, cutover plan, fallback procedures, and validation requirements are defined during discovery.',
      },
      {
        question: 'Can the platform handle real-time data at scale?',
        answer:
          'We design time-series storage, streaming pipelines, processing, and monitoring around the expected number of customers, meters, DER assets, reporting intervals, latency requirements, ERCOT data cycles, and retention periods. Capacity and performance targets are validated against representative data loads, including summer-peak operating scenarios, before launch.',
      },
      {
        question: 'How do we start?',
        answer:
          'Start with a free scoping consultation. We map your customers, assets, retail or DER workflows, data sources, integrations, security requirements, and operating constraints, translate them into energy software requirements, and provide an estimate. For organizations evaluating an energy software development company in Dallas, the consultation helps determine whether a custom build is the right fit.',
      },
    ],
    finalTitle: 'Build Energy Software That Fits Your Dallas Operations.',
    finalDescription:
      "Tell us where existing platforms fall short. We'll scope your customers, assets, retail or DER workflows, integrations, data requirements, and security constraints, then build an energy platform designed for reliable operations and long-term ownership.",
  },
  houston: {
    description:
      "Syntecho provides custom energy software development in Houston for companies managing field assets, real-time operational data, metering, market workflows, trading, and analytics. Each platform is structured around the organization's assets, field and desk workflows, integrations, data requirements, security constraints, and long-term ownership needs.",
    bullets: [
      'Energy management, field monitoring, metering, trading, and analytics platforms',
      'Integrated with SCADA, DCS, process historians, AMI and meters, ERP systems, ERCOT, and market data',
      'Real-time data architecture designed around operational requirements',
    ],
    painTitle: 'When Off-the-Shelf Energy Platforms Stop Fitting Houston Operations',
    painDescription:
      "Standard platforms can support common monitoring, reporting, and management workflows. Problems emerge when field assets, telemetry volumes, allocation logic, market data, integrations, or security requirements no longer match the product's assumptions. Teams then compensate with spreadsheets, manual reconciliation, and fragile workarounds between the field and the desk.",
    painItems: [
      { title: 'The platform does not fit your operating model.', description: 'Asset hierarchies, allocation rules, scheduling workflows, or approvals may not align with the system, forcing teams to operate around the software.' },
      { title: 'Field data arrives too late.', description: 'Readings from remote assets, SCADA, DCS, or historians can reach decision-makers after the operational window has passed, leaving teams to act on delayed exports or spreadsheets.' },
      { title: 'Systems maintain conflicting records.', description: 'SCADA, DCS, historians, meters, ERCOT and market data, and ERP platforms may each hold a different version of the same operational information, leaving reconciliation to manual processes.' },
      { title: 'Market, security, and compliance requirements are added too late.', description: 'ERCOT data needs, segmentation, access controls, logging, auditability, and applicable NERC CIP or FERC requirements become expensive to retrofit after the system is already in use.' },
    ],
    painFooter:
      'Custom energy software addresses these gaps with a platform built around the operating model, connected to authoritative field and market data sources, tested under representative loads, and designed for ongoing ownership.',
    differentiators: [
      { title: 'Energy-Domain Engineers', description: 'Engineers who understand field assets, intervals, allocation logic, market data, operational workflows, and the software standards used across energy systems.' },
      { title: 'Real-Time Data Architecture', description: 'Time-series storage, streaming, processing, and monitoring are designed around the expected asset count, reporting intervals, latency targets, market-data cycles, and retention requirements.' },
      { title: 'Integrated Field-to-Desk Operations', description: 'SCADA, DCS, process historians, meters, ERCOT and market data, ERP systems, and operational tools are connected through defined interfaces and validated data flows.' },
      { title: 'Security & Compliance Requirements', description: 'Segmentation, access controls, logging, auditability, and applicable NERC CIP and FERC requirements are incorporated into the architecture and delivery process.' },
    ],
    process: [
      { number: '01', title: 'Discovery & Energy Scope', description: 'We map assets, field and market workflows, data sources, integrations, security requirements, reporting needs, and performance targets. Deliverable: a scope document with energy software requirements.' },
      { number: '02', title: 'Architecture & Data Model', description: 'We design the application architecture, time-series data model, integration approach, access model, and deployment strategy. Deliverable: technical architecture and data model.' },
      { number: '03', title: 'Build in Sprints', description: 'We build modules in short review cycles with operations, engineering, market, or compliance stakeholders involved throughout development. Deliverable: working modules at the end of each sprint.' },
      { number: '04', title: 'Integrate & Test', description: 'SCADA, DCS, historian, metering, ERP, ERCOT, and external data integrations are implemented and tested against representative data loads and operating scenarios. Deliverable: a connected, tested system.' },
      { number: '05', title: 'Launch & Support', description: 'We complete validation, cutover, launch, monitoring, and ongoing support. Deliverable: a live system with monitoring and an agreed SLA.' },
    ],
    techStack: {
      title: 'Technologies and Platforms We Use',
      tabs: [
        { label: 'Backend', items: ['Node.js', 'Python', 'Java', 'Go'] },
        { label: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'operational dashboards'] },
        { label: 'Data / Time-Series', items: ['PostgreSQL', 'TimescaleDB', 'InfluxDB', 'Kafka'] },
        { label: 'Energy Protocols', items: ['Modbus', 'DNP3', 'OPC UA', 'IEC 61850', 'MQTT'] },
        { label: 'Integrations', items: ['SCADA', 'DCS', 'process historians', 'AMI and meters', 'ERP', 'ERCOT and market APIs'] },
        { label: 'Cloud / Security', items: ['AWS', 'Azure', 'GCP', 'encryption', 'role-based access', 'NERC CIP-aware architecture'] },
      ],
    },
    faq: [
      {
        question: "What's the difference between custom energy software, off-the-shelf energy platforms, and general software development?",
        answer:
          "Custom energy software is built around an organization's assets, field and market workflows, telemetry, allocation or tariff logic, integrations, and security requirements. Off-the-shelf energy platforms can support standard use cases, but they become restrictive when operating models, data volumes, or integration needs fall outside the product's assumptions. General software development covers a broader range of applications, while energy software requires domain knowledge in SCADA and DCS systems, process historians, interval data, metering, market operations, and grid security.",
      },
      {
        question: 'When does custom energy software make sense?',
        answer:
          "It makes sense when the platform is shaping operations instead of supporting them. Typical triggers include asset or allocation models the system cannot represent, field or market data it cannot process reliably, integrations that repeatedly fail, or security and compliance requirements added as workarounds. When an off-the-shelf platform still fits, we'll say so, because a custom build should solve a real operational problem rather than replace a working system.",
      },
      {
        question: 'What exactly do you build?',
        answer:
          'We build energy management systems, field monitoring and control platforms, SCADA- and historian-connected applications, metering and AMI data platforms, trading and risk systems, forecasting tools, and operational analytics. Engagements can cover a complete platform or specific layers within an existing energy technology stack.',
      },
      {
        question: 'What can you integrate with, and which protocols do you support?',
        answer:
          'We integrate SCADA and DCS systems, process historians, AMI and meters, ERP platforms, ERCOT and other market-data services, and device or asset APIs. Supported protocols can include Modbus, DNP3, OPC UA, IEC 61850, and MQTT, depending on the equipment and operating environment. Integration scope, data ownership, and validation requirements are defined during discovery.',
      },
      {
        question: 'How do you handle grid security, ERCOT, and compliance requirements?',
        answer:
          'We design around applicable NERC CIP and FERC requirements, including segmentation, access controls, logging, auditability, and secure data handling. For Houston organizations participating in ERCOT, market, scheduling, and settlement data requirements can also shape the architecture. Compliance depends on the complete operational environment, policies, and controls, so these frameworks are treated as engineering requirements rather than certifications or blanket guarantees.',
      },
      {
        question: 'Can you modernize a legacy energy system?',
        answer:
          'Yes. We migrate or rebuild legacy EMS, monitoring, reporting, historian-connected applications, and data platforms while preserving historical data and maintaining live operations through the transition. The migration approach, cutover plan, fallback procedures, and validation requirements are defined during discovery.',
      },
      {
        question: 'Can the platform handle real-time field and market data at scale?',
        answer:
          'We design time-series storage, streaming pipelines, processing, and monitoring around the expected number of assets, reporting intervals, latency requirements, market-data cycles, and retention periods. Capacity and performance targets are validated against representative data loads before launch.',
      },
      {
        question: 'How do we start?',
        answer:
          'Start with a free scoping consultation. We map your assets, field and market workflows, data sources, integrations, security requirements, and operating constraints, translate them into energy software requirements, and provide an estimate. For organizations evaluating an energy software development company in Houston, the consultation helps determine whether a custom build is the right fit.',
      },
    ],
    finalTitle: 'Build Energy Software That Fits Your Houston Operations.',
    finalDescription:
      "Tell us where existing platforms fall short. We'll scope your assets, field and market workflows, integrations, data requirements, and security constraints, then build an energy platform designed for reliable operations and long-term ownership.",
  },
  'new-york': {
    description:
      "Syntecho provides energy software development in New York for utilities, energy companies, trading teams, building operators, and organizations managing distributed assets. Our custom energy software development in New York is structured around each organization's assets, market or building workflows, integrations, data requirements, security constraints, and long-term ownership needs.",
    bullets: [
      'Energy management, building monitoring, metering, trading, and analytics platforms',
      'Integrated with SCADA, building management systems, AMI and meters, ERP platforms, NYISO, and market data',
      'Real-time data architecture designed around operational requirements',
    ],
    painTitle: 'When Off-the-Shelf Energy Platforms Stop Fitting New York Operations',
    painDescription:
      "Standard platforms can support common monitoring, reporting, and management workflows. Problems emerge when distributed assets, interval-data volumes, tariff logic, trading workflows, building portfolios, integrations, or security requirements no longer match the product's assumptions. Teams then compensate with spreadsheets, manual reconciliation, and fragile workarounds.",
    painItems: [
      { title: 'The platform does not fit your operating model.', description: 'Trading workflows, tariff structures, building portfolios, or approval processes may not align with the system, forcing teams to operate around the software.' },
      { title: 'Real-time data exceeds the original architecture.', description: 'Interval data from meters, buildings, and distributed assets can outgrow systems designed for monthly reporting, creating delayed views, missing intervals, or unreliable operational signals.' },
      { title: 'Systems maintain conflicting records.', description: 'Building management systems, SCADA, meters, NYISO and market data, and ERP platforms may each hold a different version of the same operational information, leaving reconciliation to manual processes.' },
      { title: 'Market, security, and reporting requirements are added too late.', description: 'NYISO data needs, segmentation, access controls, logging, auditability, applicable NERC CIP or FERC requirements, and Local Law 97 reporting can become expensive to retrofit after the system is already in use.' },
    ],
    painFooter:
      'Custom energy software addresses these gaps with a platform built around the operating model, connected to authoritative meter, building, and market data sources, tested under representative loads, and designed for ongoing ownership.',
    differentiators: [
      { title: 'Energy-Domain Engineers', description: 'Engineers who understand distributed assets, intervals, tariff logic, market data, building operations, and the software standards used across energy systems.' },
      { title: 'Real-Time Data Architecture', description: 'Time-series storage, streaming, processing, and monitoring are designed around the expected meter and asset count, reporting intervals, latency targets, market-data cycles, and retention requirements.' },
      { title: 'Integrated Trading & Building Operations', description: 'SCADA, building management systems, meters, NYISO and market data, ERP platforms, and operational tools are connected through defined interfaces and validated data flows.' },
      { title: 'Security & Reporting Requirements', description: 'Segmentation, access controls, logging, auditability, applicable NERC CIP and FERC requirements, and relevant building-emissions reporting needs are incorporated into the architecture and delivery process.' },
    ],
    process: [
      { number: '01', title: 'Discovery & Energy Scope', description: 'We map assets, trading or building workflows, data sources, integrations, security requirements, reporting needs, and performance targets. Deliverable: a scope document with energy software requirements.' },
      { number: '02', title: 'Architecture & Data Model', description: 'We design the application architecture, time-series data model, integration approach, access model, and deployment strategy. Deliverable: technical architecture and data model.' },
      { number: '03', title: 'Build in Sprints', description: 'We build modules in short review cycles with operations, engineering, trading, building-management, or compliance stakeholders involved throughout development. Deliverable: working modules at the end of each sprint.' },
      { number: '04', title: 'Integrate & Test', description: 'SCADA, building management, metering, ERP, NYISO, and external data integrations are implemented and tested against representative data loads and operating scenarios. Deliverable: a connected, tested system.' },
      { number: '05', title: 'Launch & Support', description: 'We complete validation, cutover, launch, monitoring, and ongoing support. Deliverable: a live system with monitoring and an agreed SLA.' },
    ],
    techStack: newYorkTechStack,
    faq: [
      {
        question: "What's the difference between custom energy software, off-the-shelf energy platforms, and general software development?",
        answer:
          "Custom energy software is built around an organization's assets, market and building workflows, telemetry, tariff logic, integrations, and security requirements. Off-the-shelf energy platforms can support standard use cases, but they become restrictive when operating models, data volumes, or integration needs fall outside the product's assumptions. General software development covers a broader range of applications, while energy software requires domain knowledge in SCADA, building management systems, interval data, metering, market operations, and grid security.",
      },
      {
        question: 'When does custom energy software make sense?',
        answer:
          "It makes sense when the platform is shaping operations instead of supporting them. Typical triggers include asset, tariff, trading, or building-portfolio models the system cannot represent, telemetry volumes it cannot process reliably, integrations that repeatedly fail, or security and reporting requirements added as workarounds. When an off-the-shelf platform still fits, we'll say so, because a custom build should solve a real operational problem rather than replace a working system.",
      },
      {
        question: 'What exactly do you build?',
        answer:
          'We build energy management systems, monitoring and control platforms, building-energy and metering applications, trading and risk systems, forecasting tools, and operational analytics. Engagements can cover a complete platform or specific layers within an existing energy technology stack.',
      },
      {
        question: 'What can you integrate with, and which protocols do you support?',
        answer:
          'We integrate SCADA systems, building management systems, AMI and meters, ERP platforms, NYISO and other market-data services, and device or asset APIs. Supported protocols can include Modbus, BACnet, DNP3, OPC UA, IEC 61850, and MQTT, depending on the equipment and operating environment. Integration scope, data ownership, and validation requirements are defined during discovery.',
      },
      {
        question: 'How do you handle grid security, market rules, and building-emissions reporting?',
        answer:
          'We design around applicable NERC CIP and FERC requirements, including segmentation, access controls, logging, auditability, and secure data handling. For New York organizations, NYISO market requirements and, where relevant, Local Law 97 reporting needs can also shape the data model and integrations. Compliance depends on the complete operational environment, policies, and controls, so these frameworks are treated as engineering requirements rather than certifications or blanket guarantees.',
      },
      {
        question: 'Can you modernize a legacy energy system?',
        answer:
          'Yes. We migrate or rebuild legacy EMS, monitoring, reporting, building-energy applications, and data platforms while preserving historical data and maintaining live operations through the transition. The migration approach, cutover plan, fallback procedures, and validation requirements are defined during discovery.',
      },
      {
        question: 'Can the platform handle real-time data at scale?',
        answer:
          'We design time-series storage, streaming pipelines, processing, and monitoring around the expected number of meters, buildings, assets, reporting intervals, latency requirements, market-data cycles, and retention periods. Capacity and performance targets are validated against representative data loads before launch.',
      },
      {
        question: 'How do we start?',
        answer:
          'Start with a free scoping consultation. We map your assets, trading or building workflows, data sources, integrations, security requirements, and operating constraints, translate them into energy software requirements, and provide an estimate. For organizations evaluating an energy software development company in New York, the consultation helps determine whether a custom build is the right fit.',
      },
    ],
    finalTitle: 'Build Energy Software That Fits Your New York Operations.',
    finalDescription:
      "Tell us where existing platforms fall short. We'll scope your assets, trading or building workflows, integrations, data requirements, and security constraints, then build an energy platform designed for reliable operations and long-term ownership.",
  },
}

function cityConfig(citySlug: string, cityName: string): EnergySoftwareDevelopmentPageConfig {
  const content = cityContent[citySlug as keyof typeof cityContent]

  return {
    hero: {
      breadcrumbLabel: `Energy Software Development - ${cityName}`,
      badge: `Energy Software Development - ${cityName}`,
      heading: `Custom Energy Management Software Development in ${cityName}`,
      description: content.description,
      bullets: content.bullets,
      ctaLabel: 'Talk to Us About Your Build',
      ctaMicrocopy: 'Energy-domain engineers - Grid-security-aware - Free scoping consultation',
      trustStats,
    },
    trustLine:
      'Energy software is only useful if it stays reliable and real-time under load. So we build for data integrity and uptime first.',
    painPoints: {
      title: content.painTitle,
      description: content.painDescription,
      items: content.painItems,
      footer: content.painFooter,
    },
    services: {
      title: `Our Energy Technology Services in ${cityName}`,
      description: `Beyond energy software - the ERP, data, AI, cloud, mobile, and security services that help ${cityName} energy and utility organizations modernize operations.`,
      items: cityServices(citySlug),
    },
    differentiators: {
      title: 'Why Energy Organizations Choose Syntecho',
      items: content.differentiators,
    },
    process: {
      title: 'How We Work',
      steps: content.process,
    },
    techStack: content.techStack,
    caseStudy: {
      title: `Review Energy Platforms, Grid Data Systems, and Operations Delivery Work for ${cityName}`,
      description:
        'See how Syntecho supports utilities and energy teams with custom platforms for telemetry, analytics, market workflows, and operational reliability.',
      href: '/work',
      ctaLabel: 'View Case Studies',
    },
    faq: {
      title: `Questions About Energy Software Development in ${cityName}`,
      items: content.faq,
    },
    finalCta: {
      title: content.finalTitle,
      description: content.finalDescription,
      ctaLabel: 'Talk to Us About Your Build',
    },
  }
}

export const energyCityPages: Record<string, EnergySoftwareDevelopmentPageConfig> = {
  chicago: cityConfig('chicago', 'Chicago'),
  cleveland: cityConfig('cleveland', 'Cleveland'),
  dallas: cityConfig('dallas', 'Dallas'),
  houston: cityConfig('houston', 'Houston'),
  'new-york': cityConfig('new-york', 'New York'),
}
