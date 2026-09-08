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
  trustStats: NetSuiteDevelopmentPageConfig['hero']['trustStats']
  trustLine?: string
  painDescription: string
  painItems: NetSuiteDevelopmentPageConfig['painPoints']['items']
  painFooter: string
  servicesTitle: string
  servicesDescription: string
  servicesItems: NetSuiteDevelopmentPageConfig['services']['items']
  differentiatorsTitle: string
  differentiators: NetSuiteDevelopmentPageConfig['differentiators']['items']
  processSteps?: NetSuiteDevelopmentPageConfig['process']['steps']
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
      ctaLabel: 'Talk to Us About Your Platform',
      ctaMicrocopy: guaranteeLine,
      trustStats: config.trustStats,
    },
    trustLine: config.trustLine,
    painPoints: {
      title: 'When the Default NetSuite Setup Stops Fitting',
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
      title: 'How We Build It',
      steps: config.processSteps ?? commonProcess,
    },
    techStack: commonTechStack,
    faq: {
      title: 'Frequently Asked Questions',
      items: config.faq,
    },
    finalCta: {
      title: config.finalTitle,
      description: config.finalDescription,
      ctaLabel: 'Talk to Us About Your Platform',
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
