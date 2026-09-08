import {
  BarChart3,
  Bot,
  Briefcase,
  Building2,
  Car,
  Cloud,
  Globe,
  HeartPulse,
  Landmark,
  Shield,
  Smartphone,
  Truck,
  UserRound,
} from 'lucide-react'
import type { ERPSoftwareDevelopmentPageConfig } from '@/components/erp-software-development/erp-software-development-page'

const ctaLabel = 'Talk to Us About ERP'

const caseStudiesBlock = {
  title: 'See How ERP Projects Work in Practice',
  description:
    'Explore Syntecho case studies to see how ERP implementation, integration, customization, and operational reporting come together in real delivery work.',
  href: '/work',
  ctaLabel: 'View Case Studies',
} satisfies NonNullable<ERPSoftwareDevelopmentPageConfig['caseStudy']>

function buildPage(config: ERPSoftwareDevelopmentPageConfig): ERPSoftwareDevelopmentPageConfig {
  return config
}

export const erpIndustryPages = {
  'small-business': buildPage({
    hero: {
      breadcrumbLabel: 'Small Business ERP Software Development in the USA',
      badge: 'Cloud ERP Software for Small Business',
      heading: 'Small Business ERP Software Development in the USA',
      description:
        'Spreadsheets and QuickBooks stop working long before the business can justify an enterprise suite or a system built from scratch. If you are trying to choose the best cloud-based ERP for a small business, the honest answer depends on your processes and budget, not on a ranking. Syntecho helps you choose a platform that fits, then implements, customizes, and integrates it, with custom development only where it earns its cost.',
      bullets: [
        'Choose the cloud ERP that fits your processes, budget, and team',
        'Implementation, customization, and integrations with the tools you already use',
        'Right-sized: start with what you need now, then expand later',
      ],
      ctaLabel,
      ctaMicrocopy: 'Cloud ERP fit · Implementation & integration · Free scoping',
      trustStats: [
        { value: '50+ ERP Implementations & Integrations Delivered', valueClassName: 'text-xl md:text-2xl' },
        { value: 'Right-Sized · Scoped to a Small Business, Not an Enterprise', valueClassName: 'text-base md:text-lg' },
        { value: 'Fit-First · Cloud ERP Chosen for Your Processes', valueClassName: 'text-base md:text-lg' },
        { value: 'Connected · Integrated with the Tools You Already Use', valueClassName: 'text-base md:text-lg' },
      ],
    },
    trustLine:
      'Plenty of shortlists are really lists of what a firm resells. We assess fit first, and if the right answer is a smaller platform or a slower rollout, that is what we will tell you.',
    painPoints: {
      title: 'Where Small Businesses Get Stuck on ERP',
      description:
        'Most companies this size run on a few spreadsheets and a handful of tools that were each the right call at the time. It works until the same numbers live in five places, month-end turns into a week of manual work, and nobody fully trusts the report in front of them. This is where ERP decisions usually stall.',
      items: [
        {
          title: 'Outgrew spreadsheets and QuickBooks.',
          description:
            'The business runs on exports and copy-paste, one person knows where everything is, and the whole process starts to break down when they are away.',
        },
        {
          title: 'Tools that do not talk.',
          description:
            'Sales, inventory, and accounting each hold their own version of the truth, so the same figures get re-entered and the totals disagree.',
        },
        {
          title: 'The enterprise quote does not fit.',
          description:
            'It assumes a project team, a change program, and a timeline that belongs to a company ten times the size, so the decision gets postponed another year.',
        },
        {
          title: 'The custom build is over-scoped.',
          description:
            'Someone proposes building an ERP from the ground up when configuring an existing cloud platform would do the same job sooner and with less overhead. Custom work is useful in specific places, not as the starting point.',
        },
      ],
      footer:
        'Right-sizing closes the gap: one cloud platform chosen for fit, configured around how you already work, connected to the tools you keep, and extended only where the business case is clear.',
    },
    services: {
      title: 'ERP Software Services for Small Businesses',
      description:
        'Beyond cloud ERP — the integrations, data, cloud, support, and automation services that help small businesses connect operations without enterprise-level overhead.',
      items: [
        {
          title: 'Odoo Integration',
          description: 'Connect CRM, inventory, accounting, sales, and operations on one affordable platform.',
          href: '/odoo-integration/small-business',
          icon: Building2,
        },
        {
          title: 'Data Analytics',
          description: 'Turn ERP, sales, finance, and operations data into clear dashboards and reporting.',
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
          description: 'Ongoing technical support to keep ERP workflows and daily systems running.',
          href: '/it-support/small-business',
          icon: Shield,
        },
        {
          title: 'IT Outsourcing',
          description: 'Dedicated engineers to configure, customize, and maintain your business software.',
          href: '/it-outsourcing/small-business',
          icon: Briefcase,
        },
        {
          title: 'AI Consulting',
          description: 'Practical automation ideas for finance, inventory, sales, support, and reporting.',
          href: '/ai-consulting/small-business',
          icon: Bot,
        },
      ],
    },
    differentiators: {
      title: 'Why Run Your ERP Project With Syntecho',
      items: [
        {
          title: 'ERP Practitioners Under One Team.',
          description:
            'Selection, implementation, customization, and integration stay under one team, so the people configuring the platform understand the choices made during selection.',
        },
        {
          title: 'Fit-First.',
          description:
            'We start from your processes rather than a catalog. The recommendation is the platform that fits the work, and we will say so when that is not the one you expected.',
        },
        {
          title: 'Right-Sized.',
          description:
            'Configure what you need now on foundations that can support more later. Custom development goes in where the business case is clear, not as the default answer.',
        },
        {
          title: 'Integration-Ready.',
          description:
            "The ERP gets connected to the tools you are keeping, which is where Syntecho's software engineering background does much of the work.",
        },
      ],
    },
    process: {
      title: 'HowWeWork',
      steps: [
        {
          number: '01',
          title: 'Discovery & Fit',
          description:
            'processes, current tools, budget, requirements, licensing considerations, and data readiness. The engagement begins with a free scoping call. Deliverable: fit assessment plus recommendation.',
        },
        {
          number: '02',
          title: 'Plan & Scope',
          description:
            'right-size the rollout: what gets configured now, what waits, and which integrations or customizations are truly needed. Deliverable: implementation plan plus scope.',
        },
        {
          number: '03',
          title: 'Implement & Customize',
          description:
            'set up the platform, tailor fields, workflows, and reports, and build only the custom pieces with a clear business case. Deliverable: configured ERP.',
        },
        {
          number: '04',
          title: 'Integrate & Migrate',
          description:
            'connect the tools you are keeping and move your data across with reconciliation and validation. Deliverable: integrated ERP plus migrated data.',
        },
        {
          number: '05',
          title: 'Support & Grow',
          description:
            'support, tune, and extend the ERP as the business changes. Deliverable: monitoring under the agreed SLA plus roadmap.',
        },
      ],
    },
    techStack: {
      title: 'TechStack',
      tabs: [
        { label: 'Cloud ERP Platforms', items: ['NetSuite', 'Odoo', 'and comparable cloud ERP platforms'] },
        { label: 'Customization / Scripting', items: ['Platform scripting', 'workflows', 'custom fields and reports'] },
        { label: 'Integrations / APIs', items: ['REST APIs', 'connectors to your existing tools'] },
        { label: 'Data Migration', items: ['Spreadsheets', 'QuickBooks', 'legacy exports', 'ETL'] },
        { label: 'Reporting / BI', items: ['Dashboards', 'KPI reporting', 'exports'] },
        { label: 'Cloud / Security', items: ['Hosting', 'access control', 'SOC 2-aware practices'] },
      ],
    },
    caseStudy: caseStudiesBlock,
    faq: {
      title: 'FAQ',
      items: [
        {
          question: 'Should a small business build a custom ERP or use a cloud ERP?',
          answer:
            'For most small businesses, implementing and customizing a cloud ERP is the right call, while a full ground-up build is usually over-scoped. Configuring an existing platform gets you working sooner and is easier to maintain. We add custom development where the business case is clear, usually for a workflow or integration that no platform handles the way your business needs.',
        },
        {
          question: 'Which cloud ERP is best for a small business?',
          answer:
            'There is no single best cloud-based ERP for every small business, and any firm that names one before seeing your processes is describing its own catalog. NetSuite, Odoo, and comparable platforms each suit different situations depending on inventory, service work, reporting needs, and budget. We assess fit and explain the trade-offs, including cases where the lower-cost platform is the better answer.',
        },
        {
          question: 'Can you customize and integrate the ERP?',
          answer:
            'Yes. Fields, workflows, and reports get tailored to how you work, and the ERP gets connected to the tools you are keeping. Custom development goes in where the business case is clear, not as the default.',
        },
        {
          question: 'Do you do NetSuite for small business?',
          answer:
            'Yes. NetSuite is one of the cloud ERP options we implement, and whether it fits depends on your processes and budget rather than its reputation. There is more detail on our NetSuite for small business page.',
        },
        {
          question: 'How much does it cost and how long does it take?',
          answer:
            'It runs in phases, so the first number covers a defined scope rather than an open-ended program. Cost and duration depend on how many processes move in, how clean the data is, and how much configuration is needed. Anyone quoting a fixed price or go-live date before seeing your data is guessing.',
        },
        {
          question: 'Will it scale as we grow?',
          answer:
            'That is the point of configuring rather than building from scratch. A cloud platform can add users, entities, and modules as you need them, so the work you do now becomes the base for the next stage instead of something to replace.',
        },
        {
          question: 'What about our data in spreadsheets and QuickBooks?',
          answer:
            'Migration is part of the project. We move the data, reconcile it against what you had, and check the opening numbers with you before you rely on them.',
        },
        {
          question: 'Do we have to replace everything at once?',
          answer:
            'No. We phase the rollout, and the tools you want to keep get integrated instead of removed. Replacing everything over one weekend is how small teams end up running two systems badly for months.',
        },
      ],
    },
    finalCta: {
      title: 'Get an ERP That Fits, Right-Sized for Small Business',
      description:
        'Tell us what is pushing you off spreadsheets: too many tools, a manual month-end, or growth you cannot see clearly. We will scope a cloud ERP that fits your current budget and processes.',
      ctaLabel,
    },
  }),
  'healthcare-software': buildPage({
    hero: {
      breadcrumbLabel: 'ERP Software Development for Healthcare Industry in the USA',
      badge: 'ERP for the Healthcare Industry',
      heading: 'ERP Software Development for Healthcare Industry in the USA',
      description:
        'A standard ERP platform can handle finance well enough. It tends to break on the parts that make healthcare operations different: supplies tracked by lot and expiry, multiple facilities and entities rolling into one set of numbers, procurement rules that vary by site, and access controls that need to stand up to review. Syntecho builds and customizes ERP around those operations, integrates it with your EHR or EMR, and designs it to be HIPAA-aware from the data model up.',
      bullets: [
        'Custom ERP and modules for healthcare finance, supply chain, and procurement',
        'Integrated with your EHR, EMR, and clinical systems, not a replacement for them',
        'HIPAA-aware by design: access controls, audit trails, and PHI handling built in',
      ],
      ctaLabel: 'Talk to Us About Healthcare ERP',
      ctaMicrocopy: 'Custom ERP · EHR integration · HIPAA-aware design',
      trustStats: [
        { value: '50+  ERP Builds & Integrations Delivered', valueClassName: 'text-xl md:text-2xl' },
        { value: 'Healthcare-Fit · Supply Chain, Finance, Multi-Facility', valueClassName: 'text-base md:text-lg' },
        { value: 'EHR-Integrated · Connected to Clinical Systems', valueClassName: 'text-base md:text-lg' },
        { value: 'HIPAA-Aware · Access Control, Audit Trails, PHI Handling', valueClassName: 'text-base md:text-lg' },
      ],
    },
    trustLine:
      'This is the operational layer, not the clinical record. We build what runs finance, supply, and facilities, and we connect it to the systems clinicians already use.',
    painPoints: {
      title: 'Where Off-the-Shelf ERP Fails Healthcare',
      description:
        'Healthcare operations are not generic, and that is where a standard suite runs out. General ledger and payables are the easy part. The gap appears in supplies, facility structure, the data the ERP has to exchange with clinical systems, and the controls a compliance review will ask about.',
      items: [
        {
          title: 'The medical supply chain does not fit.',
          description:
            'Lot and expiry tracking, recall handling, and par levels for consumables do not map cleanly to a generic inventory module, so the workaround becomes a spreadsheet next to the ERP.',
        },
        {
          title: 'Operational and clinical systems sit apart.',
          description:
            'Finance, supply, procurement, and the EHR each hold their own version of events, so figures get re-entered and nothing reconciles cleanly at period end.',
        },
        {
          title: 'Multi-facility structure gets messy.',
          description:
            'Sites, legal entities, and cost centers each report in their own shape, so consolidation turns into a monthly rebuild by hand.',
        },
        {
          title: 'Compliance is retrofitted.',
          description:
            'Role definitions, audit trails, and PHI handling get added after the build is finished, which is harder to implement and harder to document than designing them in from the start.',
        },
      ],
      footer: '',
    },
    services: {
      title: 'ERP Software Services for Healthcare',
      description:
        'Beyond healthcare ERP — the clinical software, data, consulting, web, and delivery services that help care organizations connect operations.',
      items: [
        {
          title: 'Healthcare Software Development',
          description: 'Custom clinical, patient, and operational platforms for healthcare organizations.',
          href: '/healthcare-software-development',
          icon: HeartPulse,
        },
        {
          title: 'Data Analytics',
          description: 'Clinical, operational, finance, supply, and population health reporting.',
          href: '/data-analytics/healthcare-software',
          icon: BarChart3,
        },
        {
          title: 'IT Consulting',
          description: 'Compliance-aware technology strategy, architecture, and delivery advisory.',
          href: '/it-consulting/healthcare-software',
          icon: Briefcase,
        },
        {
          title: 'Web Development',
          description: 'Patient portals, provider dashboards, and care-team platforms connected to operations.',
          href: '/web-development/healthcare-software',
          icon: Globe,
        },
        {
          title: 'Mobile App Development',
          description: 'Patient, provider, and care-team apps built for healthcare workflows.',
          href: '/mobile-app-development/healthcare-software',
          icon: Smartphone,
        },
        {
          title: 'IT Outsourcing',
          description: 'Dedicated engineering teams experienced in healthcare delivery and integrations.',
          href: '/it-outsourcing/healthcare-software',
          icon: Briefcase,
        },
      ],
    },
    differentiators: {
      title: 'Why Build Your Healthcare ERP With Syntecho',
      items: [
        {
          title: 'Enterprise Engineers.',
          description:
            'Teams that work in ERP data models, integrations, and migrations, so discovery starts from your systems rather than a generic questionnaire.',
        },
        {
          title: 'Healthcare Integration-Ready.',
          description:
            'EHR and EMR platforms, clinical systems, payers, and legacy databases are planned into the architecture from the start, because retrofitting an integration layer is where these projects usually slip.',
        },
        {
          title: 'HIPAA-Aware.',
          description:
            'Roles, access control, audit trails, and PHI handling are designed in so your compliance team can review evidence instead of trying to assemble it after the fact.',
        },
        {
          title: 'Built for Your Operations.',
          description:
            'The ERP adapts to your facilities, supply chain, and approval flows instead of asking the organization to work the way the software expects.',
        },
      ],
    },
    process: {
      title: 'HowWeWork',
      steps: [
        {
          number: '01',
          title: 'Discovery & Process Scope',
          description:
            'your processes, current systems including the EHR or EMR, data, applicable requirements, and an integration audit. The engagement begins with a free scoping call. Deliverable: scope plus integration and migration map.',
        },
        {
          number: '02',
          title: 'Design & Data Model',
          description:
            'ERP data model, healthcare modules, and role-based interfaces, with HIPAA-aware controls planned rather than assumed. Deliverable: architecture plus prototype.',
        },
        {
          number: '03',
          title: 'Build in Sprints',
          description:
            'delivery in working increments you can review as they land. Deliverable: usable releases each sprint.',
        },
        {
          number: '04',
          title: 'Integrate & Migrate',
          description:
            'connect clinical systems, then migrate and reconcile data, with security testing before go-live. Deliverable: tested integrations plus validated migration.',
        },
        {
          number: '05',
          title: 'Launch & Support',
          description:
            'phased go-live across facilities, onboarding, monitoring under the agreed SLA, and continued development. Deliverable: SLA plus roadmap.',
        },
      ],
    },
    techStack: {
      title: 'TechStack',
      tabs: [
        { label: 'Backend', items: ['Node.js', 'Python', 'Java', '.NET', 'PostgreSQL'] },
        { label: 'Frontend / Mobile', items: ['React', 'Next.js', 'React Native', 'TypeScript'] },
        { label: 'Healthcare Integrations', items: ['EHR and EMR via HL7 and FHIR', 'clinical systems', 'payers', 'REST and SOAP APIs', 'EDI'] },
        { label: 'Data & Migration', items: ['ETL and data migration', 'warehousing', 'master data', 'reconciliation'] },
        { label: 'Reporting / AI', items: ['BI dashboards', 'forecasting', 'analytics on operational data'] },
        { label: 'Cloud / Security', items: ['AWS', 'Azure', 'GCP', 'encryption', 'audit logging', 'RBAC', 'HIPAA and SOC 2-aware practices'] },
      ],
    },
    caseStudy: caseStudiesBlock,
    faq: {
      title: 'FAQ',
      items: [
        {
          question: 'What does ERP for healthcare include, and how is it different from an EHR/EMR or a telemedicine platform?',
          answer:
            'ERP is the operational and back-office layer: finance, medical supply chain and inventory, procurement, HR, multi-facility operations, and reporting. An EHR or EMR is the clinical record, which we integrate with rather than replace. A telemedicine platform delivers remote care and is a separate kind of system. The distinction matters because the three are often discussed as if they overlap, and they do not.',
        },
        {
          question: 'Can you integrate with our EHR/EMR and clinical systems?',
          answer:
            'Yes. We work with HL7 and FHIR interfaces, vendor APIs, and connectors, and we scope integration against what your source systems actually expose rather than what the standard suggests should be available. The ERP runs the operational side and exchanges what it needs with clinical systems and payers.',
        },
        {
          question: 'Is the ERP HIPAA compliant?',
          answer:
            'We design HIPAA-aware systems: access control, audit trails, PHI handling, and encryption built into the architecture. Compliance itself is an organizational responsibility and gets validated by your compliance function and auditors. We do not certify HIPAA compliance or promise you will pass an audit, and any vendor telling you otherwise is overpromising.',
        },
        {
          question: 'Off-the-shelf ERP or custom for healthcare?',
          answer:
            'A suite handles standard finance well. It struggles on medical supply chain with lot and expiry, on multi-facility structure, and on the controls a healthcare organization has to document for review. Depending on where you are, we build custom, extend a suite you already own, or do both.',
        },
        {
          question: 'Do you support multi-facility healthcare networks?',
          answer:
            'Yes. We support sites, legal entities, and cost centers with consolidated operational reporting instead of a monthly reconciliation exercise. Adding a facility should be configuration, not a new project.',
        },
        {
          question: 'Can you handle medical supply chain and inventory?',
          answer:
            'Yes, and this is usually where a generic module has already failed. We handle lot and expiry tracking, par levels, recall handling, procurement, and order management around how your supply team works.',
        },
        {
          question: 'Will you replace our clinical systems?',
          answer:
            'No. We do not replace an EHR, an EMR, or clinical records. The ERP is the operational layer and integrates with them. If someone proposes running clinical and operational work in one replacement system, that is a much larger and riskier project than what this page describes.',
        },
        {
          question: 'How do we start?',
          answer:
            'Discovery, then an integration and migration map. You end up with a scope and a prioritized plan, including an honest view of which parts are straightforward and which depend on what your existing systems will give us.',
        },
      ],
    },
    finalCta: {
      title: 'Build an ERP That Fits Healthcare',
      description:
        'Tell us where operations break: medical supply chain, multi-facility reporting, EHR integration, or controls you need to document for review. We will scope an ERP designed around how your organization runs.',
      ctaLabel: 'Talk to Us About Healthcare ERP',
    },
  }),
  'real-estate-software': buildPage({
    hero: {
      breadcrumbLabel: 'ERP Software Development for Real Estate Industry in the USA',
      badge: 'ERP for the Real Estate Industry',
      heading: 'ERP Software Development for Real Estate Industry in the USA',
      description:
        'In this industry, ERP often refers to the property management platform itself. Here, we mean the layer above it. Your PM system holds leases, tenants, and work orders. What usually breaks is everything downstream: property-level accounting, CAM reconciliation, procurement, consolidation across entities, and the reporting owners actually need. Syntecho builds and customizes that layer around how a real estate company operates, integrated with the platform you already have.',
      bullets: [
        'Custom ERP and modules for property accounting, lease management, and procurement',
        'Integrated with your property management systems, including Yardi, MRI, or AppFolio, not a replacement for them',
        'Lease-accounting-aware by design: ASC 842 and IFRS 16 schedules, CAM, and audit trails built in',
      ],
      ctaLabel: 'Talk to Us About Real Estate ERP',
      ctaMicrocopy: 'Custom ERP · Yardi/MRI integration · Lease-accounting-aware',
      trustStats: [
        { value: '50+ ERP Builds & Integrations Delivered', valueClassName: 'text-xl md:text-2xl' },
        { value: 'Real-Estate-Fit · Property Accounting, Leasing, Portfolio', valueClassName: 'text-base md:text-lg' },
        { value: 'PMS-Integrated · Connected to Yardi · MRI · AppFolio', valueClassName: 'text-base md:text-lg' },
        { value: 'Lease-Accounting-Aware · ASC 842 · IFRS 16 · CAM · Audit Trails', valueClassName: 'text-base md:text-lg' },
      ],
    },
    trustLine:
      'The PM platform runs the properties. We build what runs the company: consolidation across entities, reporting packages that can be generated consistently, and a general ledger that reconciles to the operational record instead of conflicting with it.',
    painPoints: {
      title: 'Where Off-the-Shelf ERP Fails Real Estate',
      description:
        'Real estate operations are not generic. A standard suite can handle ordinary finance, then start to fall short around lease accounting, CAM recoveries, multi-entity structure, and the exchange with the property system. This is where the gap shows.',
      items: [
        {
          title: 'Property and lease accounting does not fit.',
          description:
            'Lease schedules, CAM reconciliation, percentage rent, and property-level general ledger do not map onto a generic accounting module, so the work moves into a spreadsheet nobody wants to own.',
        },
        {
          title: 'Two systems, one transaction.',
          description:
            'Finance, procurement, and the property platform each hold part of the story, so figures get re-entered, month-end turns into reconciliation, and tracing a single transaction end to end becomes a manual exercise every time an auditor asks.',
        },
        {
          title: 'Multi-entity structure gets messy.',
          description:
            'Entities, properties, and cost centers each report in their own shape, and consolidation happens in a workbook that one person understands.',
        },
        {
          title: 'Owner and investor reporting is hand-built.',
          description:
            'The platform can feed the numbers but not format the package, so every distribution notice and owner statement gets assembled manually, on a deadline, every period.',
        },
      ],
      footer: '',
    },
    services: {
      title: 'ERP Software Services for Real Estate',
      description:
        'Beyond real estate ERP — the property software, data, web, mobile, and CRM services that help real estate teams connect operations.',
      items: [
        {
          title: 'Real Estate Software Development',
          description: 'Custom platforms for listings, transactions, property management, and operations.',
          href: '/real-estate-software-development',
          icon: Landmark,
        },
        {
          title: 'Data Analytics',
          description: 'Valuations, market trends, portfolio performance, and property operations reporting.',
          href: '/data-analytics/real-estate-software',
          icon: BarChart3,
        },
        {
          title: 'Web Development',
          description: 'Listing portals, tenant platforms, agent sites, and property dashboards.',
          href: '/web-development/real-estate-software',
          icon: Globe,
        },
        {
          title: 'Mobile App Development',
          description: 'Apps for agents, tenants, brokers, and on-the-go property management.',
          href: '/mobile-app-development/real-estate-software',
          icon: Smartphone,
        },
        {
          title: 'Custom CRM Development',
          description: 'Lead, contact, tenant, broker, and deal management for real estate workflows.',
          href: '/custom-crm-development',
          icon: UserRound,
        },
        {
          title: 'AI Software Development',
          description: 'Automated valuations, lead scoring, price prediction, and workflow automation.',
          href: '/ai-software-development',
          icon: Bot,
        },
      ],
    },
    differentiators: {
      title: 'Why Build Your Real Estate ERP With Syntecho',
      items: [
        {
          title: 'Enterprise Engineers.',
          description:
            'Teams that work in ERP data models, integrations, and migrations, so discovery starts from your systems rather than a generic questionnaire.',
        },
        {
          title: 'Real Estate Integration-Ready.',
          description:
            'The property platform, banking, and legacy databases are planned into the architecture from the start. We scope integration against the interfaces your platform and license tier actually provide, which is a real constraint in this market and better raised in discovery than later in the project.',
        },
        {
          title: 'Lease-Accounting-Aware.',
          description:
            'Lease schedules, CAM, roles, and audit trails are designed in so a transaction can be traced from the operational record to the ledger without anyone rebuilding the path by hand.',
        },
        {
          title: 'Built for Your Operations.',
          description:
            'The ERP adapts to your properties, leases, and approval flows instead of asking the business to work the way the software expects.',
        },
      ],
    },
    process: {
      title: 'HowWeWork',
      steps: [
        {
          number: '01',
          title: 'Discovery & Process Scope',
          description:
            'your processes, current systems including the property platform, data, applicable requirements, and an integration audit. The engagement begins with a free scoping call. Deliverable: scope plus integration and migration map.',
        },
        {
          number: '02',
          title: 'Design & Data Model',
          description:
            'ERP data model, real estate modules, and role-based interfaces, with lease-accounting and audit controls planned rather than assumed. Deliverable: architecture plus prototype.',
        },
        {
          number: '03',
          title: 'Build in Sprints',
          description:
            'delivery in working increments you can review as they land. Deliverable: usable releases each sprint.',
        },
        {
          number: '04',
          title: 'Integrate & Migrate',
          description:
            'connect the property platform and banking, then migrate and reconcile data, with security testing before go-live. Deliverable: tested integrations plus validated migration.',
        },
        {
          number: '05',
          title: 'Launch & Support',
          description:
            'phased go-live across entities, onboarding, monitoring under the agreed SLA, and continued development. Deliverable: SLA plus roadmap.',
        },
      ],
    },
    techStack: {
      title: 'TechStack',
      tabs: [
        { label: 'Backend', items: ['Node.js', 'Python', 'Java', '.NET', 'PostgreSQL'] },
        { label: 'Frontend / Mobile', items: ['React', 'Next.js', 'React Native', 'TypeScript'] },
        { label: 'Real Estate Integrations', items: ['Yardi', 'MRI', 'AppFolio', 'banking and ACH', 'REST and SOAP APIs', 'EDI'] },
        { label: 'Data & Migration', items: ['ETL and data migration', 'warehousing', 'master data', 'reconciliation'] },
        { label: 'Reporting / AI', items: ['BI dashboards', 'forecasting', 'analytics on operational data'] },
        { label: 'Cloud / Security', items: ['AWS', 'Azure', 'GCP', 'encryption', 'audit logging', 'RBAC', 'SOC 2-aware practices'] },
      ],
    },
    caseStudy: caseStudiesBlock,
    faq: {
      title: 'FAQ',
      items: [
        {
          question: 'What does ERP for real estate include, and how is it different from property management software or building real estate software?',
          answer:
            'ERP here is the financial and operational back office: property accounting, lease accounting and CAM, procurement, multi-entity consolidation, and reporting. Property management platforms such as Yardi, MRI, and AppFolio hold the operational record, and we integrate with them rather than replace them. Building a property management product or tenant portal is a different kind of project and belongs to our real estate software development work. The confusion is understandable, since this industry often calls the PM platform the ERP.',
        },
        {
          question: 'Can you integrate with Yardi, MRI, or AppFolio?',
          answer:
            'Yes, through the interfaces those platforms provide, including SOAP and REST services, vendor APIs, and file-based exchange. One honest caveat: access varies by platform, module, and license tier, and some vendors gate API access behind a partner program. We scope integration against what your environment actually exposes, and we establish that in discovery rather than assuming it.',
        },
        {
          question: 'Does it handle lease accounting and ASC 842 or IFRS 16?',
          answer:
            'We design lease-accounting-aware: lease schedules, CAM, ASC 842 and IFRS 16 treatment, and audit trails built into the data model. That is a design constraint, not an assurance of audit outcome. We are engineers, not licensed accountants or auditors, so your accounting team or auditor confirms the treatment and we build to what they specify.',
        },
        {
          question: 'Off-the-shelf ERP or custom for real estate?',
          answer:
            'A suite handles standard finance well. It struggles on lease accounting with CAM and percentage rent, on multi-entity portfolio structure, and on the exchange with the property platform. Depending on where you are, we build custom, extend a suite you already own, or do both.',
        },
        {
          question: 'Do you support multi-entity real estate portfolios?',
          answer:
            'Yes. We support entities, properties, and cost centers with consolidation built into the system rather than handled in a monthly workbook. This is often the reason the project starts: the property platform runs the assets well, but consolidation still happens outside it.',
        },
        {
          question: 'Can you handle investor and owner reporting?',
          answer:
            'Yes. We support consolidation across entities and properties, owner statements, distributions, and portfolio dashboards. Most platforms will feed those numbers but leave the package to be formatted by hand, which is the part we automate.',
        },
        {
          question: 'Will you replace our property management system?',
          answer:
            'No. We do not replace or rebuild Yardi, MRI, or AppFolio. The ERP is the financial and operational layer that integrates with them. Replacing the platform that holds your leases and rent roll is the most disruptive change available to a real estate finance team, and it is rarely what the actual problem calls for.',
        },
        {
          question: 'How do we start?',
          answer:
            'Discovery, then an integration and migration map. You end up with a scope and a prioritized plan, including an honest view of which integrations are straightforward and which depend on what your platform makes available.',
        },
      ],
    },
    finalCta: {
      title: 'Build an ERP That Fits Real Estate',
      description:
        'Tell us where operations break: property accounting, lease management, multi-entity reporting, or the integration with your property platform. We will scope an ERP designed around how the company runs.',
      ctaLabel: 'Talk to Us About Real Estate ERP',
    },
  }),
  'logistics-software': buildPage({
    hero: {
      breadcrumbLabel: 'ERP Software Development for Logistics Industry in the USA',
      badge: 'ERP for the Logistics Industry',
      heading: 'ERP Software Development for Logistics Industry in the USA',
      description:
        'The TMS moves the freight, and the WMS runs the warehouse. The layer behind those systems is what determines whether the month closes cleanly: shipments and orders, per-client rate cards, accessorials that did or did not get billed, and stock across sites that has to reconcile to the ledger. Syntecho builds and customizes that layer around how a logistics operation runs, integrated with the systems already in place.',
      bullets: [
        'Custom ERP and modules for order and shipment management, warehouse, and freight billing',
        'Integrated with your WMS, TMS, and carrier systems, not a replacement for them',
        'Built for logistics: multi-warehouse, multi-modal, and freight settlement built into the system',
      ],
      ctaLabel: 'Talk to Us About Logistics ERP',
      ctaMicrocopy: 'Custom ERP · WMS/TMS integration · Freight-billing-ready',
      trustStats: [
        { value: '50+  ERP Builds & Integrations Delivered', valueClassName: 'text-xl md:text-2xl' },
        { value: 'Logistics-Fit · Orders, Warehouse, Fleet, Freight', valueClassName: 'text-base md:text-lg' },
        { value: 'WMS/TMS-Integrated · Connected to Carriers & EDI', valueClassName: 'text-base md:text-lg' },
        { value: 'Freight-Ready · Billing, Settlement, Multi-Warehouse', valueClassName: 'text-base md:text-lg' },
      ],
    },
    trustLine:
      'Margins here are thin enough that billing accuracy is an operating result. We build the layer that turns what happened in the warehouse and on the road into an invoice that reconciles the first time.',
    painPoints: {
      title: 'Where Off-the-Shelf ERP Fails Logistics',
      description:
        'Logistics operations are not generic. A standard suite can handle ordinary finance, then starts to fall short around rating and settlement, warehouse and fleet workflow, and the exchange with carriers and execution systems. This is where the gap shows.',
      items: [
        {
          title: 'Client billing does not fit.',
          description:
            'Per-client rate cards, activity-based charges, storage and handling, and inventory segregated by customer inside one building rarely fit cleanly inside a generic invoicing module, so the real rate card lives in a spreadsheet that one person maintains.',
        },
        {
          title: 'Execution and finance sit apart.',
          description:
            'The warehouse system, the transport system, and the ledger each hold part of the shipment, so charges are re-entered and reconciliation becomes a monthly project.',
        },
        {
          title: 'Multi-warehouse gets messy.',
          description:
            'Sites, entities, and modes report in their own shape, so consolidated operational and financial views are assembled by hand rather than produced.',
        },
        {
          title: 'Margin leaks in the gaps.',
          description:
            'Accessorials that never got billed, fuel and surcharge rules applied inconsistently, and carrier invoices nobody had time to audit line by line. On thin margins, that can be the difference between a profitable lane and a busy lane.',
        },
      ],
      footer: '',
    },
    services: {
      title: 'ERP Software Services for Logistics & Supply Chain',
      description:
        'Beyond logistics ERP — the logistics software, data, AI, mobile, and cloud services that help supply chain teams connect operations.',
      items: [
        {
          title: 'Logistics Software Development',
          description: 'Custom platforms for fleet, freight, inventory, warehouse, and supply chain operations.',
          href: '/logistics-software-development',
          icon: Truck,
        },
        {
          title: 'Data Analytics',
          description: 'Route, cost, delivery, warehouse, and operational performance reporting in real time.',
          href: '/data-analytics/logistics-software',
          icon: BarChart3,
        },
        {
          title: 'AI Software Development',
          description: 'Route optimization, demand forecasting, predictive ETAs, and intelligent dispatch.',
          href: '/ai-software-development',
          icon: Bot,
        },
        {
          title: 'Mobile App Development',
          description: 'Driver, warehouse, tracking, proof-of-delivery, and last-mile delivery apps.',
          href: '/mobile-app-development',
          icon: Smartphone,
        },
        {
          title: 'Enterprise Software Development',
          description: 'Large-scale systems and integrations for complex supply chain operations.',
          href: '/enterprise-software-development',
          icon: Building2,
        },
        {
          title: 'Cloud Migration',
          description: 'Scalable cloud infrastructure for high-volume logistics platforms and data systems.',
          href: '/cloud-migration',
          icon: Cloud,
        },
      ],
    },
    differentiators: {
      title: 'Why Build Your Logistics ERP With Syntecho',
      items: [
        {
          title: 'Enterprise Engineers.',
          description:
            'Teams that work in ERP data models, integrations, and migrations, so discovery starts from your systems rather than from a questionnaire.',
        },
        {
          title: 'Logistics Integration-Ready.',
          description:
            'Warehouse and transport systems, carrier APIs, visibility platforms, EDI, and legacy databases are planned into the architecture from the start, with trading-partner onboarding treated as its own workstream because that is where schedules usually slip.',
        },
        {
          title: 'Freight & Ops-Aware.',
          description:
            'Rating, accessorials, settlement, per-client billing, multi-warehouse, and multi-modal logic designed into the model, so operations and finance describe the same shipment the same way.',
        },
        {
          title: 'Built for Your Operations.',
          description:
            'Your warehouses, your lanes, your carriers, your client contracts. The ERP adapts to the operation instead of asking the operation to standardize around the software.',
        },
      ],
    },
    process: {
      title: 'HowWeWork',
      steps: [
        {
          number: '01',
          title: 'Discovery & Process Scope',
          description:
            'your processes, current systems including the WMS and TMS, data, trading partners, and an integration audit. Deliverable: scope plus integration and migration map.',
        },
        {
          number: '02',
          title: 'Design & Data Model',
          description:
            'ERP data model, logistics modules, and role-based interfaces, with billing and warehouse logic defined before development rather than discovered during it. Deliverable: architecture plus prototype.',
        },
        {
          number: '03',
          title: 'Build in Sprints',
          description:
            'delivery in working increments you can review as they land. Deliverable: usable releases each sprint.',
        },
        {
          number: '04',
          title: 'Integrate & Migrate',
          description:
            'connect warehouse, transport, carrier, and EDI systems, then migrate and reconcile data, with billing validated against historical invoices before go-live. Deliverable: tested integrations plus validated migration.',
        },
        {
          number: '05',
          title: 'Launch & Support',
          description:
            'phased go-live by site and by function, scheduled away from peak season, plus onboarding, monitoring under the agreed SLA, and continued development. Deliverable: SLA plus roadmap.',
        },
      ],
    },
    techStack: {
      title: 'TechStack',
      tabs: [
        { label: 'Backend', items: ['Node.js', 'Python', 'Java', '.NET', 'PostgreSQL'] },
        { label: 'Frontend / Mobile', items: ['React', 'Next.js', 'React Native', 'TypeScript'] },
        { label: 'Logistics Integrations', items: ['WMS', 'TMS', 'carrier APIs', 'EDI in X12 and EDIFACT', 'telematics and visibility feeds', 'REST and SOAP APIs'] },
        { label: 'Data & Migration', items: ['ETL and data migration', 'warehousing', 'master data', 'reconciliation'] },
        { label: 'Reporting / AI', items: ['BI dashboards', 'forecasting', 'analytics on operational data'] },
        { label: 'Cloud / Security', items: ['AWS', 'Azure', 'GCP', 'encryption', 'audit logging', 'RBAC', 'SOC 2-aware practices'] },
      ],
    },
    caseStudy: caseStudiesBlock,
    faq: {
      title: 'FAQ',
      items: [
        {
          question: 'What does ERP for logistics include, and how is it different from a WMS or a TMS?',
          answer:
            'ERP here is the operational and financial back office: orders and shipments, freight billing and settlement, inventory across sites, procurement, finance, and reporting. A WMS controls what happens inside the warehouse, and a TMS plans and executes freight. The ERP is the financial system of record. We integrate with your warehouse and transport systems, and we build modules where you need them, rather than selling a packaged WMS or TMS.',
        },
        {
          question: 'Can you integrate with our WMS, TMS, and carriers?',
          answer:
            'Yes. Carrier and platform APIs, EDI in X12 and EDIFACT covering load tenders, freight invoices, shipment status, and acknowledgements, telematics and visibility feeds, and connectors to warehouse and transport systems. Trading-partner onboarding is scoped as its own workstream because the number of partners often drives the timeline more than the integration itself does.',
        },
        {
          question: 'Can you handle freight billing and settlement?',
          answer:
            'Yes, and it is usually the reason the project exists. Rating, accessorials, fuel and surcharge rules, per-client rate cards, client-segregated activity, invoicing, and carrier settlement are reconciled against what was actually tendered and delivered. We build to your commercial rules rather than to a standard billing module, and we validate the result against historical invoices before it goes live.',
        },
        {
          question: 'Off-the-shelf ERP or custom for logistics?',
          answer:
            'A suite handles standard finance well. It tends to fall short around multi-client billing, freight settlement, and the exchange with execution systems, which is where a specialist layer usually becomes necessary. Depending on where you are, we build custom, extend a suite you already own, or do both.',
        },
        {
          question: 'Do you support multi-warehouse and multi-modal operations?',
          answer:
            'Yes. We support sites, legal entities, transport modes, and cost centers, with consolidated reporting produced by the system rather than assembled each period.',
        },
        {
          question: 'Can you handle warehouse and inventory management?',
          answer:
            'Yes, either by integrating your existing WMS or by building warehouse and inventory modules where that fits better. For most established operations, keeping a proven WMS and connecting it to the ERP is the lower-risk answer, and we will say so.',
        },
        {
          question: 'Will you replace our WMS or TMS?',
          answer:
            'Not by default. We integrate with what you run, and we build specific warehouse or transport modules when a gap justifies it. Replacing execution systems that keep a 24/7 operation moving is a serious undertaking, and it is rarely the cheapest fix for a billing or reporting problem.',
        },
        {
          question: 'How do we start?',
          answer:
            'Discovery, then an integration and migration map. Scope in this industry is driven by the number of sites, the number of trading partners to onboard, and how much billing complexity is currently held outside the system, so we establish those first and give you a prioritized plan rather than a template estimate.',
        },
      ],
    },
    finalCta: {
      title: 'Build an ERP That Fits Logistics',
      description:
        'Tell us where operations break: freight billing, warehouse and fleet, multi-warehouse reporting, or the integration between execution and finance. We will scope it around your operating calendar, not during peak season.',
      ctaLabel: 'Talk to Us About Logistics ERP',
    },
  }),
  'automotive-software-development': buildPage({
    hero: {
      breadcrumbLabel: 'ERP Software Development for Automotive Industry in the USA',
      badge: 'ERP for the Automotive Industry',
      heading: 'ERP Software Development for Automotive Industry in the USA',
      description:
        'A general-purpose ERP can invoice a customer and count parts, but it was not built to turn an OEM release into a sequenced production order, prove the genealogy of every component in that build, or keep up when a customer portal changes its format. Syntecho builds and customizes the ERP layer around those operations, integrated with your MES, PLM, and OEM portals, so production, supply chain, quality, and finance stop reconciling against each other.',
      bullets: [
        'Custom ERP and modules for production, MRP, supply chain, and quality',
        'Integrated with your MES, PLM, and OEM EDI portals, not a replacement for them',
        'IATF 16949-aware by design: traceability, PPAP documentation support, and audit trails built in',
      ],
      ctaLabel: 'Talk to Us About Automotive ERP',
      ctaMicrocopy: 'Custom ERP · OEM EDI & MES integration · IATF-aware traceability',
      trustStats: [
        { value: '50+  ERP Builds & Integrations Delivered', valueClassName: 'text-xl md:text-2xl' },
        { value: 'Automotive-Fit · Production, Supply Chain, Quality', valueClassName: 'text-base md:text-lg' },
        { value: 'OEM-Integrated · Connected to MES · PLM · OEM EDI', valueClassName: 'text-base md:text-lg' },
        { value: 'IATF-Aware · Traceability, PPAP Support, Audit Trails', valueClassName: 'text-base md:text-lg' },
      ],
    },
    trustLine:
      'Your customers score defect rates and on-time in-sequence delivery, and those scores help decide the next program. The ERP produces the data behind those numbers, which is why it has to fit the way your plants actually work.',
    painPoints: {
      title: 'Where Generic ERP Falls Short in Automotive',
      description:
        'Automotive operations are not generic. A standard suite can handle ordinary finance, then starts to fall short around sequenced supply, customer EDI, genealogy, and the exchange with the plant floor. This is where the gap shows.',
      items: [
        {
          title: 'Sequenced supply does not fit.',
          description:
            'Planning and shipping schedules, advance shipping notices, cumulative quantities, and delivery windows measured in minutes do not map onto a generic supply module, so someone maintains the real schedule in a spreadsheet beside the ERP.',
        },
        {
          title: 'Systems are disconnected.',
          description:
            'Plant execution, quality, finance, and the customer portals each hold part of the record, so figures are re-entered and nothing reconciles without manual work.',
        },
        {
          title: 'Traceability is reconstructed, not recorded.',
          description:
            'An audit can ask you to take one finished serial number and identify within the hour which material lots went into it and what else shares that history. If genealogy is not in the data model, that answer gets rebuilt by hand under time pressure.',
        },
        {
          title: 'Multi-plant gets messy.',
          description:
            'Plants and cost centers each report in their own shape, so consolidated production and financial views are assembled rather than produced.',
        },
      ],
      footer: '',
    },
    services: {
      title: 'ERP Software Services for Automotive',
      description:
        'Beyond automotive ERP — the web, data, AI, mobile, and enterprise services that help automotive companies connect operations.',
      items: [
        {
          title: 'Web Development for Automotive',
          description: 'Dealer portals, customer platforms, service dashboards, and automotive web products.',
          href: '/web-development',
          icon: Globe,
        },
        {
          title: 'Data Analytics for Automotive',
          description: 'Vehicle, dealer, inventory, service, and operational reporting for better decisions.',
          href: '/data-analytics/automotive-software-development',
          icon: BarChart3,
        },
        {
          title: 'AI Software Development',
          description: 'Predictive maintenance, demand forecasting, lead scoring, and intelligent automation.',
          href: '/ai-software-development',
          icon: Bot,
        },
        {
          title: 'Mobile App Development',
          description: 'Connected driver, dealer, service, field, and customer-facing mobile apps.',
          href: '/mobile-app-development',
          icon: Smartphone,
        },
        {
          title: 'Enterprise Software Development',
          description: 'Large-scale systems and integrations for automotive operations.',
          href: '/enterprise-software-development',
          icon: Building2,
        },
        {
          title: 'Cloud Migration',
          description: 'Modern cloud infrastructure for connected automotive platforms and operations data.',
          href: '/cloud-migration',
          icon: Cloud,
        },
      ],
    },
    differentiators: {
      title: 'Why Build Your Automotive ERP With Syntecho',
      items: [
        {
          title: 'Enterprise Engineers.',
          description:
            'Teams that work in ERP data models, integrations, and migrations, so discovery starts from your systems rather than from a questionnaire.',
        },
        {
          title: 'Automotive Integration-Ready.',
          description:
            'Plant systems, product data, and customer EDI are planned into the architecture from the start. Customer portals revise their formats on their own schedule, so we design the messaging layer to change over time instead of treating it as finished once.',
        },
        {
          title: 'IATF-Aware.',
          description:
            'Traceability, PPAP documentation support, roles, and audit trails designed into the model, so a genealogy request can be answered with a query rather than rebuilt as a separate project.',
        },
        {
          title: 'Built for Your Operations.',
          description:
            'The ERP adapts to your plants, lines, and customer schedules instead of asking the operation to standardize around the software.',
        },
      ],
    },
    process: {
      title: 'HowWeWork',
      steps: [
        {
          number: '01',
          title: 'Discovery & Process Scope',
          description:
            'your processes, current systems including MES, PLM, and customer EDI, data, applicable requirements, and an integration audit. The engagement begins with a free scoping call. Deliverable: scope plus integration and migration map.',
        },
        {
          number: '02',
          title: 'Design & Data Model',
          description:
            'ERP data model, automotive modules, and role-based interfaces, with traceability and audit controls planned rather than assumed. Deliverable: architecture plus prototype.',
        },
        {
          number: '03',
          title: 'Build in Sprints',
          description:
            'delivery in working increments you can review as they land. Deliverable: usable releases each sprint.',
        },
        {
          number: '04',
          title: 'Integrate & Migrate',
          description:
            'connect plant, product, and customer systems, then migrate and reconcile data, with security testing before go-live. Deliverable: tested integrations plus validated migration.',
        },
        {
          number: '05',
          title: 'Launch & Support',
          description:
            'phased go-live by plant, scheduled around your production calendar, plus onboarding, monitoring under the agreed SLA, and continued development. Deliverable: SLA plus roadmap.',
        },
      ],
    },
    techStack: {
      title: 'TechStack',
      tabs: [
        { label: 'Backend', items: ['Node.js', 'Python', 'Java', '.NET', 'PostgreSQL'] },
        { label: 'Frontend / Mobile', items: ['React', 'Next.js', 'React Native', 'TypeScript'] },
        { label: 'Automotive Integrations', items: ['OEM EDI in ANSI X12, EDIFACT, Odette, and VDA formats', 'MES', 'PLM', 'DMS', 'REST and SOAP APIs'] },
        { label: 'Data & Migration', items: ['ETL and data migration', 'warehousing', 'master data', 'reconciliation'] },
        { label: 'Reporting / AI', items: ['BI dashboards', 'forecasting', 'analytics on operational data'] },
        { label: 'Cloud / Security', items: ['AWS', 'Azure', 'GCP', 'encryption', 'audit logging', 'RBAC', 'SOC 2-aware practices'] },
      ],
    },
    caseStudy: caseStudiesBlock,
    faq: {
      title: 'FAQ',
      items: [
        {
          question: 'What does ERP for automotive include, and how is it different from MES, PLM, or a dealer management system?',
          answer:
            'ERP here is the operational and financial back office: production planning and MRP, supply chain and customer EDI, quality and traceability, finance, and multi-plant consolidation. MES executes on the plant floor, PLM owns product and engineering data, and a dealer management system runs the retail side. We integrate with those systems rather than replacing them.',
        },
        {
          question: 'Can you integrate with OEM EDI portals and MES or PLM?',
          answer:
            'Yes. We handle planning and shipping schedules, advance shipping notices, invoices, and cumulative quantities in ANSI X12, EDIFACT, VDA, or Odette formats, plus connectors to plant and product systems. One practical note: customer portals revise formats and requirements on their own timetable, so we design the messaging layer for change and treat format maintenance as ongoing work rather than a one-off task.',
        },
        {
          question: 'Does it support IATF 16949 quality and traceability?',
          answer:
            'We design IATF-aware systems: serial and lot genealogy, PPAP documentation support, recall readiness, and audit trails built into the data model, so a recall simulation can be answered from the system. Certification itself comes from an accredited registrar, not from us, and we do not promise you will pass an audit. Software supports the evidence; your quality system earns the certificate.',
        },
        {
          question: 'Off-the-shelf ERP or custom for automotive?',
          answer:
            'It is worth being precise here because automotive is better served by packaged software than most industries. A general-purpose suite will not fit. An automotive-specific platform can cover the core well, and if you run one, the honest answer is usually to extend and integrate it rather than replace it. What tends to need building is the edge work: processes a standard platform normalizes away, portal formats it does not cover, consolidation across plants, and the systems around it. We handle custom builds, suite extension, and integration, and we will tell you which path your situation calls for.',
        },
        {
          question: 'Do you support multi-plant automotive operations?',
          answer:
            'Yes. We support plants, legal entities, and cost centers with consolidated production and financial reporting produced by the system rather than assembled each period.',
        },
        {
          question: 'Can you handle JIT/JIS and supplier scheduling?',
          answer:
            'Yes. We build customer releases, advance shipping notices, cumulative quantities, kanban, and supplier schedules into supply chain and production planning rather than tracking them beside it.',
        },
        {
          question: 'Will you replace our MES or dealer management system?',
          answer:
            'No. We do not replace or rebuild MES, PLM, or dealer systems. The ERP is the planning and financial layer that integrates with them. Running plant-floor execution and ERP in one replacement system is a far larger and riskier project than what this page describes, and it is rarely what the actual problem calls for.',
        },
        {
          question: 'How do we start?',
          answer:
            'Discovery, then an integration and migration map. You end up with a scope and a prioritized plan, including an honest view of which integrations are straightforward and which depend on what your customers and existing systems make available.',
        },
      ],
    },
    finalCta: {
      title: 'Build an ERP That Fits Automotive',
      description:
        'Tell us where operations break: production and MRP, customer EDI, quality traceability, or multi-plant reporting. We will scope an ERP designed around how the operation runs.',
      ctaLabel: 'Talk to Us About Automotive ERP',
    },
  }),
  'energy-software': buildPage({
    hero: {
      breadcrumbLabel: 'ERP Software Development for Energy Industry in the USA',
      badge: 'ERP Software for the Energy Industry',
      heading: 'ERP Software Development for Energy Industry in the USA',
      description:
        'A general-purpose suite can maintain your ledger. It will not settle joint-venture expenditures with a partner, hold an AFE across a capital program, or reconcile what the field reported with what finance can post. Syntecho provides custom ERP software development for the energy industry, covering asset and field operations, project and joint-venture accounting, MRO supply, and multi-entity finance, integrated with the systems you already run.',
      bullets: [
        'Custom ERP and modules for energy finance, assets, projects, and MRO supply chain',
        'Integrated with your EAM, field, and SCADA systems, read-only on the control side, never a replacement for them',
        'From selection through energy ERP implementation and phased rollout, sized to your operation',
      ],
      ctaLabel: 'Talk to Us About Energy ERP',
      ctaMicrocopy: 'Custom ERP · EAM/field integration · Implementation & rollout',
      trustStats: [
        { value: '50+ ERP Builds & Integrations Delivered', valueClassName: 'text-xl md:text-2xl' },
        { value: 'Energy-Fit · Assets, Projects, Field Ops', valueClassName: 'text-base md:text-lg' },
        { value: 'EAM-Integrated · Connected to Asset & Field Systems', valueClassName: 'text-base md:text-lg' },
        { value: 'Implementation-Ready · Energy ERP Implementation, Selection to Rollout', valueClassName: 'text-base md:text-lg' },
      ],
    },
    trustLine:
      'Syntecho is an ERP software development company that builds for energy companies. We tie finance, assets, and field operations together, and we work with the industry systems you have rather than proposing to displace them.',
    painPoints: {
      title: 'Where Off-the-Shelf ERP Fails Energy',
      description:
        'Energy operations are asset-intensive and project-driven, and that is where a standard suite reaches its limits. The general ledger is the easier part. The gap opens at field assets, capital and partner accounting, MRO supply, and everything the ERP has to exchange with the systems that actually run the assets.',
      items: [
        {
          title: 'Partner and project accounting does not fit.',
          description:
            'Capital programs, authorizations for expenditure, and joint-interest billing do not map onto a standard project module, and the arithmetic is unforgiving: one wrong ownership decimal misallocates a partner across every property they hold.',
        },
        {
          title: 'Asset and field work does not fit either.',
          description:
            'Unitizing equipment, carrying construction work in progress, allocating maintenance cost where regulatory reporting expects it, and handling retirements are not things a generic module was built to do.',
        },
        {
          title: 'Systems sit apart.',
          description:
            'Finance, the asset system, field and operational data, and MRO inventory each hold part of the record, so figures are re-entered and month-end becomes reconciliation rather than reporting.',
        },
        {
          title: 'Multi-entity structure gets messy.',
          description:
            'Operated and non-operated interests, partnerships, and separate books across sites and entities have to consolidate while staying separate, and that consolidation usually happens in a workbook one person maintains.',
        },
      ],
      footer: '',
    },
    services: {
      title: 'ERP Software Services for Energy & Utilities',
      description:
        'Beyond energy ERP — the energy software, data, AI, mobile, cloud, and security services that help utilities and energy teams connect operations.',
      items: [
        {
          title: 'Energy Software Development',
          description: 'Custom platforms for generation, distribution, field service, assets, and utility operations.',
          href: '/energy-software-development',
          icon: Building2,
        },
        {
          title: 'Data Analytics',
          description: 'Consumption, grid, asset, field, and operational reporting for better energy decisions.',
          href: '/data-analytics',
          icon: BarChart3,
        },
        {
          title: 'AI Software Development',
          description: 'Demand forecasting, predictive maintenance, grid optimization, and intelligent automation.',
          href: '/ai-software-development',
          icon: Bot,
        },
        {
          title: 'Mobile App Development',
          description: 'Field technician, inspection, asset management, and operations apps.',
          href: '/mobile-app-development',
          icon: Smartphone,
        },
        {
          title: 'Cloud Migration',
          description: 'Modern cloud infrastructure for energy platforms, data systems, and field operations.',
          href: '/cloud-migration',
          icon: Cloud,
        },
        {
          title: 'IT Security Services',
          description: 'Protect critical infrastructure, operational technology, applications, and data.',
          href: '/it-security-services',
          icon: Shield,
        },
      ],
    },
    differentiators: {
      title: 'Why Build Your Energy ERP With Syntecho',
      items: [
        {
          title: 'ERP Practitioners.',
          description:
            'As an ERP company that has built for energy operators, discovery starts from your systems and your segment rather than from a questionnaire.',
        },
        {
          title: 'Energy Integration-Ready.',
          description:
            'Asset management, field and operational systems, production and land systems where you run them, and legacy databases planned into the architecture at the start. Operational and historian data is read, never written: nothing we build issues a control action.',
        },
        {
          title: 'Asset & Project-Aware.',
          description:
            'Field assets, capital projects, AFE and joint-venture structures, roles, and audit trails designed into the data model, so regulatory reporting draws on structures that exist rather than on a reconciliation built after the fact.',
        },
        {
          title: 'Built for Your Operations.',
          description:
            'Your assets, your projects, your sites. Requirements diverge sharply between upstream, midstream, utilities, and renewables, so we scope to the segment you actually operate in.',
        },
      ],
    },
    process: {
      title: 'HowWeWork',
      steps: [
        {
          number: '01',
          title: 'Discovery & Process Scope',
          description:
            'your processes, current systems including asset, field, and operational platforms, data, and an integration audit. Deliverable: scope plus integration and migration map.',
        },
        {
          number: '02',
          title: 'Design & Data Model',
          description:
            'ERP data model, energy modules, and role-based interfaces, with asset, project, and audit structures planned rather than assumed. Deliverable: architecture plus prototype.',
        },
        {
          number: '03',
          title: 'Build in Sprints',
          description:
            'delivery in working increments you can review as they land. Deliverable: usable releases each sprint.',
        },
        {
          number: '04',
          title: 'Integrate & Migrate',
          description:
            'connect asset, field, and operational systems, then migrate and reconcile data, with security testing before go-live. Deliverable: tested integrations plus validated migration.',
        },
        {
          number: '05',
          title: 'Launch & Support',
          description:
            'phased go-live by site, scheduled around outage and turnaround windows rather than through them, plus onboarding, monitoring under the agreed SLA, and continued development. Deliverable: SLA plus roadmap.',
        },
      ],
    },
    techStack: {
      title: 'TechStack',
      tabs: [
        { label: 'Backend', items: ['Node.js', 'Python', 'Java', '.NET', 'PostgreSQL'] },
        { label: 'Frontend / Mobile', items: ['React', 'Next.js', 'React Native', 'TypeScript'] },
        { label: 'Energy Integrations', items: ['EAM and asset management', 'field service systems', 'SCADA and historian reads (read-only)', 'production and land systems', 'REST and SOAP APIs'] },
        { label: 'Data & Migration', items: ['ETL and data migration', 'warehousing', 'master data', 'reconciliation'] },
        { label: 'Reporting / AI', items: ['BI dashboards', 'forecasting', 'analytics on operational data'] },
        { label: 'Cloud / Security', items: ['AWS', 'Azure', 'GCP', 'encryption', 'audit logging', 'RBAC', 'SOC 2-aware practices'] },
      ],
    },
    caseStudy: caseStudiesBlock,
    faq: {
      title: 'FAQ',
      items: [
        {
          question: 'What does ERP for energy include, and how is it different from EAM, SCADA, or a field service system?',
          answer:
            'ERP here is the operational and financial back office: finance, project and joint-venture accounting, MRO supply chain, multi-entity consolidation, and reporting. EAM manages the asset lifecycle, SCADA monitors and controls equipment, and field service systems run the work in the field. We integrate with them rather than replacing them, and on the control side our access is read-only.',
        },
        {
          question: 'Can you integrate with our EAM, SCADA, and asset systems?',
          answer:
            'Yes. APIs and connectors to asset management and field service platforms, and read access to operational and historian data for the values that finance and reporting need. Where you run a purpose-built production or land system, the usual pattern is that it stays the system of record for volumes and ownership and feeds the ERP for financial posting, which is how we scope it rather than proposing to absorb it.',
        },
        {
          question: 'Does it handle project and joint-venture accounting, including AFE and JIB?',
          answer:
            'Yes. Capital projects, authorizations for expenditure across a program, joint-interest billing, partner cost allocation, and cost tracking by property and entity. On regulatory reporting we design aware of the structures those filings require, which is a design constraint rather than an assurance. Compliance itself is confirmed by your finance, regulatory, and audit functions, and we build to what they specify.',
        },
        {
          question: 'Off-the-shelf ERP or custom for energy?',
          answer:
            'It is worth being precise here because this industry is well served by specialist packages. A general-purpose suite will not carry partner accounting or asset structures. An industry platform covers its own core well, and if you run one, extending and integrating it usually beats replacing it. What tends to need building is everything around it: the modules no package owns, the integrations into asset and field systems, consolidation across entities, and reporting. We do custom builds, suite extension, and integration, and we will tell you which one your situation calls for.',
        },
        {
          question: 'Do you support multi-entity, multi-site energy operations?',
          answer:
            'Yes. Entities, partnerships, operated and non-operated positions, sites, and cost centers, consolidated while separate books stay separate, with reporting produced by the system rather than assembled each period.',
        },
        {
          question: 'Can you handle MRO inventory and field operations?',
          answer:
            'Yes. MRO inventory across sites, procurement, maintenance, and field service, built into supply chain and operations and integrated with your asset management system rather than duplicating it.',
        },
        {
          question: 'Will you replace our EAM or SCADA?',
          answer:
            'No. We do not replace EAM, SCADA, or field execution systems. The ERP is the operational and financial layer that integrates with them, and operational technology access stays read-only. Nothing we deliver issues a control action, and any proposal that mixes enterprise software with control functions deserves a much harder look than a page like this can give it.',
        },
        {
          question: 'How do we start?',
          answer:
            'Discovery, then an integration and migration map. Scope depends heavily on your segment, since upstream, midstream, utility, and renewables operations ask for different things, so we establish that first and give you a prioritized plan.',
        },
      ],
    },
    finalCta: {
      title: 'Build an ERP That Fits Energy',
      description:
        'Tell us where operations break: asset and field management, project and joint-venture accounting, MRO supply, or multi-entity reporting. We will scope it around your segment and your outage calendar.',
      ctaLabel: 'Talk to Us About Energy ERP',
    },
  }),
  'insurance-software': buildPage({
    hero: {
      breadcrumbLabel: 'ERP Software Development for Insurance Industry in the USA',
      badge: 'ERP for the Insurance Industry',
      heading: 'ERP Software Development for Insurance Industry in the USA',
      description:
        'A general-purpose suite can maintain a ledger. It will not carry the same transaction on statutory and GAAP bases at the same time, hold commission splits and returned premium without workarounds, or reconcile ceded and assumed reinsurance. Syntecho provides custom ERP software development for the insurance industry, covering insurance accounting, close, reinsurance, and multi-entity finance, integrated with the core systems you already run.',
      bullets: [
        'Custom ERP and modules for insurance accounting, close, reinsurance, and reporting',
        'Integrated with your policy administration, claims, and billing systems, not a replacement for them',
        'From selection through insurance ERP implementation and phased rollout, sized to your operation',
      ],
      ctaLabel: 'Talk to Us About Insurance ERP',
      ctaMicrocopy: 'Custom ERP · Policy/claims integration · Implementation & rollout',
      trustStats: [
        { value: '50+  ERP Builds & Integrations Delivered', valueClassName: 'text-xl md:text-2xl' },
        { value: 'Insurance-Fit · Premium, Commission, Statutory Accounting', valueClassName: 'text-base md:text-lg' },
        { value: 'Core-Integrated · Connected to Policy, Claims, Billing', valueClassName: 'text-base md:text-lg' },
        { value: 'Implementation-Ready · Insurance ERP Implementation, Selection to Rollout', valueClassName: 'text-base md:text-lg' },
      ],
    },
    trustLine:
      'Syntecho is an ERP software development company that builds for insurance companies. We tie accounting, close, and operations together, and we work with the core systems you have rather than proposing to displace them.',
    painPoints: {
      title: 'Where Off-the-Shelf ERP Fails Insurance',
      description:
        'Insurance operations are accounting-intensive and closely regulated, and that is where a standard suite reaches its limits. Posting a journal is the easier part. The gap opens at dual-basis accounting, at the transactions this industry actually generates, at reinsurance, and at everything finance has to exchange with the systems that write and pay the business.',
      items: [
        {
          title: 'Insurance accounting does not fit.',
          description:
            'Statutory and GAAP treatment diverge by design rather than by preference, so one transaction has to sit on both bases at once. A general ledger built for a single basis turns that into a parallel set of adjustments somebody maintains by hand.',
        },
        {
          title: 'The transactions break the module.',
          description:
            'Endorsements, cancellations, returned premium, installments, commission splits, and carrier statements are ordinary here and are exactly what a generic receivables module was not designed for.',
        },
        {
          title: 'Core systems sit apart.',
          description:
            'Policy administration, claims, and billing each hold part of the financial picture while the ledger holds another, so figures are re-entered, close stretches into weeks, and reconciliation becomes the work instead of reporting.',
        },
        {
          title: 'Multi-entity structure gets messy.',
          description:
            'Legal entities, lines of business, and states each report in their own shape and have to consolidate while their books stay separate, which usually happens in a workbook one person understands.',
        },
      ],
      footer: '',
    },
    services: {
      title: 'ERP Software Services for Insurance',
      description:
        'Beyond insurance ERP — the insurance software, data, AI, CRM, and security services that help carriers, brokers, and insurtech teams connect operations.',
      items: [
        {
          title: 'Insurance Software Development',
          description: 'Custom platforms for policy, claims, underwriting, billing, and broker workflows.',
          href: '/insurance-software-development',
          icon: Shield,
        },
        {
          title: 'Data Analytics',
          description: 'Risk scoring, claims trends, portfolio performance, and operational reporting.',
          href: '/data-analytics',
          icon: BarChart3,
        },
        {
          title: 'AI Software Development',
          description: 'Automated underwriting, fraud detection, claims triage, and intelligent automation.',
          href: '/ai-software-development',
          icon: Bot,
        },
        {
          title: 'Custom CRM Development',
          description: 'Policyholder, lead, broker, and customer relationship management workflows.',
          href: '/custom-crm-development',
          icon: UserRound,
        },
        {
          title: 'Enterprise Software Development',
          description: 'Large-scale policy, claims, billing, and integration systems for insurance operations.',
          href: '/enterprise-software-development',
          icon: Building2,
        },
        {
          title: 'IT Security Services',
          description: 'Protect policyholder data, financial records, access controls, and compliance-sensitive systems.',
          href: '/it-security-services',
          icon: Shield,
        },
      ],
    },
    differentiators: {
      title: 'Why Build Your Insurance ERP With Syntecho',
      items: [
        {
          title: 'ERP Practitioners.',
          description:
            'As an ERP company that has built for insurance carriers, discovery starts from your systems and your segment rather than from a questionnaire.',
        },
        {
          title: 'Insurance Integration-Ready.',
          description:
            'Policy administration, claims, billing, agency, and underwriting systems planned into the architecture at the start, using vendor APIs and ACORD messaging where the source system supports them.',
        },
        {
          title: 'Statutory & GAAP-Aware.',
          description:
            'Dual-basis posting, NAIC-aware reporting structures, roles, and audit trails designed into the model, so a statutory filing draws on structures that already exist rather than on an adjustment schedule assembled afterward.',
        },
        {
          title: 'Built for Your Operations.',
          description:
            'Your entities, lines, and states. A carrier, an agency, and an MGA ask for different things, from statutory filings to producer-level revenue to bordereaux and program profitability, so we scope to the model you actually run.',
        },
      ],
    },
    process: {
      title: 'HowWeWork',
      steps: [
        {
          number: '01',
          title: 'Discovery & Process Scope',
          description:
            'your processes, current systems including policy administration, claims, and billing, data, and an integration audit. Deliverable: scope plus integration and migration map.',
        },
        {
          number: '02',
          title: 'Design & Data Model',
          description:
            'ERP data model, insurance modules, and role-based interfaces, with dual-basis posting, statutory structures, and audit controls designed before development rather than discovered during it. Deliverable: architecture plus prototype.',
        },
        {
          number: '03',
          title: 'Build in Sprints',
          description:
            'delivery in working increments you can review as they land. Deliverable: usable releases each sprint.',
        },
        {
          number: '04',
          title: 'Integrate & Migrate',
          description:
            'connect core systems, then migrate and reconcile data, with balances tied out against prior filings before go-live. Deliverable: tested integrations plus validated migration.',
        },
        {
          number: '05',
          title: 'Launch & Support',
          description:
            'phased go-live by entity, scheduled away from close and filing deadlines, plus onboarding, monitoring under the agreed SLA, and continued development. Deliverable: SLA plus roadmap.',
        },
      ],
    },
    techStack: {
      title: 'TechStack',
      tabs: [
        { label: 'Backend', items: ['Node.js', 'Python', 'Java', '.NET', 'PostgreSQL'] },
        { label: 'Frontend / Mobile', items: ['React', 'Next.js', 'React Native', 'TypeScript'] },
        { label: 'Insurance Integrations', items: ['policy administration, claims, billing, agency and underwriting systems', 'ACORD standards', 'REST and SOAP APIs'] },
        { label: 'Data & Migration', items: ['ETL and data migration', 'warehousing', 'master data', 'reconciliation'] },
        { label: 'Reporting / AI', items: ['BI dashboards', 'forecasting', 'analytics on operational data'] },
        { label: 'Cloud / Security', items: ['AWS', 'Azure', 'GCP', 'encryption', 'audit logging', 'RBAC', 'SOC 2-aware practices'] },
      ],
    },
    caseStudy: caseStudiesBlock,
    faq: {
      title: 'FAQ',
      items: [
        {
          question: 'What does ERP for insurance include, and how is it different from a policy administration, claims, or billing system?',
          answer:
            'ERP here is the operational and financial back office: insurance accounting, statutory and GAAP close, reinsurance, multi-entity consolidation, and reporting. Policy administration handles policy issuance and servicing, claims systems manage claim activity, and billing collects premiums. Those are core insurance systems and we integrate with them rather than replacing them or building them as products.',
        },
        {
          question: 'Can you integrate with our policy administration, claims, and billing systems?',
          answer:
            'Yes. Vendor APIs, ACORD messaging where supported, and file-based exchange where it is not, plus agency and underwriting systems. Reserves and actuarial outputs come from your actuarial platform and land in the ledger through a defined interface; we build the posting and reconciliation around them rather than recalculating them.',
        },
        {
          question: 'Does it handle statutory and GAAP accounting and NAIC reporting?',
          answer:
            'We design for dual-basis: one transaction posting to statutory and GAAP structures, NAIC-aware reporting, and audit trails that let a filing be traced back to its source entry. That is a design constraint rather than an assurance of compliance. We are engineers, not licensed accountants or actuaries, so your finance team, actuary, and auditors confirm the treatment and we build to what they specify.',
        },
        {
          question: 'Off-the-shelf ERP or custom for insurance?',
          answer:
            'It is worth being precise. A general-purpose suite struggles with insurance accounting, and specialist insurance accounting platforms handle multi-book and statutory reporting well. If you run one, extending and integrating it usually beats replacing it. What tends to need building is the layer around it: the modules no package owns, the integrations into core systems, consolidation across entities and states, and reporting your regulators and partners actually ask for. We do custom builds, platform extension, and integration, and we will tell you which one fits.',
        },
        {
          question: 'Do you support multi-entity, multi-state, multi-line insurance operations?',
          answer:
            'Yes. Legal entities, states, and lines of business, consolidated while separate books stay separate, with statutory and GAAP views produced from the same source rather than reconciled to each other afterward.',
        },
        {
          question: 'Can you handle premium, commission, and reinsurance accounting?',
          answer:
            'Yes. Premium and commission accounting including splits, endorsements, cancellations, returned premium, and installments, plus ceded and assumed reinsurance, built into the accounting model and the close rather than tracked outside it.',
        },
        {
          question: 'Will you replace our policy administration or claims system?',
          answer:
            'No. We do not replace policy administration, claims, or billing platforms. The ERP is the financial and operational layer that integrates with them. Replacing the system that holds your policies is the most disruptive change available to an insurer, and it is rarely what a finance or reporting problem actually calls for.',
        },
        {
          question: 'How do we start?',
          answer:
            'Discovery, then an integration and migration map. Scope depends on your model, since a carrier, an agency, and an MGA need different things, so we establish that first and give you a prioritized plan.',
        },
      ],
    },
    finalCta: {
      title: 'Build an ERP That Fits Insurance',
      description:
        'Tell us where operations break: insurance accounting, statutory and GAAP close, reinsurance, or multi-entity reporting. We will scope it around your model and your filing calendar.',
      ctaLabel: 'Talk to Us About Insurance ERP',
    },
  }),
}
