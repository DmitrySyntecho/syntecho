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

const mainPainPoints = [
  { title: 'Multi-entity consolidation remains manual.', description: 'Subsidiaries, multiple currencies, and intercompany activity can require repeated exports and spreadsheet-based consolidation.' },
  { title: 'Required reports are unavailable.', description: 'Standard templates may not support the revenue, cost-center, cohort, or management reporting the organization needs.' },
  { title: 'Transaction volume strains the system.', description: 'Higher volumes can slow processing and month-end activities or expose platform and record limitations.' },
  { title: 'Integrations depend on manual entry.', description: 'Finance teams may re-enter data across accounting, CRM, and ERP systems, increasing reconciliation effort and the risk of inconsistencies.' },
]

const mainDifferentiators = [
  { title: 'Designed for Growth', description: 'The architecture can be planned for additional entities, transaction volume, and reporting requirements.' },
  { title: 'Integration With Existing Systems', description: 'Integration requirements are designed around the accounting, ERP, CRM, and data platforms already in use.' },
  { title: 'Reporting Designed for Your Business', description: 'Custom reports, consolidations, and dashboards are designed around the organization’s financial and operational reporting needs.' },
  { title: 'Full-Cycle Delivery', description: 'Discovery, design, development, launch, and ongoing support are managed as one coordinated engagement.' },
]

