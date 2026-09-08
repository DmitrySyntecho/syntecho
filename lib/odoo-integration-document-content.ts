import { BarChart3, Brain, Briefcase, Building2, Calculator, Cloud, Shield } from 'lucide-react';
import type { OdooIntegrationPageConfig } from '@/components/odoo-integration/odoo-integration-page';

const guaranteeLine = 'Odoo developers · Integration-ready · Free scoping';

const commonTechStack = {
  title: 'Tech Stack',
  tabs: [
    {
      label: 'Odoo Platform',
      items: ['Python', 'Odoo ORM', 'models', 'XML views', 'QWeb', 'Odoo Studio'],
    },
    {
      label: 'Frontend / Website',
      items: ['OWL framework', 'Odoo Website and eCommerce', 'portals', 'JavaScript', 'HTML/CSS'],
    },
    {
      label: 'Integrations',
      items: ['XML-RPC', 'JSON-RPC', 'REST controllers', 'connectors', 'iPaaS', 'EDI'],
    },
    {
      label: 'Data & Migration',
      items: ['CSV/XML import', 'ETL', 'data migration', 'version upgrades', 'reconciliation'],
    },
    {
      label: 'Reporting / Analytics',
      items: ['QWeb reports', 'Odoo dashboards', 'pivot and KPIs', 'external BI'],
    },
    {
      label: 'DevOps / Security',
      items: [
        'Odoo.sh / Docker',
        'staging',
        'Git version control',
        'access rights and record rules',
        'SOC 2-aware practices',
      ],
    },
  ],
};

const dallasTechStack = {
  title: 'Tech Stack',
  tabs: [
    commonTechStack.tabs[0],
    commonTechStack.tabs[1],
    commonTechStack.tabs[2],
    commonTechStack.tabs[3],
    {
      label: 'Reporting / Analytics',
      items: ['QWeb reports', 'Odoo dashboards', 'consolidated pivot and KPIs', 'external BI'],
    },
    commonTechStack.tabs[5],
  ],
};

const cityTrustStats = [
  {
    value: '50+ Odoo Integrations & Customizations Delivered',
    valueClassName: 'text-xl md:text-2xl',
  },
  {
    value: 'Custom-Fit — Your Operations, Your Odoo',
    valueClassName: 'text-base md:text-lg',
  },
  {
    value: 'Integrations — XML-RPC · JSON-RPC · REST · Connectors',
    valueClassName: 'text-base md:text-lg',
  },
  {
    value: 'Odoo Framework — Modules · QWeb · OWL · SOC 2-Aware',
    valueClassName: 'text-base md:text-lg',
  },
];

const newYorkTrustStats = [
  cityTrustStats[0],
  {
    value: 'Custom-Fit — Your Processes, Your Odoo',
    valueClassName: 'text-base md:text-lg',
  },
  cityTrustStats[2],
  cityTrustStats[3],
];

const clevelandTrustStats = newYorkTrustStats;

const dallasTrustStats = [
  cityTrustStats[0],
  {
    value: 'Custom-Fit — Your Entities on One Odoo',
    valueClassName: 'text-base md:text-lg',
  },
  cityTrustStats[2],
  cityTrustStats[3],
];

const smallBusinessTrustStats = [
  {
    value: '50+ Odoo Integrations & Customizations Delivered',
    valueClassName: 'text-xl md:text-2xl',
  },
  {
    value: 'Right-Sized — Scoped to Your Team and Budget',
    valueClassName: 'text-base md:text-lg',
  },
  {
    value: 'Integrations — XML-RPC · JSON-RPC · REST · Connectors',
    valueClassName: 'text-base md:text-lg',
  },
  {
    value: 'Odoo Framework — Modules · QWeb · OWL · SOC 2-Aware',
    valueClassName: 'text-base md:text-lg',
  },
];

function cityBusinessServices(citySlug: string, cityName: string): OdooIntegrationPageConfig['businessServices'] {
  return {
    title: `Our Business Systems Services in ${cityName}`,
    description: 'Beyond Odoo — ERP, accounting, and the integrations that connect your business apps.',
    items: [
      {
        title: 'ERP Software Development',
        description: 'Custom ERP platforms that unify your core business operations.',
        href: `/erp-software-development/${citySlug}`,
        icon: Building2,
      },
      {
        title: 'NetSuite Development',
        description: 'Implementation, customization, and integration of NetSuite.',
        href: `/netsuite-development/${citySlug}`,
        icon: Briefcase,
      },
      {
        title: 'Accounting Software Development',
        description: 'Custom accounting, invoicing, and financial management systems.',
        href: `/accounting-software-development/${citySlug}`,
        icon: Calculator,
      },
      {
        title: 'Data Analytics',
        description: 'Turn your Odoo and business data into dashboards and reporting.',
        href: `/data-analytics/${citySlug}`,
        icon: BarChart3,
      },
      {
        title: 'Cloud Migration',
        description: 'Host and scale your Odoo and business systems in the cloud.',
        href: `/cloud-migration/${citySlug}`,
        icon: Cloud,
      },
      {
        title: 'IT Consulting',
        description: 'Strategy and architecture for connected business systems.',
        href: `/it-consulting/${citySlug}`,
        icon: Briefcase,
      },
    ],
  };
}

function cityOdooServices(title: string): OdooIntegrationPageConfig['odooServices'] {
  return {
    title,
    description:
      'What our Odoo integration team builds, either as standalone work or as one connected Odoo development program.',
    items: [
      {
        title: 'Custom Odoo Modules',
        description: 'custom apps, models, and business logic built in Python and the Odoo ORM.',
      },
      {
        title: 'Customization & Studio',
        description: 'fields, views, workflows, and QWeb reports built through Odoo Studio and code where needed.',
      },
      {
        title: 'Odoo Integrations',
        description: 'XML-RPC, JSON-RPC, REST, and connectors to your other systems.',
      },
      {
        title: 'E-commerce & Website',
        description: 'Odoo eCommerce, Website, and customer or vendor portals.',
      },
      {
        title: 'Reporting & BI',
        description: 'QWeb reports, dashboards, KPIs, and external BI connections.',
      },
      {
        title: 'Implementation & Migration',
        description: 'customized implementations, version upgrades, migration planning, and data migration.',
      },
    ],
  };
}

