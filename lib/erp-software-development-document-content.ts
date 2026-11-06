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

function buildNextCityPage(config: {
  citySlug: string
  cityName: string
  heroDescription: string
  heroBullets: string[]
  trustSummary: string
  trustLine: string
  painDescription: string
  painItems: ERPSoftwareDevelopmentPageConfig['painPoints']['items']
  differentiators: ERPSoftwareDevelopmentPageConfig['differentiators']['items']
  faq: ERPSoftwareDevelopmentPageConfig['faq']['items']
  finalTitle: string
  finalDescription: string
}) {
  return {
    hero: {
      breadcrumbLabel: `ERP Software Development ${config.cityName}`,
      badge: `ERP Software · ${config.cityName}`,
      heading: `ERP Implementation & Software Development in ${config.cityName}`,
      description: config.heroDescription,
      bullets: config.heroBullets,
      ctaLabel: 'Talk to Us About Your ERP Project',
      ctaMicrocopy: 'ERP software',
      trustStats: [
        { value: '50+ Projects Delivered', valueClassName: 'text-lg md:text-xl' },
        { value: 'Process-First · ERP Configured to How You Operate', valueClassName: 'text-base md:text-lg' },
        { value: 'Full-Cycle · Implement · Customize · Integrate · Support', valueClassName: 'text-base md:text-lg' },
        { value: 'Vendor-Agnostic · SAP · Oracle · Dynamics · NetSuite · Odoo', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary: config.trustSummary,
    },
    trustLine: config.trustLine,
    painPoints: {
      title: 'Where ERP Rollouts Go Wrong',
      description: config.painDescription,
      items: config.painItems,
      footer:
        'A rollout that works starts with your process, so custom modules and integrations are planned from the start rather than patched on later.',
    },
    services: {
      title: `ERP & Business Systems Services in ${config.cityName}`,
      description:
        `Beyond custom ERP development — the enterprise, Odoo, NetSuite, integration, data, and cloud services that help ${config.cityName} businesses connect and modernize core operations.`,
      items: [
        {
          title: 'Enterprise Software Development',
          description: 'Build large-scale business systems that connect departments, workflows, applications, and operational data.',
          href: `/enterprise-software-development/${config.citySlug}`,
          icon: Building2,
        },
        {
          title: 'Odoo Development',
          description: 'Create and customize Odoo modules, workflows, dashboards, and business management solutions.',
          href: `/odoo-development/${config.citySlug}`,
          icon: Package,
        },
        {
          title: 'NetSuite Development',
          description: 'Develop and customize NetSuite solutions for finance, inventory, operations, reporting, and automation.',
          href: `/netsuite-development/${config.citySlug}`,
          icon: Briefcase,
        },
        {
          title: 'Odoo Integration',
          description: 'Connect Odoo with ecommerce platforms, CRM systems, accounting tools, and other business applications.',
          href: `/odoo-integration/${config.citySlug}`,
          icon: Shield,
        },
        {
          title: 'Data Analytics',
          description: 'Transform ERP and operational data into dashboards, reports, forecasts, and actionable business insights.',
          href: `/data-analytics/${config.citySlug}`,
          icon: BarChart3,
        },
        {
          title: 'Cloud Migration',
          description: 'Move ERP applications, integrations, and business data to secure, scalable cloud infrastructure.',
          href: `/cloud-migration/${config.citySlug}`,
          icon: Cloud,
        },
      ],
    },
    differentiators: {
      title:
        config.citySlug === 'orlando'
          ? 'Why Work With Syntecho on ERP'
          : config.citySlug === 'tampa'
            ? 'What Makes Our ERP Work Different'
            : config.citySlug === 'raleigh'
              ? 'Why Syntecho for ERP'
              : config.citySlug === 'nashville'
                ? 'How Syntecho Approaches ERP'
                : 'Why Companies Choose Syntecho for ERP',
      items: config.differentiators,
    },
    process: {
      title: 'How We Work',
      steps: [
        {
          number: '01',
          title: 'Discovery & Process Mapping',
          description:
            config.citySlug === 'orlando'
              ? 'We walk through your processes and current systems with the people who run them. Deliverable: scope and a fit-gap analysis.'
              : config.citySlug === 'tampa'
                ? 'We document current processes and systems with the people who use them. Deliverable: scope and a fit-gap analysis.'
                : config.citySlug === 'raleigh'
                  ? 'Sessions with the people who run each process, plus a review of current systems. Deliverable: scope and a fit-gap analysis.'
                  : config.citySlug === 'nashville'
                    ? 'Working sessions with process owners and a review of your current systems. Deliverable: scope and a fit-gap analysis.'
                    : 'Interviews with process owners and a review of current systems and entities. Deliverable: scope and a fit-gap analysis.',
        },
        {
          number: '02',
          title: 'Configure & Design',
          description:
            config.citySlug === 'raleigh'
              ? 'Configuration decisions, plus designs for custom modules and integrations. Deliverable: approved configuration and design.'
              : 'Configuration choices, plus designs for any custom modules and integrations. Deliverable: approved configuration and design.',
        },
        {
          number: '03',
          title: 'Build & Customize',
          description:
            config.citySlug === 'orlando'
              ? 'Custom modules and configuration are built in sprints and demonstrated as they become ready. Deliverable: working increments.'
              : config.citySlug === 'tampa'
                ? 'We build modules and configuration in sprints, with demos as each piece is ready. Deliverable: working increments.'
                : config.citySlug === 'raleigh'
                  ? 'We build configuration and modules in sprints and demonstrate each one when ready. Deliverable: working increments.'
                  : config.citySlug === 'nashville'
                    ? 'We build configuration and modules in sprints and show them in demos. Deliverable: working increments.'
                    : 'We build configuration and modules in sprints and demonstrate each part when it is ready. Deliverable: working increments.',
        },
        {
          number: '04',
          title: 'Integrate & Migrate',
          description:
            config.citySlug === 'orlando'
              ? 'We connect systems and migrate data, then test everything end to end with your users. Deliverable: an integrated, tested ERP.'
              : config.citySlug === 'tampa'
                ? 'We connect systems and migrate data, then test everything end to end with your users. Deliverable: an integrated, tested ERP.'
                : config.citySlug === 'raleigh'
                  ? 'We enable integrations and migrate data, followed by end-to-end testing with your users. Deliverable: an integrated, tested ERP.'
                  : config.citySlug === 'nashville'
                    ? 'We complete integrations and migrate data, then test everything end to end with your users. Deliverable: an integrated, tested ERP.'
                    : 'We connect integrations and migrate historical data, then test everything end to end with your users. Deliverable: an integrated, tested ERP.',
        },
        {
          number: '05',
          title: 'Go-Live & Support',
          description:
            config.citySlug === 'tampa'
              ? 'Cutover with hands-on support, followed by improvements based on a shared roadmap. Deliverable: a live ERP with ongoing support.'
              : config.citySlug === 'raleigh'
                ? 'Cutover with hands-on support, followed by improvements based on a shared roadmap. Deliverable: a live ERP with ongoing support.'
                : config.citySlug === 'nashville'
                  ? 'Cutover with hands-on support, followed by improvements based on a shared roadmap. Deliverable: a live ERP with ongoing support.'
                  : config.citySlug === 'west-palm-beach'
                    ? 'Cutover with hands-on support, followed by continued improvements based on a shared roadmap. Deliverable: a live ERP with ongoing support.'
                    : 'Cutover with hands-on support, followed by improvements based on a shared roadmap. Deliverable: a live ERP with ongoing support.',
        },
      ],
    },
    techStack: {
      title: 'Platforms and Technology',
      tabs: [
        { label: 'ERP Platforms', items: ['SAP', 'Oracle', 'Microsoft Dynamics', 'NetSuite', 'Odoo (vendor-agnostic)'] },
        { label: 'Custom / Extensions', items: ['Custom modules', 'APIs', 'scripting', 'Java/.NET/Python'] },
        { label: 'Integration', items: ['APIs', 'iPaaS', 'CRM and ecommerce connectors', 'ETL/ELT'] },
        { label: 'Data / Migration', items: ['Data migration and cleansing', 'SQL Server/Oracle', 'reporting'] },
        { label: 'Modules', items: ['Finance', 'inventory', 'supply chain', 'HR', 'manufacturing'] },
        { label: 'Cloud / Security', items: ['AWS/Azure/GCP', 'RBAC', 'PII handling', 'access controls', 'audit logging'] },
      ],
    },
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
      ctaLabel: 'Talk to Us About Your ERP Project',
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
  orlando: buildNextCityPage({
    citySlug: 'orlando',
    cityName: 'Orlando',
    heroDescription:
      'An ERP that works against your process ends up costing more than the system it replaced. Syntecho is an Orlando ERP software development company that configures and extends ERP systems around how your finance and operations teams actually work and connects them to the rest of your stack.',
    heroBullets: [
      'Implementation configured around your processes, not a vendor demo',
      'Custom ERP modules and integration with your other systems',
      'One team from fit-gap analysis through go-live and support',
    ],
    trustSummary:
      'We handle custom ERP software development in Orlando end to end, from configuration and custom modules to integration and data migration.',
    trustLine:
      'Most rollouts fail on fit, not features. As an Orlando ERP company, we adapt the system to your process instead of asking your team to adapt to the software.',
    painDescription:
      'An ERP rollout is a process project that happens to involve software. Picture a parts manufacturer serving customers in aerospace and other industries. The new ERP handles standard orders well, but serialized parts and job costing still live in spreadsheets because the vendor demo never covered them. Long after go-live, the old workarounds are still running alongside the new system.',
    painItems: [
      {
        title: 'ERP does not fit.',
        description:
          'The standard configuration does not match how you actually build and ship, so staff work around the system instead of in it.',
      },
      {
        title: 'No integration.',
        description:
          'The ERP does not connect to your CRM or ecommerce platform, so orders get re-keyed by hand.',
      },
      {
        title: 'No custom modules.',
        description:
          'A workflow the business depends on is not supported out of the box, and no one is responsible for building it safely.',
      },
      {
        title: 'Stalled rollout.',
        description:
          'Data migration slips and the go-live date keeps moving, with no one clearly accountable.',
      },
    ],
    differentiators: [
      {
        title: 'An ERP Software Development Company in Orlando',
        description:
          'One team handles fit-gap analysis, configuration, custom modules, and data migration, so decisions made early still hold at go-live.',
      },
      {
        title: 'Process-First',
        description:
          'We document how work really moves before touching configuration. The ERP adapts to your process where it matters, and the process changes only where that is the better choice.',
      },
      {
        title: 'Integration-Ready',
        description:
          'CRM, ecommerce, and data connections are planned from the start, so the ERP becomes your system of record instead of another island.',
      },
      {
        title: 'Vendor-Agnostic',
        description:
          'SAP, Oracle, Microsoft Dynamics, NetSuite, Odoo, or a custom build: we recommend what fits your operations and budget. Ownership of the custom modules and code we write is defined in your contract.',
      },
    ],
    faq: [
      {
        question: 'What does your ERP work include, and how is it different from ERP consulting or a specific platform?',
        answer:
          'We implement, customize, integrate, and migrate ERP systems, and build a custom ERP when packages fall short. ERP consulting focuses on advisory and strategy. Our NetSuite and Odoo pages cover those platforms specifically. For custom software beyond ERP, see enterprise software development.',
      },
      {
        question: 'What ERP work can you do?',
        answer:
          'Implementation and configuration, custom modules or a full custom ERP, integration with CRM, ecommerce, and data platforms, migration or upgrade from a legacy ERP, reporting, and managed support after go-live.',
      },
      {
        question: 'Which ERP platforms do you work with?',
        answer:
          'We are vendor-agnostic: SAP, Oracle, Microsoft Dynamics, NetSuite, Odoo, or a custom ERP. The recommendation depends on your processes, scale, and budget, not on a platform we are committed to selling.',
      },
      {
        question: 'Do you guarantee a fixed go-live date and cost?',
        answer:
          'No. An ERP rollout depends on scope, customization, integrations, and the state of your data, so a fixed guarantee before discovery would be a guess. We estimate after the fit-gap analysis and deliver in phases.',
      },
      {
        question: 'Do we own the ERP customization and the code?',
        answer:
          "Ownership of the custom modules and code we write is defined in your contract. The ERP platform itself remains subject to the vendor's license.",
      },
      {
        question: 'Do you work with local companies?',
        answer:
          'Yes. As an enterprise resource planning system company in Orlando, we work with manufacturers, distributors, retailers, and healthcare and service businesses across Central Florida. On-site sessions can be arranged when a project needs them.',
      },
      {
        question: 'Can you migrate off a legacy ERP or take over a stalled rollout?',
        answer:
          'Yes. We audit the current ERP and any customizations, then finish the implementation or migrate in phases. Taking over a project started by another vendor is common for us.',
      },
      {
        question: 'How do we start?',
        answer:
          'We start with a discovery call about your processes and systems. A fit-gap analysis comes next, followed by configuration and a sprint-based build with regular demos.',
      },
    ],
    finalTitle: 'Get Your ERP Right in Orlando',
    finalDescription:
      'Tell us where things stand, whether you are still choosing a platform or stuck mid-rollout. We will scope the work around your process.',
  }),
  tampa: buildNextCityPage({
    citySlug: 'tampa',
    cityName: 'Tampa',
    heroDescription:
      'Most ERP pain comes from the gap between how the software works and how your business runs. Syntecho is a Tampa ERP software development company that closes that gap with configuration and custom modules built around how your teams actually work, then connects the ERP to the rest of your stack.',
    heroBullets: [
      'ERP implementation in Tampa, planned around your real workflows and exceptions',
      'Custom modules and integrations where the standard package stops',
      'One team from process mapping through go-live and support',
    ],
    trustSummary:
      'Configuration, custom modules, integration, and migration handled by one team, so the ERP works as your system of record rather than one more tool to reconcile.',
    trustLine:
      'As an enterprise resource planning system company in Tampa, we adapt the ERP to your process rather than asking your team to adapt to a template.',
    painDescription:
      'Many ERP problems start with a sales demo. Picture a food distributor running several warehouses. The new ERP handles purchasing and invoicing, but lot tracking and retailer EDI orders still run through a separate tool and a shared inbox, because the standard setup never accounted for them. When a recall notice arrives, tracing the affected lots becomes a manual hunt.',
    painItems: [
      {
        title: 'ERP does not fit.',
        description:
          'The standard setup assumes a simpler business than yours, so teams keep side spreadsheets to cover the gaps.',
      },
      {
        title: 'No integration.',
        description:
          'Orders from ecommerce and EDI arrive outside the ERP and are keyed in by hand, with errors to match.',
      },
      {
        title: 'No custom modules.',
        description:
          'A process that sets you apart, like special pricing or lot rules, has no home in the package, and no one is responsible for building it.',
      },
      {
        title: 'Stalled rollout.',
        description:
          'Data cleanup runs long and the go-live date slides, with no clear owner for either.',
      },
    ],
    differentiators: [
      {
        title: 'An ERP Software Development Company in Tampa',
        description:
          'Process mapping, configuration, custom development, and migration stay with one team, so nothing gets lost between a consultant and a separate dev shop.',
      },
      {
        title: 'Process-First',
        description:
          'We map how work flows today, exceptions included, before any configuration decisions are made.',
      },
      {
        title: 'Integration-Ready',
        description:
          'Ecommerce, EDI, CRM, and data connections are scoped at the start, so the ERP becomes the single source for orders and inventory.',
      },
      {
        title: 'Vendor-Agnostic',
        description:
          'SAP, Oracle, Microsoft Dynamics, NetSuite, Odoo, or custom: the recommendation follows your operations, not a reseller agreement. Ownership of the custom modules and code we write is defined in your contract.',
      },
    ],
    faq: [
      {
        question: 'What does your ERP work include, and how does it differ from ERP consulting or a specific platform?',
        answer:
          'We implement, customize, integrate, and migrate ERP systems, and build custom ERP where packages fall short. Advisory-only work sits under ERP consulting. NetSuite and Odoo have their own pages. Custom software beyond ERP is covered by enterprise software development.',
      },
      {
        question: 'What ERP work can you do?',
        answer:
          'Implementation and configuration, custom modules or a full custom ERP, integration with ecommerce, EDI, CRM, and data platforms, migration or upgrade from older ERP systems, reporting, and managed support.',
      },
      {
        question: 'Which ERP platforms do you work with?',
        answer:
          'We are vendor-agnostic across SAP, Oracle, Microsoft Dynamics, NetSuite, and Odoo, and we also build custom ERP. What we recommend depends on your processes, scale, and budget.',
      },
      {
        question: 'Do you guarantee a fixed go-live date and cost?',
        answer:
          'No. The timeline depends on scope, customization, integrations, and the condition of your data, so a fixed guarantee up front would be a guess. We estimate after the fit-gap analysis and deliver in phases.',
      },
      {
        question: 'Do we own the ERP customization and the code?',
        answer:
          "Ownership of the custom modules and code we write is defined in your contract. The ERP platform itself remains subject to the vendor's license.",
      },
      {
        question: 'Do you work with local companies?',
        answer:
          'Yes. We work with distributors, manufacturers, healthcare organizations, and financial and service firms across Tampa Bay. On-site sessions can be arranged when a project calls for them.',
      },
      {
        question: 'Can you migrate off a legacy ERP or take over a stalled rollout?',
        answer:
          'Yes. We audit the current ERP and its customizations, then complete the rollout or migrate in phases. Taking over from another vendor is a normal starting point for us.',
      },
      {
        question: 'How do we start?',
        answer:
          'We start with a discovery call about your processes and systems. A fit-gap analysis follows, then configuration and a sprint-based build with regular demos.',
      },
    ],
    finalTitle: 'Get Your ERP Right in Tampa',
    finalDescription:
      'Whether you are comparing platforms or trying to rescue a rollout, tell us where things stand. We will scope the work around your process.',
  }),
  raleigh: buildNextCityPage({
    citySlug: 'raleigh',
    cityName: 'Raleigh',
    heroDescription:
      'Most rollouts struggle not because the software is weak, but because it was set up for a generic company. Syntecho handles ERP implementation in Raleigh to match how your finance and production teams actually work, then adds the custom modules and integrations the package does not cover.',
    heroBullets: [
      'Configuration based on process mapping, not a template',
      'Custom modules for the workflows that make your business different',
      'One team from fit-gap analysis to post-launch support',
    ],
    trustSummary:
      'One team covers configuration, custom development, integration, and data migration, so the ERP ends up as a single system of record.',
    trustLine:
      'As a Raleigh ERP software development company, we fit the system to your operation, including the regulated steps most templates skip.',
    painDescription:
      'ERP trouble often starts when a company outgrows its first system. Picture a life sciences manufacturer that moved off entry-level accounting software. Finance now runs in the new ERP, but batch records and lot genealogy still sit in spreadsheets, and QA assembles audit packets by hand. The ERP went live. The operation it was meant to run is still largely outside it.',
    painItems: [
      {
        title: 'ERP does not fit.',
        description:
          'The default setup reflects a generic business, so specialized steps like batch approvals happen outside the system.',
      },
      {
        title: 'No integration.',
        description:
          'Production and lab systems do not feed the ERP, so the same data gets entered twice.',
      },
      {
        title: 'No custom modules.',
        description:
          'Workflows that matter to regulators or customers have no home in the package, and no one is responsible for building them.',
      },
      {
        title: 'Stalled rollout.',
        description:
          'Migration from the old system runs long and go-live keeps shifting, while the project team shrinks.',
      },
    ],
    differentiators: [
      {
        title: 'An ERP Software Development Company in Raleigh',
        description:
          'The team that maps your processes also configures, builds, and supports the system, so early decisions carry through to go-live.',
      },
      {
        title: 'Process-First',
        description:
          'Configuration follows your documented workflows. Where the process itself should change, we say so.',
      },
      {
        title: 'Integration-Ready',
        description:
          'MES, lab, CRM, and ecommerce connections are part of the initial plan, not a phase two that never arrives.',
      },
      {
        title: 'Vendor-Agnostic',
        description:
          'We work across SAP, Oracle, Microsoft Dynamics, NetSuite, and Odoo, or build custom, and recommend what fits your needs. Ownership of the custom modules and code we write is defined in your contract.',
      },
    ],
    faq: [
      {
        question: 'What does your ERP work cover, and how does it differ from ERP consulting or a single platform?',
        answer:
          'We implement, customize, integrate, and migrate ERP systems, and build custom ERP when needed. ERP consulting is advisory. NetSuite and Odoo each have dedicated pages. For custom software outside ERP, see enterprise software development.',
      },
      {
        question: 'What ERP work can you do?',
        answer:
          'Implementation and configuration, custom modules or a full custom ERP, integration with MES, lab, CRM, ecommerce, and data platforms, migration from older systems, reporting, and managed support.',
      },
      {
        question: 'Which ERP platforms do you work with?',
        answer:
          'We are vendor-agnostic: SAP, Oracle, Microsoft Dynamics, NetSuite, Odoo, or custom. We recommend based on your processes, growth plans, and budget.',
      },
      {
        question: 'Do you guarantee a fixed go-live date and cost?',
        answer:
          'No. Scope, customization, integrations, and data quality determine the timeline, and those only become clear in discovery. We estimate after the fit-gap analysis and deliver in phases.',
      },
      {
        question: 'Do we own the ERP customization and the code?',
        answer:
          "Ownership of the custom modules and code we write is defined in your contract. The ERP platform remains subject to the vendor's license.",
      },
      {
        question: 'Do you work with local companies?',
        answer:
          'Yes. As a Raleigh ERP company, we work with manufacturers, life sciences firms, distributors, and service businesses across the Research Triangle. On-site sessions can be arranged when a project needs them.',
      },
      {
        question: 'Can you migrate off a legacy ERP or take over a stalled rollout?',
        answer:
          'Yes. We review the current ERP and its customizations, then finish the rollout or migrate in phases. Taking over where another vendor left off is common for us.',
      },
      {
        question: 'How do we start?',
        answer:
          'Start with a discovery call about your processes and systems. A fit-gap analysis follows, then configuration and a sprint-based build with regular demos.',
      },
    ],
    finalTitle: 'Get Your ERP Right in Raleigh',
    finalDescription:
      'Tell us where you are in the process, whether you are making an initial platform decision or trying to rescue a rollout. We will scope the work around your process.',
  }),
  nashville: buildNextCityPage({
    citySlug: 'nashville',
    cityName: 'Nashville',
    heroDescription:
      'Choosing the platform is the easy part. Making it match how your operation really runs is where most of the work lies. Syntecho handles custom ERP software development in Nashville, shaping configuration and custom modules around how your warehouse and finance teams actually work.',
    heroBullets: [
      'ERP implementation in Nashville, based on process mapping with your exceptions included',
      'EDI and warehouse integrations planned from day one',
      'One team through go-live and the support that follows',
    ],
    trustSummary:
      'We are a Nashville ERP software development company that keeps configuration, custom modules, integration, and migration under one roof.',
    trustLine:
      'As a Nashville ERP company, we would rather adjust the system than ask your team to live with workarounds.',
    painDescription:
      'Picture an auto parts supplier shipping to assembly plants across the region. The ERP runs purchasing and accounting, but customer EDI releases arrive through a separate portal and advance ship notices go out from a spreadsheet. When a release changes overnight, someone has to catch it by hand before the next truck leaves. The ERP works. The flow around it does not.',
    painItems: [
      {
        title: 'ERP does not fit.',
        description:
          'Standard settings assume a generic order flow, so releases and exceptions get tracked off-system.',
      },
      {
        title: 'No integration.',
        description:
          'Warehouse and EDI systems sit outside the ERP, and inventory numbers disagree between them.',
      },
      {
        title: 'No custom modules.',
        description:
          'Customer-specific labeling or pricing rules have nowhere to live, and no one is assigned to build them.',
      },
      {
        title: 'Stalled rollout.',
        description:
          'Cleanup of item and customer data drags on, and the go-live date moves with it.',
      },
    ],
    differentiators: [
      {
        title: 'An ERP Software Development Company in Nashville',
        description:
          'The people who map your processes are the ones who configure and extend the system, so nothing gets lost between an advisor and a separate build team.',
      },
      {
        title: 'Process-First',
        description:
          'We start with how your operation runs today and configure around it. When a process change is the better answer, we will recommend it.',
      },
      {
        title: 'Integration-Ready',
        description:
          'EDI, warehouse, CRM, and ecommerce connections are scoped up front, so the ERP holds the numbers everyone uses.',
      },
      {
        title: 'Vendor-Agnostic',
        description:
          'SAP, Oracle, Microsoft Dynamics, NetSuite, Odoo, or custom: we match the platform to your operation. Ownership of the custom modules and code we write is defined in your contract.',
      },
    ],
    faq: [
      {
        question: 'What does your ERP work include, and how is it different from ERP consulting or a single platform?',
        answer:
          'As an enterprise resource planning system company in Nashville, we implement, customize, integrate, and migrate ERP systems, and build custom ERP when needed. ERP consulting is our advisory service. NetSuite and Odoo have dedicated pages, and custom software beyond ERP is covered under enterprise software development.',
      },
      {
        question: 'What ERP work can you do?',
        answer:
          'Implementation and configuration, custom modules or a full custom ERP, EDI, WMS, CRM, and ecommerce integration, migration from older systems, reporting, and managed support.',
      },
      {
        question: 'Which ERP platforms do you work with?',
        answer:
          'We are vendor-agnostic: SAP, Oracle, Microsoft Dynamics, NetSuite, Odoo, or custom. The recommendation depends on your operation, growth plans, and budget.',
      },
      {
        question: 'Do you guarantee a fixed go-live date and cost?',
        answer:
          'No. Scope, customization, integrations, and the condition of your data determine the timeline, and none of them are clear until discovery. We estimate after the fit-gap analysis and deliver in phases.',
      },
      {
        question: 'Do we own the ERP customization and the code?',
        answer:
          "Ownership of the custom modules and code we write is defined in your contract. The platform itself remains subject to the vendor's license.",
      },
      {
        question: 'Do you work with local companies?',
        answer:
          'Yes. We work with manufacturers, distributors, healthcare organizations, and service businesses across Middle Tennessee. On-site sessions can be arranged when a project needs them.',
      },
      {
        question: 'Can you migrate off a legacy ERP or take over a stalled rollout?',
        answer:
          'Yes. We review the existing ERP and its customizations, then finish the rollout or migrate in phases. Taking over from another vendor is a common starting point for us.',
      },
      {
        question: 'How do we start?',
        answer:
          'Book a discovery call about your processes and systems. A fit-gap analysis follows, then configuration and a sprint-based build with regular demos.',
      },
    ],
    finalTitle: 'Get Your ERP Right in Nashville',
    finalDescription:
      'Whether you are choosing a platform or fixing a rollout in progress, tell us where you stand. We will scope the work around your process.',
  }),
  'west-palm-beach': buildNextCityPage({
    citySlug: 'west-palm-beach',
    cityName: 'West Palm Beach',
    heroDescription:
      'An ERP creates business value when finance and operations trust the same numbers. Syntecho is a West Palm Beach ERP software development company that configures and extends ERP systems around how your business actually closes the books, then connects them to the rest of your stack.',
    heroBullets: [
      'ERP implementation in West Palm Beach, based on your real processes',
      'Multi-entity setup and custom modules where standard packages stop short',
      'One team from fit-gap analysis through go-live and post-launch support',
    ],
    trustSummary:
      'Configuration, custom development, integration, and migration stay with one team, so the ERP becomes the place everyone reports from.',
    trustLine:
      'Month-end should not depend on spreadsheets that live outside your system. We configure the ERP so it does not.',
    painDescription:
      'Picture a real estate and construction group running a dozen legal entities. Each entity keeps its own books, job costs sit in a separate project tool, and every month the controller rebuilds intercompany charges and consolidated reports in spreadsheets. The ERP is live, yet the numbers leadership actually reads are still assembled by hand.',
    painItems: [
      {
        title: 'ERP does not fit.',
        description:
          'The standard setup assumes one simple company, so multi-entity and intercompany work happens off-system.',
      },
      {
        title: 'No integration.',
        description:
          'Project, property, and banking tools do not feed the ERP, so the finance team re-keys and reconciles.',
      },
      {
        title: 'No custom modules.',
        description:
          'Approval chains and allocation rules your business depends on have no home in the package, and no one is responsible for building them.',
      },
      {
        title: 'Stalled rollout.',
        description:
          'Historical data takes longer to clean than planned, and the go-live date keeps slipping.',
      },
    ],
    differentiators: [
      {
        title: 'An ERP Software Development Company in West Palm Beach',
        description:
          'One team handles process mapping, configuration, custom modules, and migration, so there is no handoff gap between the people who plan and the people who build.',
      },
      {
        title: 'Process-First',
        description:
          'We document how money and work actually move before configuring anything. If a process should change instead of the software, we will tell you.',
      },
      {
        title: 'Integration-Ready',
        description:
          'Connections to project, banking, CRM, and ecommerce systems are scoped at the start, so the ERP holds a single version of the numbers.',
      },
      {
        title: 'Vendor-Agnostic',
        description:
          'SAP, Oracle, Microsoft Dynamics, NetSuite, Odoo, or custom: we recommend what suits your structure and budget. Ownership of the custom modules and code we write is defined in your contract.',
      },
    ],
    faq: [
      {
        question: 'What does your ERP work include, and how is it different from ERP consulting or a single platform?',
        answer:
          'We implement, customize, integrate, and migrate ERP systems, and build custom ERP where a package does not fit. ERP consulting is the advisory side. NetSuite and Odoo have their own pages, and custom software beyond ERP is covered under enterprise software development.',
      },
      {
        question: 'What ERP work can you do?',
        answer:
          'Implementation and configuration, multi-entity setup, custom modules or a full custom ERP, integration with project, banking, CRM, and ecommerce systems, migration from older tools, reporting, and managed support.',
      },
      {
        question: 'Which ERP platforms do you work with?',
        answer:
          'We are vendor-agnostic: SAP, Oracle, Microsoft Dynamics, NetSuite, Odoo, or custom. The recommendation follows your entity structure, processes, and budget.',
      },
      {
        question: 'Do you guarantee a fixed go-live date and cost?',
        answer:
          'No. Scope, customization, integrations, and the state of your historical data drive the timeline, and they only become clear in discovery. We estimate after the fit-gap analysis and deliver in phases.',
      },
      {
        question: 'Do we own the ERP customization and the code?',
        answer:
          "Ownership of the custom modules and code we write is defined in your contract. The ERP platform itself remains subject to the vendor's license.",
      },
      {
        question: 'Do you work with West Palm Beach companies?',
        answer:
          'Yes. We work with companies across South Florida in real estate, construction, financial services, healthcare, and distribution. On-site sessions can be arranged when a project calls for them.',
      },
      {
        question: 'Can you migrate off a legacy ERP or take over a stalled rollout?',
        answer:
          'Yes. We review the current ERP and its customizations, then finish the rollout or migrate in phases. Taking over a project started by another vendor is common for us.',
      },
      {
        question: 'How do we start?',
        answer:
          'We start with a discovery call about your processes, entities, and systems. A fit-gap analysis follows, then configuration and a sprint-based build with regular demos.',
      },
    ],
    finalTitle: 'Get Your ERP Right in West Palm Beach',
    finalDescription:
      'Whether you are still comparing platforms or trying to finish a rollout that stalled, tell us where you stand. We will scope the work around your process.',
  }),
} satisfies Record<string, ERPSoftwareDevelopmentPageConfig>
