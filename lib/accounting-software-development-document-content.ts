import {
  Bot,
  Building2,
  Cloud,
  Database,
  Shield,
} from 'lucide-react'
import type { AccountingSoftwareDevelopmentPageConfig } from '@/components/accounting-software-development/accounting-software-development-page'

const mainTrustStats = [
  { value: '50+ Custom Accounting Projects Delivered', valueClassName: 'text-xl md:text-2xl' },
  { value: 'Multi-Entity Architecture and Consolidation', valueClassName: 'text-base md:text-lg' },
  { value: 'QuickBooks · NetSuite · Sage · SAP Integrations', valueClassName: 'text-base md:text-lg' },
  { value: 'Full-Cycle Development and Ongoing Support', valueClassName: 'text-base md:text-lg' },
]

const cityTrustStats = {
  chicago: [
    { value: '50+ Custom Accounting Builds', valueClassName: 'text-xl md:text-2xl' },
    { value: 'Manufacturing · Logistics · Insurance', valueClassName: 'text-base md:text-lg' },
    { value: 'SAP · Dynamics · NetSuite · QuickBooks Integrations', valueClassName: 'text-base md:text-lg' },
    { value: 'Full-Cycle Development + Long-Term Support', valueClassName: 'text-base md:text-lg' },
  ],
  default: [
    { value: '50+ Custom Accounting Projects Delivered', valueClassName: 'text-xl md:text-2xl' },
    { value: 'Finance Teams · Multi-Entity · Custom Reporting', valueClassName: 'text-base md:text-lg' },
    { value: 'QuickBooks · NetSuite · Sage · SAP Integrations', valueClassName: 'text-base md:text-lg' },
    { value: 'Full-Cycle Development + Ongoing Support', valueClassName: 'text-base md:text-lg' },
  ],
}

const mainPainPoints = [
  { title: 'Multi-entity consolidation remains manual.', description: 'Subsidiaries, multiple currencies, and intercompany activity can require repeated exports and spreadsheet-based consolidation.' },
  { title: 'Required reports are unavailable.', description: 'Standard templates may not support the revenue, cost-center, cohort, or management reporting the organization needs.' },
  { title: 'Transaction volume strains the system.', description: 'Higher volumes can slow processing and month-end activities or expose platform and record limitations.' },
  { title: 'Integrations depend on manual entry.', description: 'Finance teams may re-enter data across accounting, CRM, and ERP systems, increasing reconciliation effort and the risk of inconsistencies.' },
]

const cityPainPoints = {
  chicago: [
    { title: 'A second plant complicates cost accounting.', description: 'QuickBooks can work well for one site. Add a facility, and per-plant cost allocation and inventory valuation may shift to spreadsheets.' },
    { title: 'Multi-entity consolidation by hand.', description: 'A holding company with operating subsidiaries means month-end becomes a manual merge across exports and currencies.' },
    { title: 'Inventory and the GL no longer reconcile.', description: 'Off-the-shelf inventory and accounting systems can drift apart, making reconciliation between the warehouse system and the books time-consuming.' },
    { title: 'The ERP and accounting systems are not integrated.', description: 'Data may need to be re-entered between SAP or Dynamics and the accounting system, causing the numbers to fall out of sync.' },
  ],
}

const mainDifferentiators = [
  { title: 'Designed for Growth', description: 'The architecture can be planned for additional entities, transaction volume, and reporting requirements.' },
  { title: 'Integration With Existing Systems', description: 'Integration requirements are designed around the accounting, ERP, CRM, and data platforms already in use.' },
  { title: 'Reporting Designed for Your Business', description: 'Custom reports, consolidations, and dashboards are designed around the organization’s financial and operational reporting needs.' },
  { title: 'Full-Cycle Delivery', description: 'Discovery, design, development, launch, and ongoing support are managed as one coordinated engagement.' },
]