function buildPage(config: OdooIntegrationPageConfig): OdooIntegrationPageConfig {
  return config;
}

const smallBusinessServices = {
  title: 'Business Technology Services for Small Businesses',
  description: 'Beyond Odoo — ERP, cloud, data, and practical technology support for growing businesses.',
  items: [
    {
      title: 'ERP for Small Businesses',
      description: 'Unify finance, inventory, sales, and operations on one business management system.',
      href: '/erp/small-business',
      icon: Building2,
    },
    {
      title: 'Data Analytics',
      description: 'Turn data from across your business into clear dashboards and actionable reporting.',
      href: '/data-analytics/small-business',
      icon: BarChart3,
    },
    {
      title: 'Cloud Migration',
      description: 'Move business systems to reliable, affordable, and low-maintenance cloud infrastructure.',
      href: '/cloud-migration/small-business',
      icon: Cloud,
    },
    {
      title: 'IT Consulting',
      description: 'Plan your systems, integrations, and technology roadmap around your growth goals.',
      href: '/it-consulting/small-business',
      icon: Briefcase,
    },
    {
      title: 'AI Consulting',
      description: 'Identify practical ways to automate routine work and improve business processes with AI.',
      href: '/ai-consulting/small-business',
      icon: Brain,
    },
    {
      title: 'IT Support',
      description: 'Keep Odoo and your connected day-to-day systems stable, secure, and available.',
      href: '/it-support/small-business',
      icon: Shield,
    },
  ],
} satisfies OdooIntegrationPageConfig['businessServices'];

const newYorkPainPoints = {
  title: 'When Stock Odoo Stops Fitting',
  description:
    'Most companies start with Odoo close to stock. That works until their processes, integrations, reporting, and approval paths outgrow what the standard apps cover. When teams start relying on spreadsheets and manual steps around Odoo, the platform needs deliberate development instead of more workarounds.',
  items: [
    {
      title: 'Stock Odoo does not match every process.',
      description:
        'Standard apps cover common cases, while the parts specific to your business move into spreadsheets and manual steps.',
    },
    {
      title: 'Work happens outside Odoo.',
      description:
        'When standard apps do not cover the workflow, teams export, edit, and re-import data, and Odoo stops functioning as the main system of record.',
    },
    {
      title: 'Odoo and other systems do not exchange data reliably.',
      description:
        'Without an integration layer, teams re-key data between Odoo and other tools, so the numbers do not fully agree.',
    },
    {
      title: 'One-off customization can become fragile.',
      description:
        'Modules added without a plan can break during version upgrades, so every Odoo upgrade puts important workflows at risk, especially under New York audit and security-review expectations.',
    },
  ],
  footer:
    'Proper Odoo development extends the platform with custom modules and integrations designed for upgrades, so Odoo fits your processes instead of forcing your team to work around the software.',
} satisfies OdooIntegrationPageConfig['painPoints'];

const houstonPainPoints = {
  title: 'When Stock Odoo Stops Fitting',
  description:
    'Most companies start with Odoo close to stock. That works until engineering workflows, production flows, procurement processes, integrations, reporting, and approval paths outgrow what the standard apps cover. When teams start relying on spreadsheets and manual steps around Odoo, the platform needs deliberate development instead of more workarounds.',
  items: [
    {
      title: 'Stock Odoo does not match every operation.',
      description:
        'Standard apps cover common cases, while engineering, BOM, production, procurement, and field-service-specific work moves into spreadsheets and manual steps.',
    },
    {
      title: 'Work happens outside Odoo.',
      description:
        'When standard apps do not cover the workflow, teams export, edit, and re-import data, and Odoo stops functioning as the main system of record.',
    },
    {
      title: 'Odoo and other systems do not exchange data reliably.',
      description:
        'Without an integration layer, teams re-key data between Odoo and engineering, procurement, inventory, field-service, finance, and reporting tools, so the numbers do not fully agree.',
    },
    {
      title: 'One-off customization can become fragile.',
      description:
        'Modules added without a plan can break during version upgrades, so every Odoo upgrade puts important production, procurement, and field-service workflows at risk.',
    },
  ],
  footer:
    'Proper Odoo development extends the platform with custom modules and integrations designed for upgrades, so Odoo fits your operations instead of forcing your team to work around the software.',
} satisfies OdooIntegrationPageConfig['painPoints'];

const clevelandPainPoints = {
  title: 'When Stock Odoo Stops Fitting',
  description:
    'Most companies start with Odoo close to stock. That works until processes, integrations, reporting, and approval paths outgrow what the standard apps cover. When teams start relying on spreadsheets and manual steps around Odoo, the platform needs deliberate development instead of more workarounds.',
  items: [
    {
      title: 'Stock Odoo does not match every process.',
      description:
        'Standard apps cover common cases, while the parts specific to your business stay in spreadsheets and older tools you were trying to replace.',
    },
    {
      title: 'Work happens outside Odoo.',
      description:
        'When standard apps do not cover the workflow, teams export, edit, and re-import data, and Odoo stops functioning as the main system of record.',
    },
    {
      title: 'Odoo and other systems do not exchange data reliably.',
      description:
        'Without an integration layer, teams re-key data between Odoo and other tools, so the numbers do not fully agree.',
    },
    {
      title: 'One-off customization can become fragile.',
      description:
        'Modules added without a plan can break during version upgrades, so every Odoo upgrade can turn into avoidable rework.',
    },
  ],
  footer:
    'Proper Odoo development extends the platform with custom modules and integrations designed for upgrades, so Odoo fits your operations instead of forcing your team to work around the software.',
} satisfies OdooIntegrationPageConfig['painPoints'];

