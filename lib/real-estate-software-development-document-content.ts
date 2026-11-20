import {
  BarChart3,
  Bot,
  Building2,
  Cloud,
  Globe,
  Smartphone,
  Users,
} from 'lucide-react'
import type { RealEstateSoftwareDevelopmentPageConfig } from '@/components/real-estate-software-development/real-estate-software-development-page'

const trustStats = [
  { value: '50+ - Real Estate Systems Built', valueClassName: 'text-xl md:text-2xl' },
  { value: 'Custom-Fit - Your Portfolio, Your Workflows', valueClassName: 'text-base md:text-lg' },
  { value: 'Integrations - MLS/IDX - Accounting - Portals', valueClassName: 'text-base md:text-lg' },
]

function cityServices(citySlug: string) {
  return [
    {
      title: 'Web Development',
      description:
        'Listing portals, tenant platforms, agent sites, and property dashboards for real estate teams.',
      href: `/web-development/${citySlug}`,
      icon: Globe,
    },
    {
      title: 'Mobile App Development',
      description:
        'Apps for agents, tenants, brokers, and on-the-go property management.',
      href: `/mobile-app-development/${citySlug}`,
      icon: Smartphone,
    },
    {
      title: 'Data Analytics',
      description:
        'Valuations, market trends, portfolio performance, and property operations reporting.',
      href: `/data-analytics/${citySlug}`,
      icon: BarChart3,
    },
    {
      title: 'Custom CRM Development',
      description:
        'Lead, contact, tenant, broker, and deal management for real estate workflows.',
      href: '/custom-crm-development',
      icon: Users,
    },
    {
      title: 'ERP for Real Estate',
      description:
        'Unify property, finance, leasing, and operations on one connected system.',
      href: '/erp/real-estate-software',
      icon: Building2,
    },
    {
      title: 'AI Software Development',
      description:
        'Automated valuations, lead scoring, price prediction, and workflow automation.',
      href: `/ai-software-development/${citySlug}`,
      icon: Bot,
    },
  ]
}

function cityServicesFromMd(citySlug: string) {
  return [
    {
      title: 'Web Development',
      description:
        'Build property portals, listing platforms, tenant systems, agent dashboards, and real estate web applications.',
      href: `/web-development/${citySlug}`,
      icon: Globe,
    },
    {
      title: 'Mobile App Development',
      description:
        'Create mobile applications for buyers, tenants, property managers, agents, and field teams.',
      href: `/mobile-app-development/${citySlug}`,
      icon: Smartphone,
    },
    {
      title: 'AI Software Development',
      description:
        'Add property recommendations, lead qualification, document automation, forecasting, and intelligent real estate features.',
      href: `/ai-software-development/${citySlug}`,
      icon: Bot,
    },
    {
      title: 'Data Analytics',
      description:
        'Transform property, portfolio, tenant, sales, and operational data into actionable real estate insights.',
      href: `/data-analytics/${citySlug}`,
      icon: BarChart3,
    },
    {
      title: 'ERP Software Development',
      description:
        'Connect property management, finance, leasing, maintenance, reporting, and administrative workflows.',
      href: `/erp-software-development/${citySlug}`,
      icon: Building2,
    },
    {
      title: 'Cloud Migration',
      description:
        'Move real estate platforms, applications, integrations, and business data to scalable cloud infrastructure.',
      href: `/cloud-migration/${citySlug}`,
      icon: Cloud,
    },
  ]
}

const commonTechStack = {
  title: 'Technologies and Platforms We Use',
  tabs: [
    { label: 'Backend', items: ['Node.js', 'Python', 'Java', '.NET', 'Go', 'PostgreSQL'] },
    { label: 'Frontend / Mobile', items: ['React', 'Next.js', 'Angular', 'React Native', 'TypeScript'] },
    { label: 'Real Estate Integrations', items: ['MLS/IDX feeds', 'listing APIs', 'DocuSign', 'mapping/GIS'] },
    { label: 'Business Integrations', items: ['Accounting (Yardi/AppFolio-adjacent)', 'CRM', 'payments'] },
    { label: 'Data / AI', items: ['Property data modeling', 'analytics', 'dashboards', 'AI/ML'] },
    { label: 'Cloud / Security', items: ['AWS', 'Azure', 'GCP', 'Kubernetes', 'CI/CD', 'RBAC', 'encryption', 'SOC 2-aware practices'] },
  ],
}

const newYorkTechStack = {
  title: 'Technologies and Platforms We Use',
  tabs: [
    { label: 'Backend', items: ['Node.js', 'Java', '.NET', 'Python'] },
    { label: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'portal frameworks'] },
    { label: 'Data', items: ['PostgreSQL', 'real estate data modeling', 'reporting'] },
    { label: 'Real Estate Integrations', items: ['MLS/IDX', 'DocuSign', 'mapping and GIS', 'listing APIs'] },
    { label: 'Integrations', items: ['Accounting (Yardi/AppFolio-adjacent)', 'CRM', 'payments'] },
    { label: 'Cloud / Security', items: ['AWS', 'Azure', 'GCP', 'encryption', 'role-based access', 'audit logging', 'and controls informed by applicable SOC 2 requirements'] },
  ],
}

function buildCityPage(config: {
  citySlug: string
  cityName: string
  heading: string
  description: string
  bullets: string[]
  trustStats: { value: string; valueClassName: string }[]
  trustLine: string
  painTitle: string
  painDescription: string
  painItems: RealEstateSoftwareDevelopmentPageConfig['painPoints']['items']
  painFooter: string
  servicesTitle: string
  servicesDescription: string
  differentiators: RealEstateSoftwareDevelopmentPageConfig['differentiators']['items']
  process: RealEstateSoftwareDevelopmentPageConfig['process']['steps']
  techStack: RealEstateSoftwareDevelopmentPageConfig['techStack']
  faq: RealEstateSoftwareDevelopmentPageConfig['faq']['items']
  finalTitle: string
  finalDescription: string
}) {
  return {
    hero: {
      breadcrumbLabel: `Real Estate Software Development ${config.cityName}`,
      badge: `Real Estate Software Development in ${config.cityName}`,
      heading: config.heading,
      description: config.description,
      bullets: config.bullets,
      ctaLabel: 'Talk to Us About Your Build',
      ctaMicrocopy: 'Proptech engineers - Integration-ready - Free scoping consultation',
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
      title: config.servicesTitle,
      description: config.servicesDescription,
      items: cityServices(config.citySlug),
    },
    differentiators: {
      title: `Why ${config.cityName} Real Estate Teams Choose Syntecho`,
      items: config.differentiators,
    },
    process: {
      title: 'How We Work',
      steps: config.process,
    },
    techStack: config.techStack,
    caseStudy: {
      title: `Review Real Estate Platforms and Delivery Work for ${config.cityName} Teams`,
      description:
        `See how Syntecho supports ${config.cityName} property managers, brokerages, investors, and proptech teams with custom platforms for listings, transactions, reporting, and operations.`,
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
      ctaLabel: 'Talk to Us About Your Build',
    },
  } satisfies RealEstateSoftwareDevelopmentPageConfig
}