const chicagoDifferentiators = [
  { title: 'Built to Scale', description: 'The data model handles more sites, entities, and transaction volume from day one, so adding a plant does not force a rebuild.' },
  { title: 'Fits Your ERP Stack', description: 'Integrates with SAP, Dynamics, NetSuite, and QuickBooks, with two-way sync instead of manual re-keying.' },
  { title: 'Cost & Inventory Reporting', description: 'Per-plant cost allocation, inventory valuation, margin, and consolidation reporting shaped to your operation.' },
  { title: 'Full-Cycle Ownership', description: 'Discovery, build, launch, and maintenance from one team, so the people who built it support it.' },
]

const mainProcess = [
  { number: '01', title: 'Discovery', description: 'We document current accounting workflows, pain points, reporting needs, and integration requirements. Deliverable: an assessment and integration map.' },
  { number: '02', title: 'Architecture', description: 'We design the data model, system architecture, and integration approach for the expected operating scale. Deliverable: architecture, data model, and project scope.' },
  { number: '03', title: 'Build', description: 'We develop the ledger, reporting, workflow, and integration components in iterative releases. Deliverable: testable modules and regular progress reviews.' },
  { number: '04', title: 'Launch & QA', description: 'We migrate data, test workflows, and validate balances and reporting before production release. Deliverable: a tested system, migrated data, and launch plan.' },
  { number: '05', title: 'Support', description: 'We provide production support, maintenance, and enhancements after launch. Deliverable: an agreed support plan or SLA.' },
]

const chicagoProcess = [
  { number: '01', title: 'Discovery', description: 'We map your workflow, where the current system is reaching its limits, and what it integrates with. Deliverable: written assessment and integration map.' },
  { number: '02', title: 'Architecture', description: 'We design a data model and integration plan for the scale you are growing into. Deliverable: data model and fixed-price scope.' },
  { number: '03', title: 'Build', description: 'We work in agile sprints, with working software available for review every two weeks. Deliverable: working ledger, cost and inventory, and integration modules in each sprint.' },
  { number: '04', title: 'Launch & QA', description: 'We migrate data, test the system, and validate it against an actual close before go-live. Deliverable: tested system, migrated history, and sign-off.' },
  { number: '05', title: 'Support', description: 'The same engineers stay on after launch. Deliverable: production SLA and ongoing maintenance.' },
]

const mainTechStack = {
  title: 'Technologies and Platforms We Use',
  tabs: [
    { label: 'Backend / Ledger', items: ['Node.js', 'Python', 'Java', '.NET', 'PostgreSQL', 'double-entry ledger architecture'] },
    { label: 'Frontend', items: ['React', 'Angular', 'TypeScript', 'data-grid tables', 'financial dashboards', 'charting'] },
    { label: 'Cloud / Infra', items: ['AWS', 'Azure', 'GCP', 'Kubernetes', 'Docker', 'Terraform'] },
    { label: 'Integrations', items: ['QuickBooks API', 'NetSuite SuiteScript', 'Sage', 'SAP S/4HANA', 'Xero', 'Plaid bank feeds'] },
    { label: 'Data / Reporting', items: ['Snowflake', 'dbt', 'BI / reporting layer', 'ETL pipelines', 'multi-entity consolidation'] },
    { label: 'Security', items: ['RBAC', 'encryption', 'audit logging', 'SSO with Auth0 or Okta', 'project-specific control requirements'] },
  ],
}

