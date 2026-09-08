import {
  BarChart3,
  Briefcase,
  Building2,
  Cloud,
  Package,
  Shield,
} from 'lucide-react'
import type { ERPSoftwareDevelopmentPageConfig } from '@/components/erp-software-development/erp-software-development-page'

const guaranteeLine = 'Enterprise engineers · Integration-ready · Free scoping'

const commonTechStack = {
  title: 'Technologies and Platforms We Use for ERP Development',
  tabs: [
    { label: 'Backend', items: ['Node.js', 'Python', 'Java', '.NET', 'PostgreSQL'] },
    {
      label: 'Frontend / Mobile',
      items: ['React', 'Next.js', 'React Native', 'Swift/Kotlin', 'TypeScript'],
    },
    {
      label: 'ERP & System Integrations',
      items: ['SAP/Oracle/NetSuite/Dynamics-class connectors', 'REST/SOAP APIs', 'iPaaS', 'EDI'],
    },
    {
      label: 'Data & Migration',
      items: ['ETL/data migration', 'data warehousing', 'master data management', 'reconciliation'],
    },
    {
      label: 'Reporting / AI',
      items: ['BI dashboards', 'forecasting', 'analytics', 'AI/ML on operational data'],
    },
    {
      label: 'Cloud / Security',
      items: ['AWS/Azure/GCP', 'Kubernetes', 'CI/CD', 'encryption', 'audit logging', 'RBAC', 'SOC 2-aware practices'],
    },
  ],
}

const commonProcess = [
  {
    number: '01',
    title: 'Discovery & ERP Scope',
    description:
      'Processes, current systems, data, integrations, and applicable requirements audit. The engagement begins with a free scoping call. Deliverable: scope plus integration and migration map.',
  },
  {
    number: '02',
    title: 'Design & Data Model',
    description:
      'ERP data model, module design, and UX for each role. Deliverable: architecture plus prototype.',
  },
  {
    number: '03',
    title: 'Build in Sprints',
    description:
      'Agile delivery with working increments. Deliverable: usable releases each sprint.',
  },
  {
    number: '04',
    title: 'Integrate & Migrate',
    description:
      'Existing systems connected and data migrated, reconciled, and validated with representative data and real operating scenarios, with security testing included. Deliverable: tested integrations plus validated migration.',
  },
  {
    number: '05',
    title: 'Launch & Support',
    description:
      'Final validation, data preservation, documented cutover and fallback procedures, phased go-live, user onboarding, and ongoing ERP development. Deliverable: monitoring under the agreed SLA plus roadmap.',
  },
]

function cityServices(citySlug: string) {
  return [
    {
      title: 'Cloud Migration',
      description: 'Move ERP workloads, data, and integrations onto scalable cloud infrastructure.',
      href: `/cloud-migration/${citySlug}`,
      icon: Cloud,
    },
    {
      title: 'Data Analytics',
      description: 'Turn ERP and operational data into dashboards, reporting, and forecasting.',
      href: `/data-analytics/${citySlug}`,
      icon: BarChart3,
    },
    {
      title: 'Enterprise Software Development',
      description: 'Custom enterprise platforms that connect business units, approvals, and reporting.',
      href: `/enterprise-software-development/${citySlug}`,
      icon: Building2,
    },
    {
      title: 'IT Consulting',
      description: 'Architecture, modernization, and systems planning for business-critical software.',
      href: `/it-consulting/${citySlug}`,
      icon: Briefcase,
    },
    {
      title: 'IT Security Services',
      description: 'Protect business systems, data access, audit trails, and integration points.',
      href: `/it-security-services/${citySlug}`,
      icon: Shield,
    },
    {
      title: 'SaaS Development',
      description: 'Build portals, operational modules, and software products around ERP workflows.',
      href: `/saas-development/${citySlug}`,
      icon: Package,
    },
  ]
}

const trustStatBuilt = {
  value: '50+ ERP Systems & Modules Built',
  valueClassName: 'text-xl md:text-2xl',
}

const trustStatIntegrationsChicago = {
  value: 'Integrations — ERP · MES · WMS · Shop-Floor · Data Migration',
  valueClassName: 'text-base md:text-lg',
}

const trustStatIntegrationsGeneric = {
  value: 'Integrations — ERP · Legacy Systems · APIs · Data Migration',
  valueClassName: 'text-base md:text-lg',
}

const trustStatIntegrationsDallas = {
  value: 'Integrations — ERP · Multi-Entity Consolidation · APIs · Data Migration',
  valueClassName: 'text-base md:text-lg',
}

const trustStatIntegrationsHouston = {
  value: 'Integrations — ERP · Asset Mgmt · Field Service · Supply Chain · Data Migration',
  valueClassName: 'text-base md:text-lg',
}

const trustStatSecurity = {
  value: 'SOC 2-Aware — Access Control · Encryption · Audit Logs',
  valueClassName: 'text-base md:text-lg',
}