const mainProcess = [
  { number: '01', title: 'Discovery', description: 'We document current accounting workflows, pain points, reporting needs, and integration requirements. Deliverable: an assessment and integration map.' },
  { number: '02', title: 'Architecture', description: 'We design the data model, system architecture, and integration approach for the expected operating scale. Deliverable: architecture, data model, and project scope.' },
  { number: '03', title: 'Build', description: 'We develop the ledger, reporting, workflow, and integration components in iterative releases. Deliverable: testable modules and regular progress reviews.' },
  { number: '04', title: 'Launch & QA', description: 'We migrate data, test workflows, and validate balances and reporting before production release. Deliverable: a tested system, migrated data, and launch plan.' },
  { number: '05', title: 'Support', description: 'We provide production support, maintenance, and enhancements after launch. Deliverable: an agreed support plan or SLA.' },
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

const chicagoTrustStats = [
  { value: '50+ Custom Accounting Builds', valueClassName: 'text-xl md:text-2xl' },
  { value: 'Manufacturing · Logistics · Insurance', valueClassName: 'text-base md:text-lg' },
  { value: 'SAP · Dynamics · NetSuite · QuickBooks Integrations', valueClassName: 'text-base md:text-lg' },
  { value: 'Full-Cycle Development + Long-Term Support', valueClassName: 'text-base md:text-lg' },
]

const chicagoPainPoints = [
  { title: 'A second plant complicates cost accounting.', description: 'QuickBooks can work well for one site. Add a facility, and per-plant cost allocation and inventory valuation may shift to spreadsheets.' },
  { title: 'Multi-entity consolidation by hand.', description: 'A holding company with operating subsidiaries means month-end becomes a manual merge across exports and currencies.' },
  { title: 'Inventory and the GL no longer reconcile.', description: 'Off-the-shelf inventory and accounting systems can drift apart, making reconciliation between the warehouse system and the books time-consuming.' },
  { title: 'The ERP and accounting systems are not integrated.', description: 'Data may need to be re-entered between SAP or Dynamics and the accounting system, causing the numbers to fall out of sync.' },
]

const chicagoDifferentiators = [
  { title: 'Built to Scale', description: 'The data model handles more sites, entities, and transaction volume from day one, so adding a plant does not force a rebuild.' },
  { title: 'Fits Your ERP Stack', description: 'Integrates with SAP, Dynamics, NetSuite, and QuickBooks, with two-way sync instead of manual re-keying.' },
  { title: 'Cost & Inventory Reporting', description: 'Per-plant cost allocation, inventory valuation, margin, and consolidation reporting shaped to your operation.' },
  { title: 'Full-Cycle Ownership', description: 'Discovery, build, launch, and maintenance from one team, so the people who built it support it.' },
]

const chicagoProcess = [
  { number: '01', title: 'Discovery', description: 'We map your workflow, where the current system is reaching its limits, and what it integrates with. Deliverable: written assessment and integration map.' },
  { number: '02', title: 'Architecture', description: 'We design a data model and integration plan for the scale you are growing into. Deliverable: data model and fixed-price scope.' },
  { number: '03', title: 'Build', description: 'We work in agile sprints, with working software available for review every two weeks. Deliverable: working ledger, cost and inventory, and integration modules in each sprint.' },
  { number: '04', title: 'Launch & QA', description: 'We migrate data, test the system, and validate it against an actual close before go-live. Deliverable: tested system, migrated history, and sign-off.' },
  { number: '05', title: 'Support', description: 'The same engineers stay on after launch. Deliverable: production SLA and ongoing maintenance.' },
]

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

const financeTechStack = {
  title: 'Technologies and Platforms We Use',
  tabs: [
    { label: 'Backend', items: ['Node.js', 'Python', 'Java', '.NET'] },
    { label: 'Frontend', items: ['React', 'Next.js', 'TypeScript'] },
    { label: 'Data', items: ['PostgreSQL', 'financial data modeling', 'double-entry'] },
    { label: 'Accounting Integrations', items: ['QuickBooks', 'Xero', 'NetSuite APIs', 'Plaid', 'Stripe'] },
    { label: 'Tax / Payroll', items: ['Avalara / tax engines', 'payroll APIs'] },
    { label: 'Cloud / Security', items: ['AWS/Azure/GCP', 'encryption', 'role-based access', 'audit logs'] },
  ],
}

const newYorkTechStack = {
  title: 'Technologies and Platforms We Use',
  tabs: [
    { label: 'Backend / Ledger', items: ['Node.js', 'Python', 'Java', '.NET', 'PostgreSQL', 'double-entry ledger architecture'] },
    { label: 'Frontend', items: ['React', 'Angular', 'TypeScript', 'data-grid tables', 'financial dashboards'] },
    { label: 'Cloud / Infra', items: ['AWS', 'Azure', 'GCP', 'Kubernetes', 'Docker', 'Terraform'] },
    { label: 'Integrations', items: ['QuickBooks API', 'NetSuite SuiteScript', 'Sage', 'SAP S/4HANA', 'Xero', 'Plaid bank feeds'] },
    { label: 'Data / Reporting', items: ['Snowflake', 'dbt', 'BI/reporting layer', 'ETL', 'multi-entity consolidation'] },
    { label: 'Security', items: ['RBAC', 'encryption', 'audit logging', 'SSO with Auth0 or Okta', 'and project-specific control requirements'] },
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
    { title: 'ERP Software Development', description: 'Unify finance, operations, inventory, and reporting on one connected business platform.', href: `/erp-software-development/${citySlug}`, icon: Building2 },
    { title: 'Data Analytics', description: 'Turn accounting, cash flow, and operational data into clear dashboards and reports.', href: `/data-analytics/${citySlug}`, icon: Database },
    { title: 'AI Software Development', description: 'Automate invoice processing, reconciliation, forecasting, and finance workflows.', href: `/ai-software-development/${citySlug}`, icon: Bot },
    { title: 'Cloud Migration', description: 'Move accounting systems and financial data to secure, scalable cloud infrastructure.', href: `/cloud-migration/${citySlug}`, icon: Cloud },
    { title: 'Enterprise Software Development', description: 'Build large-scale finance systems, integrations, and workflow automation.', href: `/enterprise-software-development/${citySlug}`, icon: Building2 },
    { title: 'IT Security Services', description: 'Protect financial data, access controls, and compliance-sensitive business systems.', href: `/it-security-services/${citySlug}`, icon: Shield },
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

function buildCityPage(config: {
  citySlug: string
  cityName: string
  breadcrumbLabel: string
  badge: string
  description: string
  bullets: string[]
  ctaLabel: string
  ctaMicrocopy: string
  trustStats: { value: string; valueClassName: string }[]
  trustLine: string
  painTitle: string
  painDescription: string
  painItems: AccountingSoftwareDevelopmentPageConfig['painPoints']['items']
  painFooter: string
  servicesDescription: string
  differentiatorsTitle: string
  differentiators: AccountingSoftwareDevelopmentPageConfig['differentiators']['items']
  process: AccountingSoftwareDevelopmentPageConfig['process']['steps']
  techStack: AccountingSoftwareDevelopmentPageConfig['techStack']
  faq: AccountingSoftwareDevelopmentPageConfig['faq']['items']
  finalTitle: string
  finalDescription: string
}) {
  return {
    hero: {
      breadcrumbLabel: config.breadcrumbLabel,
      badge: config.badge,
      heading: `Custom Accounting Software Development for Finance Teams & SMBs in ${config.cityName}`,
      description: config.description,
      bullets: config.bullets,
      ctaLabel: config.ctaLabel,
      ctaMicrocopy: config.ctaMicrocopy,
      trustStats: config.trustStats,
    },
    trustLine: config.trustLine,
    painPoints: {
      title: config.painTitle,
      description: config.painDescription,
      items: config.painItems,
      footer: config.painFooter,
    },
    services: {
      title: `Our Accounting Technology Services in ${config.cityName}`,
      description: config.servicesDescription,
      items: cityServices(config.citySlug),
    },
    differentiators: {
      title: config.differentiatorsTitle,
      items: config.differentiators,
    },
    process: {
      title: 'How We Work',
      steps: config.process,
    },
    techStack: config.techStack,
    caseStudy: {
      title: `Review Accounting Platform Delivery Work for ${config.cityName}`,
      description:
        'See how Syntecho supports finance teams with custom accounting systems, integrations, and reporting platforms built for scale.',
      href: '/work',
      ctaLabel: 'View Case Studies',
    },
    faq: {
      title: `Questions About Accounting Software Development in ${config.cityName}`,
      items: config.faq,
    },
    finalCta: {
      title: config.finalTitle,
      description: config.finalDescription,
      ctaLabel: config.ctaLabel,
    },
  } satisfies AccountingSoftwareDevelopmentPageConfig
}

export const accountingCityPages = {
  chicago: buildCityPage({
    citySlug: 'chicago',
    cityName: 'Chicago',
    breadcrumbLabel: 'Accounting Software Development Company in Chicago',
    badge: 'Accounting Software Development Company in Chicago',
    description:
      'Most mid-market companies run on QuickBooks or a legacy ERP module until they add a plant, warehouse, or another entity. Syntecho provides custom accounting software development for Chicago mid-market teams scaling beyond off-the-shelf limits: multi-entity, inventory and cost accounting, and reporting their current tool cannot produce.',
    bullets: [
      'Built for industrial scale: multi-entity, multi-plant, inventory and cost accounting',
      'Fits your stack: QuickBooks, NetSuite, Sage, SAP, Microsoft Dynamics',
      'Full-cycle build and support, with the same team after launch',
    ],
    ctaLabel: 'Get a Free Consultation',
    ctaMicrocopy: 'No commitment required  ·  Free accounting software assessment  ·  Response within 1 business day',
    trustStats: chicagoTrustStats,
    trustLine:
      'An accounting software development company in Chicago built to scale beyond off-the-shelf limits, with support from the same team after launch.',
    painTitle: 'When Your Chicago Operation Outgrows Its Accounting Tool',
    painDescription:
      'Mid-market companies grow by adding capacity: a plant, a warehouse, a subsidiary, or a product line. The accounting tool that fit a single operation starts to break. These are the issues we see most often.',
    painItems: chicagoPainPoints,
    painFooter:
      'The underlying issue is often the same: the operation has grown beyond the software. That is where custom accounting software development can add value.',
    servicesDescription:
      'Beyond accounting software — the ERP, data, cloud, automation, and integration services that help Chicago finance teams work faster and with more control.',
    differentiatorsTitle: 'Why Mid-Market Teams Build With Syntecho',
    differentiators: chicagoDifferentiators,
    process: chicagoProcess,
    techStack: chicagoTechStack,
    faq: [
      { question: 'When do Chicago companies need custom accounting software instead of QuickBooks or NetSuite?', answer: 'When you have outgrown them. Off-the-shelf tools can handle a single operation well. Once you add a plant, run multi-entity consolidation, or need per-plant cost and inventory accounting, workarounds and spreadsheets become harder to manage. That is the point where a custom build may make sense.' },
      { question: 'How much does accounting software development cost in Chicago?', answer: 'It depends on scope. A focused module or single integration typically costs less than a full multi-entity platform with cost accounting and ERP sync. Most custom builds fall in the low-to-mid six figures, driven by the number of entities, integrations, and reporting requirements. After discovery, you receive a fixed-price scope rather than an open-ended estimate.' },
      { question: 'How long does it take to build?', answer: 'Most builds reach a working first release in a few months, then continue in two-week sprints. Discovery and architecture take two to four weeks. From there, you review working software in every sprint. The timeline depends on the number of entities, integrations, and reporting needs.' },
      { question: 'Can you integrate with our SAP, Dynamics, NetSuite, or QuickBooks?', answer: 'Yes, with two-way sync. We connect the custom system to SAP, Microsoft Dynamics, NetSuite, Sage, and QuickBooks so data can move in both directions. This reduces manual re-entry and helps keep numbers consistent across your stack.' },
      { question: 'Can you handle multi-plant cost accounting and inventory valuation?', answer: 'Yes. Per-plant cost allocation, inventory valuation, and reconciliation between your warehouse system and the GL are built into the data model rather than added later. This is a common reason manufacturers and distributors move beyond QuickBooks.' },
      { question: 'Can you consolidate multiple operating entities?', answer: 'Yes. We build automated multi-entity consolidation, including intercompany eliminations and multi-currency handling, so month-end stops being a manual merge across exports. Holding companies with several operating subsidiaries are a core use case.' },
      { question: 'Do you work with Chicago manufacturing, logistics, and insurance companies?', answer: 'Yes. Much of our work across Chicagoland is with manufacturers, distributors and logistics operators, and insurance and B2B services firms. We build the cost accounting, inventory, and consolidation workflows those industries require.' },
      { question: 'Do you maintain it after launch?', answer: 'Yes. The same engineers who built the system support it under a production SLA. This continuity avoids a handoff to a separate team that is unfamiliar with the code, and new requirements are handled by people who already know your operation.' },
    ],
    finalTitle: 'Outgrown Your Accounting Tool? Let’s Build What Scales - Chicago.',
    finalDescription:
      'Tell us where your current tool is hitting its limits. We’ll scope a custom build that fits your ERP stack and grows with your operation.',
  }),
  cleveland: buildCityPage({
    citySlug: 'cleveland',
    cityName: 'Cleveland',
    breadcrumbLabel: 'Accounting Software Development Company in Cleveland',
    badge: 'Accounting Software Development · Cleveland',
    description:
      'Cleveland finance teams do not want software for its own sake; they want tools that pay off. When off-the-shelf systems fall short on multi-entity accounting or complex close processes, Syntecho provides accounting software development in Cleveland, building custom systems around your finance workflows with accuracy, auditability, and integration built into the design.',
    bullets: [
      'Custom general ledger, AP/AR, invoicing, and reporting',
      'Integrated with your bank, payroll, ERP, and tax tools',
      'Accurate and auditable, built for your close process',
    ],
    ctaLabel: 'Talk to Us About Your Build',
    ctaMicrocopy: 'Accounting-domain engineers  ·  Audit-aware  ·  Free scoping consultation',
    trustStats: [
      { value: '50+ Accounting Systems Built', valueClassName: 'text-xl md:text-2xl' },
      { value: 'Custom: Fits Your Workflows', valueClassName: 'text-base md:text-lg' },
      { value: 'Integrations: Bank / Payroll / ERP / Tax', valueClassName: 'text-base md:text-lg' },
      { value: 'Audit-Aware: Accurate & Traceable', valueClassName: 'text-base md:text-lg' },
    ],
    trustLine:
      'Accounting software is only useful if the numbers are right and traceable, so we build for accuracy and auditability first.',
    painTitle: "When Off-the-Shelf Accounting Isn't Enough",
    painDescription:
      'Standard tools cover the basics, but complex finance operations outgrow them, and the workarounds cost time and accuracy.',
    painItems: [
      { title: "Off-the-shelf doesn't fit.", description: "Multi-entity, custom close, or industry rules the tool can't handle." },
      { title: 'Manual spreadsheets and reconciliation.', description: 'Finance spends days on what software should do.' },
      { title: 'Disconnected systems.', description: 'Banking, payroll, ERP, and tax systems do not exchange data reliably.' },
      { title: 'Audit and compliance pressure.', description: 'You need traceable, accurate records, not patched exports.' },
    ],
    painFooter:
      'Custom accounting software addresses these gaps with workflows, integrations, accuracy, and auditability designed around your requirements, so it can pay for itself instead of adding overhead.',
    servicesDescription:
      'Beyond accounting software — the ERP, data, cloud, automation, and integration services that help Cleveland finance teams work faster and with more control.',
    differentiatorsTitle: 'Why Cleveland Finance Teams Choose Our Accounting Software',
    differentiators: [
      { title: 'Accounting-Domain Engineers', description: 'Engineers who understand accounting workflows, not just code.' },
      { title: 'Accurate & Auditable', description: 'Accurate financial data supported by traceable records.' },
      { title: 'Integrated', description: 'Connected to your bank, payroll, ERP, and tax tools.' },
      { title: 'Built for Your Close', description: 'Your workflows and reporting, not a generic template.' },
    ],
    process: [
      { number: '01', title: 'Discovery & Accounting Scope', description: 'We map your finance workflows, entities, and integrations. Deliverable: scope and accounting requirements.' },
      { number: '02', title: 'Design & Data Model', description: 'We design the ledger, data model, and controls. Deliverable: architecture and data model.' },
      { number: '03', title: 'Build in Sprints', description: 'We build modules with finance in the loop. Deliverable: working modules every sprint.' },
      { number: '04', title: 'Integrate & Reconcile', description: 'Bank, payroll, ERP, and tax integrations plus reconciliation. Deliverable: connected, reconciled system.' },
      { number: '05', title: 'Test, Launch & Support', description: 'Accuracy testing, launch, and support. Deliverable: a live system with audit trails and an agreed support SLA.' },
    ],
    techStack: financeTechStack,
    faq: [
      { question: "Custom accounting software vs. QuickBooks/Xero vs. fintech: what's the difference?", answer: "Custom accounting software is built for how your finance team actually works, and it makes sense when off-the-shelf can't fit: multi-entity structures, a custom close, or industry-specific rules. QuickBooks and Xero are off-the-shelf tools that are great until you outgrow them. Fintech software serves a different purpose: payments and banking rails rather than your internal ledger and close. This page is about building the internal accounting system." },
      { question: 'When does custom make sense?', answer: "When your workflows are too complex for a standard tool: multiple entities or currencies, a close process with lots of manual steps, deep integrations, or industry rules a generic tool doesn't model. If a spreadsheet is holding your close together, that's usually the signal, and it's usually where custom starts to pay off." },
      { question: 'What modules do you build?', answer: 'General ledger and chart of accounts, AP/AR and invoicing, bank reconciliation, financial reporting and close, and tax handling. We build the modules you need and integrate them, rather than forcing a one-size template on your finance team.' },
      { question: 'What can it integrate with?', answer: 'Bank feeds (via Plaid or direct), payroll systems, your ERP, tax engines, and existing tools like QuickBooks, Xero, or NetSuite. Custom development can connect these systems so your team no longer has to move numbers manually.' },
      { question: 'Is it accurate and auditable?', answer: "We build on double-entry foundations with audit trails, controls, and role-based access, so records are traceable and numbers reconcile. We design for accuracy and auditability, but we don't claim to be 'audit-proof' or a substitute for your auditors and accountants." },
      { question: 'Can you modernize a legacy accounting system?', answer: 'Yes. We migrate or rebuild legacy systems, carrying over data carefully and reconciling it against the source so nothing is lost. We can do it in stages so finance keeps running while the new system comes online.' },
      { question: 'How is our financial data secured?', answer: "With encryption, role-based access, and audit logs. We follow security practices appropriate for financial data, and we'll work within SOC 2 or audit requirements you have, but we describe that as context and practice, not a guarantee or certification." },
      { question: 'How do we start?', answer: "Start with a free scoping consultation. Tell us where off-the-shelf software falls short, and we will map your accounting requirements, integrations, and reporting before proposing a plan and estimate. We respond within one business day." },
    ],
    finalTitle: 'Build Accounting Software That Fits Your Cleveland Business.',
    finalDescription:
      "Tell us where off-the-shelf falls short. We'll scope your accounting workflows, integrations, and reporting, and build a system that's accurate, auditable, and yours.",
  }),
  dallas: buildCityPage({
    citySlug: 'dallas',
    cityName: 'Dallas',
    breadcrumbLabel: 'Accounting Software Development Company in Dallas',
    badge: 'Accounting Software Development · Dallas',
    description:
      'As Dallas companies grow or complete acquisitions, off-the-shelf accounting software can reach its limits: more entities to consolidate, more complex close processes, and integrations the platform cannot support. Syntecho provides accounting software development in Dallas, building custom systems that scale with the business and are designed for accuracy, auditability, and integration.',
    bullets: [
      'Custom general ledger, AP/AR, invoicing, and reporting',
      'Integrated with your bank, payroll, ERP, and tax tools',
      'Multi-entity support and auditability, designed to scale with you',
    ],
    ctaLabel: 'Talk to Us About Your Build',
    ctaMicrocopy: 'Accounting-domain engineers  ·  Audit-aware  ·  Free scoping consultation',
    trustStats: [
      { value: '50+ Accounting Systems Built', valueClassName: 'text-xl md:text-2xl' },
      { value: 'Custom: Fits Your Workflows', valueClassName: 'text-base md:text-lg' },
      { value: 'Integrations: Bank / Payroll / ERP / Tax', valueClassName: 'text-base md:text-lg' },
      { value: 'Audit-Aware: Accurate & Traceable', valueClassName: 'text-base md:text-lg' },
    ],
    trustLine:
      'Accounting software is only useful if the numbers are right and traceable, so we build for accuracy and auditability first.',
    painTitle: "When Off-the-Shelf Accounting Isn't Enough",
    painDescription:
      'Standard tools cover the basics, but complex finance operations outgrow them, and the workarounds cost time and accuracy.',
    painItems: [
      { title: "Off-the-shelf doesn't fit.", description: "Multi-entity, custom close, or industry rules the tool can't handle, especially after an acquisition." },
      { title: 'Manual spreadsheets and reconciliation.', description: 'Finance spends days on what software should do.' },
      { title: 'Disconnected systems.', description: 'Banking, payroll, ERP, and tax systems do not exchange data reliably.' },
      { title: 'Audit and compliance pressure.', description: 'You need traceable, accurate records, not patched exports.' },
    ],
    painFooter:
      'Custom accounting software addresses these gaps with workflows, integrations, accuracy, and auditability designed around your requirements, with room to scale as the business grows.',
    servicesDescription:
      'Beyond accounting software — the ERP, data, cloud, automation, and integration services that help Dallas finance teams work faster and with more control.',
    differentiatorsTitle: 'Why Dallas Finance Teams Choose Our Accounting Software',
    differentiators: [
      { title: 'Accounting-Domain Engineers', description: 'Engineers who understand accounting workflows, not just code.' },
      { title: 'Accurate & Auditable', description: 'Accurate financial data supported by traceable records.' },
      { title: 'Integrated', description: 'Connected to your bank, payroll, ERP, and tax tools.' },
      { title: 'Built to Scale', description: 'Multi-entity support and close processes designed for growth.' },
    ],
    process: [
      { number: '01', title: 'Discovery & Accounting Scope', description: 'We map your finance workflows, entities, and integrations. Deliverable: scope and accounting requirements.' },
      { number: '02', title: 'Design & Data Model', description: 'We design the ledger, data model, and controls. Deliverable: architecture and data model.' },
      { number: '03', title: 'Build in Sprints', description: 'We build modules with finance in the loop. Deliverable: working modules every sprint.' },
      { number: '04', title: 'Integrate & Reconcile', description: 'Bank, payroll, ERP, and tax integrations plus reconciliation. Deliverable: connected, reconciled system.' },
      { number: '05', title: 'Test, Launch & Support', description: 'Accuracy testing, launch, and support. Deliverable: a live system with audit trails and an agreed support SLA.' },
    ],
    techStack: financeTechStack,
    faq: [
      { question: "Custom accounting software vs. QuickBooks/Xero vs. fintech: what's the difference?", answer: "Custom accounting software is built for how your finance team actually works, and it makes sense when off-the-shelf can't fit: multi-entity structures, a custom close, or industry-specific rules. QuickBooks and Xero are off-the-shelf tools that are great until you outgrow them. Fintech software serves a different purpose: payments and banking rails rather than your internal ledger and close. This page is about building the internal accounting system." },
      { question: 'When does custom make sense?', answer: "When your workflows are too complex for a standard tool: multiple entities or currencies, a close process with lots of manual steps, deep integrations, or industry rules a generic tool doesn't model. Growth and acquisitions are a common trigger, since every new entity adds to the consolidation the tool wasn't built for." },
      { question: 'What modules do you build?', answer: 'General ledger and chart of accounts, AP/AR and invoicing, bank reconciliation, financial reporting and close, and tax handling. We build the modules you need and integrate them, rather than forcing a one-size template on your finance team.' },
      { question: 'What can it integrate with?', answer: 'Bank feeds (via Plaid or direct), payroll systems, your ERP, tax engines, and existing tools like QuickBooks, Xero, or NetSuite. Custom development can connect these systems so your team no longer has to move numbers manually.' },
      { question: 'Is it accurate and auditable?', answer: "We build on double-entry foundations with audit trails, controls, and role-based access, so records are traceable and numbers reconcile. We design for accuracy and auditability, but we don't claim to be 'audit-proof' or a substitute for your auditors and accountants." },
      { question: 'Can it handle multiple entities and consolidation?', answer: 'Yes. This is one of the main reasons companies move beyond off-the-shelf systems. We build multi-entity support and consolidation into the ledger so growth and acquisitions do not turn each close into a spreadsheet exercise. We define the entity structure up front so the system can support additional entities.' },
      { question: 'How is our financial data secured?', answer: "With encryption, role-based access, and audit logs. We follow security practices appropriate for financial data, and we'll work within SOC 2 or audit requirements you have, but we describe that as context and practice, not a guarantee or certification." },
      { question: 'How do we start?', answer: "Start with a free scoping consultation. Tell us where off-the-shelf software falls short, and we will map your accounting requirements, integrations, and reporting before proposing a plan and estimate. We respond within one business day." },
    ],
    finalTitle: 'Build Accounting Software That Fits Your Dallas Business.',
    finalDescription:
      "Tell us where off-the-shelf falls short. We'll scope your accounting workflows, integrations, and reporting, and build a system that's accurate, auditable, and yours.",
  }),
  houston: buildCityPage({
    citySlug: 'houston',
    cityName: 'Houston',
    breadcrumbLabel: 'Accounting Software Development Company in Houston',
    badge: 'Accounting Software Development · Houston',
    description:
      'For Houston finance teams, off-the-shelf accounting tools often fall short when they need to support multi-entity structures, complex close processes, or industry-specific rules such as joint-interest billing or AFE tracking in energy. Syntecho provides accounting software development in Houston, building custom systems around your finance workflows, with accuracy, auditability, and integration built into the design.',
    bullets: [
      'Custom general ledger, AP/AR, invoicing, and reporting',
      'Integrated with your bank, payroll, ERP, and tax tools',
      'Accurate and auditable, built for your close process',
    ],
    ctaLabel: 'Talk to Us About Your Build',
    ctaMicrocopy: 'Accounting-domain engineers  ·  Audit-aware  ·  Free scoping consultation',
    trustStats: [
      { value: '50+ Accounting Systems Built', valueClassName: 'text-xl md:text-2xl' },
      { value: 'Custom: Fits Your Workflows', valueClassName: 'text-base md:text-lg' },
      { value: 'Integrations: Bank / Payroll / ERP / Tax', valueClassName: 'text-base md:text-lg' },
      { value: 'Audit-Aware: Accurate & Traceable', valueClassName: 'text-base md:text-lg' },
    ],
    trustLine:
      'Accounting software is only useful if the numbers are right and traceable, so we build for accuracy and auditability first.',
    painTitle: "When Off-the-Shelf Accounting Isn't Enough",
    painDescription:
      'Standard tools cover the basics, but complex finance operations outgrow them, and the workarounds cost time and accuracy.',
    painItems: [
      { title: "Off-the-shelf doesn't fit.", description: "Multi-entity, custom close, or industry rules the tool can't handle." },
      { title: 'Manual spreadsheets and reconciliation.', description: 'Finance spends days on what software should do.' },
      { title: 'Disconnected systems.', description: 'Banking, payroll, ERP, and tax systems do not exchange data reliably.' },
      { title: 'Audit and compliance pressure.', description: 'You need traceable, accurate records, not patched exports.' },
    ],
    painFooter:
      'Custom accounting software addresses these gaps with workflows, integrations, accuracy, and auditability designed around your requirements.',
    servicesDescription:
      'Beyond accounting software — the ERP, data, cloud, automation, and integration services that help Houston finance teams work faster and with more control.',
    differentiatorsTitle: 'Why Houston Finance Teams Choose Our Accounting Software',
    differentiators: [
      { title: 'Accounting-Domain Engineers', description: 'Engineers who understand accounting workflows, not just code.' },
      { title: 'Accurate & Auditable', description: 'Accurate financial data supported by traceable records.' },
      { title: 'Integrated', description: 'Connected to your bank, payroll, ERP, and tax tools.' },
      { title: 'Built for Your Close', description: 'Your workflows and reporting, not a generic template.' },
    ],
    process: [
      { number: '01', title: 'Discovery & Accounting Scope', description: 'We map your finance workflows, entities, and integrations. Deliverable: scope and accounting requirements.' },
      { number: '02', title: 'Design & Data Model', description: 'We design the ledger, data model, and controls. Deliverable: architecture and data model.' },
      { number: '03', title: 'Build in Sprints', description: 'We build modules with finance in the loop. Deliverable: working modules every sprint.' },
      { number: '04', title: 'Integrate & Reconcile', description: 'Bank, payroll, ERP, and tax integrations plus reconciliation. Deliverable: connected, reconciled system.' },
      { number: '05', title: 'Test, Launch & Support', description: 'Accuracy testing, launch, and support. Deliverable: a live system with audit trails and an agreed support SLA.' },
    ],
    techStack: financeTechStack,
    faq: [
      { question: "Custom accounting software vs. QuickBooks/Xero vs. fintech: what's the difference?", answer: "Custom accounting software is built for how your finance team actually works, and it makes sense when off-the-shelf can't fit: multi-entity structures, a custom close, or industry-specific rules. QuickBooks and Xero are off-the-shelf tools that are great until you outgrow them. Fintech software serves a different purpose: payments and banking rails rather than your internal ledger and close. This page is about building the internal accounting system." },
      { question: 'When does custom make sense?', answer: "When your workflows are too complex for a standard tool: multiple entities or currencies, a close process with lots of manual steps, deep integrations, or industry rules a generic tool doesn't model. If a spreadsheet is holding your close together, that's usually the signal." },
      { question: 'What modules do you build?', answer: 'General ledger and chart of accounts, AP/AR and invoicing, bank reconciliation, financial reporting and close, and tax handling. We build the modules you need and integrate them, rather than forcing a one-size template on your finance team.' },
      { question: 'What can it integrate with?', answer: 'Bank feeds (via Plaid or direct), payroll systems, your ERP, tax engines, and existing tools like QuickBooks, Xero, or NetSuite. Custom development can connect these systems so your team no longer has to move numbers manually.' },
      { question: 'Is it accurate and auditable?', answer: "We build on double-entry foundations with audit trails, controls, and role-based access, so records are traceable and numbers reconcile. We design for accuracy and auditability, but we don't claim to be 'audit-proof' or a substitute for your auditors and accountants." },
      { question: 'Can you modernize a legacy accounting system?', answer: 'Yes. We migrate or rebuild legacy systems, carrying over data carefully and reconciling it against the source so nothing is lost. We can do it in stages so finance keeps running while the new system comes online.' },
      { question: 'How is our financial data secured?', answer: "With encryption, role-based access, and audit logs. We follow security practices appropriate for financial data, and we'll work within SOC 2 or audit requirements you have, but we describe that as context and practice, not a guarantee or certification." },
      { question: 'How do we start?', answer: "Start with a free scoping consultation. Tell us where off-the-shelf software falls short, and we will map your accounting requirements, integrations, and reporting before proposing a plan and estimate. We respond within one business day." },
    ],
    finalTitle: 'Build Accounting Software That Fits Your Houston Business.',
    finalDescription:
      "Tell us where off-the-shelf falls short. We'll scope your accounting workflows, integrations, and reporting, and build a system that's accurate, auditable, and yours.",
  }),
  'new-york': buildCityPage({
    citySlug: 'new-york',
    cityName: 'New York',
    breadcrumbLabel: 'Accounting Software Development Company in New York',
    badge: 'Accounting Software Development Company in New York',
    description:
      'Standard accounting systems can become limiting as New York organizations add entities, process more transactions, and require specialized financial or investor reporting. Syntecho develops custom accounting software around existing workflows, integration requirements, and expected growth.',
    bullets: [
      'Multi-entity accounting, higher transaction volumes, and customized financial reporting',
      'Integrations with QuickBooks, NetSuite, Sage, SAP, and existing CRM or ERP systems',
      'Full-cycle development, launch support, and ongoing maintenance',
    ],
    ctaLabel: 'Get a Free Consultation',
    ctaMicrocopy: 'Free accounting software assessment  ·  Response within 1 business day',
    trustStats: [
      { value: '50+ Custom Accounting Projects Delivered', valueClassName: 'text-xl md:text-2xl' },
      { value: 'FinTech · Media · Real Estate', valueClassName: 'text-base md:text-lg' },
      { value: 'QuickBooks · NetSuite · Sage · SAP Integrations', valueClassName: 'text-base md:text-lg' },
      { value: 'Full-Cycle Development and Ongoing Support', valueClassName: 'text-base md:text-lg' },
    ],
    trustLine:
      'An accounting software development company in New York built to scale beyond standard accounting software.',
    painTitle: 'When Business Growth Outpaces Your Accounting System',
    painDescription:
      'A financing round, acquisition, or new entity can quickly increase accounting complexity. As the organization grows, manual consolidation, reporting, and integration work often increase.',
    painItems: [
      { title: 'Multi-entity consolidation remains manual.', description: 'A parent company, subsidiaries, multiple currencies, and intercompany activity can require repeated exports and spreadsheet-based consolidation.' },
      { title: 'Investor and board reporting is limited.', description: 'Standard templates may not support the revenue, burn, cohort, management, or investor reporting the organization needs.' },
      { title: 'Transaction volume strains the system.', description: 'Higher volumes can slow processing and month-end activities or expose platform and record limitations.' },
      { title: 'Integrations depend on manual entry.', description: 'Finance teams may re-enter data across accounting, CRM, and ERP systems, increasing reconciliation effort and the risk of inconsistencies.' },
    ],
    painFooter:
      'These issues indicate that the organization’s financial processes have become more complex than the current software can support. Custom accounting software development can address the resulting workflow, integration, and reporting gaps.',
    servicesDescription:
      'Beyond accounting software — the ERP, data, cloud, automation, and integration services that help New York finance teams work faster and with more control.',
    differentiatorsTitle: 'Why New York Organizations Choose Syntecho',
    differentiators: [
      { title: 'Designed for Growth', description: 'The architecture can be planned for additional entities, transaction volume, and reporting requirements following growth, financing, or acquisitions.' },
      { title: 'Integration With Existing Systems', description: 'Integration requirements are designed around the accounting, ERP, CRM, and data platforms already in use.' },
      { title: 'Investor and Management Reporting', description: 'Custom board and investor reporting, consolidations, and dashboards are designed around the organization’s financial and operational needs.' },
      { title: 'Full-Cycle Delivery', description: 'Discovery, design, development, launch, and ongoing support are managed as one coordinated engagement.' },
    ],
    process: [
      { number: '01', title: 'Discovery', description: 'We document current accounting workflows, pain points, reporting needs, and integration requirements, including changes caused by financing or acquisitions. Deliverable: an assessment and integration map.' },
      { number: '02', title: 'Architecture', description: 'We design the data model, system architecture, and integration approach for the expected operating scale. Deliverable: architecture, data model, and project scope.' },
      { number: '03', title: 'Build', description: 'We develop the ledger, reporting, workflow, and integration components in iterative releases. Deliverable: testable modules and regular progress reviews.' },
      { number: '04', title: 'Launch & QA', description: 'We migrate data, test workflows, and validate balances and reporting before production release. Deliverable: a tested system, migrated data, and launch plan.' },
      { number: '05', title: 'Support', description: 'We provide production support, maintenance, and enhancements after launch. Deliverable: an agreed support plan or SLA.' },
    ],
    techStack: newYorkTechStack,
    faq: [
      { question: 'When do New York companies need custom accounting software instead of QuickBooks or NetSuite?', answer: 'Custom software is worth evaluating when existing tools no longer support the entity structure, transaction volume, integrations, or reporting requirements without substantial manual work. It is not automatically the right choice; the decision should follow a review of current workflows, limitations, and implementation effort.' },
      { question: 'How much does accounting software development cost in New York?', answer: 'Cost depends on scope, architecture, integrations, migration complexity, security requirements, and reporting needs. A focused integration or module typically requires less effort than a full multi-entity platform. Discovery is used to define the scope and prepare a project-specific budget estimate before development begins.' },
      { question: 'How long does it take to build?', answer: 'The timeline depends on the system scope, integrations, migration requirements, security controls, and release strategy. A focused module can be delivered sooner than a complete accounting platform. We define a phased delivery plan during discovery and provide testable releases throughout development.' },
      { question: 'Can you integrate with our QuickBooks, NetSuite, Sage, or SAP?', answer: 'Yes. We can integrate custom accounting software with QuickBooks, NetSuite, Sage, SAP, Xero, CRM, and ERP systems. The available synchronization direction, frequency, and data coverage depend on the source APIs, system constraints, and project requirements.' },
      { question: 'Can you handle multi-entity consolidation for a holding or PE/VC-backed group?', answer: 'Yes. Multi-company and multi-currency consolidation, intercompany eliminations, and parent-subsidiary structures can be included in the data model and financial workflows. The exact consolidation logic is defined around the organization’s accounting policies and reporting requirements.' },
      { question: 'Can you build investor and VC reporting?', answer: 'Yes. We can build board, investor, and management reporting for revenue, burn, cohorts, consolidations, and other agreed financial metrics. Reporting can be connected to the accounting data model so recurring outputs are generated from validated source data.' },
      { question: 'Do you work with New York FinTech, media, and real estate companies?', answer: 'Yes. We develop accounting workflows for FinTech, media and adtech, real estate, and professional services organizations in New York. The scope can include revenue recognition, consolidation, investor reporting, and property or fund accounting requirements.' },
      { question: 'Do you maintain it after launch?', answer: 'Yes. Ongoing maintenance, production support, and enhancements can be provided after launch. The support model, service levels, responsibilities, and handoff process are agreed as part of the engagement.' },
    ],
    finalTitle: 'Build Accounting Software Around Your New York Operations.',
    finalDescription:
      'Tell us where your current accounting system is creating limitations. We will review the workflows, integrations, reporting needs, and growth requirements that should shape a custom solution.',
  }),
} satisfies Record<string, AccountingSoftwareDevelopmentPageConfig>
