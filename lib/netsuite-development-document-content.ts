import {
  BarChart3,
  Brain,
  Briefcase,
  Building2,
  Cloud,
  Shield,
  Users,
} from 'lucide-react'
import type { NetSuiteDevelopmentPageConfig } from '@/components/netsuite-development/netsuite-development-page'

const guaranteeLine = 'NetSuite developers · Integration-ready · Free scoping'

const commonTechStack = {
  title: 'Technologies and Platforms We Use for NetSuite Development',
  tabs: [
    {
      label: 'NetSuite Platform',
      items: ['SuiteScript 2.x', 'SuiteFlow', 'SuiteBuilder', 'SuiteBundler', 'custom records'],
    },
    {
      label: 'Frontend / SuiteCommerce',
      items: ['SuiteCommerce', 'SCA', 'portals', 'JavaScript', 'HTML/CSS'],
    },
    {
      label: 'Integrations',
      items: ['RESTlets', 'SuiteTalk (REST/SOAP)', 'iPaaS (Celigo/Boomi-class)', 'EDI'],
    },
    {
      label: 'Data & Migration',
      items: ['CSV import', 'ETL', 'data migration', 'saved searches', 'reconciliation'],
    },
    {
      label: 'Reporting / Analytics',
      items: ['SuiteAnalytics', 'saved searches', 'dashboards', 'KPIs', 'external BI'],
    },
    {
      label: 'DevOps / Security',
      items: [
        'SDF/SuiteCloud dev framework',
        'sandbox',
        'version control',
        'roles and permissions',
        'SOC 2-aware practices',
      ],
    },
  ],
}

const commonProcess = [
  {
    number: '01',
    title: 'Discovery & NetSuite Audit',
    description:
      'Processes, current NetSuite setup, customizations, integrations, data, and applicable requirements audit. The engagement begins with a free scoping call. Deliverable: scope plus customization and integration map.',
  },
  {
    number: '02',
    title: 'Design & Solution Model',
    description:
      'Scripts, workflows, custom records, and integration approach. Deliverable: solution design plus prototype.',
  },
  {
    number: '03',
    title: 'Develop in Sprints',
    description:
      'SuiteScript, workflows, and customizations built in a sandbox. Deliverable: tested increments each sprint.',
  },
  {
    number: '04',
    title: 'Integrate & Test',
    description:
      'RESTlet and SuiteTalk integrations wired, data migrated, reconciled, and validated with representative data and real operating scenarios in a sandbox. Deliverable: tested integrations plus validated migration.',
  },
  {
    number: '05',
    title: 'Deploy & Support',
    description:
      'Final validation, data preservation, bundle deployment to production, user onboarding, and ongoing account development. Deliverable: monitoring under the agreed SLA plus roadmap.',
  },
]

const dallasProcess = [
  {
    number: '01',
    title: 'Discovery & NetSuite Audit',
    description:
      'Processes, current NetSuite setup, subsidiaries, currencies, customizations, integrations, data, and applicable requirements audit. The engagement begins with a free scoping call. Deliverable: scope plus customization and integration map.',
  },
  {
    number: '02',
    title: 'Design & Solution Model',
    description:
      'Scripts, workflows, custom records, OneWorld model, and integration approach. Deliverable: solution design plus prototype.',
  },
  commonProcess[2],
  commonProcess[3],
  commonProcess[4],
]

const commonTrustStats = [
  {
    value: '50+ NetSuite Customizations Delivered',
    valueClassName: 'text-xl md:text-2xl',
  },
  {
    value: 'Custom-Fit — Your Processes, on Your NetSuite Account',
    valueClassName: 'text-base md:text-lg',
  },
  {
    value: 'Integrations — RESTlets · SuiteTalk · iPaaS · Data Migration',
    valueClassName: 'text-base md:text-lg',
  },
  {
    value: 'SuiteScript 2.x — Scripts · Workflows · Map/Reduce · SOC 2-Aware',
    valueClassName: 'text-base md:text-lg',
  },
]

function cityServices(citySlug: string) {
  return [
    {
      title: 'ERP Software Development',
      description: 'Custom ERP workflows, integrations, and platforms for finance, inventory, orders, and operations.',
      href: `/erp-software-development/${citySlug}`,
      icon: Building2,
    },
    {
      title: 'Data Analytics',
      description: 'Finance, revenue, inventory, operations, and performance reporting across business systems.',
      href: `/data-analytics/${citySlug}`,
      icon: BarChart3,
    },
    {
      title: 'Cloud Migration',
      description: 'Modern cloud infrastructure for ERP platforms, integrations, and business data.',
      href: `/cloud-migration/${citySlug}`,
      icon: Cloud,
    },
    {
      title: 'Enterprise Software Development',
      description: 'Large-scale systems and integrations that connect NetSuite with core operations.',
      href: `/enterprise-software-development/${citySlug}`,
      icon: Building2,
    },
    {
      title: 'IT Consulting',
      description: 'ERP architecture, implementation planning, integration strategy, and delivery advisory.',
      href: `/it-consulting/${citySlug}`,
      icon: Briefcase,
    },
    {
      title: 'AI Software Development',
      description: 'Automation for finance workflows, forecasting, reconciliation, and operations.',
      href: `/ai-software-development/${citySlug}`,
      icon: Brain,
    },
  ]
}

function netsuiteMdServices(citySlug: string) {
  return [
    {
      title: 'ERP Software Development',
      description:
        'Build custom ERP systems that connect finance, inventory, procurement, reporting, and operational workflows.',
      href: `/erp-software-development/${citySlug}`,
      icon: Building2,
    },
    {
      title: 'Enterprise Software Development',
      description:
        'Connect NetSuite with organization-wide applications, departments, workflows, and business data.',
      href: `/enterprise-software-development/${citySlug}`,
      icon: Building2,
    },
    {
      title: 'Data Analytics',
      description:
        'Transform financial, inventory, customer, and operational data into dashboards, reports, forecasts, and actionable insights.',
      href: `/data-analytics/${citySlug}`,
      icon: BarChart3,
    },
    {
      title: 'Cloud Migration',
      description:
        'Move business applications, integrations, and data to secure and scalable cloud environments.',
      href: `/cloud-migration/${citySlug}`,
      icon: Cloud,
    },
    {
      title: 'Software Consulting',
      description:
        'Define system architecture, customization requirements, integration priorities, and a practical implementation roadmap.',
      href: `/software-consulting/${citySlug}`,
      icon: Briefcase,
    },
    {
      title: 'IT Consulting',
      description:
        'Align NetSuite initiatives with infrastructure, security, technology strategy, and broader business requirements.',
      href: `/it-consulting/${citySlug}`,
      icon: Briefcase,
    },
  ]
}

function netsuiteCaseStudy() {
  return {
    title: 'Review NetSuite Delivery Across ERP Workflows and Integrations',
    description:
      'See how we approach NetSuite customization, ERP integrations, reporting, and platform modernization for finance and operations teams.',
    href: '/work',
    ctaLabel: 'View Case Studies',
  }
}

const smallBusinessServices = [
  {
    title: 'ERP Software Development',
    description: 'Custom business workflows when you need more than standard NetSuite configuration.',
    href: '/erp/small-business',
    icon: Building2,
  },
  {
    title: 'Data Analytics',
    description: 'Turn finance, revenue, inventory, sales, and operations data into clear reporting.',
    href: '/data-analytics/small-business',
    icon: BarChart3,
  },
  {
    title: 'Cloud Migration',
    description: 'Move business systems and data to scalable, lower-maintenance cloud infrastructure.',
    href: '/cloud-migration/small-business',
    icon: Cloud,
  },
  {
    title: 'IT Support',
    description: 'Ongoing technical support to keep NetSuite workflows and daily business systems running.',
    href: '/it-support/small-business',
    icon: Shield,
  },
  {
    title: 'IT Outsourcing',
    description: 'Dedicated engineers to configure, customize, integrate, and maintain your business software.',
    href: '/it-outsourcing/small-business',
    icon: Users,
  },
  {
    title: 'AI Consulting',
    description: 'Practical automation ideas for finance, sales, inventory, support, and reporting.',
    href: '/ai-consulting/small-business',
    icon: Brain,
  },
]

function buildPage(config: {
  breadcrumbLabel: string
  badge: string
  heading: string
  description: string
  bullets: string[]
  ctaLabel?: string
  trustStats: NetSuiteDevelopmentPageConfig['hero']['trustStats']
  ctaMicrocopy?: string
  trustSummary?: string
  trustLine?: string
  painTitle?: string
  painDescription: string
  painItems: NetSuiteDevelopmentPageConfig['painPoints']['items']
  painFooter: string
  servicesTitle: string
  servicesDescription: string
  servicesItems: NetSuiteDevelopmentPageConfig['services']['items']
  differentiatorsTitle: string
  differentiators: NetSuiteDevelopmentPageConfig['differentiators']['items']
  processTitle?: string
  processDescription?: string
  processSteps?: NetSuiteDevelopmentPageConfig['process']['steps']
  techStack?: NetSuiteDevelopmentPageConfig['techStack']
  caseStudy?: NetSuiteDevelopmentPageConfig['caseStudy']
  faq: NetSuiteDevelopmentPageConfig['faq']['items']
  finalTitle: string
  finalDescription: string
}) {
  return {
    hero: {
      breadcrumbLabel: config.breadcrumbLabel,
      badge: config.badge,
      heading: config.heading,
      description: config.description,
      bullets: config.bullets,
      ctaLabel: config.ctaLabel ?? 'Talk to Us About Your Platform',
      ctaMicrocopy: config.ctaMicrocopy ?? guaranteeLine,
      trustStats: config.trustStats,
      trustSummary: config.trustSummary,
    },
    trustLine: config.trustLine,
    painPoints: {
      title: config.painTitle ?? 'When the Default NetSuite Setup Stops Fitting',
      description: config.painDescription,
      items: config.painItems,
      footer: config.painFooter,
    },
    services: {
      title: config.servicesTitle,
      description: config.servicesDescription,
      items: config.servicesItems,
    },
    differentiators: {
      title: config.differentiatorsTitle,
      items: config.differentiators,
    },
    process: {
      title: config.processTitle ?? 'How We Build It',
      description: config.processDescription,
      steps: config.processSteps ?? commonProcess,
    },
    techStack: config.techStack ?? commonTechStack,
    caseStudy: config.caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: config.faq,
    },
    finalCta: {
      title: config.finalTitle,
      description: config.finalDescription,
      ctaLabel: config.ctaLabel ?? 'Talk to Us About Your Platform',
    },
  } satisfies NetSuiteDevelopmentPageConfig
}