function buildCityPage(config: {
  citySlug: string
  cityName: string
  heading: string
  description: string
  bullets: string[]
  trustStats: ERPSoftwareDevelopmentPageConfig['hero']['trustStats']
  trustLine: string
  painDescription: string
  painItems: ERPSoftwareDevelopmentPageConfig['painPoints']['items']
  servicesDescription: string
  differentiators: ERPSoftwareDevelopmentPageConfig['differentiators']['items']
  faq: ERPSoftwareDevelopmentPageConfig['faq']['items']
  finalTitle: string
  finalDescription: string
}) {
  return {
    hero: {
      breadcrumbLabel: `ERP Software Development ${config.cityName}`,
      badge: `ERP Software Development in ${config.cityName}`,
      heading: config.heading,
      description: config.description,
      bullets: config.bullets,
      ctaLabel: 'Talk to Us About Your Platform',
      ctaMicrocopy: guaranteeLine,
      trustStats: config.trustStats,
    },
    trustLine: config.trustLine,
    painPoints: {
      title: 'When an Off-the-Shelf ERP Stops Fitting',
      description: config.painDescription,
      items: config.painItems,
      footer:
        'Custom ERP and integration remove the ceiling: the system is built around your processes and connected to what you already run, not the other way around.',
    },
    services: {
      title: `Our ERP Technology Services in ${config.cityName}`,
      description: config.servicesDescription,
      items: cityServices(config.citySlug),
    },
    differentiators: {
      title: `Why ${config.cityName} Teams Choose Syntecho for ERP Development`,
      items: config.differentiators,
    },
    process: {
      title: 'How We Work',
      steps: commonProcess,
    },
    techStack: commonTechStack,
    caseStudy: {
      title: `Review ERP Platform and Integration Work for ${config.cityName} Teams`,
      description:
        `See how Syntecho supports ${config.cityName} businesses with custom ERP platforms, integrations, data migration, and operational reporting.`,
      href: '/work',
      ctaLabel: 'View Case Studies',
    },
    faq: {
      title: 'Frequently Asked Questions',
      items: config.faq,
    },
    finalCta: {
      title: config.finalTitle,
      description: config.finalDescription,
      ctaLabel: 'Talk to Us About Your Platform',
    },
  } satisfies ERPSoftwareDevelopmentPageConfig
}