const chicagoTechStack = {
  title: 'Technologies and Platforms We Use',
  tabs: [
    { label: 'Backend / Ledger', items: ['Node.js', 'Python', 'Java', '.NET', 'PostgreSQL', 'double-entry ledger engine for high transaction volume'] },
    { label: 'Frontend', items: ['React', 'Angular', 'TypeScript', 'data-grid tables', 'financial dashboards'] },
    { label: 'Cloud / Infra', items: ['AWS', 'Azure', 'GCP', 'Kubernetes', 'Docker', 'Terraform'] },
    { label: 'Integrations', items: ['SAP S/4HANA', 'Microsoft Dynamics 365', 'NetSuite (SuiteScript)', 'QuickBooks API', 'Sage', 'EDI (two-way sync)'] },
    { label: 'Data / Reporting', items: ['Snowflake', 'dbt', 'BI / reporting layer', 'ETL', 'multi-entity and cost consolidation'] },
    { label: 'Security', items: ['RBAC', 'encryption', 'audit logging', 'SSO (Auth0 / Okta)'] },
  ],
}

function mainServices() {
  return [
    { title: 'ERP Software Development', description: 'Unify finance, operations, inventory, and reporting on one connected business platform.', href: '/erp-software-development', icon: Building2 },
    { title: 'Data Analytics', description: 'Turn accounting, cash flow, and operational data into clear dashboards and reports.', href: '/data-analytics', icon: Database },
    { title: 'AI Software Development', description: 'Automate invoice processing, reconciliation, forecasting, and finance workflows.', href: '/ai-software-development', icon: Bot },
    { title: 'Cloud Migration', description: 'Move accounting systems and financial data to secure, scalable cloud infrastructure.', href: '/cloud-migration', icon: Cloud },
    { title: 'Enterprise Software Development', description: 'Build large-scale finance systems, integrations, and workflow automation.', href: '/enterprise-software-development', icon: Building2 },
    { title: 'IT Security Services', description: 'Protect financial data, access controls, and compliance-sensitive business systems.', href: '/it-security-services', icon: Shield },
  ]
}

function cityServices(citySlug: string) {
  return [
    { title: 'ERP Software Development', description: 'Unify finance, operations, inventory, and reporting on one connected business platform.', href: '/erp-software-development', icon: Building2 },
    { title: 'Data Analytics', description: 'Turn accounting, cash flow, and operational data into clear dashboards and reports.', href: `/data-analytics/${citySlug}`, icon: Database },
    { title: 'AI Software Development', description: 'Automate invoice processing, reconciliation, forecasting, and finance workflows.', href: `/ai-software-development/${citySlug}`, icon: Bot },
    { title: 'Cloud Migration', description: 'Move accounting systems and financial data to secure, scalable cloud infrastructure.', href: `/cloud-migration/${citySlug}`, icon: Cloud },
    { title: 'Enterprise Software Development', description: 'Build large-scale finance systems, integrations, and workflow automation.', href: `/enterprise-software-development/${citySlug}`, icon: Building2 },
    { title: 'IT Security Services', description: 'Protect financial data, access controls, and compliance-sensitive business systems.', href: '/it-security-services', icon: Shield },
  ]
}

export const accountingMainFaqs = [
  {
    question: 'When do you need custom accounting software instead of QuickBooks or NetSuite?',
    answer:
      'Custom software is worth evaluating when existing tools no longer support the entity structure, transaction volume, integrations, or reporting requirements without substantial manual work. It is not automatically the right choice; the decision should follow a review of current workflows, limitations, and implementation effort.',
  },
  {
    question: 'How much does accounting software development cost?',
    answer:
      'Cost depends on scope, architecture, integrations, migration complexity, security requirements, and reporting needs. A focused integration or module typically requires less effort than a full multi-entity platform. Discovery is used to define the scope and prepare a project-specific budget estimate before development begins.',
  },
  {
    question: 'How long does it take to build?',
    answer:
      'The timeline depends on the system scope, integrations, migration requirements, security controls, and release strategy. A focused module can be delivered sooner than a complete accounting platform. We define a phased delivery plan during discovery and provide testable releases throughout development.',
  },
  {
    question: 'Can you integrate with our QuickBooks, NetSuite, Sage, or SAP?',
    answer:
      'Yes. We can integrate custom accounting software with QuickBooks, NetSuite, Sage, SAP, Xero, CRM, and ERP systems. The available synchronization direction, frequency, and data coverage depend on the source APIs, system constraints, and project requirements.',
  },
  {
    question: 'Can you handle multi-entity and multi-currency consolidation?',
    answer:
      'Yes. Multi-company and multi-currency consolidation, intercompany eliminations, and parent-subsidiary structures can be included in the data model and financial workflows. The exact consolidation logic is defined around the organization’s accounting policies and reporting requirements.',
  },
  {
    question: 'Will it migrate our existing data?',
    answer:
      'Yes. Migration can include historical transactions, the chart of accounts, open items, balances, and supporting reference data. The migrated system is validated against agreed financial controls and reporting outputs before production release.',
  },
  {
    question: 'How do you secure financial data?',
    answer:
      'Security requirements can include role-based access control, encryption, audit logging, and SSO through providers such as Auth0 or Okta. Access models, logging, data protection, and compliance controls are defined according to the organization’s policies and regulatory requirements.',
  },
  {
    question: 'Do you maintain it after launch?',
    answer:
      'Yes. Ongoing maintenance, production support, and enhancements can be provided after launch. The support model, service levels, responsibilities, and handoff process are agreed as part of the engagement.',
  },
]