export const netsuiteCityPages = {
  chicago: buildPage({
    breadcrumbLabel: 'NetSuite Development Chicago',
    badge: 'NetSuite Development in Chicago',
    heading: 'NetSuite Development in Chicago',
    description:
      'NetSuite can support many standard operating models, but the default setup may not reflect how Chicago manufacturers and distributors manage shop-floor, warehouse, and production workflows. Syntecho provides custom NetSuite development around your operation, from SuiteScript automations to WMS, MES, and shop-floor integrations.',
    bullets: [
      'SuiteScript automations, custom records, workflows, and saved searches',
      'NetSuite integrations through RESTlets, SuiteTalk, and iPaaS, plus data migration',
      'Built for Chicago operations: manufacturing, distribution, and warehouse workflows on NetSuite',
    ],
    trustStats: [...commonTrustStats],
    trustLine:
      'Chicago manufacturers and distributors often run shop-floor and warehouse processes that a default NetSuite setup may not support cleanly. We develop the customizations and integrations that make the account fit the operation.',
    painDescription:
      'Many companies run NetSuite close to the default setup at first. It works until shop-floor processes, warehouse operations, reporting, or integrations exceed what the out-of-the-box configuration supports and manual workarounds begin to accumulate. Here is where those limitations begin to cost you.',
    painItems: [
      {
        title: 'The default setup may not match your operation.',
        description:
          'Native features cover common cases, while shop-floor and warehouse exceptions can move into spreadsheets and manual steps.',
      },
      {
        title: 'Important work happens outside NetSuite.',
        description:
          'When the default setup does not cover a process, teams export, edit, and re-import data, and NetSuite may no longer serve as the system of record everyone trusts.',
      },
      {
        title: 'NetSuite and shop-floor systems do not exchange data reliably.',
        description:
          'Without RESTlets, SuiteTalk, or an integration layer, data is re-entered across NetSuite, MES, WMS, and production equipment, creating discrepancies in inventory and production reporting.',
      },
      {
        title: 'Ad-hoc customization can become fragile.',
        description:
          'Scripts added without a clear design can break during NetSuite release updates, which can put shop-floor and warehouse integrations at risk.',
      },
    ],
    painFooter:
      'Planned NetSuite development addresses these limits. SuiteScript, workflows, and integrations built to survive release updates help the platform fit your processes instead of forcing the process to fit the platform.',
    servicesTitle: 'Our NetSuite Technology Services in Chicago',
    servicesDescription:
      'Beyond NetSuite development — the ERP, data, cloud, enterprise, and consulting services that help Chicago companies connect finance and operations.',
    servicesItems: cityServices('chicago'),
    differentiatorsTitle: 'Why Develop NetSuite With Syntecho',
    differentiators: [
      {
        title: 'NetSuite Developers',
        description:
          'Teams fluent in SuiteScript, SuiteFlow, and the NetSuite data model, so discovery begins with platform context rather than from scratch.',
      },
      {
        title: 'Integration-Ready',
        description:
          'RESTlets, SuiteTalk, iPaaS, and your other systems connected from the start rather than added later.',
      },
      {
        title: 'Upgrade-Safe',
        description:
          'Scripts and integrations written to SuiteScript best practices and designed to hold up through NetSuite release updates, including shop-floor and warehouse connections.',
      },
      {
        title: 'Built for Your Processes',
        description:
          'Your workflows, approvals, and records on NetSuite. The platform adapts to the business, not the other way around.',
      },
    ],
    faq: [
      {
        question: 'What does NetSuite development include, and how is it different from stock NetSuite?',
        answer:
          'NetSuite development means customizing NetSuite with scripts, workflows, records, reporting, and integrations so it fits your processes. The default NetSuite setup gives you native features to configure. Development adds SuiteScript, custom records, SuiteFlow, warehouse workflows, and integrations on top. It is different from building a full ERP from scratch, which is a separate service.',
      },
      {
        question: 'What NetSuite work can you do?',
        answer:
          'We handle SuiteScript, SuiteFlow workflows, custom records and fields, saved searches, RESTlet and SuiteTalk integrations, SuiteCommerce, implementation support, optimization, and cleanup of existing accounts.',
      },
      {
        question: 'Can you integrate NetSuite with our other systems?',
        answer:
          'Yes. We build two-way integrations through RESTlets, SuiteTalk, and iPaaS tools, and handle the related data migration so NetSuite, warehouse systems, shop-floor systems, and other tools stay in sync.',
      },
      {
        question: 'Are you an official NetSuite partner?',
        answer:
          'We are a NetSuite development team that works inside your account using SuiteScript best practices and SOC 2-aware development practices. We do not claim official partner status or certifications we cannot verify. Ask us about our current standing, and we will answer directly.',
      },
      {
        question: 'Do you work with Chicago companies on NetSuite?',
        answer:
          'Yes. Much of that work involves manufacturing, distribution, logistics, and 3PL accounts on NetSuite, with WMS and manufacturing customizations plus shop-floor and warehouse integrations as part of the engagement.',
      },
      {
        question: 'How long does a NetSuite project take?',
        answer:
          'The timeline depends on the scope of the scripting, customization, and integrations. Most work runs in phases, is built and tested in a sandbox first, and is then bundled to production so usable improvements can go live before everything is finished.',
      },
      {
        question: 'Can you fix or rebuild broken NetSuite customizations?',
        answer:
          'Yes. We audit the account, refactor scripts toward best practices, and resolve conflicts that break customizations during release updates so the account holds up through upgrades.',
      },
      {
        question: 'How do we start?',
        answer:
          'Start with a free scoping call. We review your account, processes, integrations, and data, then send an estimate with a milestone plan before development begins.',
      },
    ],
    finalTitle: 'Make NetSuite Fit How You Operate in Chicago',
    finalDescription:
      'Tell us what you need on NetSuite: SuiteScript, workflows, an integration, SuiteCommerce, cleanup, or implementation support. We will scope it with developers who understand the platform.',
  }),
  'new-york': buildPage({
    breadcrumbLabel: 'NetSuite Development New York',
    badge: 'NetSuite Development in New York',
    heading: 'NetSuite Development in New York',
    description:
      'NetSuite can support many standard operating models, but the default setup may not reflect every process a New York business depends on. Syntecho provides custom NetSuite development around your processes, from SuiteScript automations and custom records to integrations, SuiteCommerce, and reporting.',
    bullets: [
      'SuiteScript automations, custom records, workflows, and saved searches',
      'NetSuite integrations through RESTlets, SuiteTalk, and iPaaS, plus data migration',
      'Built for New York NetSuite accounts: mid-market, high-growth, and security-review ready',
    ],
    trustStats: [...commonTrustStats],
    trustLine:
      'New York businesses often run processes that a default NetSuite setup may not support cleanly. We develop the customizations and integrations that make the account fit the operation.',
    painDescription:
      'Many companies run NetSuite close to the default setup at first. It works until processes, reporting, or integrations exceed what the out-of-the-box configuration supports and manual workarounds begin to accumulate. Here is where those limitations begin to cost you.',
    painItems: [
      {
        title: 'The default setup may not match your processes.',
        description:
          'Native features cover common cases, while business-specific exceptions can move into spreadsheets and manual steps.',
      },
      {
        title: 'Important work happens outside NetSuite.',
        description:
          'When the default setup does not cover a process, teams export, edit, and re-import data, and NetSuite may no longer serve as the system of record everyone trusts.',
      },
      {
        title: 'NetSuite and other systems do not exchange data reliably.',
        description:
          'Without RESTlets, SuiteTalk, or an integration layer, data is re-entered across tools and reports can diverge.',
      },
      {
        title: 'Ad-hoc customization can become fragile.',
        description:
          'Scripts added without a clear design can break during NetSuite release updates, which matters when the account must support New York audit and security expectations.',
      },
    ],
    painFooter:
      'Planned NetSuite development addresses these limits. SuiteScript, workflows, and integrations built to survive release updates help the platform fit your processes instead of forcing the process to fit the platform.',
    servicesTitle: 'Our NetSuite Technology Services in New York',
    servicesDescription:
      'Beyond NetSuite development — the ERP, data, cloud, enterprise, and consulting services that help New York companies connect finance and operations.',
    servicesItems: cityServices('new-york'),
    differentiatorsTitle: 'Why Develop NetSuite With Syntecho',
    differentiators: [
      {
        title: 'NetSuite Developers',
        description:
          'Teams fluent in SuiteScript, SuiteFlow, and the NetSuite data model, so discovery begins with platform context rather than from scratch.',
      },
      {
        title: 'Integration-Ready',
        description:
          'RESTlets, SuiteTalk, iPaaS, and your other systems connected from the start rather than added later.',
      },
      {
        title: 'Upgrade-Safe',
        description:
          'Scripts and customizations written to SuiteScript best practices and designed to hold up through NetSuite release updates.',
      },
      {
        title: 'Built for Your Processes',
        description:
          'Your workflows, approvals, and records on NetSuite. The platform adapts to the business, not the other way around.',
      },
    ],
    faq: [
      {
        question: 'What does NetSuite development include, and how is it different from stock NetSuite?',
        answer:
          'NetSuite development means customizing NetSuite with scripts, workflows, records, reporting, and integrations so it fits your processes. The default NetSuite setup gives you native features to configure. Development adds SuiteScript, custom records, SuiteFlow, SuiteCommerce, and integrations on top. It is different from building a full ERP from scratch, which is a separate service.',
      },
      {
        question: 'What NetSuite work can you do?',
        answer:
          'We handle SuiteScript, SuiteFlow workflows, custom records and fields, saved searches, RESTlet and SuiteTalk integrations, SuiteCommerce, implementation support, optimization, and cleanup of existing accounts.',
      },
      {
        question: 'Can you integrate NetSuite with our other systems?',
        answer:
          'Yes. We build two-way integrations through RESTlets, SuiteTalk, and iPaaS tools, and handle the related data migration so NetSuite and your other systems stay in sync.',
      },
      {
        question: 'Are you an official NetSuite partner?',
        answer:
          'We are a NetSuite development team that works inside your account using SuiteScript best practices and SOC 2-aware development practices. We do not claim official partner status or certifications we cannot verify. Ask us about our current standing, and we will answer directly.',
      },
      {
        question: 'Do you work with New York companies on NetSuite?',
        answer:
          'Yes. Much of that work involves mid-market and high-growth NetSuite accounts in finance, distribution, retail, e-commerce, and SaaS, with integrations and security review as part of the engagement.',
      },
      {
        question: 'How long does a NetSuite project take?',
        answer:
          'The timeline depends on the scope of the scripting, customization, and integrations. Most work runs in phases, is built and tested in a sandbox first, and is then bundled to production so usable improvements can go live before everything is finished.',
      },
      {
        question: 'Can you fix or rebuild broken NetSuite customizations?',
        answer:
          'Yes. We audit the account, refactor scripts toward best practices, and resolve conflicts that break customizations during release updates so the account holds up through upgrades.',
      },
      {
        question: 'How do we start?',
        answer:
          'Start with a free scoping call. We review your account, processes, integrations, and data, then send an estimate with a milestone plan before development begins.',
      },
    ],
    finalTitle: 'Make NetSuite Fit How You Operate in New York',
    finalDescription:
      'Tell us what you need on NetSuite: SuiteScript, workflows, an integration, SuiteCommerce, cleanup, or implementation support. We will scope it with developers who understand the platform.',
  }),
  houston: buildPage({
    breadcrumbLabel: 'NetSuite Development Houston',
    badge: 'NetSuite Development in Houston',
    heading: 'NetSuite Development in Houston',
    description:
      'NetSuite can support many standard operating models, but the default setup may not reflect how Houston energy and industrial operators manage assets, work orders, field service, and inventory. Syntecho provides custom NetSuite development around your operation, from SuiteScript automations to asset, field-service, and reporting integrations.',
    bullets: [
      'SuiteScript automations, custom records, workflows, and saved searches',
      'NetSuite integrations through RESTlets, SuiteTalk, and iPaaS, plus data migration',
      'Built for Houston operations: energy, industrial, and field-service workflows on NetSuite',
    ],
    trustStats: [...commonTrustStats],
    trustLine:
      'Houston energy and industrial operators often run asset-heavy and field-service processes that a default NetSuite setup may not support cleanly. We develop the customizations and integrations that make the account fit the operation.',
    painDescription:
      'Many companies run NetSuite close to the default setup at first. It works until asset workflows, field-service processes, reporting, or integrations exceed what the out-of-the-box configuration supports and manual workarounds begin to accumulate. Here is where those limitations begin to cost you.',
    painItems: [
      {
        title: 'The default setup may not match asset-heavy work.',
        description:
          'Native features cover common cases, while equipment, maintenance, and work-order exceptions can move into spreadsheets and field paperwork.',
      },
      {
        title: 'Important work happens outside NetSuite.',
        description:
          'When the default setup does not cover a process, teams export, edit, and re-import data, and NetSuite may no longer serve as the system of record everyone trusts.',
      },
      {
        title: 'NetSuite and field systems do not exchange data reliably.',
        description:
          'Without RESTlets, SuiteTalk, or an integration layer, data is re-entered across NetSuite, asset systems, field reports, and inventory tools, creating discrepancies in asset and inventory reporting.',
      },
      {
        title: 'Ad-hoc customization can become fragile.',
        description:
          'Scripts added without a clear design can break during NetSuite release updates, which can put asset and field-service integrations at risk.',
      },
    ],
    painFooter:
      'Planned NetSuite development addresses these limits. SuiteScript, workflows, and integrations built to survive release updates help the platform fit your processes instead of forcing the process to fit the platform.',
    servicesTitle: 'Our NetSuite Technology Services in Houston',
    servicesDescription:
      'Beyond NetSuite development — the ERP, data, cloud, enterprise, and consulting services that help Houston companies connect finance and operations.',
    servicesItems: cityServices('houston'),
    differentiatorsTitle: 'Why Develop NetSuite With Syntecho',
    differentiators: [
      {
        title: 'NetSuite Developers',
        description:
          'Teams fluent in SuiteScript, SuiteFlow, and the NetSuite data model, so discovery begins with platform context rather than from scratch.',
      },
      {
        title: 'Integration-Ready',
        description:
          'RESTlets, SuiteTalk, iPaaS, and your other systems connected from the start rather than added later.',
      },
      {
        title: 'Upgrade-Safe',
        description:
          'Scripts and integrations written to SuiteScript best practices and designed to hold up through NetSuite release updates, including asset and field-service connections.',
      },
      {
        title: 'Built for Your Processes',
        description:
          'Your workflows, approvals, and records on NetSuite. The platform adapts to the business, not the other way around.',
      },
    ],
    faq: [
      {
        question: 'What does NetSuite development include, and how is it different from stock NetSuite?',
        answer:
          'NetSuite development means customizing NetSuite with scripts, workflows, records, reporting, and integrations so it fits your processes. The default NetSuite setup gives you native features to configure. Development adds SuiteScript, custom records, SuiteFlow, asset workflows, and integrations on top. It is different from building a full ERP from scratch, which is a separate service.',
      },
      {
        question: 'What NetSuite work can you do?',
        answer:
          'We handle SuiteScript, SuiteFlow workflows, custom records and fields, saved searches, RESTlet and SuiteTalk integrations, SuiteCommerce, implementation support, optimization, and cleanup of existing accounts.',
      },
      {
        question: 'Can you integrate NetSuite with our other systems?',
        answer:
          'Yes. We build two-way integrations through RESTlets, SuiteTalk, and iPaaS tools, and handle the related data migration so NetSuite, asset systems, field-service systems, inventory tools, and other systems stay in sync.',
      },
      {
        question: 'Are you an official NetSuite partner?',
        answer:
          'We are a NetSuite development team that works inside your account using SuiteScript best practices and SOC 2-aware development practices. We do not claim official partner status or certifications we cannot verify. Ask us about our current standing, and we will answer directly.',
      },
      {
        question: 'Do you work with Houston companies on NetSuite?',
        answer:
          'Yes. Much of that work involves energy, industrial, equipment, distribution, and field-service accounts on NetSuite, with asset and work-order customizations plus integrations to field and asset systems as part of the engagement.',
      },
      {
        question: 'How long does a NetSuite project take?',
        answer:
          'The timeline depends on the scope of the scripting, customization, and integrations. Most work runs in phases, is built and tested in a sandbox first, and is then bundled to production so usable improvements can go live before everything is finished.',
      },
      {
        question: 'Can you fix or rebuild broken NetSuite customizations?',
        answer:
          'Yes. We audit the account, refactor scripts toward best practices, and resolve conflicts that break customizations during release updates so the account holds up through upgrades.',
      },
      {
        question: 'How do we start?',
        answer:
          'Start with a free scoping call. We review your account, processes, integrations, and data, then send an estimate with a milestone plan before development begins.',
      },
    ],
    finalTitle: 'Make NetSuite Fit How You Operate in Houston',
    finalDescription:
      'Tell us what you need on NetSuite: SuiteScript, workflows, an integration, SuiteCommerce, cleanup, or implementation support. We will scope it with developers who understand the platform.',
  }),
  cleveland: buildPage({
    breadcrumbLabel: 'NetSuite Development Cleveland',
    badge: 'NetSuite Development in Cleveland',
    heading: 'NetSuite Development in Cleveland',
    description:
      'NetSuite can support many standard operating models, but the default setup may still leave Cleveland teams managing spreadsheet workarounds, manual exports, and extra subscriptions around the platform. Syntecho provides custom NetSuite development around your processes, using SuiteScript automations and integrations to reduce manual work so a lean team can operate from NetSuite more confidently.',
    bullets: [
      'SuiteScript automations, custom records, workflows, and saved searches',
      'NetSuite integrations through RESTlets, SuiteTalk, and iPaaS, plus data migration',
      'Scoped around payback: development starts with NetSuite workflows that consume the most staff hours',
    ],
    trustStats: [...commonTrustStats],
    painDescription:
      'Many companies run NetSuite close to the default setup at first. It works until manual exports, workaround spreadsheets, and extra subscriptions begin to accumulate, and a lean team spends too much time keeping them in sync. Here is where those limitations begin to add up.',
    painItems: [
      {
        title: 'You pay for NetSuite plus the gaps.',
        description:
          'Extra subscriptions cover what the default setup does not handle, while staff time goes into exports and manual steps.',
      },
      {
        title: 'Important work happens outside NetSuite.',
        description:
          'When the default setup does not cover a process, teams export, edit, and re-import data, and NetSuite may no longer serve as the system of record everyone trusts.',
      },
      {
        title: 'NetSuite and the spreadsheets do not stay aligned.',
        description:
          'Data is exported, edited, and re-imported by hand, so figures may not fully agree and reconciliation consumes hours during close.',
      },
      {
        title: 'Manual work consumes team capacity.',
        description:
          'A lean staff spends time on exports, re-keying, and reconciliation instead of higher-value operational work.',
      },
    ],
    painFooter:
      'Planned NetSuite development addresses these limits. SuiteScript, workflows, and integrations built to survive release updates help the platform fit your processes instead of forcing the process to fit the platform.',
    servicesTitle: 'Our NetSuite Technology Services in Cleveland',
    servicesDescription:
      'Beyond NetSuite development — the ERP, data, cloud, enterprise, and consulting services that help Cleveland companies connect finance and operations.',
    servicesItems: cityServices('cleveland'),
    differentiatorsTitle: 'Why Develop NetSuite With Syntecho',
    differentiators: [
      {
        title: 'NetSuite Developers',
        description:
          'Teams fluent in SuiteScript, SuiteFlow, and the NetSuite data model, so discovery begins with platform context rather than from scratch.',
      },
      {
        title: 'Integration-Ready',
        description:
          'RESTlets, SuiteTalk, iPaaS, and your other systems connected from the start rather than added later.',
      },
      {
        title: 'Scoped Around Payback',
        description:
          'Discovery ranks NetSuite workflows by the staff hours they consume, so development starts where it can reduce the most manual work first.',
      },
      {
        title: 'Built for Your Processes',
        description:
          'Your workflows, approvals, and records on NetSuite. The platform adapts to the business, not the other way around.',
      },
    ],
    faq: [
      {
        question: 'What does NetSuite development include, and how is it different from the default NetSuite setup?',
        answer:
          'NetSuite development means customizing NetSuite with scripts, workflows, records, reporting, and integrations so it fits your processes. The default NetSuite setup gives you native features to configure. Development adds SuiteScript, custom records, SuiteFlow, cleanup, and integrations on top. It is different from building a full ERP from scratch, which is a separate service.',
      },
      {
        question: 'What NetSuite work can you do?',
        answer:
          'SuiteScript, SuiteFlow workflows, custom records and fields, saved searches, RESTlet and SuiteTalk integrations, SuiteCommerce, and implementation or optimization. We take on both new builds and cleanups of existing accounts.',
      },
      {
        question: 'Can you integrate NetSuite with our other systems?',
        answer:
          'Yes. We build two-way integrations through RESTlets, SuiteTalk, and iPaaS tools, and handle the related data migration so NetSuite and your other systems stay in sync.',
      },
      {
        question: 'Are you an official NetSuite partner?',
        answer:
          'We are a NetSuite development team that works inside your account using SuiteScript best practices and SOC 2-aware development practices. We do not claim official partner status or certifications we cannot verify. Ask us about our current standing, and we will answer directly.',
      },
      {
        question: 'How do we know NetSuite development will pay off?',
        answer:
          'We scope the work around payback. Discovery adds up the staff hours, extra subscriptions, and spreadsheet workarounds created by the current NetSuite setup, then ranks the workflows where development can reduce the most manual work first. The numbers come from your operation, not from a promised percentage.',
      },
      {
        question: 'How long does a NetSuite project take?',
        answer:
          'The timeline depends on the scope of the scripting, customization, and integrations. Most work runs in phases, is built and tested in a sandbox first, and is then bundled to production so usable improvements can go live before everything is finished.',
      },
      {
        question: 'Can you fix or rebuild broken NetSuite customizations?',
        answer:
          'Yes. We audit the account, refactor scripts toward best practices, and resolve conflicts that break customizations during release updates so the account holds up through upgrades.',
      },
      {
        question: 'How do we start?',
        answer:
          'Start with a free scoping call. We review your account, processes, integrations, and data, then send an estimate with a milestone plan before development begins.',
      },
    ],
    finalTitle: 'Make NetSuite Reduce Manual Work in Cleveland',
    finalDescription:
      'Tell us what you need on NetSuite and what it should replace: SuiteScript, workflows, an integration, SuiteCommerce, cleanup, or implementation support. We will scope it around the workflows where the payback is clearest.',
  }),
  dallas: buildPage({
    breadcrumbLabel: 'NetSuite Development Dallas',
    badge: 'NetSuite Development in Dallas',
    heading: 'NetSuite Development in Dallas',
    description:
      'For growing Dallas companies, adding a location or subsidiary often means the default NetSuite setup needs more structure to keep up: OneWorld configuration, multi-entity customization, and consolidated reporting. Syntecho provides custom NetSuite development designed to support the next entity, currency, or location, not just the one you operate today.',
    bullets: [
      'SuiteScript automations, custom records, workflows, and saved searches',
      'NetSuite integrations through RESTlets, SuiteTalk, and iPaaS, plus data migration',
      'Built to expand: OneWorld, multi-subsidiary customization, multi-currency, and consolidated reporting',
    ],
    trustStats: [
      commonTrustStats[0],
      {
        value: 'Multi-Entity — OneWorld · Subsidiaries · Consolidation',
        valueClassName: 'text-base md:text-lg',
      },
      commonTrustStats[2],
      commonTrustStats[3],
    ],
    trustLine:
      'Dallas companies often expand across locations, subsidiaries, and markets faster than a default NetSuite setup can support cleanly. We develop the OneWorld customizations and integrations that make the account ready for expansion.',
    painDescription:
      'Many companies set up NetSuite around one entity and one operating model at first. It works until the second location, the next subsidiary, or a new market exposes gaps in configuration, reporting, and integrations. Here is where those limitations begin to cost you.',
    painItems: [
      {
        title: 'Each entity may be set up differently.',
        description:
          'Subsidiaries added ad hoc can create inconsistent configurations, making comparison difficult and consolidation more manual than it should be.',
      },
      {
        title: 'Important work happens outside NetSuite.',
        description:
          'When the default setup does not cover a process, teams export, edit, and re-import data, and NetSuite may no longer serve as the system of record everyone trusts.',
      },
      {
        title: 'Consolidation becomes too manual.',
        description:
          'Reporting across subsidiaries and locations is assembled by hand because the account was not modeled for that structure from the start.',
      },
      {
        title: 'New subsidiaries do not fit the setup cleanly.',
        description:
          'Adding an entity, a currency, or a market can require rework when the NetSuite account was not designed to scale that way.',
      },
    ],
    painFooter:
      'Planned NetSuite development addresses these limits. SuiteScript, workflows, and integrations built to survive release updates help the platform fit your processes instead of forcing the process to fit the platform.',
    servicesTitle: 'Our NetSuite Technology Services in Dallas',
    servicesDescription:
      'Beyond NetSuite development — the ERP, data, cloud, enterprise, and consulting services that help Dallas companies connect finance and operations.',
    servicesItems: cityServices('dallas'),
    differentiatorsTitle: 'Why Develop NetSuite With Syntecho',
    differentiators: [
      {
        title: 'NetSuite Developers',
        description:
          'Teams fluent in SuiteScript, SuiteFlow, and the NetSuite data model, so discovery begins with platform context rather than from scratch.',
      },
      {
        title: 'Integration-Ready',
        description:
          'RESTlets, SuiteTalk, iPaaS, and your other systems connected from the start rather than added later.',
      },
      {
        title: 'Built for Expansion',
        description:
          'Subsidiaries, currencies, and locations modeled into your NetSuite setup, so the next entity is usually a configuration change, not a rebuild.',
      },
      {
        title: 'Built for Your Processes',
        description:
          'Your workflows, approvals, and records on NetSuite. The platform adapts to the business, not the other way around.',
      },
    ],
    processSteps: dallasProcess,
    faq: [
      {
        question: 'What does NetSuite development include, and how is it different from the default NetSuite setup?',
        answer:
          'NetSuite development means customizing NetSuite with scripts, workflows, and integrations on the platform, so it fits your processes. The default NetSuite setup gives you native features to configure. Development adds SuiteScript, custom records, and integrations on top. It is not building a full ERP from scratch, which is a separate service.',
      },
      {
        question: 'What NetSuite work can you do?',
        answer:
          'SuiteScript, SuiteFlow workflows, custom records and fields, saved searches, RESTlet and SuiteTalk integrations, SuiteCommerce, and implementation or optimization. We take on both new builds and cleanups of existing accounts.',
      },
      {
        question: 'Can you integrate NetSuite with our other systems?',
        answer:
          'Yes. We build two-way integrations through RESTlets, SuiteTalk, and iPaaS tools, and handle the data migration that goes with them, so NetSuite and your other systems stay in sync.',
      },
      {
        question: 'Are you an official NetSuite partner?',
        answer:
          'We are a NetSuite development team that works inside your account using SuiteScript best practices and SOC 2-aware development practices. We do not claim official partner status or certifications we cannot verify. Ask us about our current standing, and we will answer directly.',
      },
      {
        question: 'Can you set up NetSuite for multiple subsidiaries, currencies, and locations?',
        answer:
          'Yes. We handle OneWorld, multi-subsidiary customization, multi-currency support, inter-company workflows, and consolidated reporting on your account. Because the setup is modeled for expansion from the start, adding an entity or a currency is usually a configuration change rather than a rebuild.',
      },
      {
        question: 'How long does a NetSuite project take?',
        answer:
          'The timeline depends on the scope of the scripting, customization, OneWorld work, and integrations. Most work runs in phases, is built and tested in a sandbox first, and is then bundled to production so usable improvements can go live before everything is finished.',
      },
      {
        question: 'Can you fix or rebuild broken NetSuite customizations?',
        answer:
          'Yes. We audit the account, refactor scripts toward best practices, and resolve conflicts that break customizations during release updates so the account holds up through upgrades.',
      },
      {
        question: 'How do we start?',
        answer:
          'Start with a free scoping call. We review your account, processes, integrations, entities, currencies, and data, then send an estimate with a milestone plan before development begins.',
      },
    ],
    finalTitle: 'Build NetSuite for Your Next Location in Dallas',
    finalDescription:
      'Tell us what you need on NetSuite and where you are headed: OneWorld setup, customization, an integration, SuiteCommerce, cleanup, or consolidation. We will scope it to hold up across your next location and entity.',
  }),
  orlando: buildPage({
    breadcrumbLabel: 'NetSuite Development · Orlando',
    badge: 'NetSuite Development · Orlando',
    heading: 'NetSuite Development in Orlando',
    description:
      'Standard NetSuite workflows cover common processes, but your operation may depend on exceptions such as customer-specific pricing and split shipments. Syntecho provides NetSuite development services in Orlando that implement those rules with SuiteScript and SuiteFlow, along with the integrations around your account.',
    bullets: [
      'SuiteScript and SuiteFlow customization, including custom records and forms',
      'SuiteTalk and REST integrations with systems around NetSuite',
      'Customizations documented and built with NetSuite releases in mind',
    ],
    ctaLabel: 'Talk to Us About Your NetSuite Project',
    ctaMicrocopy: 'SuiteScript & SuiteFlow · Integration-ready',
    trustStats: [
      { value: '50+', label: 'Projects Delivered' },
      { value: 'SuiteScript 1.0 / 2.x', label: 'Scripts & Workflows', valueClassName: 'text-base md:text-lg' },
      { value: 'Integration-Ready', label: 'SuiteTalk · REST · RESTlet', valueClassName: 'text-base md:text-lg' },
      { value: 'Upgrade-Aware', label: 'Built with NetSuite Releases in Mind', valueClassName: 'text-base md:text-lg' },
    ],
    trustSummary:
      'As a NetSuite development company in Orlando, we work within your existing account and processes.',
    trustLine:
      'We build scripts, workflows, and integrations around your NetSuite account and existing processes.',
    painTitle: 'Where Stock NetSuite Falls Short',
    painDescription:
      'Picture a foodservice distributor that supplies hotels and restaurants. It went live on NetSuite three years ago, and the implementation partner has since moved on. About 40 scripts run in the account, most in SuiteScript 1.0, and none are documented. Contract pricing for large hotel accounts lives in a spreadsheet. Orders go to the 3PL in a nightly CSV file. After a recent NetSuite release, the script that sets ship dates stopped running, and no one noticed for a week.',
    painItems: [
      {
        title: 'Does not fit the process.',
        description:
          'Standard records and forms do not match how you price and bill, so staff work around them.',
      },
      {
        title: 'Manual exports instead of integration.',
        description:
          'Data moves between NetSuite and other systems through CSV files instead of a direct connection.',
      },
      {
        title: 'Customizations can break after upgrades.',
        description:
          'Undocumented scripts, especially older SuiteScript 1.0, may behave differently after a NetSuite release.',
      },
      {
        title: 'Reporting gaps.',
        description:
          'The saved searches leadership needs do not exist, so the numbers are rebuilt in Excel.',
      },
    ],
    painFooter:
      'The work starts with understanding what is already in the account, then adding what is missing with future NetSuite releases in mind.',
    servicesTitle: 'NetSuite & ERP Technology Services in Orlando',
    servicesDescription:
      'Beyond NetSuite development — the ERP, enterprise, data, cloud, software, and technology consulting services that help Orlando businesses connect and modernize core operations.',
    servicesItems: netsuiteMdServices('orlando'),
    differentiatorsTitle: 'Why Work With Syntecho',
    differentiators: [
      {
        title: 'A NetSuite Development Company in Orlando',
        description:
          'One team reviews your existing account before adding scripts or integrations so new work fits the current setup.',
      },
      {
        title: 'Process-First',
        description:
          'We map how your team actually prices, ships, and works in NetSuite before writing SuiteScript.',
      },
      {
        title: 'Integration-Ready',
        description:
          'SuiteTalk, REST, and RESTlets can connect NetSuite to CRM, 3PL, and bank systems where the relevant APIs and access are available.',
      },
      {
        title: 'Upgrade-Aware',
        description:
          'We document customizations and test them in sandbox before production deployment and release checks. Ownership of the code we write is defined in your contract, while the NetSuite account and license remain your subscription with Oracle.',
      },
    ],
    processTitle: 'How We Work',
    processDescription:
      'Development and testing are performed in a sandbox before production deployment, with review points for your NetSuite administrator.',
    processSteps: [
      {
        number: '01',
        title: 'Discovery & NetSuite Review',
        description:
          'We review your account and the processes that need to change. Deliverable: scope and requirements.',
      },
      {
        number: '02',
        title: 'Design & Architecture',
        description:
          'We define the solution design, including scripts and data flow. Deliverable: design and architecture.',
      },
      {
        number: '03',
        title: 'Build in Sandbox',
        description:
          'We build and refine customizations in your sandbox. Deliverable: working customizations.',
      },
      {
        number: '04',
        title: 'Test & Deploy',
        description:
          'We test with your team, then deploy through SDF or bundles. Deliverable: deployed, documented customizations.',
      },
      {
        number: '05',
        title: 'Support & Maintain',
        description:
          'We perform release checks and provide ongoing support. Deliverable: support and roadmap.',
      },
    ],
    techStack: {
      title: 'Platform and Tools',
      description: 'We use NetSuite platform tools and standard integration methods.',
      tabs: [
        { label: 'Scripting', items: ['SuiteScript 2.x', 'SuiteScript 1.0', 'JavaScript'] },
        { label: 'Workflow / Build', items: ['SuiteFlow', 'SuiteBuilder', 'custom records', 'fields', 'forms'] },
        { label: 'Integrations', items: ['SuiteTalk (SOAP)', 'REST', 'RESTlets', 'webhooks'] },
        { label: 'Reporting', items: ['saved searches', 'SuiteAnalytics', 'dashboards'] },
        { label: 'Packaging / DevOps', items: ['SuiteCloud Development Framework (SDF)', 'bundles', 'sandbox', 'version control'] },
        { label: 'Surrounding Systems', items: ['CRM', 'e-commerce', '3PL and WMS', 'payment and bank connectors', 'middleware'] },
      ],
    },
    caseStudy: netsuiteCaseStudy(),
    faq: [
      {
        question: 'What does NetSuite customization involve?',
        answer:
          'NetSuite customization means extending Oracle NetSuite to fit your process with SuiteScript, SuiteFlow, custom records, integrations, and reporting. ERP work beyond NetSuite falls under ERP software development, while software outside the ERP falls under general software development.',
      },
      {
        question: 'What can you customize in NetSuite?',
        answer:
          'We can customize SuiteScript 2.x and legacy 1.0 scripts, SuiteFlow workflows, custom records and forms, saved searches and SuiteAnalytics, integrations through SuiteTalk, REST, and RESTlets, and packaged SuiteApps or bundles.',
      },
      {
        question: 'Can you integrate NetSuite with our other systems?',
        answer:
          "Yes, through SuiteTalk, REST, RESTlets, or middleware, connecting CRM, e-commerce, 3PL and WMS, and payment or bank systems. What is possible depends on each system's API, access, and terms.",
      },
      {
        question: 'Will customizations survive NetSuite upgrades?',
        answer:
          'We build to reduce that risk by using SuiteScript 2.x, SDF, documentation, and sandbox testing before releases. Oracle controls platform changes, so we do not promise that customizations will never need adjustment.',
      },
      {
        question: 'Do we own the customizations and code?',
        answer:
          'Ownership of the customizations and code we write is defined in your contract. The NetSuite account and license remain your subscription with Oracle.',
      },
      {
        question: 'Do you work with local companies on NetSuite?',
        answer:
          'Yes. We work with distributors and manufacturers across Central Florida. On-site sessions can be arranged.',
      },
      {
        question: 'How do we start?',
        answer:
          'We start with a discovery call and a review of your account. Design and sandbox builds follow before production deployment.',
      },
    ],
    finalTitle: 'Make NetSuite Fit Your Business in Orlando',
    finalDescription:
      'Tell us where your account stands, whether you need a new integration or a cleanup of undocumented scripts. We will start with a review.',
  }),
  tampa: buildPage({
    breadcrumbLabel: 'NetSuite Development · Tampa',
    badge: 'NetSuite Development · Tampa',
    heading: 'NetSuite Development in Tampa',
    description:
      "After an acquisition, NetSuite may hold several companies that still close their books separately. Syntecho is a NetSuite development company in Tampa that automates intercompany work and builds reporting around the finance team's requirements.",
    bullets: [
      'SuiteScript and SuiteFlow for intercompany entries, allocations, and approvals',
      'Saved searches and dashboards that consolidate data across subsidiaries',
      'SuiteTalk and REST integrations for payroll and bank systems, where API access is available',
    ],
    ctaLabel: 'Talk to Us About Your NetSuite Project',
    ctaMicrocopy: 'SuiteScript & SuiteFlow · Integration-ready',
    trustStats: [
      { value: '50+', label: 'Projects Delivered' },
      { value: 'SuiteScript 1.0 / 2.x', label: 'Scripts & Workflows', valueClassName: 'text-base md:text-lg' },
      { value: 'Integration-Ready', label: 'SuiteTalk · REST · RESTlet', valueClassName: 'text-base md:text-lg' },
      { value: 'Upgrade-Aware', label: 'Built with NetSuite Releases in Mind', valueClassName: 'text-base md:text-lg' },
    ],
    trustSummary:
      'Our NetSuite development services in Tampa cover finance workflows as well as administrator requirements.',
    trustLine:
      'We build scripts, workflows, reporting, and integrations around your NetSuite account and finance processes.',
    painTitle: 'Where Stock NetSuite Falls Short',
    painDescription:
      'Picture a staffing and services group that acquired two regional firms and moved all three onto NetSuite OneWorld. Each subsidiary still bills differently. Intercompany charges are entered as manual journal entries and reconciled in a spreadsheet at month end. Revenue for multi-month contracts is tracked outside the system. The controller spends the first two weeks of each month assembling numbers that NetSuite already holds.',
    painItems: [
      {
        title: 'Does not fit the process.',
        description:
          'Each acquired company kept its own billing practices, and standard forms do not capture them.',
      },
      {
        title: 'Manual exports instead of integration.',
        description:
          'Payroll and time data arrive as file uploads rather than through a direct connection.',
      },
      {
        title: 'Customizations can break after upgrades.',
        description:
          'Scripts written for one subsidiary may behave differently when used with another, especially after a release.',
      },
      {
        title: 'Reporting gaps.',
        description:
          'Consolidated views are rebuilt in spreadsheets after the fact.',
      },
    ],
    painFooter:
      'Custom NetSuite development in Tampa should start with the close process: where time is spent and which steps NetSuite can support more directly.',
    servicesTitle: 'NetSuite & ERP Technology Services in Tampa',
    servicesDescription:
      'Beyond NetSuite development — the ERP, enterprise, data, cloud, software, and technology consulting services that help Tampa businesses connect and modernize core operations.',
    servicesItems: netsuiteMdServices('tampa'),
    differentiatorsTitle: 'Why Work With Syntecho',
    differentiators: [
      {
        title: 'A NetSuite Development Company in Tampa',
        description:
          'Scripting and reporting are handled together so the logic behind transactions and dashboards can stay aligned.',
      },
      {
        title: 'Process-First',
        description:
          'We review the finance and close processes before writing code so customizations reflect how the team actually works.',
      },
      {
        title: 'Integration-Ready',
        description:
          'SuiteTalk, REST, and RESTlets can connect payroll and bank systems to NetSuite where the required APIs and access are available.',
      },
      {
        title: 'Upgrade-Aware',
        description:
          'We document scripts and test them in sandbox before production deployment and release checks. Ownership of the code we write is defined in your contract, while the NetSuite account and license remain your subscription with Oracle.',
      },
    ],
    processTitle: 'How We Work',
    processDescription:
      'The process has five stages, with development and testing performed in a sandbox before production deployment.',
    processSteps: [
      {
        number: '01',
        title: 'Discovery & NetSuite Review',
        description:
          'We review your subsidiaries, existing scripts, and finance workflows. Deliverable: scope and requirements.',
      },
      {
        number: '02',
        title: 'Design & Architecture',
        description:
          'We define the design for scripts, workflows, and reporting across entities. Deliverable: design and architecture.',
      },
      {
        number: '03',
        title: 'Build in Sandbox',
        description:
          'We build and test customizations in your sandbox environment. Deliverable: working customizations.',
      },
      {
        number: '04',
        title: 'Test & Deploy',
        description:
          'We test with the finance team, then deploy through SDF or bundles. Deliverable: deployed, documented customizations.',
      },
      {
        number: '05',
        title: 'Support & Maintain',
        description:
          'We perform release checks and provide support as your structure changes. Deliverable: support and roadmap.',
      },
    ],
    techStack: {
      title: 'Platform and Tools',
      description: 'We use NetSuite platform tools and the modules available in your account.',
      tabs: [
        { label: 'Scripting', items: ['SuiteScript 2.x', 'SuiteScript 1.0', 'JavaScript'] },
        { label: 'Workflow / Build', items: ['SuiteFlow', 'SuiteBuilder', 'custom records', 'forms'] },
        { label: 'Integrations', items: ['SuiteTalk (SOAP)', 'REST', 'RESTlets', 'webhooks'] },
        { label: 'Reporting', items: ['saved searches', 'SuiteAnalytics', 'consolidated dashboards'] },
        { label: 'Finance Modules', items: ['OneWorld subsidiaries', 'intercompany features', 'revenue recognition features where included in your NetSuite license'] },
        { label: 'Packaging / DevOps', items: ['SuiteCloud Development Framework (SDF)', 'bundles', 'sandbox', 'version control'] },
      ],
    },
    caseStudy: netsuiteCaseStudy(),
    faq: [
      {
        question: 'What kind of NetSuite work do you take on?',
        answer:
          'We customize and extend Oracle NetSuite with SuiteScript, SuiteFlow, custom records, integrations, and reporting. ERP work beyond NetSuite falls under ERP software development, while software outside the ERP falls under general software development.',
      },
      {
        question: 'Can you help with multi-subsidiary and intercompany setups?',
        answer:
          'Yes. We can automate intercompany transactions and allocations and build reporting across subsidiaries, within the features included in your NetSuite license.',
      },
      {
        question: 'Can you integrate NetSuite with payroll, CRM, or bank systems?',
        answer:
          "Yes, through SuiteTalk, REST, RESTlets, or middleware. What is possible depends on each system's API, access, and terms.",
      },
      {
        question: 'Will our month-end close get faster?',
        answer:
          'Reducing manual work can shorten the close process, but we do not promise a specific number of days. The result depends on your process and data as well as the customizations.',
      },
      {
        question: 'Do we own the customizations and code?',
        answer:
          'Ownership of the customizations and code we write is defined in your contract. The NetSuite account and license remain your subscription with Oracle.',
      },
      {
        question: 'Do you work with local companies on NetSuite?',
        answer:
          'Yes. We work with services firms and distributors across Tampa Bay. On-site sessions can be arranged.',
      },
      {
        question: 'How do we start?',
        answer:
          'We start with a discovery call and a review of your account and close process. Sandbox builds follow before production deployment.',
      },
    ],
    finalTitle: 'Make NetSuite Fit Your Business in Tampa',
    finalDescription:
      'Tell us where time is spent if your close process still depends on spreadsheets. We will start with a review of your account.',
  }),
  raleigh: buildPage({
    breadcrumbLabel: 'NetSuite Development · Raleigh',
    badge: 'NetSuite Development · Raleigh',
    heading: 'NetSuite Development in Raleigh',
    description:
      'For a subscription business, the challenge is getting closed deals and product usage into NetSuite without manual re-entry. Syntecho provides NetSuite development services in Raleigh that connect CRM and product data to billing workflows, with SuiteScript handling the required custom logic.',
    bullets: [
      'CRM-to-NetSuite integrations that can turn closed deals into sales orders',
      'Usage and subscription data connected to billing through SuiteTalk or REST',
      'Saved searches and reporting for recurring revenue across finance and sales',
    ],
    ctaLabel: 'Talk to Us About Your NetSuite Project',
    ctaMicrocopy: 'SuiteScript & SuiteFlow · Integration-ready',
    trustStats: [
      { value: '50+', label: 'Projects Delivered' },
      { value: 'SuiteScript 1.0 / 2.x', label: 'Scripts & Workflows', valueClassName: 'text-base md:text-lg' },
      { value: 'Integration-Ready', label: 'SuiteTalk · REST · RESTlet', valueClassName: 'text-base md:text-lg' },
      { value: 'Upgrade-Aware', label: 'Built with NetSuite Releases in Mind', valueClassName: 'text-base md:text-lg' },
    ],
    trustSummary:
      'As a NetSuite development company in Raleigh, we work with both engineering and finance teams.',
    trustLine:
      'We build scripts, workflows, reporting, and integrations around your NetSuite account and quote-to-cash process.',
    painTitle: 'Where Stock NetSuite Falls Short',
    painDescription:
      'Picture a 150-person SaaS company that sells annual contracts with usage-based overages. When a deal closes in the CRM, someone in finance recreates it as a sales order in NetSuite. Each month, an engineer exports usage from the product database, and a billing analyst converts it into invoice lines in a spreadsheet. Sales and finance report recurring revenue differently, and the board deck waits while the numbers are reconciled.',
    painItems: [
      {
        title: 'Does not fit the process.',
        description:
          'Contract terms such as ramps and overages do not map neatly to standard sales orders.',
      },
      {
        title: 'Manual exports instead of integration.',
        description:
          'Deals and usage data move between systems manually each month.',
      },
      {
        title: 'Customizations can break after changes.',
        description:
          'Quick scripts written to patch billing may fail when fields or related logic change.',
      },
      {
        title: 'Reporting gaps.',
        description:
          'Recurring revenue is maintained in separate spreadsheets by sales and finance.',
      },
    ],
    painFooter:
      'The goal is a quote-to-cash flow in which each system passes the required data to the next, with NetSuite serving as the finance system of record.',
    servicesTitle: 'NetSuite & ERP Technology Services in Raleigh',
    servicesDescription:
      'Beyond NetSuite development — the ERP, enterprise, data, cloud, software, and technology consulting services that help Raleigh businesses connect and modernize core operations.',
    servicesItems: netsuiteMdServices('raleigh'),
    differentiatorsTitle: 'Why Work With Syntecho',
    differentiators: [
      {
        title: 'A NetSuite Development Company in Raleigh',
        description:
          'Integration and scripting are handled together so CRM field changes can be reviewed against the billing logic.',
      },
      {
        title: 'Process-First',
        description:
          'We map how a deal moves into billing and revenue reporting before changing the account, then build around that flow.',
      },
      {
        title: 'Integration-Ready',
        description:
          'SuiteTalk, REST, and RESTlets can connect NetSuite to CRM and product data where the required APIs and access are available, reducing manual re-entry.',
      },
      {
        title: 'Upgrade-Aware',
        description:
          'We document customizations and test them in sandbox before production deployment and release checks. Ownership of the code we write is defined in your contract, while the NetSuite account and license remain your subscription with Oracle.',
      },
    ],
    processTitle: 'How We Work',
    processDescription:
      'Our Raleigh NetSuite development process has five stages, with development and testing performed in sandbox before production deployment.',
    processSteps: [
      {
        number: '01',
        title: 'Discovery & NetSuite Review',
        description:
          'We review your quote-to-cash flow and the data held by each system. Deliverable: scope and requirements.',
      },
      {
        number: '02',
        title: 'Design & Architecture',
        description:
          'We define field mappings and the integration design. Deliverable: design and architecture.',
      },
      {
        number: '03',
        title: 'Build in Sandbox',
        description:
          'We build integrations and scripts against sandbox data. Deliverable: working customizations.',
      },
      {
        number: '04',
        title: 'Test & Deploy',
        description:
          'We test billing runs alongside the current process before deployment. Deliverable: deployed, documented customizations.',
      },
      {
        number: '05',
        title: 'Support & Maintain',
        description:
          'We monitor sync jobs and provide support through NetSuite releases. Deliverable: support and roadmap.',
      },
    ],
    techStack: {
      title: 'Platform and Tools',
      description: 'We use NetSuite platform tools alongside the APIs available from your product and CRM.',
      tabs: [
        { label: 'Scripting', items: ['SuiteScript 2.x', 'SuiteScript 1.0', 'JavaScript'] },
        { label: 'Workflow / Build', items: ['SuiteFlow', 'SuiteBuilder', 'custom records', 'forms'] },
        { label: 'Integrations', items: ['SuiteTalk (SOAP)', 'REST', 'RESTlets', 'webhooks'] },
        { label: 'Reporting', items: ['saved searches', 'SuiteAnalytics', 'recurring revenue dashboards'] },
        { label: 'Surrounding Systems', items: ['CRM APIs', 'product databases', 'middleware'] },
        { label: 'Packaging / DevOps', items: ['SuiteCloud Development Framework (SDF)', 'sandbox', 'version control'] },
      ],
    },
    caseStudy: netsuiteCaseStudy(),
    faq: [
      {
        question: 'What does NetSuite customization cover?',
        answer:
          'NetSuite customization means extending Oracle NetSuite with SuiteScript, SuiteFlow, custom records, integrations, and reporting so it fits your process. ERP work beyond NetSuite falls under ERP software development, while other software falls under general software development.',
      },
      {
        question: 'Can NetSuite handle subscription and usage-based billing?',
        answer:
          'It can, depending on the features included in your NetSuite license and the required customization. We use scripts and integrations to connect contract terms and usage data to billing workflows.',
      },
      {
        question: 'Can you connect NetSuite to our CRM and product database?',
        answer:
          "Yes, through SuiteTalk, REST, RESTlets, or middleware. What is possible depends on each system's API, access, and terms.",
      },
      {
        question: 'Will customizations survive NetSuite upgrades?',
        answer:
          'We reduce the risk with SuiteScript 2.x, SDF, documentation, and sandbox testing before releases. Oracle controls the platform, so we do not promise that customizations will never need adjustment.',
      },
      {
        question: 'Do we own the customizations and code?',
        answer:
          'Ownership of the customizations and code we write is defined in your contract. The NetSuite account and license remain your subscription with Oracle.',
      },
      {
        question: 'Do you work with local companies on NetSuite?',
        answer:
          'Yes. We work with SaaS companies and life sciences firms across the Research Triangle. On-site sessions can be arranged.',
      },
      {
        question: 'How do we start?',
        answer:
          'We start with a discovery call and a review of how a deal moves through billing and revenue reporting today. Sandbox builds follow before production deployment.',
      },
    ],
    finalTitle: 'Make NetSuite Fit Your Business in Raleigh',
    finalDescription:
      'Tell us how your quote-to-cash flow works today if billing still depends on manual re-entry. We will start with a review.',
  }),
  nashville: buildPage({
    breadcrumbLabel: 'NetSuite Development · Nashville',
    badge: 'NetSuite Development · Nashville',
    heading: 'NetSuite Development in Nashville',
    description:
      'Standard NetSuite workflows cover common processes, but your business may depend on exceptions and custom rules. Syntecho provides NetSuite development services in Nashville using SuiteScript, SuiteFlow, and SuiteTalk integrations built around your process.',
    bullets: [
      'SuiteScript and SuiteFlow customization, including custom records and forms',
      'SuiteTalk and REST integrations with systems around NetSuite',
      'Upgrade-aware customizations and ongoing support',
    ],
    ctaLabel: 'Talk to Us About Your NetSuite Project',
    ctaMicrocopy: 'SuiteScript & SuiteFlow · Integration-ready',
    trustStats: [
      { value: 'SuiteScript 1.0 / 2.x', label: 'Scripts & Workflows', valueClassName: 'text-base md:text-lg' },
      { value: 'Integration-Ready', label: 'SuiteTalk · REST · RESTlet', valueClassName: 'text-base md:text-lg' },
      { value: 'Upgrade-Aware', label: 'Built with NetSuite Releases in Mind', valueClassName: 'text-base md:text-lg' },
    ],
    trustSummary:
      'Our NetSuite development services in Nashville cover scripts, workflows, saved searches, and integrations built around how your business operates.',
    trustLine:
      'We build scripts, workflows, reporting, and integrations around your NetSuite account and business processes.',
    painTitle: 'Where Stock NetSuite Falls Short',
    painDescription:
      'Out of the box, NetSuite covers standard workflows. Gaps appear where your process is more specific. Picture a Nashville medical supply distributor selling to clinics and surgery centers. Health system customers send orders over EDI, and staff enter them manually. Negotiated prices sit in a spreadsheet, which can lead to invoice discrepancies and short payments.',
    painItems: [
      {
        title: 'Does not fit the process.',
        description:
          'Standard records and forms do not match how you sell and bill, so teams build workarounds.',
      },
      {
        title: 'Manual exports instead of integration.',
        description:
          'Orders and shipments move through CSV files or manual re-entry instead of a direct connection to other systems.',
      },
      {
        title: 'Customizations can break after upgrades.',
        description:
          'Undocumented SuiteScript 1.0 scripts may fail or behave differently after a NetSuite release.',
      },
      {
        title: 'Reporting gaps.',
        description:
          'The saved searches leadership needs are not available, so rebates and margins are rebuilt manually.',
      },
    ],
    painFooter:
      'The work starts with SuiteScript and SuiteFlow shaped around your process, plus integrations that reduce manual re-entry.',
    servicesTitle: 'NetSuite & ERP Technology Services in Nashville',
    servicesDescription:
      'Beyond NetSuite development — the ERP, enterprise, data, cloud, software, and technology consulting services that help Nashville businesses connect and modernize core operations.',
    servicesItems: netsuiteMdServices('nashville'),
    differentiatorsTitle: 'Why Work With Syntecho',
    differentiators: [
      {
        title: 'A NetSuite Development Company in Nashville',
        description:
          'SuiteScript, SuiteFlow, records, and integrations are handled by one team that starts with your existing account.',
      },
      {
        title: 'Process-First',
        description:
          'We map how your team sells and bills before changing NetSuite, then build the required customizations around that process.',
      },
      {
        title: 'Integration-Ready',
        description:
          'SuiteTalk and RESTlets can connect NetSuite with CRM, e-commerce, 3PL, and finance systems where the required APIs and access are available.',
      },
      {
        title: 'Upgrade-Aware',
        description:
          'We document customizations and test them in sandbox before production deployment and release checks. Ownership of the code we write is defined in your contract, while the NetSuite account and license remain your subscription with Oracle.',
      },
    ],
    processTitle: 'How We Work',
    processDescription:
      'The process has five stages, with development and testing performed in sandbox before production deployment.',
    processSteps: [
      {
        number: '01',
        title: 'Discovery & NetSuite Review',
        description:
          'We review your account and the customizations already in it. Deliverable: scope and requirements.',
      },
      {
        number: '02',
        title: 'Design & Architecture',
        description:
          'We define the SuiteScript or SuiteFlow solution and the integration plan. Deliverable: design and architecture.',
      },
      {
        number: '03',
        title: 'Build in Sandbox',
        description:
          'We build and refine scripts and integrations in your NetSuite sandbox. Deliverable: working customizations.',
      },
      {
        number: '04',
        title: 'Test & Deploy',
        description:
          'We test in sandbox, then deploy to production through SDF or a bundle. Deliverable: deployed, documented customizations.',
      },
      {
        number: '05',
        title: 'Support & Maintain',
        description:
          'We provide monitoring, documentation, and release checks as NetSuite changes. Deliverable: support and roadmap.',
      },
    ],
    techStack: {
      title: 'Platform and Tools',
      description: 'We use NetSuite platform tools and the APIs available from surrounding systems.',
      tabs: [
        { label: 'Scripting', items: ['SuiteScript 2.x', 'SuiteScript 1.0', 'JavaScript'] },
        { label: 'Workflow / Build', items: ['SuiteFlow', 'SuiteBuilder', 'custom records', 'fields', 'forms'] },
        { label: 'Integrations', items: ['SuiteTalk (SOAP)', 'REST', 'RESTlets', 'webhooks'] },
        { label: 'Reporting', items: ['saved searches', 'SuiteAnalytics dashboards'] },
        { label: 'Packaging / DevOps', items: ['SuiteCloud Development Framework (SDF)', 'bundles', 'sandbox', 'version control'] },
        { label: 'Surrounding Systems', items: ['CRM', 'e-commerce', '3PL/WMS', 'payment and bank connectors through middleware or iPaaS, subject to provider access'] },
      ],
    },
    caseStudy: netsuiteCaseStudy(),
    faq: [
      {
        question: 'What does NetSuite customization involve?',
        answer:
          'NetSuite customization means extending Oracle NetSuite with SuiteScript, SuiteFlow, custom records, SuiteTalk or REST integrations, reporting, and SuiteApps. ERP work on other or custom platforms falls under ERP software development, while other software falls under general software development.',
      },
      {
        question: 'What can you customize in NetSuite?',
        answer:
          'We can customize SuiteScript 2.x and legacy 1.0 scripts, SuiteFlow workflows, custom records and forms, saved searches and SuiteAnalytics, integrations, SuiteApps, and bundles. This can include order-to-cash and billing workflows.',
      },
      {
        question: 'Can you integrate NetSuite with our other systems?',
        answer:
          "Yes, through SuiteTalk (SOAP), REST, RESTlets, or middleware for CRM, e-commerce, 3PL and WMS, payment, and bank systems. What is possible depends on each system's API, access, and terms.",
      },
      {
        question: 'Will customizations survive NetSuite upgrades?',
        answer:
          'We reduce upgrade risk with SuiteScript 2.x, SDF, documentation, and sandbox testing before releases. Oracle controls the platform, so we do not promise that customizations will never need adjustment.',
      },
      {
        question: 'Do we own the customizations and code?',
        answer:
          'Ownership of the customizations and code we build is defined in your contract, while the NetSuite account and license remain your subscription with Oracle.',
      },
      {
        question: 'Do you work with Nashville companies on NetSuite?',
        answer:
          'Yes. We work with distributors, wholesale and retail companies, manufacturers, service firms, and finance teams in the Nashville area. On-site sessions can be arranged.',
      },
      {
        question: 'How do we start?',
        answer:
          'We start with a discovery session focused on your account and integrations. Design and sandbox development follow before production deployment.',
      },
    ],
    finalTitle: 'Make NetSuite Fit Your Business in Nashville',
    finalDescription:
      'Tell us whether you need a new customization or cleanup of legacy scripts. We will scope the work around your existing NetSuite account.',
  }),
  'west-palm-beach': buildPage({
    breadcrumbLabel: 'NetSuite Development · West Palm Beach',
    badge: 'NetSuite Development · West Palm Beach',
    heading: 'NetSuite Development in West Palm Beach',
    description:
      'Standard NetSuite workflows cover common processes, but selling through direct, marketplace, and wholesale channels can require additional logic. Syntecho provides NetSuite development services in West Palm Beach using SuiteScript, SuiteFlow, and integrations built around your commerce processes.',
    bullets: [
      'Shopify and Amazon order integrations with NetSuite, subject to platform API access',
      'Inventory synchronization between storefront and warehouse systems',
      'Saved searches for payout and refund reconciliation',
    ],
    ctaLabel: 'Talk to Us About Your NetSuite Project',
    ctaMicrocopy: 'SuiteScript & SuiteFlow · Integration-ready',
    trustStats: [
      { value: 'SuiteScript 1.0 / 2.x', label: 'Scripts & Workflows', valueClassName: 'text-base md:text-lg' },
      { value: 'Integration-Ready', label: 'SuiteTalk · REST · RESTlet', valueClassName: 'text-base md:text-lg' },
      { value: 'Upgrade-Aware', label: 'Built with NetSuite Releases in Mind', valueClassName: 'text-base md:text-lg' },
    ],
    trustSummary:
      'Our NetSuite development services in West Palm Beach cover order logic, integrations, reporting, and month-end workflows around your existing account.',
    trustLine:
      'We build scripts, workflows, reporting, and integrations around your NetSuite account and commerce processes.',
    painTitle: 'Where Stock NetSuite Falls Short',
    painDescription:
      'Picture a West Palm Beach home goods brand selling direct through Shopify and Amazon while also shipping wholesale orders to boutiques. Orders reach NetSuite through a nightly CSV, so inventory updates lag. Returns are refunded in Shopify but credited in NetSuite manually. At month end, the controller matches marketplace payouts to bank deposits line by line because fees and refunds arrive netted together.',
    painItems: [
      {
        title: 'Does not fit the process.',
        description:
          'Wholesale terms and direct-to-consumer orders require different rules, while standard forms may treat them alike.',
      },
      {
        title: 'Manual exports instead of integration.',
        description:
          'Storefront orders arrive through nightly CSV files, so inventory updates are delayed.',
      },
      {
        title: 'Customizations can break after upgrades.',
        description:
          'A legacy SuiteScript 1.0 order import may fail after a NetSuite release.',
      },
      {
        title: 'Reporting gaps.',
        description:
          'Marketplace payouts are matched to bank deposits in a spreadsheet, with fees reconciled manually.',
      },
    ],
    painFooter:
      'The goal is to connect orders, refunds, and settlement data to NetSuite where platform access supports it, with reconciliation handled through saved searches.',
    servicesTitle: 'NetSuite & ERP Technology Services in West Palm Beach',
    servicesDescription:
      'Beyond NetSuite development — the ERP, enterprise, data, cloud, software, and technology consulting services that help West Palm Beach businesses connect and modernize core operations.',
    servicesItems: netsuiteMdServices('west-palm-beach'),
    differentiatorsTitle: 'Why Work With Syntecho',
    differentiators: [
      {
        title: 'A NetSuite Development Company in West Palm Beach',
        description:
          'Order integrations and reconciliation scripts are handled together so platform changes can be reviewed against the accounting logic.',
      },
      {
        title: 'Process-First',
        description:
          'We map how an order moves from checkout through settlement and accounting before changing NetSuite, then build around that process.',
      },
      {
        title: 'Integration-Ready',
        description:
          'SuiteTalk and RESTlets can connect NetSuite to storefront and 3PL systems where the required APIs and access are available, reducing manual order entry.',
      },
      {
        title: 'Upgrade-Aware',
        description:
          'Legacy import scripts can be migrated to SuiteScript 2.x and tested in sandbox. Ownership of the code we write is defined in your contract, while the NetSuite account and license remain your subscription with Oracle.',
      },
    ],
    processTitle: 'How We Work',
    processDescription:
      'The process has five stages, with development and testing performed in sandbox before production deployment.',
    processSteps: [
      {
        number: '01',
        title: 'Discovery & NetSuite Review',
        description:
          'We review your account and how each sales channel reaches it today. Deliverable: scope and requirements.',
      },
      {
        number: '02',
        title: 'Design & Architecture',
        description:
          'We define field mappings for each channel and the design for scripts and workflows. Deliverable: design and architecture.',
      },
      {
        number: '03',
        title: 'Build in Sandbox',
        description:
          'We build integrations and scripts in your NetSuite sandbox using sample orders. Deliverable: working customizations.',
      },
      {
        number: '04',
        title: 'Test & Deploy',
        description:
          'We test representative orders and payouts in sandbox, then deploy through SDF. Deliverable: deployed, documented customizations.',
      },
      {
        number: '05',
        title: 'Support & Maintain',
        description:
          'We monitor integration jobs and review scripts around NetSuite releases. Deliverable: support and roadmap.',
      },
    ],
    techStack: {
      title: 'Platform and Tools',
      description: 'We use NetSuite platform tools alongside the commerce-platform APIs available to your account.',
      tabs: [
        { label: 'Scripting', items: ['SuiteScript 2.x', 'SuiteScript 1.0', 'JavaScript'] },
        { label: 'Workflow / Build', items: ['SuiteFlow', 'SuiteBuilder', 'custom records', 'forms'] },
        { label: 'Integrations', items: ['SuiteTalk (SOAP)', 'REST', 'RESTlets', 'webhooks'] },
        { label: 'Reporting', items: ['saved searches', 'SuiteAnalytics dashboards'] },
        { label: 'Packaging / DevOps', items: ['SuiteCloud Development Framework (SDF)', 'bundles', 'sandbox', 'version control'] },
        { label: 'Surrounding Systems', items: ['Shopify', 'Amazon Seller Central', '3PL/WMS', 'bank and payment connectors, subject to provider access'] },
      ],
    },
    caseStudy: netsuiteCaseStudy(),
    faq: [
      {
        question: 'What is NetSuite customization?',
        answer:
          'NetSuite customization means extending Oracle NetSuite with SuiteScript, SuiteFlow, custom records, integrations, and reporting so it fits your process. ERP work on other platforms falls under ERP software development, while other software falls under general software development.',
      },
      {
        question: 'Can NetSuite sync with Shopify and Amazon?',
        answer:
          "Yes, through SuiteTalk, REST, or middleware where the relevant platform access is available. What can synchronize and how often depends on each platform's API, access, and terms.",
      },
      {
        question: 'Can you help reconcile marketplace payouts in NetSuite?',
        answer:
          'Yes. Where settlement data is available, we can bring it into NetSuite as custom records and build saved searches to support payout, fee, refund, and bank-deposit reconciliation.',
      },
      {
        question: 'Will customizations survive NetSuite upgrades?',
        answer:
          'We reduce upgrade risk by using SuiteScript 2.x and checking customizations in sandbox around releases. Oracle controls the platform, so we do not promise that customizations will never need adjustment.',
      },
      {
        question: 'Do we own the customizations and code?',
        answer:
          'Ownership of the customizations and code we deliver is defined in your contract, while the NetSuite account and license remain your subscription with Oracle.',
      },
      {
        question: 'Do you work with West Palm Beach companies on NetSuite?',
        answer:
          'Yes. Our office is in downtown West Palm Beach, and we work with retailers and distributors across South Florida. On-site sessions can be arranged.',
      },
      {
        question: 'How do we start?',
        answer:
          'We start with a discovery call about your sales channels and a review of your NetSuite account. Sandbox development follows before production deployment.',
      },
    ],
    finalTitle: 'Make NetSuite Fit Your Business in West Palm Beach',
    finalDescription:
      'Tell us where orders or financial data still move manually. We will scope the work around your existing NetSuite account.',
  }),
} satisfies Record<string, NetSuiteDevelopmentPageConfig>