export const realEstateCityPages = {
  'new-york': buildCityPage({
    citySlug: 'new-york',
    cityName: 'New York',
    heading: 'Real Estate Software Development Company in New York',
    description:
      'New York real estate runs on complexity: co-op and condo rules, rent-stabilized units, mixed portfolios, and deal volume that off-the-shelf proptech was never built for. Rigid tools and disconnected systems become the ceiling. Syntecho is a real estate software development company for New York teams. We build custom real estate software, property management, CRM, listings, and transactions, that fits how you actually operate: integrated with your stack and ready for whatever your portfolio does next.',
    bullets: [
      'Property management, CRM, and listing platforms',
      'Integrated with MLS/IDX, accounting, and portals',
      'Built for your portfolio and transaction workflows',
    ],
    trustStats: [
      { value: '50+ - Real Estate Systems Built', valueClassName: 'text-xl md:text-2xl' },
      { value: 'Custom - Fits Your Portfolio', valueClassName: 'text-base md:text-lg' },
      { value: 'Integrations - MLS / IDX / Accounting / Portals', valueClassName: 'text-base md:text-lg' },
      { value: 'Proptech - Residential & Commercial', valueClassName: 'text-base md:text-lg' },
    ],
    trustLine:
      'Real estate software only works if it fits your properties and connects your systems. That is why we scope your portfolio and integrations before anything gets built.',
    painTitle: 'When Off-the-Shelf Proptech Holds You Back',
    painDescription:
      'Off-the-shelf tools cover the basics. Growing real estate operations outgrow them fast, and the workarounds start costing time and deals.',
    painItems: [
      { title: "Off-the-shelf doesn't fit.", description: "Co-op boards, rent-stabilized units, mixed portfolios, or your own workflows: the platform can't model them, so your team improvises around it." },
      { title: 'Manual leasing and transactions.', description: 'Applications, renewals, deal documents, and approvals crawl through email while software should be carrying them.' },
      { title: 'Disconnected systems.', description: 'Listings, CRM, accounting, and portals each keep their own records, and nobody fully trusts the numbers.' },
      { title: 'No portfolio visibility.', description: 'Unit data sits in one tool and financials in another, and nobody has a single view of the whole portfolio.' },
    ],
    painFooter:
      'Custom real estate software fixes this. It is built for your portfolio, connected to the systems you already run, faster where speed pays, and clear where visibility matters.',
    servicesTitle: 'Our Real Estate Technology Services in New York',
    servicesDescription:
      'Beyond real estate software - the web, mobile, data, CRM, and ERP services that help New York real estate teams connect digital operations.',
    differentiators: [
      { title: 'Proptech Engineers', description: 'People who understand leasing cycles and transaction workflows, not just code. You skip months of explaining how real estate works.' },
      { title: 'Integration-Ready', description: 'Your system connects to MLS and IDX feeds, accounting, payments, and the portals you already run. Data enters once and stays consistent.' },
      { title: 'Portfolio-Ready', description: 'Built to support your properties and units, from a single building to portfolios spanning boroughs and asset types.' },
      { title: 'Built for Your Operations', description: 'Your property types and workflows drive the build. When the portfolio changes, the software adapts instead of blocking you.' },
    ],
    process: [
      { number: '01', title: 'Discovery & Real Estate Scope', description: 'We map your properties, workflows, integrations, data sources, and applicable requirements. The engagement begins with a free scoping consultation. Deliverable: documented scope and real estate requirements.' },
      { number: '02', title: 'Design & Data Model', description: 'We define the system architecture, data model, integration map, reporting layer, and required controls. Deliverable: architecture and a reviewable data model.' },
      { number: '03', title: 'Build in Sprints', description: 'We build modules with your team involved. Deliverable: working modules at the end of each sprint.' },
      { number: '04', title: 'Integrate & Test', description: 'We connect MLS and IDX, accounting, CRM, payments, and portals, then test with representative data and real operating scenarios. Deliverable: an integrated system with documented test results.' },
      { number: '05', title: 'Validate, Launch & Support', description: 'We complete validation, preserve data during migration, and prepare cutover and fallback procedures before launch. Ongoing support includes monitoring under the agreed SLA.' },
    ],
    techStack: newYorkTechStack,
    faq: [
      { question: 'What is the difference between custom real estate software and platforms like Yardi or AppFolio?', answer: 'Packaged platforms can be a strong choice when their property model, workflows, and integrations fit the business. Custom real estate software is appropriate when those constraints prevent the platform from supporting your property types, portfolio structure, operating processes, or required integrations. We will recommend keeping an off-the-shelf solution when it meets the requirements.' },
      { question: 'When does custom real estate software make sense?', answer: 'When your property types or workflows are unusual, when integrations drive the business, when a legacy system needs replacing, or when the portfolio has outgrown spreadsheets and disconnected tools. If the platform fits, keep it. If your team works around it daily, custom pays for itself.' },
      { question: 'What kinds of real estate software do you build?', answer: 'Property management systems, broker and agent CRM, listing platforms with MLS integration, transaction management, and tenant or owner portals. Most projects combine several modules into one connected system.' },
      { question: 'What integrations do you support?', answer: 'MLS and IDX feeds, DocuSign, accounting platforms in the Yardi and AppFolio space, mapping services, and payments. If your stack has an API, we can connect to it.' },
      { question: 'How do you handle fair housing and compliance requirements?', answer: 'We treat fair housing rules and local regulations as design constraints: what the software shows, logs, and automates is built with them in mind. Compliance responsibility stays with your team; our job is to make sure the software supports it instead of getting in the way.' },
      { question: 'Can you modernize a legacy real estate system?', answer: 'Yes. We migrate or rebuild legacy systems in stages, keeping the old one running until the new one is validated, so leasing and transactions never stop. The plan includes preserving data during migration and documented cutover and fallback procedures.' },
      { question: 'How do you secure our data?', answer: 'Encryption in transit and at rest, role-based access, audit logging, and careful handling of tenant and client PII. We build with SOC 2 expectations in mind so future audits start from a solid base.' },
      { question: 'How do we start?', answer: 'Book a free scoping consultation. We map your properties, workflows, integrations, and priorities, then send an estimate with a milestone plan before any development begins.' },
    ],
    finalTitle: 'Build Real Estate Software That Fits Your Operations in New York',
    finalDescription:
      "Tell us where off-the-shelf proptech falls short. We will scope your properties, workflows, integrations, and priorities, then build real estate software that fits your operation and stays yours.",
  }),
  chicago: buildCityPage({
    citySlug: 'chicago',
    cityName: 'Chicago',
    heading: 'Real Estate Software Development Company in Chicago',
    description:
      'Off-the-shelf proptech takes most Chicago real estate companies only so far: the platform decides how you manage properties, leads, deals, and reporting. Syntecho is a real estate software development company that works the other way around. We build custom real estate software around your portfolio and your workflows, from property management to transactions, so the system matches the operation instead of limiting it.',
    bullets: [
      'Property management, CRM, listing, and transaction software built for your operation',
      'MLS/IDX, accounting, payment, and portal integrations designed in from day one',
      'Residential, commercial, industrial, and mixed portfolios: software that fits how you run them',
    ],
    trustStats: [
      { value: '50+ - Real Estate Systems Built', valueClassName: 'text-xl md:text-2xl' },
      { value: 'Custom-Fit - Your Portfolio, Your Workflows', valueClassName: 'text-base md:text-lg' },
      { value: 'Integrations - MLS/IDX - Accounting - Portals', valueClassName: 'text-base md:text-lg' },
      { value: 'Residential & Commercial - Both Sides of the Market', valueClassName: 'text-base md:text-lg' },
    ],
    trustLine:
      'Portfolios here rarely match a boxed product, and neither do the processes behind them. We build the software that matches yours.',
    painTitle: 'When Off-the-Shelf Real Estate Software Stops Fitting',
    painDescription:
      'Most Chicago real estate teams start on a boxed platform. It works until the portfolio, the property mix, the team, or the process outgrows what the vendor allows. Here is where that ceiling costs you.',
    painItems: [
      { title: "The platform doesn't match your property types.", description: 'Your portfolio mixes multifamily with commercial and industrial assets, and the system only models one of them well.' },
      { title: 'Manual work around leasing and transactions.', description: "Documents, approvals, handoffs, and follow-ups live in email and spreadsheets because the tool can't carry the workflow." },
      { title: "Listings, CRM, accounting, and portals don't talk.", description: 'Each runs separately, so data is re-entered and reports never agree.' },
      { title: 'No portfolio-level visibility.', description: 'Owners and managers assemble the real picture by hand at the end of every month.' },
    ],
    painFooter:
      'Custom real estate software removes the ceiling: the system is built around the portfolio, not the other way around.',
    servicesTitle: 'Our Real Estate Technology Services in Chicago',
    servicesDescription:
      'Beyond real estate software - the web, mobile, data, CRM, and ERP services that help Chicago real estate teams connect digital operations.',
    differentiators: [
      { title: 'Proptech Engineers', description: 'Teams that already know MLS data, property accounting, leasing cycles, and transaction workflows, so discovery starts from industry context, not zero.' },
      { title: 'Integration-Ready', description: 'MLS/IDX, accounting (Yardi/AppFolio-adjacent), payments, e-signature, and portals designed in from the start.' },
      { title: 'Portfolio-Ready', description: 'Designed for Chicago portfolios that include residential, commercial, industrial, and mixed-use assets.' },
      { title: 'Built for Your Operations', description: 'Your approval chains, your reporting, your property types, your terminology; the software adapts to the business.' },
    ],
    process: [
      { number: '01', title: 'Discovery & Real Estate Scope', description: 'We map the portfolio, property types, workflows, integrations, data, and applicable requirements. The engagement begins with a free scoping consultation. Deliverable: documented scope and integration map.' },
      { number: '02', title: 'Design & Data Model', description: 'We define the architecture, property, lease, and transaction data model, user roles, controls, and integration requirements. Deliverable: architecture and a reviewable data model.' },
      { number: '03', title: 'Build in Sprints', description: 'Agile delivery with working increments. Deliverable: usable releases each sprint.' },
      { number: '04', title: 'Integrate & Test', description: 'MLS/IDX, accounting, CRM, payments, and portals wired and validated with representative data and real operating scenarios. Deliverable: tested integrations plus sign-off.' },
      { number: '05', title: 'Launch & Support', description: 'We complete final validation, preserve data during migration, prepare cutover and fallback procedures, go live, train your team, and stay on for ongoing evolution of the platform. Deliverable: a live system with monitoring under the agreed SLA plus a roadmap.' },
    ],
    techStack: commonTechStack,
    faq: [
      { question: 'What does a real estate software development company do, and how is it different from Yardi or AppFolio?', answer: 'A real estate software development company builds systems around your portfolio, workflows, and integrations. Packaged platforms such as Yardi and AppFolio can be strong options when they fit the business. Custom software development for the real estate industry is appropriate when those constraints prevent the platform from supporting your property types, operating processes, or required integrations. We will recommend keeping an off-the-shelf solution when it meets the requirements.' },
      { question: 'What kind of real estate software can you build?', answer: 'Property management systems, brokerage CRM, listing platforms with MLS integration, transaction management, tenant and owner portals, and analytics. Most projects combine several modules into one connected system.' },
      { question: 'Can you integrate with MLS/IDX and our accounting system?', answer: 'Yes. Integrations are designed in from the start: MLS and IDX feeds, accounting platforms, payments, e-signature, and portals. Data enters once and stays consistent across the stack.' },
      { question: 'Do you work with commercial as well as residential portfolios?', answer: 'Yes, and in this market that mix is the norm: multifamily alongside commercial and industrial assets. We model the whole portfolio in one system instead of forcing one asset class into a tool built for another.' },
      { question: 'How do you handle fair housing and compliance requirements?', answer: 'We treat fair housing rules, local regulations, security controls, and other applicable requirements as engineering requirements and design constraints. Compliance responsibility remains with the client, while the software is designed to support the required processes and controls.' },
      { question: 'How long does a real estate software project take?', answer: 'A first working release usually lands in 3 to 6 months, depending on scope, with modules and integrations added in sprints after that. You get a timeline and milestone plan after scoping, before any development begins.' },
      { question: 'Can you take over or rebuild an existing system?', answer: 'Yes. We take over codebases, rebuild legacy systems, and migrate in stages, keeping the old system running until the new one is validated, so leasing and deals never stop. The plan includes preserving data during migration and documented cutover and fallback procedures.' },
      { question: 'How do we start?', answer: 'Book a free scoping call: our real estate software development services in Chicago start with a conversation, not a contract. We map your portfolio, workflows, integrations, and priorities, then send an estimate with a milestone plan.' },
    ],
    finalTitle: 'Build Real Estate Software That Fits Your Operations in Chicago',
    finalDescription:
      "Tell us where your current platform falls short. We will scope your portfolio, workflows, integrations, data, and applicable requirements before defining the build.",
  }),
  houston: buildCityPage({
    citySlug: 'houston',
    cityName: 'Houston',
    heading: 'Real Estate Software Development Company in Houston',
    description:
      'Houston portfolios grow fast, and off-the-shelf proptech rarely keeps up: the platform decides how you manage units, leads, deals, and reporting, no matter how quickly the operation changes. Syntecho is a real estate software development company that works from your side of that equation. We build custom real estate software around your portfolio and your workflows, from property management to transactions, and we design it to scale before you need it to.',
    bullets: [
      'Property management, CRM, listing, and transaction software built for your operation',
      'MLS/IDX, accounting, payment, and portal integrations designed in from day one',
      'Multifamily, industrial, residential, and mixed portfolios: software built to keep up as they grow',
    ],
    trustStats: [
      { value: '50+ - Real Estate Systems Built', valueClassName: 'text-xl md:text-2xl' },
      { value: 'Custom-Fit - Your Portfolio, Your Workflows', valueClassName: 'text-base md:text-lg' },
      { value: 'Integrations - MLS/IDX - Accounting - Portals', valueClassName: 'text-base md:text-lg' },
      { value: 'Built to Scale - From One Property to a Metro-Wide Portfolio', valueClassName: 'text-base md:text-lg' },
    ],
    trustLine:
      'Portfolios here scale faster than boxed products are built for. We build the software that keeps up with yours.',
    painTitle: 'When Off-the-Shelf Real Estate Software Stops Fitting',
    painDescription:
      'Most Houston real estate teams start on a boxed platform. It works until the portfolio doubles, spreads across the metro, or adds a property type the vendor never planned for. Here is where that ceiling costs you.',
    painItems: [
      { title: "The platform can't keep up with growth.", description: "Units, communities, warehouses, and whole submarkets are added faster than the vendor's data model and pricing tiers allow." },
      { title: 'Manual work around leasing and transactions.', description: "Documents, approvals, handoffs, and follow-ups live in email and spreadsheets because the tool can't carry the workflow." },
      { title: "Listings, CRM, accounting, and portals don't talk.", description: 'Each runs separately, so data is re-entered and reports never agree.' },
      { title: 'No portfolio-level visibility.', description: 'Owners and managers assemble the real picture by hand at the end of every month.' },
    ],
    painFooter:
      'Custom real estate software removes the ceiling: the system is built around the portfolio, not the other way around.',
    servicesTitle: 'Our Real Estate Technology Services in Houston',
    servicesDescription:
      'Beyond real estate software - the web, mobile, data, CRM, and ERP services that help Houston real estate teams connect digital operations.',
    differentiators: [
      { title: 'Proptech Engineers', description: 'Teams that already know MLS data, property accounting, leasing cycles, and transaction workflows, so discovery starts from industry context, not zero.' },
      { title: 'Integration-Ready', description: 'MLS/IDX, accounting (Yardi/AppFolio-adjacent), payments, e-signature, and portals designed in from the start.' },
      { title: 'Built for Scale', description: 'Data models and workflows that hold up as a Houston portfolio grows from dozens of units to a metro-wide operation.' },
      { title: 'Built for Your Operations', description: 'Your approval chains, your reporting, your property types, your terminology; the software adapts to the business.' },
    ],
    process: [
      { number: '01', title: 'Discovery & Real Estate Scope', description: 'Portfolio, property types, workflows, systems, data, and applicable requirements audit. The engagement begins with a free scoping consultation. Deliverable: scope plus integration map.' },
      { number: '02', title: 'Design & Data Model', description: 'Property, lease, and deal data model plus UX around your roles. Deliverable: architecture plus prototype.' },
      { number: '03', title: 'Build in Sprints', description: 'Agile delivery with working increments. Deliverable: usable releases at the end of each sprint.' },
      { number: '04', title: 'Integrate & Test', description: 'MLS/IDX, accounting, CRM, payments, and portals wired and validated with representative data and real operating scenarios. Deliverable: tested integrations plus sign-off.' },
      { number: '05', title: 'Launch & Support', description: 'Final validation, data preservation during migration, cutover and fallback procedures, go-live, training, and ongoing evolution of the platform. Deliverable: monitoring under the agreed SLA plus roadmap.' },
    ],
    techStack: commonTechStack,
    faq: [
      { question: 'What does a real estate software development company do, and how is it different from Yardi or AppFolio?', answer: 'A real estate software development company designs and builds systems around your portfolio and workflows instead of selling you a seat on a platform. Yardi and AppFolio are off-the-shelf products: capable, but you adapt to them. A general dev shop can code but rarely knows the domain. We do custom software development for the real estate industry, so the domain is already in the room. When an off-the-shelf solution fits the requirements, we will recommend keeping it.' },
      { question: 'What kind of real estate software can you build?', answer: 'Property management systems, brokerage CRM, listing platforms with MLS integration, transaction management, tenant and owner portals, and analytics. For homebuilders and community developers we can also fold sales and inventory tracking into the larger system.' },
      { question: 'Can you integrate with MLS/IDX and our accounting system?', answer: 'Yes. Integrations are part of the design, not an afterthought: MLS and IDX feeds, accounting platforms, payments, e-signature, and portals. Data enters once and stays consistent across the stack.' },
      { question: 'Do you work with multifamily, industrial, and residential portfolios?', answer: 'Yes. High-volume multifamily, industrial and logistics assets tied to port traffic, master-planned communities, and conventional residential each need their own data model. We build systems that hold all of them without forcing one asset class into the shape of another.' },
      { question: 'How do you handle fair housing and compliance requirements?', answer: 'As a design constraint. Screens, logs, and automations are built with fair housing rules and local requirements in mind, and legal review stays with your team. The software supports compliance; it does not promise it.' },
      { question: 'How long does a real estate software project take?', answer: 'A first working release usually lands in 3 to 6 months, depending on scope. After that, modules and integrations ship in sprints, so the platform grows with the portfolio instead of behind it. You get a milestone plan after scoping.' },
      { question: 'Can you take over or rebuild an existing system?', answer: 'Yes. We take over codebases, rebuild legacy systems, and migrate in stages, keeping the old system running until the new one is validated, so leasing and deals never stop. The migration plan includes preserving data and documented cutover and fallback procedures.' },
      { question: 'How do we start?', answer: 'Start with a free scoping call. Our real estate software development services in Houston begin with mapping your portfolio, workflows, integrations, and priorities; the estimate and milestone plan follow before any development starts.' },
    ],
    finalTitle: 'Build Real Estate Software That Keeps Up With Your Portfolio in Houston',
    finalDescription:
      "Tell us what you want to build: a property management system, a CRM, a listings platform, or the whole stack. We'll scope it with engineers who know real estate.",
  }),
  cleveland: buildCityPage({
    citySlug: 'cleveland',
    cityName: 'Cleveland',
    heading: 'Real Estate Software Development Company in Cleveland',
    description:
      'Cleveland real estate teams run lean, yet the software stack keeps growing: subscriptions pile up and the manual work stays. Syntecho is a real estate software development company for teams that expect their tooling to earn its keep. We build custom real estate software around your portfolio and your workflows, from property management to transactions, and we scope the build starting where it saves the most hours.',
    bullets: [
      'Property management, CRM, listing, and transaction software built for your operation',
      'MLS/IDX, accounting, payment, and portal integrations designed in from day one',
      'Scoped around payback: we start with the workflows that eat the most hours',
    ],
    trustStats: [
      { value: '50+ - Real Estate Systems Built', valueClassName: 'text-xl md:text-2xl' },
      { value: 'Custom-Fit - Your Portfolio, Your Workflows', valueClassName: 'text-base md:text-lg' },
      { value: 'Integrations - MLS/IDX - Accounting - Portals', valueClassName: 'text-base md:text-lg' },
      { value: 'Lean by Design - Fewer Tools, Less Manual Work', valueClassName: 'text-base md:text-lg' },
    ],
    trustLine:
      'Lean teams run these portfolios. We build software that removes manual work instead of adding another tool to manage.',
    painTitle: 'When Off-the-Shelf Real Estate Software Stops Fitting',
    painDescription:
      'Most Cleveland real estate teams start on a boxed platform. It works until the subscriptions stack up, the workarounds multiply, the reports stop agreeing, and the team still does the real work by hand. Here is where that costs you.',
    painItems: [
      { title: 'You pay for tools that almost fit.', description: 'Several subscriptions, each covering part of the job, and the gaps are filled with spreadsheets and staff hours.' },
      { title: 'Manual work around leasing and transactions.', description: "Documents, approvals, handoffs, and follow-ups live in email and spreadsheets because the tool can't carry the workflow." },
      { title: "Listings, CRM, accounting, and portals don't talk.", description: 'Each runs separately, so data is re-entered and reports never agree.' },
      { title: 'No portfolio-level visibility.', description: 'Owners and managers assemble the real picture by hand at the end of every month.' },
    ],
    painFooter:
      'Custom real estate software removes the ceiling: the system is built around the portfolio, not the other way around.',
    servicesTitle: 'Our Real Estate Technology Services in Cleveland',
    servicesDescription:
      'Beyond real estate software - the web, mobile, data, CRM, and ERP services that help Cleveland real estate teams connect digital operations.',
    differentiators: [
      { title: 'Proptech Engineers', description: 'Teams that already know MLS data, property accounting, leasing cycles, and transaction workflows, so discovery starts from industry context, not zero.' },
      { title: 'Integration-Ready', description: 'MLS/IDX, accounting (Yardi/AppFolio-adjacent), payments, e-signature, and portals designed in from the start.' },
      { title: 'Scoped Around Payback', description: 'Discovery ranks workflows by the manual hours they consume, so the build starts where custom software earns its keep fastest.' },
      { title: 'Built for Your Operations', description: 'Your approval chains, your reporting, your property types, your terminology; the software adapts to the business.' },
    ],
    process: [
      { number: '01', title: 'Discovery & Real Estate Scope', description: 'Portfolio, property types, workflows, systems, data, and applicable requirements audit. The engagement begins with a free scoping call. Deliverable: scope plus integration map.' },
      { number: '02', title: 'Design & Data Model', description: 'Property, lease, and deal data model plus UX around your roles. Deliverable: architecture plus prototype.' },
      { number: '03', title: 'Build in Sprints', description: 'Agile delivery with working increments. Deliverable: usable releases each sprint.' },
      { number: '04', title: 'Integrate & Test', description: 'MLS/IDX, accounting, CRM, payments, and portals wired and validated with representative data and real operating scenarios. Deliverable: tested integrations plus sign-off.' },
      { number: '05', title: 'Launch & Support', description: 'Final validation, data preservation during migration, cutover and fallback procedures, go-live, training, and ongoing evolution of the platform. Deliverable: monitoring under the agreed SLA plus roadmap.' },
    ],
    techStack: commonTechStack,
    faq: [
      { question: 'What does a real estate software development company do, and how is it different from Yardi or AppFolio?', answer: 'A real estate software development company builds systems around your portfolio and workflows. Yardi and AppFolio are off-the-shelf platforms that can be strong options when they fit the business. Custom development becomes relevant when standard configurations require extensive workarounds. General development teams may not have the same level of proptech-specific expertise. We do custom software development for the real estate industry, with the domain already on the team. When an off-the-shelf solution fits the requirements, we will recommend keeping it.' },
      { question: 'What kind of real estate software can you build?', answer: 'Property management systems, brokerage CRM, listing platforms with MLS integration, transaction management, tenant and owner portals, and analytics. Most builds replace several point tools with one connected system.' },
      { question: 'Can you integrate with MLS/IDX and our accounting system?', answer: 'Yes. MLS and IDX feeds, accounting platforms, payments, e-signature, and portals are designed in from the start, so data enters once and stays consistent across the stack.' },
      { question: 'Do you work with single-family rental and small multifamily portfolios?', answer: 'Yes, and they are a specialty worth naming: scattered-site rentals and small multifamily behave nothing like one large asset. Hundreds of addresses, lean staff, out-of-state owners, and value-add projects in flight all need one system that keeps the whole picture current.' },
      { question: 'How do you handle fair housing and compliance requirements?', answer: 'As a design constraint. We build screens, logs, and automations with fair housing rules and local requirements in mind, and legal review stays with your team. The software supports compliance rather than promising it.' },
      { question: 'How do we know custom software will pay off?', answer: 'We treat it as arithmetic, not faith. Scoping starts from your manual hours and your subscription stack, ranks workflows by what they cost you, and builds where the savings are largest first. A first working release usually lands in 3 to 6 months depending on scope, and the estimate sits next to those numbers before you commit.' },
      { question: 'Can you take over or rebuild an existing system?', answer: 'Yes. We take over codebases, rebuild legacy systems, and migrate in stages, keeping the old system running until the new one is validated, so rent collection and deals never stop. The migration plan includes preserving data and documented cutover and fallback procedures.' },
      { question: 'How do we start?', answer: 'With a free scoping call. Our real estate software development services in Cleveland start by mapping your portfolio, workflows, integrations, and priorities; the estimate and milestone plan come before any development does.' },
    ],
    finalTitle: 'Build Real Estate Software That Earns Its Keep in Cleveland',
    finalDescription:
      "Tell us what you want to build and what it should replace: a property management system, a CRM, a listings platform, or the whole stack. We'll scope it around where the payback is.",
  }),
  dallas: buildCityPage({
    citySlug: 'dallas',
    cityName: 'Dallas',
    heading: 'Real Estate Software Development Company in Dallas',
    description:
      'Dallas real estate companies rarely stay in one submarket for long, and off-the-shelf proptech assumes you will. Syntecho is a real estate software development company for operators who plan past their current footprint. We build custom real estate software around your operation: one system for your portfolio, your entities, your teams, and the next market you open.',
    bullets: [
      'Property management, CRM, listing, and transaction software built for your operation',
      'MLS/IDX, accounting, payment, and portal integrations designed in from day one',
      'Multi-entity, multi-market by design: same workflows and reporting in every metro',
    ],
    trustStats: [
      { value: '50+ - Real Estate Systems Built', valueClassName: 'text-xl md:text-2xl' },
      { value: 'Custom-Fit - Your Portfolio, Your Workflows', valueClassName: 'text-base md:text-lg' },
      { value: 'Integrations - MLS/IDX - Accounting - Portals', valueClassName: 'text-base md:text-lg' },
      { value: 'Multi-Market - One System Across Entities & Metros', valueClassName: 'text-base md:text-lg' },
    ],
    trustLine:
      'Expansion here is the default: another submarket this year, another metro next. We build the software layer that expansion runs on.',
    painTitle: 'When Off-the-Shelf Real Estate Software Stops Fitting',
    painDescription:
      'Most Dallas real estate teams start on a boxed platform sized for one market. It works until the second submarket, the third entity, the next acquisition, or the next metro. Here is where that ceiling costs you.',
    painItems: [
      { title: 'Every market runs differently.', description: 'Each office and entity has its own tools and process, so nothing is comparable and nothing transfers to the next market.' },
      { title: 'Manual work around leasing and transactions.', description: "Documents, approvals, handoffs, and follow-ups live in email and spreadsheets because the tool can't carry the workflow." },
      { title: "Listings, CRM, accounting, and portals don't talk.", description: 'Each runs separately, so data is re-entered and reports never agree.' },
      { title: 'No portfolio-level visibility.', description: 'Owners and managers assemble the real picture by hand at the end of every month.' },
    ],
    painFooter:
      'Custom real estate software removes the ceiling: the system is built around the portfolio, not the other way around.',
    servicesTitle: 'Our Real Estate Technology Services in Dallas',
    servicesDescription:
      'Beyond real estate software - the web, mobile, data, CRM, and ERP services that help Dallas real estate teams connect digital operations.',
    differentiators: [
      { title: 'Proptech Engineers', description: 'Teams that already know MLS data, property accounting, leasing cycles, and transaction workflows, so discovery starts from industry context, not zero.' },
      { title: 'Integration-Ready', description: 'MLS/IDX, accounting (Yardi/AppFolio-adjacent), payments, e-signature, and portals designed in from the start.' },
      { title: 'Multi-Market Ready', description: 'Entities, portfolios, teams, and reporting across DFW and beyond in one system, with consistent workflows and consolidated numbers.' },
      { title: 'Built for Your Operations', description: 'Your approval chains, your reporting, your property types, your terminology; the software adapts to the business.' },
    ],
    process: [
      { number: '01', title: 'Discovery & Real Estate Scope', description: 'Portfolio, property types, workflows, systems, data, and applicable requirements audit. The engagement begins with a free scoping call. Deliverable: scope plus integration map.' },
      { number: '02', title: 'Design & Data Model', description: 'Property, lease, and deal data model plus UX around your roles. Deliverable: architecture plus prototype.' },
      { number: '03', title: 'Build in Sprints', description: 'Agile delivery with working increments. Deliverable: usable releases each sprint.' },
      { number: '04', title: 'Integrate & Test', description: 'MLS/IDX, accounting, CRM, payments, and portals wired and validated with representative data and real operating scenarios. Deliverable: tested integrations plus sign-off.' },
      { number: '05', title: 'Launch & Support', description: 'Final validation, data preservation during migration, cutover and fallback procedures, go-live, training, and ongoing evolution of the platform. Deliverable: monitoring under the agreed SLA plus roadmap.' },
    ],
    techStack: commonTechStack,
    faq: [
      { question: 'What does a real estate software development company do, and how is it different from Yardi or AppFolio?', answer: 'A real estate software development company builds a system shaped by your operation. Yardi and AppFolio are off-the-shelf platforms: they work while your processes match theirs. General development teams may not have the same level of proptech-specific expertise. We do custom software development for the real estate industry, and the domain shows up in the first scoping call. When an off-the-shelf solution fits the requirements, we will recommend keeping it.' },
      { question: 'What kind of real estate software can you build?', answer: 'Property management systems, brokerage CRM, listing platforms with MLS integration, transaction management, tenant and owner portals, and analytics. Most projects combine several modules into one connected system.' },
      { question: 'Can you integrate with MLS/IDX and our accounting system?', answer: 'Yes. MLS and IDX feeds, accounting platforms, payments, e-signature, and portals are designed in from the start. Data enters once and stays consistent, whichever market it comes from.' },
      { question: 'Can the system handle multiple entities, markets, and portfolios?', answer: 'Yes, and that is usually the reason operators come to us. The data model separates entities, consolidates reporting, keeps workflows identical across markets, and carries permissions per team, so opening the next metro means adding it to the system, not rebuilding the process.' },
      { question: 'How do you handle fair housing and compliance requirements?', answer: 'As a design constraint. Screens, logs, and automations are built with fair housing rules and local requirements in mind, and legal review stays with your team. The software supports compliance rather than promising it, in every market you operate in.' },
      { question: 'How long does a real estate software project take?', answer: 'A first working release usually lands in 3 to 6 months, depending on scope. Multi-market support is an architecture decision, so it goes into the data model in the first phase even if you launch in one market; adding markets later is then configuration, not surgery. You get a milestone plan after scoping.' },
      { question: 'Can you take over or rebuild an existing system?', answer: 'Yes. We take over codebases, rebuild legacy systems, and migrate in stages, keeping the old system running until the new one is validated, so leasing and deals never stop. The migration plan includes preserving data and documented cutover and fallback procedures.' },
      { question: 'How do we start?', answer: 'With a free scoping call. Our real estate software development services in Dallas start from your footprint and where it goes next: we map your portfolio, entities, workflows, and integrations, then send an estimate with a milestone plan.' },
    ],
    finalTitle: 'Build Real Estate Software for Your Next Market, Starting in Dallas',
    finalDescription:
      "Tell us what you want to build and where you're headed: a property management system, a CRM, a listings platform, or the whole stack. We'll scope it to hold up in your next market, not just this one.",
  }),
  orlando: {
    hero: {
      breadcrumbLabel: 'Real Estate Software Development Orlando',
      badge: 'Real Estate Software Development · Orlando',
      heading: 'Real Estate Software Development in Orlando',
      description:
        'Packaged real estate tools handle standard workflows but may not fit your specific process. Syntecho builds property management systems and listing portals for Orlando companies, designed around how your business already runs.',
      bullets: [
        'Property management systems with tenant and owner portals',
        'Listing and search portals with IDX/MLS feeds where your board allows',
        'Brokerage CRM and PropTech apps for agents and their clients',
      ],
      ctaLabel: 'Talk to Us About Your Real Estate Project',
      ctaMicrocopy: 'PMS · Portals · Integration-ready',
      trustStats: [
        { value: '50+', label: 'Real Estate Builds Delivered' },
        { value: 'PMS & Portals', label: 'Property Management · Listings' },
        { value: 'Integration-Ready', label: 'IDX/MLS · Payments · Accounting' },
        { value: 'PropTech', label: 'CRM · Apps · Analytics' },
      ],
      trustSummary:
        'Real estate software development in Orlando for property firms that have outgrown generic tools.',
    },
    trustLine:
      'We build the parts generic software skips and connect them to the tools you already use.',
    painPoints: {
      title: 'Where Off-the-Shelf Real Estate Tools Fall Short',
      description:
        'Picture a property manager whose portfolio mixes annual leases with furnished units rented by the night. Long-term tenants live in one system and short-term bookings in another. Owner statements are rebuilt in spreadsheets every month. No packaged tool sees the whole portfolio.',
      items: [
        {
          title: 'Does not fit the workflow.',
          description:
            'The tool decides how you lease or close, so staff work around it in spreadsheets.',
        },
        {
          title: 'Listings typed twice.',
          description: 'Properties are re-keyed between the website and the back office.',
        },
        {
          title: 'No real portal.',
          description:
            'Owners and tenants cannot serve themselves, so every request goes through staff.',
        },
        {
          title: "Systems don't connect.",
          description:
            "Accounting and payments don't share data with the PMS, so nothing reconciles.",
        },
      ],
      footer:
        'Custom software closes that gap for Orlando real estate firms: one system built around your process, connected to your listings feed where your MLS allows.',
    },
    services: {
      title: 'Real Estate Technology Services in Orlando',
      description:
        'Beyond real estate software development - the web, mobile, AI, data, ERP, and cloud services that help Orlando businesses connect property operations and digital customer experiences.',
      items: cityServicesFromMd('orlando'),
    },
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'Built From Your Workflow',
          description:
            'We design around how your team leases and closes, not around a template.',
        },
        {
          title: 'Process Before Screens',
          description:
            'Discovery maps who touches each record before any screen is designed.',
        },
        {
          title: 'Integration-Ready',
          description:
            'Listings feeds connect where your MLS or board permits it. Payments and accounting tie into the same records, as does e-sign.',
        },
        {
          title: 'Yours to Grow',
          description:
            'The code is yours under the contract, subject to MLS data licenses and third-party terms.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description: 'Five steps, with a demo at the end of each sprint.',
      steps: [
        {
          number: '01',
          title: 'Discovery & Workflow',
          description: 'Your processes and data, plus the feeds you need. Deliverable: scope and requirements.',
        },
        {
          number: '02',
          title: 'Design & Architecture',
          description: 'User flows with the data model and an integration plan. Deliverable: designs and architecture.',
        },
        {
          number: '03',
          title: 'Build in Sprints',
          description: 'Features built and shown in sprint demos. Deliverable: working increments.',
        },
        {
          number: '04',
          title: 'Integrate & Test',
          description:
            'Listings feeds where allowed, with payments and accounting, then testing. Deliverable: integrated, tested product.',
        },
        {
          number: '05',
          title: 'Launch & Support',
          description: 'Deployment and monitoring, then improvements. Deliverable: live product and roadmap.',
        },
      ],
    },
    techStack: {
      title: 'Tools and Platforms We Use',
      tabs: [
        { label: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'map libraries'] },
        { label: 'Backend', items: ['Node.js', 'Python', 'Java', 'REST/GraphQL'] },
        { label: 'Mobile', items: ['Swift', 'Kotlin', 'React Native', 'Flutter'] },
        {
          label: 'Real Estate Integrations',
          items: ['IDX/MLS via RESO Web API (RETS for older feeds)', 'e-sign', 'payments'],
        },
        {
          label: 'Data / Cloud',
          items: ['PostgreSQL with PostGIS', 'AWS', 'Azure', 'GCP', 'CI/CD'],
        },
        {
          label: 'Security / Quality',
          items: ['Automated testing', 'encryption', 'data-privacy practices'],
        },
      ],
    },
    caseStudy: {
      title: 'Review Real Estate Platforms and Delivery Work Across Property Operations',
      description:
        'See how Syntecho approaches real estate software delivery for property management systems, listing platforms, brokerage workflows, and connected business operations.',
      href: '/work',
      ctaLabel: 'View Case Studies',
    },
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        {
          question: 'What kinds of real estate software do you build?',
          answer:
            'Custom software for real estate businesses, from property management systems to brokerage CRM, built around your process. For software development in general, see our software development page.',
        },
        {
          question: 'Can one system handle both long-term leases and short-term rentals?',
          answer:
            'Yes. We can model both rental types in one portfolio, so owner statements and maintenance draw on the same records. Booking channels connect through their partner APIs or a channel manager, depending on what each one permits.',
        },
        {
          question: 'Can you integrate with the MLS or IDX?',
          answer:
            'Yes, if your MLS or board allows it, usually through the RESO Web API. Access depends on the MLS rules and your membership, so we confirm terms during discovery rather than promising instant access.',
        },
        {
          question: 'Do you handle fair-housing and data compliance?',
          answer:
            'We design with fair housing and data privacy in mind, but full compliance depends on your processes and legal review. We do not guarantee it.',
        },
        {
          question: 'How much does it cost, and how long does it take?',
          answer:
            'It depends on scope and integrations. We estimate after discovery and work in sprints, without fixed promises on timeline or return.',
        },
        {
          question: 'Do we own the code?',
          answer:
            'The contract sets the terms for product and source-code ownership, while MLS data and third-party services stay under their own licenses.',
        },
        {
          question: 'Do you work with Orlando real estate companies?',
          answer:
            'Yes. We work with brokerages and property managers across Central Florida, plus PropTech startups.',
        },
        {
          question: 'Can you start with an MVP or modernize a legacy system?',
          answer:
            'Yes. We can start with a discovery phase and an MVP, or take over an existing PMS or portal and rebuild it in stages.',
        },
      ],
    },
    finalCta: {
      title: 'Build Real Estate Software That Fits Your Orlando Business',
      description:
        'Tell us what you are planning to build. We will scope it around how your team leases and sells.',
      ctaLabel: 'Talk to Us About Your Real Estate Project',
    },
  },
  tampa: {
    hero: {
      breadcrumbLabel: 'Real Estate Software Development Tampa',
      badge: 'Real Estate Software Development · Tampa',
      heading: 'Real Estate Software Development in Tampa',
      description:
        'Standard property software assumes a quiet year. Syntecho builds property management systems and listing portals for Tampa real estate companies, shaped around how your team works when things are calm and when a storm is coming.',
      bullets: [
        'Property management systems with tenant and owner portals',
        'Listing and search portals with IDX/MLS feeds where your board allows',
        'Brokerage CRM and PropTech apps tied to the same records',
      ],
      ctaLabel: 'Talk to Us About Your Real Estate Project',
      ctaMicrocopy: 'PMS · Portals · Integration-ready',
      trustStats: [
        { value: '50+', label: 'Real Estate Builds Delivered' },
        { value: 'PMS & Portals', label: 'Property Management · Listings' },
        { value: 'Integration-Ready', label: 'IDX/MLS · Payments · Accounting' },
        { value: 'PropTech', label: 'CRM · Apps · Analytics' },
      ],
      trustSummary:
        'Real estate software development in Tampa for property firms whose processes no longer fit a packaged tool.',
    },
    trustLine:
      'Packaged tools stop at your process. We build what sits past that point and link it to the systems you rely on.',
    painPoints: {
      title: 'Where Off-the-Shelf Real Estate Tools Fall Short',
      description:
        'Think of a property manager with several hundred units after a hurricane passes. Work orders pile up in the PMS while damage photos sit on staff phones. Claim numbers are buried in email. Tenants call for updates because the portal shows nothing useful, and owners wait weeks for a clear picture of what was hit.',
      items: [
        {
          title: 'Does not fit the workflow.',
          description: 'The software sets the order of your work, so people fall back on spreadsheets.',
        },
        {
          title: 'Data keyed by hand.',
          description: 'Units and listings are entered again in each tool that needs them.',
        },
        {
          title: 'No real portal.',
          description: 'Residents and owners have to phone in for answers a page could give.',
        },
        {
          title: 'Systems do not connect.',
          description: 'Maintenance and accounting each hold part of the story.',
        },
      ],
      footer:
        'For Tampa property firms, custom software puts that work in one place, with listings data connected where your MLS allows it.',
    },
    services: {
      title: 'Real Estate Technology Services in Tampa',
      description:
        'Beyond real estate software development - the web, mobile, AI, data, ERP, and cloud services that help Tampa businesses connect property operations and digital customer experiences.',
      items: cityServicesFromMd('tampa'),
    },
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'Fits the Way You Operate',
          description:
            'We map how your team leases and handles maintenance, then build to match. Your staff do not have to work around the tool.',
        },
        {
          title: 'Ready for the Busy Weeks',
          description:
            'Bulk work orders and per-unit damage records are built in from the start. Status updates to residents go out from the same screen.',
        },
        {
          title: 'Integration-Ready',
          description:
            'Listings feeds connect when your MLS or board permits it. Payments and accounting share the same records.',
        },
        {
          title: 'Code You Own',
          description: 'Code ownership is defined by the contract.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description: 'Five steps from first call to live product.',
      steps: [
        {
          number: '01',
          title: 'Discovery & Workflow',
          description: 'Current processes and tools reviewed. Deliverable: scope and requirements.',
        },
        {
          number: '02',
          title: 'Design & Architecture',
          description: 'Screens and data model with an integration plan. Deliverable: designs and architecture.',
        },
        {
          number: '03',
          title: 'Build in Sprints',
          description: 'Development in short sprints, each ending in a demo. Deliverable: working increments.',
        },
        {
          number: '04',
          title: 'Integrate & Test',
          description:
            'Feeds and payments connected where allowed, then tested end to end. Deliverable: integrated, tested product.',
        },
        {
          number: '05',
          title: 'Launch & Support',
          description: 'Go-live, then ongoing improvements. Deliverable: live product and roadmap.',
        },
      ],
    },
    techStack: {
      title: 'Tools and Platforms We Use',
      tabs: [
        { label: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'map libraries'] },
        { label: 'Backend', items: ['Node.js', 'Python', 'Java', 'REST/GraphQL'] },
        { label: 'Mobile', items: ['Swift', 'Kotlin', 'React Native', 'Flutter'] },
        {
          label: 'Real Estate Integrations',
          items: ['IDX/MLS via RESO Web API (RETS for older feeds)', 'e-sign', 'payments'],
        },
        {
          label: 'Data / Cloud',
          items: ['PostgreSQL with PostGIS', 'AWS', 'Azure', 'GCP', 'CI/CD'],
        },
        {
          label: 'Security / Quality',
          items: ['Automated testing', 'encryption', 'data-privacy practices'],
        },
      ],
    },
    caseStudy: {
      title: 'Review Real Estate Platforms and Delivery Work Across Property Operations',
      description:
        'See how Syntecho approaches real estate software delivery for property management systems, listing platforms, brokerage workflows, and connected business operations.',
      href: '/work',
      ctaLabel: 'View Case Studies',
    },
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        {
          question: 'What kinds of real estate software do you build?',
          answer:
            'Custom systems for property businesses, from property management to brokerage CRM, shaped around your process. For software development in general, see our software development page.',
        },
        {
          question: 'Can the system handle storm damage and insurance claims across many units?',
          answer:
            'Yes. Work orders can be raised in bulk, and each unit keeps its own damage photos and claim record. Residents and owners can see status in their portal instead of calling.',
        },
        {
          question: 'Can you integrate with the MLS or IDX?',
          answer:
            'If your board permits it, usually through the RESO Web API. We confirm the feed terms with your MLS during discovery.',
        },
        {
          question: 'Do you handle fair-housing and data compliance?',
          answer:
            'Screening rules and personal data are handled with fair housing and privacy law in view. Your counsel signs off on compliance; software alone cannot guarantee it.',
        },
        {
          question: 'How much does it cost, and how long does it take?',
          answer:
            'Both follow from scope. You get an estimate after discovery, then progress you can see sprint by sprint.',
        },
        {
          question: 'Do we own the code?',
          answer:
            'Code ownership is determined by the contract. Listing data remains subject to your MLS licensing terms.',
        },
        {
          question: 'Do you work with Tampa real estate companies?',
          answer:
            'Yes. We work with property managers and brokerages around Tampa Bay, plus developers and investors.',
        },
        {
          question: 'Can you start with an MVP or modernize a legacy system?',
          answer:
            'Yes. We can begin with an MVP, or take over an older PMS or portal and replace it piece by piece.',
        },
      ],
    },
    finalCta: {
      title: 'Build Real Estate Software That Fits Your Tampa Business',
      description:
        'Tell us which system is slowing your team down. We will scope a replacement around how you lease and sell.',
      ctaLabel: 'Talk to Us About Your Real Estate Project',
    },
  },
  raleigh: {
    hero: {
      breadcrumbLabel: 'Real Estate Software Development Raleigh',
      badge: 'Real Estate Software Development · Raleigh',
      heading: 'Real Estate Software Development in Raleigh',
      description:
        'When homes are sold before they are built, the paperwork outruns the tools. Syntecho builds custom software for Raleigh builders and property managers, from buyer portals for new construction to systems that run leasing once residents move in.',
      bullets: [
        'Property management systems with resident and owner portals',
        'Listing and search portals using IDX/MLS data your board permits',
        'Buyer portals and agent CRM working from shared records',
      ],
      ctaLabel: 'Talk to Us About Your Real Estate Project',
      ctaMicrocopy: 'PMS · Portals · Integration-ready',
      trustStats: [
        { value: '50+', label: 'Real Estate Builds Delivered' },
        { value: 'PMS & Portals', label: 'Property Management · Listings' },
        { value: 'Integration-Ready', label: 'IDX/MLS · Payments · Accounting' },
        { value: 'PropTech', label: 'CRM · Apps · Analytics' },
      ],
      trustSummary:
        'Real estate software development in Raleigh for teams whose sales and leasing have outgrown packaged tools.',
    },
    trustLine:
      'Packaged software covers the typical deal. We build for the rest and connect it to your systems.',
    painPoints: {
      title: 'Where Off-the-Shelf Real Estate Tools Fall Short',
      description:
        'Imagine a builder selling a new community in phases. Buyers pick lots and finishes from PDFs, and the sales team re-enters their choices for the construction manager. Once homes are finished, some become rentals managed in a separate system with none of that history.',
      items: [
        {
          title: 'Does not fit the workflow.',
          description:
            "Staff follow the tool's order of steps instead of their own, often in side spreadsheets.",
        },
        {
          title: 'Data entered twice.',
          description: 'Buyer options and listings get copied from one system into the next.',
        },
        {
          title: 'No real portal.',
          description: 'Buyers and residents cannot check status themselves, so they call.',
        },
        {
          title: 'Systems do not connect.',
          description: 'Sales and construction each keep their own version of a home.',
        },
      ],
      footer:
        'Custom software gives Raleigh developers one record per home, from contract to lease, with listings data linked in where your MLS allows.',
    },
    services: {
      title: 'Real Estate Technology Services in Raleigh',
      description:
        'Beyond real estate software development - the web, mobile, AI, data, ERP, and cloud services that help Raleigh businesses connect property operations and digital customer experiences.',
      items: cityServicesFromMd('raleigh'),
    },
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'Starts From Your Process',
          description:
            'We learn how a home moves from contract to closing before designing screens.',
        },
        {
          title: 'One Record per Home',
          description:
            "Lot and options sit in the buyer's file next to the construction stage. When a home becomes a rental, its history stays attached.",
        },
        {
          title: 'Integration-Ready',
          description:
            'MLS feeds are added once your board approves their use. Accounting and payments read from the same data.',
        },
        {
          title: 'Owned by You',
          description:
            'Under the contract, the source code belongs to you. Listing data stays licensed by your MLS.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description: 'Five steps, each ending in something you can review.',
      steps: [
        {
          number: '01',
          title: 'Discovery & Workflow',
          description: 'Interviews with sales and operations staff. Deliverable: scope and requirements.',
        },
        {
          number: '02',
          title: 'Design & Architecture',
          description:
            'Data model and screen designs, with integration points named. Deliverable: designs and architecture.',
        },
        {
          number: '03',
          title: 'Build in Sprints',
          description:
            'Short build cycles with a demo at the end of each. Deliverable: working increments.',
        },
        {
          number: '04',
          title: 'Integrate & Test',
          description:
            'Approved feeds and payments connected, then tested on real scenarios. Deliverable: integrated, tested product.',
        },
        {
          number: '05',
          title: 'Launch & Support',
          description: 'Release, followed by ongoing support. Deliverable: live product and roadmap.',
        },
      ],
    },
    techStack: {
      title: 'Tools and Platforms We Use',
      tabs: [
        { label: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'map libraries'] },
        { label: 'Backend', items: ['Node.js', 'Python', 'Java', 'REST/GraphQL'] },
        { label: 'Mobile', items: ['Swift', 'Kotlin', 'React Native', 'Flutter'] },
        {
          label: 'Real Estate Integrations',
          items: ['IDX/MLS via RESO Web API (RETS for older feeds)', 'e-sign', 'payments'],
        },
        {
          label: 'Data / Cloud',
          items: ['PostgreSQL with PostGIS', 'AWS', 'Azure', 'GCP', 'CI/CD'],
        },
        {
          label: 'Security / Quality',
          items: ['Automated testing', 'encryption', 'data-privacy practices'],
        },
      ],
    },
    caseStudy: {
      title: 'Review Real Estate Platforms and Delivery Work Across Property Operations',
      description:
        'See how Syntecho approaches real estate software delivery for property management systems, listing platforms, brokerage workflows, and connected business operations.',
      href: '/work',
      ctaLabel: 'View Case Studies',
    },
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        {
          question: 'What kinds of software do you build for real estate companies?',
          answer:
            'Custom systems for property businesses, from property management to buyer portals, built around how you sell and lease. For software development in general, see our software development page.',
        },
        {
          question: 'Can you build a buyer portal for new construction?',
          answer:
            'Yes. Buyers can pick options and sign documents in one place, then follow construction milestones until closing. Their selections flow straight to your construction team.',
        },
        {
          question: 'Can you integrate with the MLS or IDX?',
          answer:
            'Yes, when your MLS approves it, normally via the RESO Web API. Feed rules vary by MLS and membership, and we check them before building.',
        },
        {
          question: 'Do you handle fair-housing and data compliance?',
          answer:
            'Fair housing and data privacy shape how we design screening and data storage. Final compliance rests on your processes and legal review.',
        },
        {
          question: 'How much does it cost, and how long does it take?',
          answer:
            'That depends on what you need and what it connects to. Discovery produces the estimate, and sprints show progress from there.',
        },
        {
          question: 'Do we own the code?',
          answer:
            'Code ownership depends on the terms of your contract, with MLS data and outside services kept under their own terms.',
        },
        {
          question: 'Do you work with Raleigh real estate companies?',
          answer:
            'Yes. Builders and property managers across the Research Triangle are among the businesses we work with, along with brokerages.',
        },
        {
          question: 'Can you start with an MVP or modernize a legacy system?',
          answer:
            'Yes. A small first release works well, and so does replacing an aging PMS module by module.',
        },
      ],
    },
    finalCta: {
      title: 'Build Real Estate Software That Fits Your Raleigh Business',
      description:
        'Describe the process that takes your team too long today. We will scope software around it.',
      ctaLabel: 'Talk to Us About Your Real Estate Project',
    },
  },
  nashville: {
    hero: {
      breadcrumbLabel: 'Real Estate Software Development Nashville',
      badge: 'Real Estate Software Development · Nashville',
      heading: 'Real Estate Software Development in Nashville',
      description:
        'A brokerage that doubles its agent count soon finds its back office cannot keep pace. Syntecho builds custom systems for Nashville brokerages, from transaction files to portals clients actually use.',
      bullets: [
        'Property management systems with tenant and owner portals',
        'Listing and search portals on IDX/MLS data where your board allows',
        'Brokerage back office and agent CRM built on the same deal records',
      ],
      ctaLabel: 'Talk to Us About Your Real Estate Project',
      ctaMicrocopy: 'PMS · Portals · Integration-ready',
      trustStats: [
        { value: '50+', label: 'Real Estate Builds Delivered' },
        { value: 'PMS & Portals', label: 'Property Management · Listings' },
        { value: 'Integration-Ready', label: 'IDX/MLS · Payments · Accounting' },
        { value: 'PropTech', label: 'CRM · Apps · Analytics' },
      ],
      trustSummary:
        'Real estate software development in Nashville for firms whose deal volume has outgrown their tools.',
    },
    trustLine:
      'Your process is what sets you apart, so the software should follow it. We build that layer and link it to the platforms you keep.',
    painPoints: {
      title: 'Where Off-the-Shelf Real Estate Tools Fall Short',
      description:
        'Consider a brokerage that grew from forty agents to well over a hundred in two years. Contracts reach the broker as email attachments, and commission splits live in a spreadsheet. Nobody can say which buyers signed representation agreements before their showings.',
      items: [
        {
          title: 'Does not fit the workflow.',
          description: 'Agents bend their deals to fit the software rather than the reverse.',
        },
        {
          title: 'Manual re-entry.',
          description: 'The same listing is typed into the website and then again into the back office.',
        },
        {
          title: 'No real portal.',
          description: 'Clients chase agents for documents a login could show them.',
        },
        {
          title: 'Systems do not connect.',
          description:
            'Commissions get calculated far from the accounting records they affect.',
        },
      ],
      footer:
        'Custom software gives Nashville brokerages one place for every deal file, with listings data connected where your MLS permits.',
    },
    services: {
      title: 'Real Estate Technology Services in Nashville',
      description:
        'Beyond real estate software development - the web, mobile, AI, data, ERP, and cloud services that help Nashville businesses connect property operations and digital customer experiences.',
      items: cityServicesFromMd('nashville'),
    },
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'Mapped to Your Brokerage',
          description:
            'We work with your broker and transaction coordinators first. The software follows their checklist instead of replacing it with ours.',
        },
        {
          title: 'Built to Scale With Agents',
          description:
            "Onboarding a new agent takes a profile and a commission plan. The broker's review queue grows with volume without new spreadsheets.",
        },
        {
          title: 'Integration-Ready',
          description:
            'MLS data comes in when your board approves the feed. Accounting picks up commissions from the closed deal.',
        },
        {
          title: 'Your Code by Contract',
          description:
            'Source-code ownership is set out in the contract. Listing data remains under your MLS license.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description: 'Five steps, with a working build to look at early.',
      steps: [
        {
          number: '01',
          title: 'Discovery & Workflow',
          description: 'A walk through your deal flow, file by file. Deliverable: scope and requirements.',
        },
        {
          number: '02',
          title: 'Design & Architecture',
          description:
            'Records and screens planned, plus each connection to outside systems. Deliverable: designs and architecture.',
        },
        {
          number: '03',
          title: 'Build in Sprints',
          description: 'Features delivered in sprints you can follow. Deliverable: working increments.',
        },
        {
          number: '04',
          title: 'Integrate & Test',
          description:
            'Feeds connected once approved, then real deals are run through tests. Deliverable: integrated, tested product.',
        },
        {
          number: '05',
          title: 'Launch & Support',
          description: 'Rollout to agents, then ongoing support. Deliverable: live product and roadmap.',
        },
      ],
    },
    techStack: {
      title: 'Tools and Platforms We Use',
      tabs: [
        { label: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'map libraries'] },
        { label: 'Backend', items: ['Node.js', 'Python', 'Java', 'REST/GraphQL'] },
        { label: 'Mobile', items: ['Swift', 'Kotlin', 'React Native', 'Flutter'] },
        {
          label: 'Real Estate Integrations',
          items: ['IDX/MLS via RESO Web API (RETS for older feeds)', 'e-sign', 'payments'],
        },
        {
          label: 'Data / Cloud',
          items: ['PostgreSQL with PostGIS', 'AWS', 'Azure', 'GCP', 'CI/CD'],
        },
        {
          label: 'Security / Quality',
          items: ['Automated testing', 'encryption', 'data-privacy practices'],
        },
      ],
    },
    caseStudy: {
      title: 'Review Real Estate Platforms and Delivery Work Across Property Operations',
      description:
        'See how Syntecho approaches real estate software delivery for property management systems, listing platforms, brokerage workflows, and connected business operations.',
      href: '/work',
      ctaLabel: 'View Case Studies',
    },
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        {
          question: 'What real estate software can you build for us?',
          answer:
            'Custom systems for brokerages and property managers, shaped by how your firm works rather than a template. For software development in general, see our software development page.',
        },
        {
          question: 'Can the system track buyer agreements and commission splits?',
          answer:
            "Yes. Each deal file can require a signed buyer agreement before showings are logged. Splits are calculated from each agent's plan when the deal closes, and the broker reviews the file before payout.",
        },
        {
          question: 'Can you integrate with the MLS or IDX?',
          answer:
            'Only as far as your MLS allows, usually through the RESO Web API. We confirm the feed terms for your membership early on.',
        },
        {
          question: 'Do you handle fair-housing and data compliance?',
          answer:
            'We account for fair housing and data privacy in design, but compliance is decided by your policies and your lawyers, not by software.',
        },
        {
          question: 'How much does it cost, and how long does it take?',
          answer:
            'It varies with scope and integrations. We price after discovery and show progress each sprint, without fixed promises.',
        },
        {
          question: 'Do we own the code?',
          answer:
            'Code ownership is determined by the contract. MLS data and outside tools keep their own licenses.',
        },
        {
          question: 'Do you work with Nashville real estate companies?',
          answer:
            'Yes. We work with brokerages and property managers across Middle Tennessee.',
        },
        {
          question: 'Can you start with an MVP or modernize a legacy system?',
          answer:
            'Yes. We can launch a focused first version, or retire an old system one module at a time.',
        },
      ],
    },
    finalCta: {
      title: 'Build Real Estate Software That Fits Your Nashville Business',
      description:
        'Tell us where deals or leases get stuck today. We will scope software that removes the bottleneck.',
      ctaLabel: 'Talk to Us About Your Real Estate Project',
    },
  },
  'west-palm-beach': {
    hero: {
      breadcrumbLabel: 'Real Estate Software Development West Palm Beach',
      badge: 'Real Estate Software Development · West Palm Beach',
      heading: 'Real Estate Software Development in West Palm Beach',
      description:
        'Condo boards now answer to owners and regulators for records they once kept in binders. Syntecho builds custom software for West Palm Beach association managers and brokerages, from owner document portals to systems that track inspections and leases.',
      bullets: [
        'Property and association management systems with owner portals',
        'Listing and search portals on IDX/MLS data your board approves',
        'Brokerage CRM and PropTech apps that share one set of records',
      ],
      ctaLabel: 'Talk to Us About Your Real Estate Project',
      ctaMicrocopy: 'PMS · Portals · Integration-ready',
      trustStats: [
        { value: '50+', label: 'Real Estate Builds Delivered' },
        { value: 'PMS & Portals', label: 'Property Management · Listings' },
        { value: 'Integration-Ready', label: 'IDX/MLS · Payments · Accounting' },
        { value: 'PropTech', label: 'CRM · Apps · Analytics' },
      ],
      trustSummary:
        'Real estate software development in West Palm Beach for managers and brokers whose obligations have outgrown packaged tools.',
    },
    trustLine:
      'Off-the-shelf products assume an average client. We build for the way your firm handles records and deals, then connect the software to the tools you keep.',
    painPoints: {
      title: 'Where Off-the-Shelf Real Estate Tools Fall Short',
      description:
        "Take a management company running a dozen condo associations along the coast. Inspection reports sit in shared drives while reserve study deadlines live in one manager's calendar. Owners email to ask for documents they are entitled to see. When a board member leaves, part of the history leaves too.",
      items: [
        {
          title: 'Does not fit the workflow.',
          description:
            'Staff adapt their routines to the software and fill the gaps with spreadsheets.',
        },
        {
          title: 'Records keyed twice.',
          description: 'Unit details are entered in one system and then again in the next.',
        },
        {
          title: 'No real portal.',
          description: 'Owners and residents have no self-service view of their own documents.',
        },
        {
          title: 'Systems do not connect.',
          description: 'Association accounting and maintenance records never meet.',
        },
      ],
      footer:
        "Custom software gives West Palm Beach managers one source for each building's records, with listings data added where your MLS permits.",
    },
    services: {
      title: 'Real Estate Technology Services in West Palm Beach',
      description:
        'Beyond real estate software development - the web, mobile, AI, data, ERP, and cloud services that help West Palm Beach businesses connect property operations and digital customer experiences.',
      items: cityServicesFromMd('west-palm-beach'),
    },
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'Designed Around Your Buildings',
          description:
            'We start with how your managers handle each association and each lease, then shape the software to that routine.',
        },
        {
          title: 'Deadlines You Can Track',
          description:
            'Inspections and reserve studies get dates and owners in the system. Reminders can be scheduled before due dates.',
        },
        {
          title: 'Integration-Ready',
          description:
            "MLS data is connected once your board signs off. Payments flow into the association's accounting.",
        },
        {
          title: 'Code Ownership by Contract',
          description:
            'Source-code ownership is governed by your contract. MLS listings remain under the MLS license.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description: 'Five steps, and you see working software early.',
      steps: [
        {
          number: '01',
          title: 'Discovery & Workflow',
          description:
            'Sessions with managers and brokers on how records move today. Deliverable: scope and requirements.',
        },
        {
          number: '02',
          title: 'Design & Architecture',
          description:
            'Data structure and screens, with each outside connection listed. Deliverable: designs and architecture.',
        },
        {
          number: '03',
          title: 'Build in Sprints',
          description:
            'Development in sprints, shown to you as it progresses. Deliverable: working increments.',
        },
        {
          number: '04',
          title: 'Integrate & Test',
          description:
            'Approved feeds and payments connected, then tested against real records. Deliverable: integrated, tested product.',
        },
        {
          number: '05',
          title: 'Launch & Support',
          description: 'Launch for staff and owners, then support. Deliverable: live product and roadmap.',
        },
      ],
    },
    techStack: {
      title: 'Tools and Platforms We Use',
      tabs: [
        { label: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'map libraries'] },
        { label: 'Backend', items: ['Node.js', 'Python', 'Java', 'REST/GraphQL'] },
        { label: 'Mobile', items: ['Swift', 'Kotlin', 'React Native', 'Flutter'] },
        {
          label: 'Real Estate Integrations',
          items: ['IDX/MLS via RESO Web API (RETS for older feeds)', 'e-sign', 'payments'],
        },
        {
          label: 'Data / Cloud',
          items: ['PostgreSQL with PostGIS', 'AWS', 'Azure', 'GCP', 'CI/CD'],
        },
        {
          label: 'Security / Quality',
          items: ['Automated testing', 'encryption', 'data-privacy practices'],
        },
      ],
    },
    caseStudy: {
      title: 'Review Real Estate Platforms and Delivery Work Across Property Operations',
      description:
        'See how Syntecho approaches real estate software delivery for property management systems, listing platforms, brokerage workflows, and connected business operations.',
      href: '/work',
      ctaLabel: 'View Case Studies',
    },
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        {
          question: 'Which real estate systems do you build?',
          answer:
            'Custom software for property managers and brokerages, fitted to how your firm already works. For software development in general, see our software development page.',
        },
        {
          question: 'Can you build a portal for condo association records and inspections?',
          answer:
            'Yes. Owners can find the documents they are entitled to in one place, and managers track inspection dates and reserve studies with reminders. Which records must be posted is set by Florida law and your counsel, so we build to the list you confirm.',
        },
        {
          question: 'Can you integrate with the MLS or IDX?',
          answer:
            'Where your MLS allows it, generally through the RESO Web API. Feed rules depend on the MLS and your membership, and we verify them first.',
        },
        {
          question: 'Do you handle fair-housing and data compliance?',
          answer:
            'Fair housing and privacy shape our design choices. Compliance itself is confirmed by your policies and legal review.',
        },
        {
          question: 'How much does it cost, and how long does it take?',
          answer:
            'Scope sets both. We estimate once discovery is done, and you watch progress sprint by sprint.',
        },
        {
          question: 'Do we own the code?',
          answer:
            'Source-code ownership depends on the contract. Third-party tools and MLS data stay under their own licenses.',
        },
        {
          question: 'Do you work with West Palm Beach real estate companies?',
          answer:
            'Yes. We work with association managers and brokerages across South Florida.',
        },
        {
          question: 'Can you start with an MVP or modernize a legacy system?',
          answer:
            'Yes. Start with a narrow first release, or move off an aging system in stages.',
        },
      ],
    },
    finalCta: {
      title: 'Build Real Estate Software That Fits Your West Palm Beach Business',
      description:
        'Tell us which records or deals take your team the most time. We will scope software around that work.',
      ctaLabel: 'Talk to Us About Your Real Estate Project',
    },
  },
} satisfies Record<string, RealEstateSoftwareDevelopmentPageConfig>