function cityFaqs(cityName: string) {
  if (cityName === 'Chicago') {
    return [
      {
        question: 'When do Chicago companies need custom accounting software instead of QuickBooks or NetSuite?',
        answer:
          'When you have outgrown them. Off-the-shelf tools can handle a single operation well. Once you add a plant, run multi-entity consolidation, or need per-plant cost and inventory accounting, workarounds and spreadsheets become harder to manage. That is the point where a custom build may make sense.',
      },
      {
        question: 'How much does accounting software development cost in Chicago?',
        answer:
          'It depends on scope. A focused module or single integration typically costs less than a full multi-entity platform with cost accounting and ERP sync. Most custom builds fall in the low-to-mid six figures, driven by the number of entities, integrations, and reporting requirements. After discovery, you receive a fixed-price scope rather than an open-ended estimate.',
      },
      {
        question: 'How long does it take to build?',
        answer:
          'Most builds reach a working first release in a few months, then continue in two-week sprints. Discovery and architecture take two to four weeks. From there, you review working software in every sprint. The timeline depends on the number of entities, integrations, and reporting needs.',
      },
      {
        question: 'Can you integrate with our SAP, Dynamics, NetSuite, or QuickBooks?',
        answer:
          'Yes, with two-way sync. We connect the custom system to SAP, Microsoft Dynamics, NetSuite, Sage, and QuickBooks so data can move in both directions. This reduces manual re-entry and helps keep numbers consistent across your stack.',
      },
      {
        question: 'Can you handle multi-plant cost accounting and inventory valuation?',
        answer:
          'Yes. Per-plant cost allocation, inventory valuation, and reconciliation between your warehouse system and the GL are built into the data model rather than added later. This is a common reason manufacturers and distributors move beyond QuickBooks.',
      },
      {
        question: 'Can you consolidate multiple operating entities?',
        answer:
          'Yes. We build automated multi-entity consolidation, including intercompany eliminations and multi-currency handling, so month-end stops being a manual merge across exports. Holding companies with several operating subsidiaries are a core use case.',
      },
      {
        question: 'Do you work with Chicago manufacturing, logistics, and insurance companies?',
        answer:
          'Yes. Much of our work across Chicagoland is with manufacturers, distributors and logistics operators, and insurance and B2B services firms. We build the cost accounting, inventory, and consolidation workflows those industries require.',
      },
      {
        question: 'Do you maintain it after launch?',
        answer:
          'Yes. The same engineers who built the system support it under a production SLA. This continuity avoids a handoff to a separate team that is unfamiliar with the code, and new requirements are handled by people who already know your operation.',
      },
    ]
  }

  return accountingMainFaqs
}