export const netsuiteSmallBusinessPageConfig = buildPage({
  breadcrumbLabel: 'NetSuite Development Small Business',
  badge: 'NetSuite Development for Small Business',
  heading: 'NetSuite Development for Small Business',
  description:
    'NetSuite can support the basics, but a small business may still end up doing too much by hand. Syntecho provides right-sized custom NetSuite development for small teams and budgets: automate the most time-consuming manual tasks first, then add more as the business grows.',
  bullets: [
    'Right-sized SuiteScript automations for the tasks that consume the most time',
    'Practical integrations with the tools you already use, without unnecessary engineering',
    'Scoped to your budget and team: start small, then expand over time',
  ],
  trustStats: [
    commonTrustStats[0],
    {
      value: 'Right-Sized — Scoped to Your Team and Budget',
      valueClassName: 'text-base md:text-lg',
    },
    commonTrustStats[2],
    {
      value: 'Start Small — Quick Wins First · Grow Over Time · SOC 2-Aware',
      valueClassName: 'text-base md:text-lg',
    },
  ],
  trustLine:
    'Small businesses rarely need everything at once. We develop the NetSuite customizations that matter now and leave room to expand the account over time.',
  painDescription:
    'A small business on NetSuite often gets the basics working first, then runs into processes the default setup does not cover. With no in-house developer and a tight budget, manual workarounds can stay in place longer than they should. Here is where those limitations quietly cost you.',
  painItems: [
    {
      title: 'The default setup may not cover every process.',
      description:
        'Common cases work, while exceptions are handled by hand because there may be no one in-house to build the customization.',
    },
    {
      title: 'A few tasks consume hours every week.',
      description:
        'The same manual exports and re-keying repeat, and a small team feels that operational drag quickly.',
    },
    {
      title: 'NetSuite and your other tools may not exchange data.',
      description:
        'Without a practical integration, information is copied by hand between NetSuite and the apps you already use.',
    },
    {
      title: 'Oversized proposals may not fit the business.',
      description:
        'Enterprise-scale scope can price a small business out, so nothing gets built and the manual work continues.',
    },
  ],
  painFooter:
    'Right-sized NetSuite development addresses these limits: automate the tasks that matter most first, at a scope a small business can realistically approve.',
  servicesTitle: 'NetSuite Technology Services for Small Businesses',
  servicesDescription:
    'Beyond NetSuite development — the ERP, data, cloud, support, and automation services that help small businesses connect finance and operations.',
  servicesItems: smallBusinessServices,
  differentiatorsTitle: 'Why Develop NetSuite With Syntecho',
  differentiators: [
    {
      title: 'NetSuite Developers',
      description:
        'Teams fluent in SuiteScript, SuiteFlow, and the NetSuite data model, so discovery begins with platform context rather than from scratch.',
    },
    {
      title: 'Integration-Ready',
      description:
        'RESTlets, SuiteTalk, iPaaS, and your other systems connected from the start rather than added later.',
    },
    {
      title: 'Right-Sized',
      description:
        'Scoped to what a small business needs now and built to SuiteScript best practices so it can survive release updates and grow later.',
    },
    {
      title: 'Built for Your Processes',
      description:
        'Your workflows, approvals, and records on NetSuite. The platform adapts to the business, not the other way around.',
    },
  ],
  faq: [
    {
      question: 'What does NetSuite development for a small business look like?',
      answer:
        'Right-sized customization on the platform. We start with the most painful manual task, automate it, and add more over time so the work fits a small budget and team. The default NetSuite setup gives you native features to configure; development adds SuiteScript, custom records, and integrations on top. It is not an enterprise project and not a full ERP built from scratch.',
    },
    {
      question: 'What NetSuite work can you do?',
      answer:
        'SuiteScript, SuiteFlow workflows, custom records and fields, saved searches, RESTlet and SuiteTalk integrations, SuiteCommerce, and implementation or optimization. We take on both new builds and cleanups of existing accounts.',
    },
    {
      question: 'Can you integrate NetSuite with our other systems?',
      answer:
        'Yes. We build two-way integrations through RESTlets, SuiteTalk, and iPaaS tools, and handle the data migration that goes with them, so NetSuite and your other systems stay in sync.',
    },
    {
      question: 'Are you an official NetSuite partner?',
      answer:
        'We are a NetSuite development team that works inside your account using SuiteScript best practices and SOC 2-aware development practices. We do not claim official partner status or certifications we cannot verify. Ask us about our current standing, and we will answer directly.',
    },
    {
      question: 'Is custom NetSuite development affordable for a small business?',
      answer:
        'It can be, when it is right-sized. We start with a small scope and the tasks that cost the most time, give you a clear estimate by phase, and add more only as needed. The point is proportionate work that pays its way, not the cheapest possible build.',
    },
    {
      question: 'How long does a NetSuite project take?',
      answer:
        'The timeline depends on the scope of the scripting, customization, and integrations. Most work runs in phases, is built and tested in a sandbox first, and is then bundled to production so usable improvements can go live before everything is finished.',
    },
    {
      question: 'Can you fix or rebuild broken NetSuite customizations?',
      answer:
        'Yes. We audit the account, refactor scripts toward best practices, and resolve conflicts that break customizations during release updates so the account holds up through upgrades.',
    },
    {
      question: 'How do we start?',
      answer:
        'Start with a free scoping call. We review your account, processes, integrations, and data, then send an estimate with a milestone plan before development begins.',
    },
  ],
  finalTitle: 'Make NetSuite Fit Your Small Business',
  finalDescription:
    'Tell us which tasks take the most time on NetSuite. We will scope a right-sized fix a small business can realistically approve, starting with the highest-impact one.',
})

export const netsuiteSmallBusinessFaqs = netsuiteSmallBusinessPageConfig.faq.items