const dallasPainPoints = {
  title: 'When Stock Odoo Stops Fitting',
  description:
    'Most companies start with Odoo close to stock. That works until entities, brands, inter-company flows, integrations, reporting, and approval paths outgrow what the standard apps cover. When teams start relying on spreadsheets and manual steps around Odoo, the platform needs deliberate development instead of more workarounds.',
  items: [
    {
      title: 'Stock Odoo does not match every operation.',
      description:
        'Standard apps cover common cases, while entity-specific work, inter-company flows, and consolidated reporting move into spreadsheets and manual steps.',
    },
    {
      title: 'Work happens outside Odoo.',
      description:
        'When standard apps do not cover the workflow, teams export, edit, and re-import data, and Odoo stops functioning as the main system of record.',
    },
    {
      title: 'Odoo and other systems do not exchange data reliably.',
      description:
        'Without an integration layer, teams re-key data between Odoo and other tools, and figures do not reconcile cleanly across companies.',
    },
    {
      title: 'One-off customization can become fragile.',
      description:
        'Modules added without a plan can break during version upgrades, so every Odoo upgrade can put important multi-company workflows at risk.',
    },
  ],
  footer:
    'Proper Odoo development extends the platform with custom modules and integrations designed for upgrades, so Odoo fits your operations instead of forcing your team to work around the software.',
} satisfies OdooIntegrationPageConfig['painPoints'];

export const odooIntegrationSmallBusinessPageConfig = buildPage({
  hero: {
    breadcrumbLabel: 'Odoo ERP Integration Services for Small Business in the USA',
    badge: 'Odoo ERP Integration Services for Small Business in the USA',
    heading: 'Odoo for Small Business',
    description:
      'Stock Odoo can cover the basics, but a small business can still end up doing plenty by hand. Syntecho provides right-sized Odoo integration services for small businesses, developing customizations and integrations that fit a small team, a real budget, and the workflows that should return value first.',
    bullets: [
      'Right-sized Odoo modules, customizations, and app configuration in Python and QWeb',
      'Odoo integrations (XML-RPC/JSON-RPC, REST, connectors) with the tools you already run',
      'Scoped to your budget and team: start small, grow into more over time',
    ],
    ctaLabel: 'Talk to Us About Your Odoo',
    ctaMicrocopy: guaranteeLine,
    trustStats: smallBusinessTrustStats,
  },
  trustLine:
    'Odoo integration services for small businesses: custom modules, API integrations, reporting, migration, and right-sized customization that replace spreadsheet-heavy workarounds instead of forcing a small team into enterprise scope. Small businesses often start with stock Odoo until reporting, approvals, integrations, or data quality outgrow the standard apps. We build the modules and integrations that close that gap without overbuilding.',
  businessServices: smallBusinessServices,
  painPoints: {
    title: 'When Stock Odoo Stops Fitting',
    description:
      'Most small businesses start with Odoo close to stock. That works until reporting, approvals, integrations, or key workflows outgrow what the standard apps cover. When teams start relying on exports, spreadsheets, and manual steps around Odoo, the platform needs deliberate development instead of more workarounds.',
    items: [
      {
        title: 'Odoo does not match every process.',
        description:
          'Standard apps cover common cases, while the parts specific to your business move into spreadsheets and manual steps.',
      },
      {
        title: 'Work keeps happening outside Odoo.',
        description:
          'When standard apps do not cover a task, your team exports, edits, and re-imports data, and Odoo stops functioning as the main system of record.',
      },
      {
        title: 'Odoo and your other tools do not exchange data reliably.',
        description:
          'Without an integration layer, data gets re-keyed between systems, so the numbers do not fully agree.',
      },
      {
        title: 'Enterprise-scale proposals can miss the budget.',
        description:
          'Small teams often need the highest-value workflow first, not a broad implementation that exceeds the current budget and delays useful work.',
      },
    ],
    footer:
      'Proper Odoo development extends the platform with custom modules and integrations designed for upgrades, so Odoo fits your operations instead of forcing your team to work around the software.',
  },
  differentiators: {
    title: 'Why Build Odoo Integrations With Syntecho',
    items: [
      {
        title: 'Odoo Developers',
        description:
          'teams fluent in Python, the Odoo ORM, QWeb, and OWL, so discovery starts with a clear understanding of how the platform works.',
      },
      {
        title: 'Integration-Ready',
        description: 'XML-RPC, JSON-RPC, REST, and connectors planned with your other systems from the start.',
      },
      {
        title: 'Right-Sized',
        description:
          'scoped to what your business needs now and built to Odoo best practices, so version upgrades are less likely to disrupt core workflows.',
      },
      {
        title: 'Built for Your Process',
        description: 'workflows, approvals, and records shaped around how your business runs on Odoo.',
      },
    ],
  },
  process: {
    title: 'How We Work',
    steps: [
      {
        number: '01',
        title: 'Discovery & Odoo Audit',
        description:
          'processes, current Odoo setup, customizations, integrations, data, users, access rules, budget constraints, value priorities, and applicable requirements audit. The engagement begins with a free scoping call. Deliverable: scope plus module and integration map.',
      },
      {
        number: '02',
        title: 'Design & Solution Model',
        description:
          'modules, customizations, data flow, reporting, integration approach, migration path, value priority, and upgrade considerations. Deliverable: solution design plus prototype.',
      },
      {
        number: '03',
        title: 'Develop in Sprints',
        description:
          'modules, customizations, configuration, and reporting built in a staging environment. Deliverable: tested increments each sprint.',
      },
      {
        number: '04',
        title: 'Integrate & Test',
        description:
          'API integrations and connectors wired, data migration validated, access rules checked, and staging tests completed. Deliverable: tested integrations plus validated migration.',
      },
      {
        number: '05',
        title: 'Deploy & Support',
        description:
          'final validation, production deployment on Odoo.sh or on-premises infrastructure, user onboarding, monitoring, and ongoing improvement. Deliverable: monitoring under the agreed SLA plus roadmap.',
      },
    ],
  },
  techStack: commonTechStack,
  faq: {
    title: 'FAQ',
    items: [
      {
        question: 'What does Odoo development and integration include, and how is it different from stock Odoo?',
        answer:
          'Odoo development and integration includes the modules, customizations, reports, migrations, and integrations we build on the Odoo platform so it fits your operations. Stock Odoo covers standard cases; a full custom ERP from scratch is a separate kind of project.',
      },
      {
        question: 'What Odoo work can you do?',
        answer:
          'Custom modules in Python, Studio and code customization, QWeb reports, XML-RPC/JSON-RPC and REST integrations and connectors, eCommerce and Website, implementation, data migration, and version upgrades.',
      },
      {
        question: 'Can you integrate Odoo with our other systems?',
        answer:
          'Yes. We use XML-RPC, JSON-RPC, and REST controllers plus connectors to CRM, e-commerce, payment, shipping, finance, and BI tools, with two-way integrations and data migration.',
      },
      {
        question: 'Are you an official Odoo partner?',
        answer:
          'We are an Odoo development team that works to Odoo best practices on a SOC 2-aware setup. We do not claim an official Odoo Partner tier unless it has been confirmed, and the Community versus Enterprise licensing decision remains your responsibility. We will confirm our current status with you directly.',
      },
      {
        question: 'Is custom Odoo development affordable for a small business?',
        answer:
          'It can be, when the work is right-sized. We start with a small scope and the tasks with the clearest operational value, give you an estimate by phase, and expand only when the business case is clear. You grow into a larger system instead of paying for one up front.',
      },
      {
        question: 'How long does an Odoo project take?',
        answer:
          'The timeline depends on the scope of modules, integrations, migration, data quality, and testing needs. We work in a staging environment first, then deploy to production on Odoo.sh or on-premises infrastructure.',
      },
      {
        question: 'Can you fix or rebuild broken Odoo customizations?',
        answer:
          'Yes. We audit the instance, refactor modules toward Odoo best practices, and resolve conflicts that can break during upgrades.',
      },
      {
        question: 'How do we start?',
        answer:
          'Start with a free scoping call. We review your Odoo setup, processes, customizations, integrations, migration needs, licensing context, value priorities, and constraints, then send a plan and estimate before development begins.',
      },
    ],
  },
  finalCta: {
    title: 'Make Odoo Fit How Your Small Business Operates',
    description:
      'Tell us what you need on Odoo: a custom module, a customization, an integration, a migration, or an implementation. We will scope the highest-value work first with developers who know the platform.',
    ctaLabel: 'Talk to Us About Your Odoo',
  },
});