export const erpCityPages = {
  chicago: buildCityPage({
    citySlug: 'chicago',
    cityName: 'Chicago',
    heading: 'Business Software Solutions & Custom ERP Systems in Chicago',
    description:
      'Off-the-shelf ERP suites can support standard operating models, but they may not reflect how Chicago manufacturers and distributors manage production, inventory, and orders. Syntecho builds custom ERP software and integrations around your operation, from production and inventory to reporting, while connecting ERP, MES, WMS, and shop-floor systems.',
    bullets: [
      'Custom ERP modules for manufacturing, inventory, distribution, orders, and finance',
      'Integration with your ERP, MES, WMS, and shop-floor systems, plus data migration',
      'Built for Chicago operations: manufacturing, distribution, and logistics workflows',
    ],
    trustStats: [
      trustStatBuilt,
      {
        value: 'Custom-Fit — Your Shop Floor, Your Warehouse, Your Workflows',
        valueClassName: 'text-base md:text-lg',
      },
      trustStatIntegrationsChicago,
      trustStatSecurity,
    ],
    trustLine:
      'Chicago manufacturers and distributors often depend on specialized shop-floor, warehouse, and legacy systems that standard ERP suites may not support cleanly. We build and integrate software around those requirements.',
    painDescription:
      'Many manufacturers and distributors start with an off-the-shelf ERP suite. It works until shop-floor processes, warehouse operations, or integrations exceed what the standard platform is designed to support and workarounds begin to accumulate. Here is where that ceiling begins to cost you.',
    painItems: [
      {
        title: 'The suite may not match your operation.',
        description:
          'Production routing, warehouse flows, and order rules are reshaped to fit the software, while exceptions move into spreadsheets and manual steps.',
      },
      {
        title: 'Important work happens outside the ERP.',
        description:
          'Teams maintain parallel spreadsheets for unsupported processes, and the ERP may no longer serve as the system of record everyone trusts.',
      },
      {
        title: 'The ERP and shop-floor systems do not exchange data reliably.',
        description:
          'Information is re-entered across the ERP, MES, WMS, and production equipment, creating discrepancies in inventory and production reporting.',
      },
      {
        title: 'Deep customization can become expensive and fragile.',
        description:
          'Upgrades may disrupt the shop-floor and warehouse integrations the operation depends on.',
      },
    ],
    servicesDescription:
      'Beyond ERP software — the cloud, data, enterprise, consulting, and security services that help Chicago companies connect core operations.',
    differentiators: [
      {
        title: 'Enterprise Engineers',
        description:
          'Teams that already understand ERP data models, integrations, and migrations, so discovery begins with systems context rather than from scratch.',
      },
      {
        title: 'Integration-Ready',
        description:
          'SAP/Oracle/NetSuite/Dynamics-class systems, legacy databases, and APIs connected from the start.',
      },
      {
        title: 'Built for Operations',
        description:
          'Production, inventory, and warehouse workflows integrated with MES, WMS, and shop-floor systems for Chicago manufacturers and distributors.',
      },
      {
        title: 'Built for Your Processes',
        description:
          'Your workflows, your approvals, your data model; the ERP adapts to the business, not the reverse.',
      },
    ],
    faq: [
      {
        question: 'What does ERP software development include, and how is it different from buying an off-the-shelf ERP?',
        answer:
          'ERP software development means building, customizing, or integrating a system around your processes: your modules, data model, and workflows. An off-the-shelf ERP suite is a standardized product that you configure around your business. Our team builds custom ERP software, extends existing suites, and integrates ERP with MES, WMS, and shop-floor systems. When an off-the-shelf solution meets the requirements, we will recommend keeping it.',
      },
      {
        question: 'What ERP modules can you build?',
        answer:
          'Finance and accounting, inventory, supply chain, manufacturing and production, HR and payroll, CRM, and reporting or BI. Most projects combine several modules into one connected system, either standalone or on top of an existing suite.',
      },
      {
        question: 'Can you integrate with or extend our existing ERP (SAP/Oracle/NetSuite/Dynamics-class)?',
        answer:
          'Yes. We build integrations with SAP, Oracle, NetSuite, and Dynamics-class ERP platforms, connect them to MES, WMS, and shop-floor systems, add custom modules, and migrate data between systems. ERP licenses and the terms governing them remain your responsibility; we handle the development, integration, and migration work.',
      },
      {
        question: 'How do you handle data security and SOC 2?',
        answer:
          'We build on SOC 2-aware architecture with access control, encryption, and audit logging designed in from the start. Certification and final compliance remain your responsibility and that of your providers. We design the software to support your control environment.',
      },
      {
        question: 'Do you work with Chicago manufacturers and distributors on ERP projects?',
        answer:
          'Yes. We support ERP projects in manufacturing, distribution and wholesale, logistics and 3PL, industrial services, and food and beverage. We account for MES, WMS, and shop-floor integration requirements in the initial data model.',
      },
      {
        question: 'How long does an ERP project take?',
        answer:
          'The timeline depends on scope, the number of modules, and the depth of integration and migration. A first working release is usually delivered within a few months, followed by a phased rollout. You receive a milestone plan after scoping and before development begins.',
      },
      {
        question: 'Can you rebuild or replace a legacy ERP?',
        answer:
          'Yes. We rebuild and modernize legacy ERP systems and run phased replacements with data migration, keeping the existing system operational until the new one is validated so production and shipping never stop. The migration plan includes data preservation and documented cutover and fallback procedures.',
      },
      {
        question: 'How do we start?',
        answer:
          'Start with a free scoping call. We map your processes, current systems, integrations, and data, then send an estimate with a milestone plan before development begins.',
      },
    ],
    finalTitle: 'Build ERP Software Around How You Operate in Chicago',
    finalDescription:
      'Tell us what you want to build: custom modules, an integration layer, a migration, or a full ERP. We will scope it with engineers who understand enterprise systems.',
  }),
  'new-york': buildCityPage({
    citySlug: 'new-york',
    cityName: 'New York',
    heading: 'Business Software Solutions & Custom ERP Systems in New York',
    description:
      'Off-the-shelf ERP suites can support standard operating models, but they may not reflect how a New York business handles finance, inventory, and operations. Syntecho builds custom ERP software and integrations around your processes, from finance and inventory to reporting, while connecting with the systems you already use.',
    bullets: [
      'Custom ERP modules for finance, inventory, supply chain, manufacturing, and HR',
      'Integration with your existing systems (SAP/Oracle/NetSuite/Dynamics-class) and data migration',
      'Built for New York mid-market and enterprise requirements: legacy integration and security review ready',
    ],
    trustStats: [
      trustStatBuilt,
      {
        value: 'Custom-Fit — Your Processes, Your Data, Your Workflows',
        valueClassName: 'text-base md:text-lg',
      },
      {
        value: 'Integrations — SAP/Oracle/NetSuite/Dynamics-class · APIs · Data Migration',
        valueClassName: 'text-base md:text-lg',
      },
      trustStatSecurity,
    ],
    trustLine:
      'New York businesses often depend on specialized processes and legacy systems that standard ERP suites may not support cleanly. We build and integrate software around those requirements.',
    painDescription:
      'Many companies start with an off-the-shelf ERP suite. It works until processes, reporting, or integrations exceed what the standard platform is designed to support and workarounds begin to accumulate. Here is where that ceiling begins to cost you.',
    painItems: [
      {
        title: 'The suite may not match your processes.',
        description:
          'Workflows are reshaped to fit the software, while exceptions move into spreadsheets and manual steps.',
      },
      {
        title: 'Important work happens outside the ERP.',
        description:
          'Teams maintain parallel spreadsheets for unsupported processes, and the ERP may no longer serve as the system of record everyone trusts.',
      },
      {
        title: 'The ERP and other systems do not exchange data reliably.',
        description:
          'Information is re-entered across the suite, legacy systems, and other tools, creating discrepancies in reporting.',
      },
      {
        title: 'Deep customization can become expensive and fragile.',
        description:
          'Upgrades may disrupt custom changes, particularly when the system must meet New York audit and security expectations.',
      },
    ],
    servicesDescription:
      'Beyond ERP software — the cloud, data, enterprise, consulting, and security services that help New York companies connect core operations.',
    differentiators: [
      {
        title: 'Enterprise Engineers',
        description:
          'Teams that already understand ERP data models, integrations, and migrations, so discovery begins with systems context rather than from scratch.',
      },
      {
        title: 'Integration-Ready',
        description:
          'SAP/Oracle/NetSuite/Dynamics-class systems, legacy databases, and APIs connected from the start.',
      },
      {
        title: 'Enterprise-Grade',
        description:
          'Roles, audit trails, access control, and reporting designed for New York mid-market and enterprise review requirements.',
      },
      {
        title: 'Built for Your Processes',
        description:
          'Your workflows, your approvals, your data model; the ERP adapts to the business, not the reverse.',
      },
    ],
    faq: [
      {
        question: 'What does ERP software development include, and how is it different from buying an off-the-shelf ERP?',
        answer:
          'ERP software development means building, customizing, or integrating a system around your processes: your modules, data model, and workflows. An off-the-shelf ERP suite is a standardized product that you configure around your business. Our team builds custom ERP software, extends existing suites, and integrates the two, with experience in ERP data models and migrations. When an off-the-shelf solution meets the requirements, we will recommend keeping it.',
      },
      {
        question: 'What ERP modules can you build?',
        answer:
          'Finance and accounting, inventory, supply chain, manufacturing and production, HR and payroll, CRM, and reporting or BI. Most projects combine several modules into one connected system, either standalone or on top of an existing suite.',
      },
      {
        question: 'Can you integrate with or extend our existing ERP (SAP/Oracle/NetSuite/Dynamics-class)?',
        answer:
          'Yes. We build integrations with SAP, Oracle, NetSuite, and Dynamics-class ERP platforms, add custom modules, and migrate data between systems. ERP licenses and the terms governing them remain your responsibility; we handle the development, integration, and migration work.',
      },
      {
        question: 'How do you handle data security and SOC 2?',
        answer:
          'We build on SOC 2-aware architecture with access control, encryption, and audit logging designed in from the start. Certification and final compliance remain your responsibility and that of your providers. We design the software to support your control environment.',
      },
      {
        question: 'Do you work with New York companies on ERP projects?',
        answer:
          'Yes. We support ERP projects in finance and professional services, distribution and wholesale, manufacturing, retail and e-commerce, and logistics. We account for legacy integrations and the security and audit review requirements of New York mid-market and enterprise projects in the initial data model.',
      },
      {
        question: 'How long does an ERP project take?',
        answer:
          'The timeline depends on scope, the number of modules, and the depth of integration and migration. A first working release is usually delivered within a few months, followed by a phased rollout. You receive a milestone plan after scoping and before development begins.',
      },
      {
        question: 'Can you rebuild or replace a legacy ERP?',
        answer:
          'Yes. We rebuild and modernize legacy ERP systems and run phased replacements with data migration, keeping the existing system operational until the new one is validated so operations never stop. The migration plan includes data preservation and documented cutover and fallback procedures.',
      },
      {
        question: 'How do we start?',
        answer:
          'Start with a free scoping call. We map your processes, current systems, integrations, and data, then send an estimate with a milestone plan before development begins.',
      },
    ],
    finalTitle: 'Build ERP Software Around How You Operate in New York',
    finalDescription:
      'Tell us what you want to build: custom modules, an integration layer, a migration, or a full ERP. We will scope it with engineers who understand enterprise systems.',
  }),
  houston: buildCityPage({
    citySlug: 'houston',
    cityName: 'Houston',
    heading: 'Custom ERP Development in Houston',
    description:
      'Off-the-shelf ERP suites can support standard operating models, but they may not reflect how Houston energy and industrial operators manage assets, work orders, and field service. Syntecho builds custom ERP software and integrations around your operation, from asset and field workflows to supply chain and reporting, while connecting with the systems you already use.',
    bullets: [
      'Custom ERP modules for assets, work orders, field service, inventory, and supply chain',
      'Integration with your ERP, asset management, and field systems, plus clean data migration',
      'Built for Houston operations: energy, industrial, and field-service workflows',
    ],
    trustStats: [
      trustStatBuilt,
      {
        value: 'Custom-Fit — Your Assets, Your Field Ops, Your Workflows',
        valueClassName: 'text-base md:text-lg',
      },
      trustStatIntegrationsHouston,
      trustStatSecurity,
    ],
    trustLine:
      'Houston energy and industrial operations often depend on asset-heavy workflows, field work, and supply chains that standard ERP suites may not support cleanly. We build and integrate software around those requirements.',
    painDescription:
      'Many energy and industrial operators start with a packaged ERP suite. It works until assets, work orders, or field operations exceed what the standard platform is designed to support and workarounds begin to accumulate. Here is where that ceiling begins to cost you.',
    painItems: [
      {
        title: 'The suite may not support asset-heavy work.',
        description:
          'Equipment, maintenance, and work orders can be forced into a generic model, while field teams track the operational detail on paper or in spreadsheets.',
      },
      {
        title: 'Important work happens outside the ERP.',
        description:
          'Teams maintain parallel spreadsheets for unsupported processes, and the ERP may no longer serve as the system of record everyone trusts.',
      },
      {
        title: 'Office and field systems do not share data reliably.',
        description:
          'Information is re-entered across the ERP suite, asset systems, and field reports, creating discrepancies in inventory and asset counts.',
      },
      {
        title: 'Deep customization can become expensive and brittle.',
        description:
          'Vendor upgrades may disrupt the asset and supply-chain integrations the operation depends on.',
      },
    ],
    servicesDescription:
      'Beyond ERP software — the cloud, data, enterprise, consulting, and security services that help Houston companies connect core operations.',
    differentiators: [
      {
        title: 'Enterprise Engineers',
        description:
          'Teams that already understand ERP data models, integrations, and migrations, so discovery begins with systems context rather than from scratch.',
      },
      {
        title: 'Integration-Ready',
        description:
          'SAP, Oracle, NetSuite, and Dynamics-class systems, legacy databases, and APIs connected from the start.',
      },
      {
        title: 'Built for Field and Asset Operations',
        description:
          'Asset management, maintenance, work orders, and field workflows integrated with supply chain for Houston energy and industrial operators.',
      },
      {
        title: 'Built for Your Processes',
        description:
          'Your workflows, approvals, and data model; the ERP adapts to the business, not the reverse.',
      },
    ],
    faq: [
      {
        question: 'What does ERP software development include, and how is it different from buying an off-the-shelf ERP?',
        answer:
          'ERP software development means building, customizing, or integrating a system around your processes: your modules, data model, and workflows. An off-the-shelf ERP suite is a standardized product that you configure around your business. Our team builds custom ERP software, extends existing suites, and integrates ERP with asset management, field-service, and supply-chain systems. When an off-the-shelf solution meets the requirements, we will recommend keeping it.',
      },
      {
        question: 'What ERP modules can you build?',
        answer:
          'We build finance and accounting, inventory, supply chain, procurement, asset management, work orders, field service, HR and payroll, CRM, and reporting or BI. We deliver them as a full platform or as individual modules that plug into what you already run.',
      },
      {
        question: 'Can you integrate with or extend our existing ERP (SAP/Oracle/NetSuite/Dynamics-class)?',
        answer:
          'Yes. We build integrations with SAP, Oracle, NetSuite, and Dynamics-class ERP platforms, add custom modules, connect asset-management and field-service systems, and migrate data between systems. ERP licenses and the terms governing them remain your responsibility; we handle the development, integration, and migration work.',
      },
      {
        question: 'How do you handle data security and SOC 2?',
        answer:
          'We build on SOC 2-aware architecture with access control, encryption, and audit logging designed in from the start. Certification and final compliance remain your responsibility and that of your providers. We design the software to support your control environment.',
      },
      {
        question: 'Do you work with Houston energy and industrial companies on ERP projects?',
        answer:
          'Yes. We support asset-intensive and field-heavy ERP projects for energy services, industrial and EPC companies, chemical and petrochemical operations, equipment and field-service teams, and distribution businesses. We build ERP around assets, work orders, and supply chain, then integrate it with the systems those operations already depend on.',
      },
      {
        question: 'How long does an ERP project take?',
        answer:
          'The timeline depends on scope, the number of modules, and the depth of integration and migration. Most projects run in phases, with early modules going live while later ones are still in development, so value is delivered before the full platform is complete. You receive an estimate with a milestone plan after scoping.',
      },
      {
        question: 'Can you rebuild or replace a legacy ERP?',
        answer:
          'Yes. We handle rebuilds, modernization, and phased replacement, with data migrated, reconciled, and validated as we go. Phased cutover keeps the existing system operational while it is retired module by module. The migration plan includes data preservation and documented cutover and fallback procedures.',
      },
      {
        question: 'How do we start?',
        answer:
          'Start with a free scoping call. We map your processes, current systems, integrations, and data, then send an estimate with a milestone plan before development begins.',
      },
    ],
    finalTitle: 'Build Custom ERP Around How You Operate in Houston',
    finalDescription:
      'Tell us what you want to build: custom modules, an integration layer, a data migration, or a full ERP. We will scope it with engineers who understand enterprise systems.',
  }),
  cleveland: {
    hero: {
      breadcrumbLabel: 'ERP Software Development Cleveland',
      badge: 'ERP Software Development in Cleveland',
      heading: 'Business Software Solutions & Custom ERP Systems in Cleveland',
      description:
        'Off-the-shelf ERP suites can support standard operating models, but they can also leave Cleveland teams managing gaps through spreadsheets, extra subscriptions, and manual work. Syntecho builds custom ERP software around lean operations: modules and integrations that reduce manual work and fit how the business actually runs, from finance and inventory to reporting.',
      bullets: [
        'Custom ERP modules for finance, inventory, orders, and operations',
        'Integration with your existing systems that reduces the spreadsheet layer around them',
        'Scoped around payback: we start with the workflows that consume the most staff time',
      ],
      ctaLabel: 'Talk to Us About Your Platform',
      ctaMicrocopy: guaranteeLine,
      trustStats: [
        trustStatBuilt,
        {
          value: 'Custom-Fit — Your Processes, Your Data, Your Workflows',
          valueClassName: 'text-base md:text-lg',
        },
        trustStatIntegrationsGeneric,
        trustStatSecurity,
      ],
    },
    trustLine:
      'Cleveland teams often operate lean, so every system has to provide clear operational value. We build ERP software that reduces manual work instead of adding another subscription to manage.',
    painPoints: {
      title: 'When an Off-the-Shelf ERP Stops Fitting',
      description:
        'Many companies start with an off-the-shelf ERP suite. It works until workarounds, spreadsheets, and extra subscriptions accumulate, and a lean team spends too much time keeping them in sync. Here is where those limitations begin to cost you.',
      items: [
        {
          title: 'You pay for the suite and the gaps around it.',
          description:
            'ERP licenses may be joined by extra subscriptions for unsupported workflows, while staff fill in the rest manually.',
        },
        {
          title: 'Important work happens outside the ERP.',
          description:
            'Teams maintain parallel spreadsheets for unsupported processes, and the ERP may no longer serve as the system of record everyone trusts.',
        },
        {
          title: 'The ERP and spreadsheet layer do not share data reliably.',
          description:
            'Information is re-entered between systems, creating reporting discrepancies and adding hours to reconciliation.',
        },
        {
          title: 'Maintenance consumes team time.',
          description:
            'A lean staff can spend too much time keeping the suite, workarounds, and integrations running instead of improving operations.',
        },
      ],
      footer:
        'Custom ERP and integration remove the ceiling: the system is built around your processes and connected to what you already run, not the other way around.',
    },
    services: {
      title: 'Our ERP Technology Services in Cleveland',
      description:
        'Beyond ERP software — the cloud, data, enterprise, consulting, and security services that help Cleveland companies connect core operations.',
      items: [
        {
          title: 'Cloud Migration',
          description:
            'Modern cloud infrastructure for ERP platforms, integrations, data systems, and business operations.',
          href: '/cloud-migration/cleveland',
          icon: Cloud,
        },
        {
          title: 'Data Analytics',
          description:
            'Finance, operations, inventory, workflow, and business performance reporting.',
          href: '/data-analytics/cleveland',
          icon: BarChart3,
        },
        {
          title: 'Enterprise Software Development',
          description:
            'Large-scale systems and integrations that connect ERP with business operations.',
          href: '/enterprise-software-development/cleveland',
          icon: Building2,
        },
        {
          title: 'IT Consulting',
          description:
            'ERP architecture, roadmap planning, integration strategy, and delivery advisory.',
          href: '/it-consulting/cleveland',
          icon: Briefcase,
        },
        {
          title: 'IT Security Services',
          description:
            'Protect ERP data, access controls, workflows, integrations, and compliance-sensitive systems.',
          href: '/it-security-services/cleveland',
          icon: Shield,
        },
        {
          title: 'SaaS & Product Engineering',
          description:
            'Multi-tenant platforms and product systems connected to ERP workflows.',
          href: '/saas-development/cleveland',
          icon: Package,
        },
      ],
    },
    differentiators: {
      title: 'Why Build Custom With Syntecho',
      items: [
        {
          title: 'Enterprise Engineers',
          description:
            'Teams that already understand ERP data models, integrations, and migrations, so discovery begins with systems context rather than from scratch.',
        },
        {
          title: 'Integration-Ready',
          description:
            'SAP, Oracle, NetSuite, and Dynamics-class systems, legacy databases, and APIs connected from the start.',
        },
        {
          title: 'Scoped Around Payback',
          description:
            'Discovery ranks workflows by the staff time they consume, so development begins where custom ERP can deliver operational value first.',
        },
        {
          title: 'Built for Your Processes',
          description:
            'Your workflows, approvals, and data model; the ERP adapts to the business, not the reverse.',
        },
      ],
    },
    process: {
      title: 'How We Build It',
      steps: [
        {
          number: '01',
          title: 'Discovery & Process Scope',
          description:
            'processes, current systems, data, integrations, and applicable requirements audit. The engagement begins with a free scoping call. Deliverable: scope plus integration and migration map.',
        },
        {
          number: '02',
          title: 'Design & Data Model',
          description:
            'ERP data model, module design, and role-based UX. Deliverable: architecture plus working prototype.',
        },
        {
          number: '03',
          title: 'Build in Sprints',
          description:
            'agile delivery with working increments you can review each sprint. Deliverable: usable releases each sprint.',
        },
        {
          number: '04',
          title: 'Integrate & Migrate',
          description:
            'existing systems connected and data migrated, reconciled, and validated with representative data and real operating scenarios, with security testing included. Deliverable: tested integrations plus validated migration.',
        },
        {
          number: '05',
          title: 'Launch & Support',
          description:
            'final validation, data preservation, documented cutover and fallback procedures, phased go-live, user onboarding, and ongoing ERP development. Deliverable: monitoring under the agreed SLA plus roadmap.',
        },
      ],
    },
    techStack: commonTechStack,
    caseStudy: {
      title: 'Review ERP Platform and Integration Work for Cleveland Teams',
      description:
        'See how Syntecho supports Cleveland businesses with custom ERP platforms, integrations, data migration, and operational reporting.',
      href: '/work',
      ctaLabel: 'View Case Studies',
    },
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        {
          question: 'What does ERP software development include, and how is it different from buying an off-the-shelf ERP?',
          answer:
            'ERP software development means building, customizing, or integrating a system around your processes: your modules, data model, and workflows. An off-the-shelf ERP suite is a standardized product that you configure around your business. Our team builds custom ERP software, extends existing suites, and integrates ERP with legacy systems, APIs, and data workflows. When an off-the-shelf solution meets the requirements, we will recommend keeping it.',
        },
        {
          question: 'What ERP modules can you build?',
          answer:
            'We build finance and accounting, inventory, supply chain, manufacturing, operations and automation, HR and payroll, CRM, and reporting or BI. We deliver them as a full platform or as individual modules that plug into what you already run.',
        },
        {
          question: 'Can you integrate with or extend our existing ERP (SAP/Oracle/NetSuite/Dynamics-class)?',
          answer:
            'Yes. We build integrations with SAP, Oracle, NetSuite, and Dynamics-class ERP platforms, add custom modules, connect legacy systems and APIs, and migrate data between systems. ERP licenses and the terms governing them remain your responsibility; we handle the development, integration, and migration work.',
        },
        {
          question: 'How do you handle data security and SOC 2?',
          answer:
            'We build on SOC 2-aware architecture with access control, encryption, and audit logging designed in from the start. Certification and final compliance remain your responsibility and that of your providers. We design the software to support your control environment.',
        },
        {
          question: 'How do we know a custom ERP will pay off?',
          answer:
            'We evaluate the business case using your operating data rather than promised percentages. Discovery reviews staff time, license fees, and subscriptions in your current setup, then ranks workflows by the amount of manual work they create. Development begins where the clearest operational value appears first.',
        },
        {
          question: 'How long does an ERP project take?',
          answer:
            'The timeline depends on scope, the number of modules, and the depth of integration and migration. Most projects run in phases, with early modules going live while later ones are still in development, so value is delivered before the full platform is complete. You receive a plan and estimate after scoping.',
        },
        {
          question: 'Can you rebuild or replace a legacy ERP?',
          answer:
            'Yes. We handle rebuilds, modernization, and phased replacement, with data migrated, reconciled, and validated as we go. Phased cutover keeps the existing system operational while it is retired module by module. The migration plan includes data preservation and documented cutover and fallback procedures.',
        },
        {
          question: 'How do we start?',
          answer:
            'Start with a free scoping call. We map your processes, current systems, integrations, and data, then send an estimate with a milestone plan before development begins.',
        },
      ],
    },
    finalCta: {
      title: 'Build Custom ERP Around Operational Value in Cleveland',
      description:
        'Tell us what you want to build and what it should replace: custom modules, an integration layer, a data migration, or a full ERP. We will scope it around the areas with the clearest operational value.',
      ctaLabel: 'Talk to Us About Your Platform',
    },
  } satisfies ERPSoftwareDevelopmentPageConfig,
  dallas: buildCityPage({
    citySlug: 'dallas',
    cityName: 'Dallas',
    heading: 'ERP Software Development in Dallas',
    description:
      'Off-the-shelf ERP suites can support standard operating models, but they may not reflect how growing Dallas companies manage locations, entities, markets, and consolidated reporting. Syntecho builds custom ERP software designed for expansion, with multi-entity operations, shared data, and consolidated reporting that can support the business as new sites are added.',
    bullets: [
      'Custom ERP modules for finance, inventory, orders, and multi-entity operations',
      'Multi-location and multi-entity by design, with consolidated reporting across the group',
      'Built to expand: new locations, markets, and entities on one platform and data model',
    ],
    trustStats: [
      trustStatBuilt,
      {
        value: 'Multi-Entity — Your Locations, Your Entities, One System',
        valueClassName: 'text-base md:text-lg',
      },
      trustStatIntegrationsDallas,
      trustStatSecurity,
    ],
    trustLine:
      'Dallas companies often add locations and entities faster than standard ERP setups can support cleanly. We build ERP software around that expansion.',
    painDescription:
      'Many companies start with an off-the-shelf ERP configured for one location and one entity. It works until the second site, the next market, or an added entity; then workarounds and consolidation gaps begin to appear. Here is where those limitations begin to cost you.',
    painItems: [
      {
        title: 'Each location may end up running its own system.',
        description:
          'Separate ERP instances or site-specific tools make it harder to share data and consolidate reporting across the group.',
      },
      {
        title: 'Important work happens outside the ERP.',
        description:
          'Teams maintain parallel spreadsheets for unsupported processes, and the ERP may no longer serve as the system of record everyone trusts.',
      },
      {
        title: 'Consolidation becomes a monthly scramble.',
        description:
          'Reporting across locations and entities is stitched together manually, so group numbers can lag.',
      },
      {
        title: 'New entities may not fit the original model.',
        description:
          'Adding a legal entity, a currency, or a market can require additional structure that a standardized ERP setup was not designed to support.',
      },
    ],
    servicesDescription:
      'Beyond ERP software — the cloud, data, enterprise, consulting, and security services that help Dallas companies connect core operations.',
    differentiators: [
      {
        title: 'Enterprise Engineers',
        description:
          'Teams that already understand ERP data models, integrations, and migrations, so discovery begins with systems context rather than from scratch.',
      },
      {
        title: 'Integration-Ready',
        description:
          'SAP, Oracle, NetSuite, and Dynamics-class systems, legacy databases, and APIs connected from the start.',
      },
      {
        title: 'Built for Expansion',
        description:
          'Locations, entities, currencies, and markets are modeled into the architecture, so the next site is a configuration change, not a rebuild.',
      },
      {
        title: 'Built for Your Processes',
        description:
          'Your workflows, approvals, and data model; the ERP adapts to the business, not the reverse.',
      },
    ],
    faq: [
      {
        question: 'What does ERP software development include, and how is it different from buying an off-the-shelf ERP?',
        answer:
          'ERP software development means building, customizing, or integrating a system around your processes: your modules, data model, and workflows. An off-the-shelf ERP suite is a standardized product that you configure around your business. Our team builds custom ERP software, extends existing suites, and integrates ERP with multi-entity workflows, consolidated reporting, legacy systems, and data operations. When an off-the-shelf solution meets the requirements, we will recommend keeping it.',
      },
      {
        question: 'What ERP modules can you build?',
        answer:
          'We build finance and accounting, inventory, supply chain, manufacturing, multi-entity and consolidation workflows, HR and payroll, CRM, and reporting or BI. We deliver them as a full platform or as individual modules that plug into what you already run.',
      },
      {
        question: 'Can you integrate with or extend our existing ERP (SAP/Oracle/NetSuite/Dynamics-class)?',
        answer:
          'Yes. We build integrations with SAP, Oracle, NetSuite, and Dynamics-class ERP platforms, add custom modules, connect legacy systems and APIs, and migrate data between systems. ERP licenses and the terms governing them remain your responsibility; we handle the development, integration, and migration work.',
      },
      {
        question: 'How do you handle data security and SOC 2?',
        answer:
          'We build on SOC 2-aware architecture with access control, encryption, and audit logging designed in from the start. Certification and final compliance remain your responsibility and that of your providers. We design the software to support your control environment.',
      },
      {
        question: 'Can the ERP support multiple locations, entities, and currencies?',
        answer:
          'Yes. Multi-entity operations, inter-company transactions, multi-currency structures, and consolidated reporting are built into the data model. Because expansion is designed in from the start, adding a location or entity is usually a configuration change rather than a rebuild.',
      },
      {
        question: 'How long does an ERP project take?',
        answer:
          'The timeline depends on scope, the number of modules, and the depth of integration and migration. Most projects run in phases, with early modules going live while later ones are still in development, so value is delivered before the full platform is complete. You receive a plan and estimate after scoping.',
      },
      {
        question: 'Can you rebuild or replace a legacy ERP?',
        answer:
          'Yes. We handle rebuilds, modernization, and phased replacement, with data migrated, reconciled, and validated as we go. Phased cutover keeps the existing system operational while it is retired module by module. The migration plan includes data preservation and documented cutover and fallback procedures.',
      },
      {
        question: 'How do we start?',
        answer:
          'Start with a free scoping call. We map your processes, current systems, integrations, and data, then send an estimate with a milestone plan before development begins.',
      },
    ],
    finalTitle: 'Build ERP Software for Your Next Location in Dallas',
    finalDescription:
      'Tell us what you want to build and where you plan to expand: custom modules, an integration layer, a data migration, or a full ERP. We will scope it to support your next location and entity, not just the current one.',
  }),
} satisfies Record<string, ERPSoftwareDevelopmentPageConfig>
