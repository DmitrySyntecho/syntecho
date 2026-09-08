import {
  BarChart3,
  Bot,
  Building2,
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
} satisfies Record<string, RealEstateSoftwareDevelopmentPageConfig>