export const odooIntegrationSmallBusinessFaqs = odooIntegrationSmallBusinessPageConfig.faq.items;

function cityFaqs(
  canIntegrateQuestion: string,
  canIntegrateAnswer: string,
  marketQuestion: string,
  marketAnswer: string,
  howStartAnswer: string,
): OdooIntegrationPageConfig['faq']['items'] {
  return [
    {
      question: 'What does Odoo development and integration include, and how is it different from stock Odoo?',
      answer:
        'Odoo development and integration includes the modules, customizations, reports, migrations, and integrations we build on the Odoo platform so it fits your operations. Stock Odoo covers standard cases; a full custom ERP from scratch is a separate kind of project.',
    },
    {
      question: 'What Odoo work can you do?',
      answer:
        'Custom modules in Python, Studio and code customization, QWeb reports, XML-RPC/JSON-RPC and REST integrations and connectors, eCommerce and Website, implementation, data migration, and version upgrades.',
    },
    {
      question: canIntegrateQuestion,
      answer: canIntegrateAnswer,
    },
    {
      question: 'Are you an official Odoo partner?',
      answer:
        'We are an Odoo development team that works to Odoo best practices on a SOC 2-aware setup. We do not claim an official Odoo Partner tier unless it has been confirmed, and the Community versus Enterprise licensing decision remains your responsibility. We will confirm our current status with you directly.',
    },
    {
      question: marketQuestion,
      answer: marketAnswer,
    },
    {
      question: 'How long does an Odoo project take?',
      answer:
        'The timeline depends on the scope of modules, integrations, migration, data quality, and testing needs. We work in a staging environment first, then deploy to production on Odoo.sh or on-premises infrastructure.',
    },
    {
      question: 'Can you fix or rebuild broken Odoo customizations?',
      answer:
        'Yes. We audit the instance, refactor modules toward Odoo best practices, and resolve conflicts that can break during upgrades.',
    },
    {
      question: 'How do we start?',
      answer: howStartAnswer,
    },
  ];
}