export const accountingMainPageConfig: AccountingSoftwareDevelopmentPageConfig = {
  hero: {
    breadcrumbLabel: 'Accounting Software Development Company',
    badge: 'Accounting Software Development Company',
    heading: 'Custom Accounting Software Development for Finance Teams & SMBs in United States',
    description:
      'Off-the-shelf accounting systems can become limiting as organizations add entities, process more transactions, and require specialized reporting. Syntecho develops custom accounting software around existing financial workflows, integration requirements, and expected growth.',
    bullets: [
      'Multi-entity accounting, higher transaction volumes, and customized financial reporting',
      'Integrations with QuickBooks, NetSuite, Sage, SAP, and existing CRM or ERP systems',
      'Full-cycle development, launch support, and ongoing maintenance',
    ],
    ctaLabel: 'Get a Free Consultation',
    ctaMicrocopy: 'Free accounting software assessment  ·  Response within 1 business day',
    trustStats: mainTrustStats,
  },
  trustLine:
    'A custom accounting software development company built to scale beyond standard accounting software.',
  painPoints: {
    title: 'When You Outgrow Off-the-Shelf Accounting',
    description:
      'Many organizations begin with standard accounting software. As entity structures, reporting needs, and transaction volumes become more complex, manual work and system limitations often increase.',
    items: mainPainPoints,
    footer:
      'These issues indicate that the organization’s financial processes have become more complex than the current software can support. Custom accounting software development can address the resulting workflow, integration, and reporting gaps.',
  },
  services: {
    title: 'Our Accounting Technology Services',
    description:
      'Beyond accounting software — the ERP, data, cloud, automation, and integration services that help finance teams work faster and with more control.',
    items: mainServices(),
  },
  differentiators: {
    title: 'Why Organizations Choose Syntecho',
    items: mainDifferentiators,
  },
  process: {
    title: 'How We Work',
    steps: mainProcess,
  },
  techStack: mainTechStack,
  caseStudy: {
    title: 'Review Finance Platform and Accounting Workflow Delivery Work',
    description:
      'See how Syntecho supports finance teams with custom accounting platforms, integrations, and reporting systems built for scale.',
    href: '/work',
    ctaLabel: 'View Case Studies',
  },
  faq: {
    title: 'Questions About Custom Accounting Software Development',
    items: accountingMainFaqs,
  },
  finalCta: {
    title: 'Build Accounting Software Around Your Operations.',
    description:
      'Tell us where your current accounting system is creating limitations. We will review the workflows, integrations, reporting needs, and growth requirements that should shape a custom solution.',
    ctaLabel: 'Get a Free Consultation',
  },
}