export const odooIntegrationCityPages = {
  chicago: buildPage({
    hero: {
      breadcrumbLabel: 'Odoo Integration Services in Chicago for Connected Workflows',
      badge: 'Odoo Integration Services in Chicago for Connected Workflows',
      heading: 'Odoo Integration Services in Chicago for Connected Workflows',
      description:
        'Stock Odoo can cover standard cases, but Chicago manufacturers, distributors, and logistics teams often need workflows, integrations, reporting, and controls that standard apps do not fully cover. Syntecho provides Odoo integration services in Chicago, developing modules, customizations, integrations, reporting, and migration work around production, warehouse, and distribution operations.',
      bullets: [
        'Odoo modules, customizations, and app configuration in Python and QWeb',
        'Odoo integrations (XML-RPC/JSON-RPC, REST, connectors) with your other systems, plus data migration',
        'Built for complex operations: manufacturing, multi-warehouse, and multi-company Odoo',
      ],
      ctaLabel: 'Talk to Us About Your Odoo',
      ctaMicrocopy: guaranteeLine,
      trustStats: cityTrustStats,
    },
    trustLine:
      'Odoo integration services for growing operations: connectors, custom modules, API integrations, reporting, and migration work that make Odoo fit manufacturing, warehouse, and distribution flows instead of forcing those operations into stock apps. Syntecho is an Odoo development company in Chicago that builds and integrates on the platform rather than only installing it. Chicago companies often use Odoo alongside manufacturing, warehouse, distribution, shipping, finance, and reporting needs that standard apps do not cover cleanly. We build the modules, integrations, and migration plans that make Odoo fit the operation.',
    businessServices: cityBusinessServices('chicago', 'Chicago'),
    odooServices: cityOdooServices('Odoo Integration Services in Chicago'),
    differentiators: {
      title: 'Why Build Odoo Integrations With Syntecho',
      items: [
        {
          title: 'Odoo Developers',
          description:
            'teams fluent in Python, the Odoo ORM, QWeb, and OWL, so discovery starts with a clear understanding of how the platform works.',
        },
        {
          title: 'Integration-Ready',
          description: 'XML-RPC, JSON-RPC, REST, and connectors planned with your other systems from the start.',
        },
        {
          title: 'Designed for Upgrades',
          description:
            'modules and customizations built to Odoo best practices so version upgrades are less likely to disrupt core workflows.',
        },
        {
          title: 'Built for Your Operations',
          description:
            'production, warehouse, approval, inventory, and reporting flows shaped around how your business runs on Odoo.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      steps: [
        {
          number: '01',
          title: 'Discovery & Odoo Audit',
          description:
            'processes, current Odoo setup, customizations, integrations, data, users, access rules, manufacturing or warehouse context, and applicable requirements audit. The engagement begins with a free scoping call. Deliverable: scope plus module and integration map.',
        },
        {
          number: '02',
          title: 'Design & Solution Model',
          description:
            'modules, customizations, data flow, reporting, integration approach, migration path, and upgrade considerations. Deliverable: solution design plus prototype.',
        },
        {
          number: '03',
          title: 'Develop in Sprints',
          description:
            'modules, customizations, configuration, and reporting built in a staging environment. Deliverable: tested increments each sprint.',
        },
        {
          number: '04',
          title: 'Integrate & Test',
          description:
            'API integrations and connectors wired, data migration validated, access rules checked, and staging tests completed. Deliverable: tested integrations plus validated migration.',
        },
        {
          number: '05',
          title: 'Deploy & Support',
          description:
            'final validation, production deployment on Odoo.sh or on-premises infrastructure, user onboarding, monitoring, and ongoing improvement. Deliverable: monitoring under the agreed SLA plus roadmap.',
        },
      ],
    },
    techStack: commonTechStack,
    faq: {
      title: 'FAQ',
      items: cityFaqs(
        'Can you integrate Odoo with our warehouse, shipping, and finance systems?',
        'Yes. We use XML-RPC, JSON-RPC, and REST controllers plus connectors to WMS, shipping, e-commerce, finance, and BI tools, with two-way integrations and data migration.',
        'Do you work with Chicago manufacturers, distributors, and logistics companies?',
        'Yes. We work with Chicago manufacturing, distribution, logistics, and warehouse operations that need custom modules, integrations, migration work, and Odoo setups designed to hold up as they scale.',
        'Start with a free scoping call. We review your Odoo setup, processes, customizations, integrations, migration needs, licensing context, and constraints, then send a plan and estimate before development begins.',
      ),
    },
    finalCta: {
      title: 'Make Odoo Fit How You Operate in Chicago',
      description:
        'Tell us what you need on Odoo: a custom module, a customization, an integration, a migration, or an implementation. We will scope it with developers who know the platform.',
      ctaLabel: 'Talk to Us About Your Odoo',
    },
  }),
  'new-york': buildPage({
    hero: {
      breadcrumbLabel: 'Odoo Integration Services in New York for Connected Workflows',
      badge: 'Odoo Integration Services in New York for Connected Workflows',
      heading: 'Odoo Integration Services in New York for Connected Workflows',
      description:
        'Stock Odoo can cover the basics, but New York teams often need workflows, integrations, reporting, and controls that standard apps do not fully cover. Syntecho provides Odoo integration services in New York, developing modules, customizations, integrations, reporting, and migration work around your operating model.',
      bullets: [
        'Odoo modules, customizations, and app configuration in Python and QWeb',
        'Odoo integrations (XML-RPC/JSON-RPC, REST, connectors) with your other systems, plus data migration',
        'Built for New York Odoo deployments: mid-market, high-growth, and security-review aware',
      ],
      ctaLabel: 'Talk to Us About Your Odoo',
      ctaMicrocopy: guaranteeLine,
      trustStats: newYorkTrustStats,
    },
    trustLine:
      'Odoo integration services for growing companies: connectors, custom modules, API integrations, reporting, and migration work that make Odoo fit the operation instead of forcing the operation into stock apps. Syntecho is an Odoo development company in New York that builds and integrates on the platform rather than only installing it. New York companies often use Odoo alongside processes, systems, and reporting needs that standard apps do not cover cleanly. We build the modules, integrations, and migration plans that make Odoo fit the operation.',
    painPoints: newYorkPainPoints,
    businessServices: cityBusinessServices('new-york', 'New York'),
    differentiators: {
      title: 'Why Build Odoo Integrations With Syntecho',
      items: [
        {
          title: 'Odoo Developers',
          description:
            'teams fluent in Python, the Odoo ORM, QWeb, and OWL, so discovery starts with a clear understanding of how the platform works.',
        },
        {
          title: 'Integration-Ready',
          description: 'XML-RPC, JSON-RPC, REST, and connectors planned with your other systems from the start.',
        },
        {
          title: 'Designed for Upgrades',
          description:
            'modules and customizations built to Odoo best practices so version upgrades are less likely to disrupt core workflows.',
        },
        {
          title: 'Built for Your Processes',
          description: 'workflows, approvals, records, and reporting shaped around how your business runs on Odoo.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      steps: [
        {
          number: '01',
          title: 'Discovery & Odoo Audit',
          description:
            'processes, current Odoo setup, customizations, integrations, data, users, access rules, security-review expectations, and applicable requirements audit. The engagement begins with a free scoping call. Deliverable: scope plus module and integration map.',
        },
        {
          number: '02',
          title: 'Design & Solution Model',
          description:
            'modules, customizations, data flow, reporting, integration approach, migration path, and upgrade considerations. Deliverable: solution design plus prototype.',
        },
        {
          number: '03',
          title: 'Develop in Sprints',
          description:
            'modules, customizations, configuration, and reporting built in a staging environment. Deliverable: tested increments each sprint.',
        },
        {
          number: '04',
          title: 'Integrate & Test',
          description:
            'API integrations and connectors wired, data migration validated, access rules checked, and staging tests completed. Deliverable: tested integrations plus validated migration.',
        },
        {
          number: '05',
          title: 'Deploy & Support',
          description:
            'final validation, production deployment on Odoo.sh or on-premises infrastructure, user onboarding, monitoring, and ongoing improvement. Deliverable: monitoring under the agreed SLA plus roadmap.',
        },
      ],
    },
    techStack: commonTechStack,
    faq: {
      title: 'FAQ',
      items: cityFaqs(
        'Can you integrate Odoo with our other systems?',
        'Yes. We use XML-RPC/JSON-RPC and REST controllers plus connectors to your CRM, e-commerce, payment, shipping, and BI tools, with two-way integrations and data migration.',
        'Do you work with New York companies on Odoo?',
        'Yes. We work with SMB and mid-market Odoo instances in distribution, retail, manufacturing, and services that need custom modules, integrations, migration work, and a setup designed with security review in mind.',
        'Start with a free scoping call. We review your Odoo setup, processes, customizations, integrations, migration needs, licensing context, and constraints, then send a plan and estimate before development begins.',
      ),
    },
    finalCta: {
      title: 'Make Odoo Fit How You Operate in New York',
      description:
        'Tell us what you need on Odoo: a custom module, a customization, an integration, a migration, or an implementation. We will scope it with developers who know the platform.',
      ctaLabel: 'Talk to Us About Your Odoo',
    },
  }),
  houston: buildPage({
    hero: {
      breadcrumbLabel: 'Odoo Integration Services in Houston for Connected Workflows',
      badge: 'Odoo Integration Services in Houston for Connected Workflows',
      heading: 'Odoo Integration Services in Houston for Connected Workflows',
      description:
        'Stock Odoo can cover standard cases, but Houston energy, industrial, manufacturing, and field-service teams often need workflows, integrations, reporting, and controls that standard apps do not fully cover. Syntecho provides Odoo integration services in Houston, developing modules, customizations, integrations, reporting, and migration work around engineering, production, procurement, and field-service operations.',
      bullets: [
        'Odoo modules, customizations, and app configuration in Python and QWeb',
        'Odoo integrations (XML-RPC/JSON-RPC, REST, connectors) with your other systems, plus data migration',
        'Built for industrial operations: engineering, production, procurement, field service, and multi-entity Odoo',
      ],
      ctaLabel: 'Talk to Us About Your Odoo',
      ctaMicrocopy: guaranteeLine,
      trustStats: cityTrustStats,
    },
    trustLine:
      'Odoo integration services for industrial operations: connectors, custom modules, API integrations, reporting, and migration work that make Odoo fit engineering, production, procurement, and field-service flows instead of forcing those operations into stock apps. Syntecho is an Odoo development company in Houston that builds and integrates on the platform rather than only installing it. Houston companies often use Odoo alongside engineering, production, procurement, field-service, inventory, finance, and reporting needs that standard apps do not cover cleanly. We build the modules, integrations, and migration plans that make Odoo fit the operation.',
    painPoints: houstonPainPoints,
    businessServices: cityBusinessServices('houston', 'Houston'),
    differentiators: {
      title: 'Why Build Odoo Integrations With Syntecho',
      items: [
        {
          title: 'Odoo Developers',
          description:
            'teams fluent in Python, the Odoo ORM, QWeb, and OWL, so discovery starts with a clear understanding of how the platform works.',
        },
        {
          title: 'Integration-Ready',
          description: 'XML-RPC/JSON-RPC, REST, and connectors to your other systems from the start.',
        },
        {
          title: 'Designed for Upgrades',
          description:
            'modules and customizations built to Odoo best practices so version upgrades are less likely to disrupt core workflows.',
        },
        {
          title: 'Built for Your Operations',
          description:
            'engineering, production, procurement, field-service, inventory, and reporting flows shaped around how your business runs on Odoo.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      steps: [
        {
          number: '01',
          title: 'Discovery & Odoo Audit',
          description:
            'processes, current Odoo setup, customizations, integrations, data, users, access rules, engineering, production, procurement, or field-service context, and applicable requirements audit. The engagement begins with a free scoping call. Deliverable: scope plus module and integration map.',
        },
        {
          number: '02',
          title: 'Design & Solution Model',
          description:
            'modules, customizations, data flow, reporting, integration approach, migration path, and upgrade considerations. Deliverable: solution design plus prototype.',
        },
        {
          number: '03',
          title: 'Develop in Sprints',
          description:
            'modules, customizations, configuration, and reporting built in a staging environment. Deliverable: tested increments each sprint.',
        },
        {
          number: '04',
          title: 'Integrate & Test',
          description:
            'API integrations and connectors wired, data migration validated, access rules checked, and staging tests completed. Deliverable: tested integrations plus validated migration.',
        },
        {
          number: '05',
          title: 'Deploy & Support',
          description:
            'final validation, production deployment on Odoo.sh or on-premises infrastructure, user onboarding, monitoring, and ongoing improvement. Deliverable: monitoring under the agreed SLA plus roadmap.',
        },
      ],
    },
    techStack: commonTechStack,
    faq: {
      title: 'FAQ',
      items: cityFaqs(
        'Can you integrate Odoo with our engineering, procurement, and field systems?',
        'Yes. We use XML-RPC, JSON-RPC, and REST controllers plus connectors to engineering, procurement, inventory, field-service, finance, and BI tools, with two-way integrations and data migration.',
        'Do you work with Houston energy and industrial companies?',
        'Yes. We work with Houston energy, industrial, manufacturing, engineering, and field-service operations that need custom modules for production, BOMs, procurement, inventory, integrations, migration work, and Odoo setups designed to hold up as they scale.',
        'Start with a free scoping call. We review your Odoo setup, processes, customizations, integrations, migration needs, licensing context, and constraints, then send a plan and estimate before development begins.',
      ),
    },
    finalCta: {
      title: 'Make Odoo Fit How You Operate in Houston',
      description:
        'Tell us what you need on Odoo: a custom module, a customization, an integration, a migration, or an implementation. We will scope it with developers who know the platform.',
      ctaLabel: 'Talk to Us About Your Odoo',
    },
  }),
  cleveland: buildPage({
    hero: {
      breadcrumbLabel: 'Odoo Integration Services in Cleveland for Connected Workflows',
      badge: 'Odoo Integration Services in Cleveland for Connected Workflows',
      heading: 'Odoo Integration Services in Cleveland for Connected Workflows',
      description:
        'For a lean Cleveland team, Odoo only makes sense when it reduces the spreadsheet-and-legacy patchwork instead of adding another system to maintain. Syntecho provides Odoo integration services in Cleveland, developing modules, customizations, integrations, reporting, and migration work around the processes that should return value first.',
      bullets: [
        'Odoo modules, customizations, and app configuration in Python and QWeb',
        'Odoo integrations (XML-RPC/JSON-RPC, REST, connectors) with your other systems, plus data migration',
        'Scoped around payback: the highest-value customization and integration first',
      ],
      ctaLabel: 'Talk to Us About Your Odoo',
      ctaMicrocopy: guaranteeLine,
      trustStats: clevelandTrustStats,
    },
    trustLine:
      'Odoo integration services for lean Cleveland teams: connectors, custom modules, API integrations, reporting, and migration work that replace spreadsheet-heavy workarounds instead of forcing the operation into stock apps. Syntecho is an Odoo development company in Cleveland that builds and integrates on the platform rather than only installing it. Cleveland teams often need Odoo work scoped carefully around operational value. We build the modules, integrations, and migration plans that help Odoo replace spreadsheet-heavy processes instead of adding more manual work.',
    painPoints: clevelandPainPoints,
    businessServices: cityBusinessServices('cleveland', 'Cleveland'),
    differentiators: {
      title: 'Why Build Odoo Integrations With Syntecho',
      items: [
        {
          title: 'Odoo Developers',
          description:
            'teams fluent in Python, the Odoo ORM, QWeb, and OWL, so discovery starts with a clear understanding of how the platform works.',
        },
        {
          title: 'Integration-Ready',
          description: 'XML-RPC, JSON-RPC, REST, and connectors planned with your other systems from the start.',
        },
        {
          title: 'Designed for Upgrades',
          description:
            'modules and customizations built to Odoo best practices so version upgrades are less likely to disrupt core workflows.',
        },
        {
          title: 'Scoped for Payback',
          description:
            'the highest-value customization and integration first, so Odoo work is tied to a clear operational reason before you expand scope.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      steps: [
        {
          number: '01',
          title: 'Discovery & Odoo Audit',
          description:
            'processes, current Odoo setup, customizations, integrations, data, users, access rules, spreadsheet-heavy workarounds, value priorities, and applicable requirements audit. The engagement begins with a free scoping call. Deliverable: scope plus module and integration map.',
        },
        {
          number: '02',
          title: 'Design & Solution Model',
          description:
            'modules, customizations, data flow, reporting, integration approach, migration path, value priority, and upgrade considerations. Deliverable: solution design plus prototype.',
        },
        {
          number: '03',
          title: 'Develop in Sprints',
          description:
            'modules, customizations, configuration, and reporting built in a staging environment. Deliverable: tested increments each sprint.',
        },
        {
          number: '04',
          title: 'Integrate & Test',
          description:
            'API integrations and connectors wired, data migration validated, access rules checked, and staging tests completed. Deliverable: tested integrations plus validated migration.',
        },
        {
          number: '05',
          title: 'Deploy & Support',
          description:
            'final validation, production deployment on Odoo.sh or on-premises infrastructure, user onboarding, monitoring, and ongoing improvement. Deliverable: monitoring under the agreed SLA plus roadmap.',
        },
      ],
    },
    techStack: commonTechStack,
    faq: {
      title: 'FAQ',
      items: [
        {
          question: 'What does Odoo development and integration include, and how is it different from stock Odoo?',
          answer:
            'Odoo development and integration includes the modules, customizations, reports, migrations, and integrations we build on the Odoo platform so it fits your operations. Stock Odoo covers standard cases; a full custom ERP from scratch is a separate kind of project.',
        },
        {
          question: 'What Odoo work can you do?',
          answer:
            'Custom modules in Python, Studio and code customization, QWeb reports, XML-RPC/JSON-RPC and REST integrations and connectors, eCommerce and Website, implementation, data migration, and version upgrades.',
        },
        {
          question: 'Can you integrate Odoo with our other systems?',
          answer:
            'Yes. We use XML-RPC, JSON-RPC, and REST controllers plus connectors to CRM, e-commerce, payment, shipping, finance, and BI tools, with two-way integrations and data migration.',
        },
        {
          question: 'Are you an official Odoo partner?',
          answer:
            'We are an Odoo development team that works to Odoo best practices on a SOC 2-aware setup. We do not claim an official Odoo Partner tier unless it has been confirmed, and the Community versus Enterprise licensing decision remains your responsibility. We will confirm our current status with you directly.',
        },
        {
          question: 'How do we know the Odoo work will pay off?',
          answer:
            'We scope the customization or integration with the clearest operational value first and design it with upgrades in mind so future releases are less likely to create avoidable rework. We do not promise a savings percentage up front; we scope around payback, and you do not need your own Odoo developers to get started.',
        },
        {
          question: 'How long does an Odoo project take?',
          answer:
            'The timeline depends on the scope of modules, integrations, migration, data quality, and testing needs. We work in a staging environment first, then deploy to production on Odoo.sh or on-premises infrastructure.',
        },
        {
          question: 'Can you fix or rebuild broken Odoo customizations?',
          answer:
            'Yes. We audit the instance, refactor modules toward Odoo best practices, and resolve conflicts that can break during upgrades.',
        },
        {
          question: 'How do we start?',
          answer:
            'Start with a free scoping call. We review your Odoo setup, processes, customizations, integrations, migration needs, licensing context, value priorities, and constraints, then send a plan and estimate before development begins.',
        },
      ],
    },
    finalCta: {
      title: 'Make Odoo Fit How You Operate in Cleveland',
      description:
        'Tell us what you need on Odoo: a custom module, a customization, an integration, a migration, or an implementation. We will scope the highest-value work first with developers who know the platform.',
      ctaLabel: 'Talk to Us About Your Odoo',
    },
  }),
  dallas: buildPage({
    hero: {
      breadcrumbLabel: 'Odoo Integration Services in Dallas for Connected Workflows',
      badge: 'Odoo Integration Services in Dallas for Connected Workflows',
      heading: 'Odoo Integration Services in Dallas for Connected Workflows',
      description:
        'Stock Odoo can cover standard cases, but growing Dallas companies often need workflows, integrations, reporting, and controls that standard apps do not fully cover across multiple entities, brands, and operating units. Syntecho provides Odoo integration services in Dallas, developing modules, customizations, integrations, reporting, and migration work around multi-company operations, inter-company flows, and consolidated reporting.',
      bullets: [
        'Odoo modules, customizations, and app configuration in Python and QWeb',
        'Odoo integrations (XML-RPC/JSON-RPC, REST, connectors) with your other systems, plus data migration',
        'Built for multi-company operations: entities, brands, inter-company flows, and consolidated reporting on Odoo',
      ],
      ctaLabel: 'Talk to Us About Your Odoo',
      ctaMicrocopy: guaranteeLine,
      trustStats: dallasTrustStats,
    },
    trustLine:
      'Odoo integration services for multi-entity operations: connectors, custom modules, API integrations, reporting, and migration work that make Odoo fit multiple entities, brands, and operating units instead of forcing those structures into stock apps. Syntecho is an Odoo development company in Dallas that builds and integrates on the platform rather than only installing it. Dallas companies often run several entities, brands, or operating units on one Odoo setup, and standard configuration does not always keep those structures consistent. We build the modules, integrations, and migration plans that make Odoo fit the operation.',
    painPoints: dallasPainPoints,
    businessServices: cityBusinessServices('dallas', 'Dallas'),
    differentiators: {
      title: 'Why Build Odoo Integrations With Syntecho',
      items: [
        {
          title: 'Odoo Developers',
          description:
            'teams fluent in Python, the Odoo ORM, QWeb, and OWL, so discovery starts with a clear understanding of how the platform works.',
        },
        {
          title: 'Integration-Ready',
          description: 'XML-RPC, JSON-RPC, REST, and connectors planned with your other systems from the start.',
        },
        {
          title: 'Designed for Upgrades',
          description:
            'modules and customizations built to Odoo best practices so version upgrades are less likely to disrupt core workflows.',
        },
        {
          title: 'Built for Multi-Company',
          description:
            'entities, brands, inter-company flows, and consolidated reporting shaped around how your business runs on Odoo.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      steps: [
        {
          number: '01',
          title: 'Discovery & Odoo Audit',
          description:
            'processes, current Odoo setup, customizations, integrations, data, users, access rules, multi-company context, inter-company flows, reporting needs, and applicable requirements audit. The engagement begins with a free scoping call. Deliverable: scope plus module and integration map.',
        },
        {
          number: '02',
          title: 'Design & Solution Model',
          description:
            'modules, customizations, data flow, reporting, integration approach, migration path, multi-company structure, and upgrade considerations. Deliverable: solution design plus prototype.',
        },
        {
          number: '03',
          title: 'Develop in Sprints',
          description:
            'modules, customizations, configuration, and reporting built in a staging environment. Deliverable: tested increments each sprint.',
        },
        {
          number: '04',
          title: 'Integrate & Test',
          description:
            'API integrations and connectors wired, data migration validated, access rules checked, and staging tests completed. Deliverable: tested integrations plus validated migration.',
        },
        {
          number: '05',
          title: 'Deploy & Support',
          description:
            'final validation, production deployment on Odoo.sh or on-premises infrastructure, user onboarding, monitoring, and ongoing improvement. Deliverable: monitoring under the agreed SLA plus roadmap.',
        },
      ],
    },
    techStack: dallasTechStack,
    faq: {
      title: 'FAQ',
      items: cityFaqs(
        'Can you set up multi-company Odoo and integrate it with our other systems?',
        'Yes. We build multi-company and inter-company flows with consolidated reporting, and we use XML-RPC, JSON-RPC, and REST controllers plus connectors to CRM, e-commerce, payment, finance, and BI tools, with data migration.',
        'Do you work with Dallas multi-brand and multi-entity companies?',
        'Yes. We work with Dallas groups running several companies, entities, brands, or operating units on Odoo that need custom modules, inter-company flows, integrations, migration work, and consolidated reporting as they scale.',
        'Start with a free scoping call. We review your Odoo setup, processes, customizations, integrations, migration needs, licensing context, multi-company requirements, and constraints, then send a plan and estimate before development begins.',
      ),
    },
    finalCta: {
      title: 'Make Odoo Fit How You Operate in Dallas',
      description:
        'Tell us what you need on Odoo: a custom module, a customization, an integration, a migration, or a multi-company setup. We will scope it with developers who know the platform.',
      ctaLabel: 'Talk to Us About Your Odoo',
    },
  }),
};