function cityConfig(citySlug: string, cityName: string): AccountingSoftwareDevelopmentPageConfig {
  const isChicago = cityName === 'Chicago'
  return {
    hero: {
      breadcrumbLabel: `Accounting Software Development Company in ${cityName}`,
      badge: `Accounting Software Development Company in ${cityName}`,
      heading: `Custom Accounting Software Development for Finance Teams & SMBs in ${cityName}`,
      description: isChicago
        ? 'Most mid-market companies run on QuickBooks or a legacy ERP module until they add a plant, warehouse, or another entity. Syntecho provides custom accounting software development for Chicago mid-market teams scaling beyond off-the-shelf limits: multi-entity, inventory and cost accounting, and reporting their current tool cannot produce.'
        : `Syntecho specializes in custom accounting software in ${cityName} for finance teams and enterprises seeking tailored financial management and reporting solutions.`,
      bullets: isChicago
        ? [
            'Built for industrial scale: multi-entity, multi-plant, inventory and cost accounting',
            'Fits your stack: QuickBooks, NetSuite, Sage, SAP, Microsoft Dynamics',
            'Full-cycle build and support, with the same team after launch',
          ]
        : [
            'Multi-entity accounting, higher transaction volumes, and customized financial reporting',
            'Integrations with QuickBooks, NetSuite, Sage, SAP, and existing CRM or ERP systems',
            'Full-cycle development, launch support, and ongoing maintenance',
          ],
      ctaLabel: 'Get a Free Consultation',
      ctaMicrocopy: isChicago
        ? 'No commitment required  ·  Free accounting software assessment  ·  Response within 1 business day'
        : 'Free accounting software assessment  ·  Response within 1 business day',
      trustStats: isChicago ? cityTrustStats.chicago : cityTrustStats.default,
    },
    trustLine: isChicago
      ? 'An accounting software development company in Chicago built to scale beyond off-the-shelf limits, with support from the same team after launch.'
      : `Custom accounting software development in ${cityName} built to scale beyond off-the-shelf accounting limits.`,
    painPoints: {
      title: isChicago
        ? 'When Your Chicago Operation Outgrows Its Accounting Tool'
        : `When Your ${cityName} Team Outgrows Off-the-Shelf Accounting`,
      description: isChicago
        ? 'Mid-market companies grow by adding capacity: a plant, a warehouse, a subsidiary, or a product line. The accounting tool that fit a single operation starts to break. These are the issues we see most often.'
        : 'Many organizations begin with standard accounting software. As entity structures, reporting needs, and transaction volumes become more complex, manual work and system limitations often increase.',
      items: isChicago ? cityPainPoints.chicago : mainPainPoints,
      footer: isChicago
        ? 'The underlying issue is often the same: the operation has grown beyond the software. That is where custom accounting software development can add value.'
        : 'These issues indicate that the organization’s financial processes have become more complex than the current software can support. Custom accounting software development can address the resulting workflow, integration, and reporting gaps.',
    },
    services: {
      title: `Our Accounting Technology Services in ${cityName}`,
      description: isChicago
        ? 'Beyond accounting software — the ERP, data, cloud, automation, and integration services that help Chicago finance teams work faster and with more control.'
        : `Beyond accounting software — the ERP, data, cloud, automation, and integration services that help ${cityName} finance teams work faster and with more control.`,
      items: cityServices(citySlug),
    },
    differentiators: {
      title: isChicago ? 'Why Mid-Market Teams Build With Syntecho' : `Why ${cityName} Teams Choose Syntecho`,
      items: isChicago ? chicagoDifferentiators : mainDifferentiators,
    },
    process: {
      title: 'How We Work',
      steps: isChicago ? chicagoProcess : mainProcess,
    },
    techStack: isChicago ? chicagoTechStack : mainTechStack,
    caseStudy: {
      title: `Review Accounting Platform Delivery Work for ${cityName}`,
      description:
        'See how Syntecho supports finance teams with custom accounting systems, integrations, and reporting platforms built for scale.',
      href: '/work',
      ctaLabel: 'View Case Studies',
    },
    faq: {
      title: `Questions About Accounting Software Development in ${cityName}`,
      items: cityFaqs(cityName),
    },
    finalCta: {
      title: isChicago
        ? 'Outgrown Your Accounting Tool? Let’s Build What Scales - Chicago.'
        : `Build Accounting Software That Scales With ${cityName}.`,
      description: isChicago
        ? 'Tell us where your current tool is hitting its limits. We’ll scope a custom build that fits your ERP stack and grows with your operation.'
        : 'Tell us where your current accounting software is creating limitations. We will review the workflows, integrations, reporting needs, and growth requirements shaping the right solution.',
      ctaLabel: 'Get a Free Consultation',
    },
  }
}

export const accountingCityPages: Record<string, AccountingSoftwareDevelopmentPageConfig> = {
  chicago: cityConfig('chicago', 'Chicago'),
  cleveland: cityConfig('cleveland', 'Cleveland'),
  dallas: cityConfig('dallas', 'Dallas'),
  houston: cityConfig('houston', 'Houston'),
  'new-york': cityConfig('new-york', 'New York'),
}
