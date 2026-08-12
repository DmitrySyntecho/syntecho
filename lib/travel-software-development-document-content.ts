import {
  BarChart3,
  Brain,
  Cloud,
  Globe,
  ShoppingCart,
  Smartphone,
} from 'lucide-react'
import type { TravelSoftwareDevelopmentPageConfig } from '@/components/travel-software-development/travel-software-development-page'

const guaranteeLine = 'Travel tech engineers · GDS/OTA-ready · Free scoping'

const commonTrustStats = [
  {
    value: '50+ Travel & Booking Systems Built',
    valueClassName: 'text-xl md:text-2xl',
  },
  {
    value: 'Custom-Fit — Your Inventory, Your Pricing, Your Workflows',
    valueClassName: 'text-base md:text-lg',
  },
  {
    value: 'Integrations — GDS · OTA APIs · Channel Managers · Payments',
    valueClassName: 'text-base md:text-lg',
  },
] as const

const commonTechStack = {
  title: 'Technologies and Platforms We Use for Travel Software',
  tabs: [
    { label: 'Backend', items: ['Node.js', 'Python', 'Java', '.NET', 'PostgreSQL'] },
    {
      label: 'Frontend / Mobile',
      items: ['React', 'Next.js', 'React Native', 'Swift/Kotlin', 'TypeScript'],
    },
    {
      label: 'Travel Integrations',
      items: ['GDS (Amadeus/Sabre-class)', 'NDC', 'OTA APIs', 'channel managers', 'content APIs'],
    },
    {
      label: 'Payments & Business',
      items: ['payment gateways (PCI-aware)', 'CRM', 'accounting', 'invoicing', 'loyalty'],
    },
    {
      label: 'Data / AI',
      items: ['dynamic pricing', 'recommendations', 'demand dashboards', 'AI/ML'],
    },
    {
      label: 'Cloud / Security',
      items: ['AWS', 'Azure', 'GCP', 'Kubernetes', 'CI/CD', 'encryption', 'audit logging', 'RBAC', 'PCI-aware and SOC 2-aware practices'],
    },
  ],
}

const commonProcess = [
  {
    number: '01',
    title: 'Discovery & Travel Scope',
    description:
      'Business model, product mix, booking flows, systems, data, and applicable requirements audit. The engagement begins with a free scoping call. Deliverable: scope plus integration map.',
  },
  {
    number: '02',
    title: 'Design & Data Model',
    description:
      'Inventory, booking, and traveler data model plus UX for staff and customers. Deliverable: architecture plus prototype.',
  },
  {
    number: '03',
    title: 'Build in Sprints',
    description:
      'Agile delivery with working increments. Deliverable: usable releases each sprint.',
  },
  {
    number: '04',
    title: 'Integrate & Test',
    description:
      'GDS/OTA APIs, channel managers, and payments wired and validated with representative data and real operating scenarios, with load and security testing included. Deliverable: tested integrations plus sign-off.',
  },
  {
    number: '05',
    title: 'Launch & Support',
    description:
      'Final validation, data preservation during migration, cutover and fallback procedures, go-live, staff onboarding, and ongoing platform development. Deliverable: monitoring under the agreed SLA plus roadmap.',
  },
]

function cityServices(citySlug: string) {
  return [
    {
      title: 'Web Development',
      description: 'Booking portals, customer platforms, itinerary tools, and travel operations dashboards.',
      href: `/web-development/${citySlug}`,
      icon: Globe,
    },
    {
      title: 'Mobile App Development',
      description: 'Traveler apps, booking tools, loyalty experiences, and on-the-go support platforms.',
      href: `/mobile-app-development/${citySlug}`,
      icon: Smartphone,
    },
    {
      title: 'Data Analytics',
      description: 'Booking trends, customer behavior, pricing, demand, and operational reporting.',
      href: `/data-analytics/${citySlug}`,
      icon: BarChart3,
    },
    {
      title: 'AI Software Development',
      description: 'Personalization, trip recommendations, dynamic pricing, support automation, and intelligent search.',
      href: `/ai-software-development/${citySlug}`,
      icon: Brain,
    },
    {
      title: 'Ecommerce Software Development',
      description: 'Payments, checkout, add-ons, marketplaces, and booking commerce workflows.',
      href: `/ecommerce-software-development/${citySlug}`,
      icon: ShoppingCart,
    },
    {
      title: 'Cloud Migration',
      description: 'Scalable cloud infrastructure for booking platforms, travel data, and high-traffic digital services.',
      href: `/cloud-migration/${citySlug}`,
      icon: Cloud,
    },
  ]
}

function buildCityPage(config: {
  citySlug: string
  cityName: string
  heading: string
  description: string
  bullets: string[]
  trustStats: TravelSoftwareDevelopmentPageConfig['hero']['trustStats']
  trustLine: string
  painDescription: string
  painItems: TravelSoftwareDevelopmentPageConfig['painPoints']['items']
  servicesDescription: string
  differentiators: TravelSoftwareDevelopmentPageConfig['differentiators']['items']
  faq: TravelSoftwareDevelopmentPageConfig['faq']['items']
  finalTitle: string
  finalDescription: string
}) {
  return {
    hero: {
      breadcrumbLabel: `Travel Software Development ${config.cityName}`,
      badge: `Travel Software Development in ${config.cityName}`,
      heading: config.heading,
      description: config.description,
      bullets: config.bullets,
      ctaLabel: 'Talk to Us About Your Platform',
      ctaMicrocopy: guaranteeLine,
      trustStats: config.trustStats,
    },
    trustLine: config.trustLine,
    painPoints: {
      title: 'When a White-Label Booking Engine Stops Fitting',
      description: config.painDescription,
      items: config.painItems,
      footer:
        'Custom travel software removes the ceiling: the platform is built around the inventory, the pricing, and the client requirements, not the other way around.',
    },
    services: {
      title: `Our Travel Technology Services in ${config.cityName}`,
      description: config.servicesDescription,
      items: cityServices(config.citySlug),
    },
    differentiators: {
      title: `Why ${config.cityName} Travel Teams Choose Syntecho`,
      items: config.differentiators,
    },
    process: {
      title: 'How We Work',
      steps: commonProcess,
    },
    techStack: commonTechStack,
    caseStudy: {
      title: `Review Travel Platform and Booking Delivery Work for ${config.cityName}`,
      description:
        `See how Syntecho supports ${config.cityName} travel companies with booking systems, integrations, commerce flows, and operational reporting.`,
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
  } satisfies TravelSoftwareDevelopmentPageConfig
}

export const travelCityPages = {
  chicago: buildCityPage({
    citySlug: 'chicago',
    cityName: 'Chicago',
    heading: 'Travel Software Development Company in Chicago',
    description:
      'For many Chicago travel management companies, bookings run through one system while policy, approvals, and reporting live in others. Syntecho is a travel software development company that builds custom platforms around that operating model, bringing bookings, corporate policy, GDS/OTA integrations, and reporting into one connected workflow.',
    bullets: [
      'Booking and reservation systems built around your inventory and pricing rules',
      'GDS, OTA, and channel integrations (Amadeus/Sabre-class, NDC) designed in from day one',
      'Built for business travel: corporate policy, approvals, group travel, and MICE bookings',
    ],
    trustStats: [
      ...commonTrustStats,
      {
        value: 'PCI-Aware — Secure Payments · Encryption · Audit Logs',
        valueClassName: 'text-base md:text-lg',
      },
    ],
    trustLine:
      'Corporate policies, approval chains, and reporting are central to business travel, while standard booking engines may not be designed to support them. We build platforms around those requirements.',
    painDescription:
      'Most travel businesses start with a white-label booking engine or a template OTA build. It works until corporate policies, approval chains, and group bookings exceed what the standard platform is designed to support. Here is where that ceiling begins to cost you.',
    painItems: [
      {
        title: 'The template may not support corporate policy.',
        description:
          'Travel rules, approval chains, and preferred vendors often require workflows that differ from a leisure-booking flow.',
      },
      {
        title: 'Back-office operations remain in spreadsheets.',
        description:
          'Supplier confirmations, settlements, and commissions are reconciled manually because the booking tool may not support the processes that follow the booking.',
      },
      {
        title: "Inventory, bookings, payments, and CRM don't talk.",
        description:
          'Availability is re-checked by hand, double bookings slip through, and reporting never agrees.',
      },
      {
        title: 'Group and MICE bookings require more flexible workflows.',
        description:
          'Chicago has a substantial meetings-and-events market, and multi-traveler, multi-segment bookings do not fit a standard single-traveler checkout.',
      },
    ],
    servicesDescription:
      'Beyond travel software — the web, mobile, data, AI, cloud, and commerce services that help Chicago travel companies build connected digital experiences.',
    differentiators: [
      {
        title: 'Travel Tech Engineers',
        description:
          'Teams that already understand GDS data, OTA APIs, PNR handling, and booking workflows, so discovery begins with industry context rather than from scratch.',
      },
      {
        title: 'Integration-Ready',
        description:
          'GDS, NDC, OTA APIs, channel managers, and payment gateways are designed in from the start.',
      },
      {
        title: 'Built for Business Travel',
        description:
          'Policy engines, approval chains, group and MICE bookings, and reporting for corporate travel operations.',
      },
      {
        title: 'Built for Your Business Model',
        description:
          'Your products, your pricing, and your workflows; the platform adapts to how your travel operation works.',
      },
    ],
    faq: [
      {
        question: 'What does a travel software development company do, and how is it different from a white-label booking engine?',
        answer:
          'A travel software development company builds the platform around how you operate: your policies, inventory, integrations, and reporting. A white-label booking engine provides a standardized platform that you configure around your business. Our team provides custom software development for travel and brings experience in GDS, NDC, PNR handling, and booking workflows.',
      },
      {
        question: 'What kind of travel software can you build?',
        answer:
          'Booking and reservation systems, itinerary and trip management, agency and operator back-office, travel mobile apps, GDS and OTA integrations, and analytics. Most projects combine several modules into one connected platform.',
      },
      {
        question: 'Can you integrate with GDS, OTA APIs, and channel managers?',
        answer:
          'Yes. We build integrations with Amadeus- and Sabre-class GDS platforms, NDC, OTA APIs, and channel managers. Access to a GDS and the contract terms governing those APIs remain your responsibility as the operator; we handle the integration work and design it into the platform from the start.',
      },
      {
        question: 'How do you handle payments and PCI DSS?',
        answer:
          'We build on PCI-aware architecture using payment-gateway tokenization, minimal handling of card data, encryption, and audit logging. Certification and final PCI compliance remain your responsibility and that of your payment providers. We design the software to support those requirements.',
      },
      {
        question: 'Do you work with Chicago TMCs and business travel agencies?',
        answer:
          'Yes. We work with travel management companies, business travel agencies, group-travel and MICE operations, and travel-tech teams. We build for the policy rules, approval chains, and reporting requirements that corporate travel demands.',
      },
      {
        question: 'How long does a travel platform take to build?',
        answer:
          'A first working release is usually delivered within 3 to 6 months, depending on scope and the depth of GDS and OTA integration. Integrations and peak-load testing are scheduled early because they carry the most risk. You receive a milestone plan after scoping.',
      },
      {
        question: 'Can you take over or rebuild an existing travel product?',
        answer:
          'Yes. We take over codebases, rebuild legacy travel products, and migrate away from white-label engines in stages, keeping the existing system operational until the new one is validated so bookings never stop. The migration plan includes data preservation and documented cutover and fallback procedures.',
      },
      {
        question: 'How do we start?',
        answer:
          'With a free scoping call. Our travel software development services in Chicago begin with how you operate: we map your product mix, policies, integrations, and workflows, then send an estimate with a milestone plan.',
      },
    ],
    finalTitle: 'Build Travel Software Around How You Operate in Chicago',
    finalDescription:
      'Tell us what you want to build: a booking platform, integrations, back-office, or a full travel product. We will scope it with engineers who understand the travel industry.',
  }),
  'new-york': buildCityPage({
    citySlug: 'new-york',
    cityName: 'New York',
    heading: 'Travel Software Development Company in New York',
    description:
      'White-label booking engines can support standard travel operations, but their templates often define how products are packaged, priced, and sold. Syntecho is a travel software development company that builds custom platforms around your business model, from booking flows and GDS/OTA integrations to back-office operations and reporting.',
    bullets: [
      'Booking and reservation systems built around your inventory and pricing rules',
      'GDS, OTA, and channel integrations (Amadeus/Sabre-class, NDC) designed in from day one',
      'Built for high-volume New York operations: corporate travel, luxury agencies, and travel-tech products',
    ],
    trustStats: [
      ...commonTrustStats,
      {
        value: 'PCI-Aware — Secure Payments · Encryption · Audit Logs',
        valueClassName: 'text-base md:text-lg',
      },
    ],
    trustLine:
      'Travel operations in New York depend on volume, integrations, and demanding client requirements that standard booking engines may not be designed to support. We build platforms around those needs.',
    painDescription:
      'Most travel businesses start with a white-label booking engine or a template OTA build. It works until the product mix, pricing rules, or transaction volumes exceed what the standard platform is designed to support. Here is where that ceiling begins to cost you.',
    painItems: [
      {
        title: 'The template may not match how you sell.',
        description:
          'Packages, custom itineraries, group bookings, and negotiated rates can be forced into a standardized flow that was not designed for your product model.',
      },
      {
        title: 'Back-office operations remain in spreadsheets.',
        description:
          'Supplier confirmations, settlements, and commissions are reconciled manually because the booking tool may not support the processes that follow the booking.',
      },
      {
        title: "Inventory, bookings, payments, and CRM don't talk.",
        description:
          'Availability is re-checked by hand, double bookings slip through, and reporting never agrees.',
      },
      {
        title: 'Corporate clients require more advanced controls.',
        description:
          'New York corporate travel programs expect policy rules, approvals, and reporting that consumer-oriented templates may not be designed to support.',
      },
    ],
    servicesDescription:
      'Beyond travel software — the web, mobile, data, AI, cloud, and commerce services that help New York travel companies build connected digital experiences.',
    differentiators: [
      {
        title: 'Travel Tech Engineers',
        description:
          'Teams that already understand GDS data, OTA APIs, PNR handling, and booking workflows, so discovery begins with industry context rather than from scratch.',
      },
      {
        title: 'Integration-Ready',
        description:
          'GDS, NDC, OTA APIs, channel managers, and payment gateways are designed in from the start.',
      },
      {
        title: 'Corporate-Grade',
        description:
          'Policy rules, approvals, roles, and reporting designed for the requirements of New York corporate travel and luxury clients.',
      },
      {
        title: 'Built for Your Business Model',
        description:
          'Your products, your pricing, your workflows; the platform adapts to how you sell travel.',
      },
    ],
    faq: [
      {
        question: 'What does a travel software development company do, and how is it different from a white-label booking engine?',
        answer:
          'A travel software development company builds the platform around how you sell and operate: your inventory, pricing rules, integrations, and back-office processes. A white-label booking engine provides a standardized platform that you configure around your business. Our team provides custom software development for travel and brings experience in GDS, NDC, PNR handling, and booking workflows.',
      },
      {
        question: 'What kind of travel software can you build?',
        answer:
          'Booking and reservation systems, itinerary and trip management, agency and operator back-office, travel mobile apps, GDS and OTA integrations, and analytics. Most projects combine several modules into one platform.',
      },
      {
        question: 'Can you integrate with GDS, OTA APIs, and channel managers?',
        answer:
          'Yes. We build integrations with Amadeus- and Sabre-class GDS platforms, NDC, OTA APIs, and channel managers. Access to a GDS and the contract terms governing those APIs remain your responsibility as the operator; we handle the integration work and design it into the platform from the start.',
      },
      {
        question: 'How do you handle payments and PCI DSS?',
        answer:
          'We build on PCI-aware architecture using payment-gateway tokenization, minimal handling of card data, encryption, and audit logging. Certification and final PCI compliance remain your responsibility and that of your payment providers. We design the software to support those requirements.',
      },
      {
        question: 'Do you work with New York agencies, TMCs, and travel startups?',
        answer:
          'Yes. We work with corporate travel programs and TMCs, luxury and experiential agencies, tour operators, and travel-tech startups. We account for the transaction volumes and corporate requirements of this market in the initial data model.',
      },
      {
        question: 'How long does a travel platform take to build?',
        answer:
          'A first working release is usually delivered within 3 to 6 months, depending on scope and the depth of GDS and OTA integration. Integrations and peak-load testing are scheduled early because they carry the most risk. You receive a milestone plan after scoping.',
      },
      {
        question: 'Can you take over or rebuild an existing travel product?',
        answer:
          'Yes. We take over codebases, rebuild legacy travel products, and migrate away from white-label engines in stages, keeping the existing system operational until the new one is validated so bookings never stop. The migration plan includes data preservation and documented cutover and fallback procedures.',
      },
      {
        question: 'How do we start?',
        answer:
          'With a free scoping call. Our travel software development services begin with how you sell: we map your product mix, integrations, and workflows, then send an estimate with a milestone plan before any development begins.',
      },
    ],
    finalTitle: 'Build Travel Software Around How You Sell in New York',
    finalDescription:
      'Tell us what you want to build: a booking platform, integrations, back-office, or a full product. We will scope it with engineers who understand the travel industry.',
  }),
  houston: buildCityPage({
    citySlug: 'houston',
    cityName: 'Houston',
    heading: 'Travel Software Development Company in Houston',
    description:
      'Houston travel operations often involve international routes, crew rotations, and duty-of-care requirements that standard booking engines may not be designed to support. Syntecho builds custom platforms for that complexity, bringing multi-segment itineraries, GDS and OTA integrations, traveler tracking, and reporting into one connected workflow.',
    bullets: [
      'Booking and reservation systems built around your inventory and pricing rules',
      'GDS, OTA, and channel integrations (Amadeus/Sabre-class, NDC) designed in from day one',
      'Built for complex travel: international itineraries, crew rotations, and duty-of-care',
    ],
    trustStats: [
      ...commonTrustStats,
      {
        value: 'PCI-Aware — Secure Payments · Encryption · Audit Logs',
        valueClassName: 'text-base md:text-lg',
      },
    ],
    trustLine:
      'International travel operations depend on complex routing and duty-of-care capabilities that standard booking engines may not be designed to support. We build platforms around those requirements.',
    painDescription:
      'Most travel businesses start with a white-label booking engine or a template OTA build. It works until international routing, crew rotations, and traveler tracking exceed what the standard platform is designed to support. Here is where that ceiling begins to cost you.',
    painItems: [
      {
        title: 'The template may not support complex itineraries.',
        description:
          'Multi-segment international trips, open-jaw routing, and negotiated fares can be forced into a standard point-to-point flow.',
      },
      {
        title: 'Back-office operations remain in spreadsheets.',
        description:
          'Supplier confirmations, settlements, and commissions are reconciled manually because the booking tool may not support the processes that follow the booking.',
      },
      {
        title: "Inventory, bookings, payments, and CRM don't talk.",
        description:
          'Availability is re-checked by hand, double bookings slip through, and reporting never agrees.',
      },
      {
        title: 'Duty-of-care requires dedicated workflows.',
        description:
          'Programs in Houston move crews and staff worldwide, while consumer-oriented templates may not provide traveler tracking, alerts, or itinerary visibility when a trip is disrupted.',
      },
    ],
    servicesDescription:
      'Beyond travel software — the web, mobile, data, AI, cloud, and commerce services that help Houston travel companies build connected digital experiences.',
    differentiators: [
      {
        title: 'Travel Tech Engineers',
        description:
          'Teams that already understand GDS data, OTA APIs, PNR handling, and booking workflows, so discovery begins with industry context rather than from scratch.',
      },
      {
        title: 'Integration-Ready',
        description:
          'GDS, NDC, OTA APIs, channel managers, and payment gateways are designed in from the start.',
      },
      {
        title: 'Built for Complex Travel',
        description:
          'Multi-segment itineraries, crew rotation scheduling, traveler tracking, and duty-of-care are modeled directly in the platform.',
      },
      {
        title: 'Built for Your Business Model',
        description:
          'Your products, your pricing, your workflows; the platform adapts to how you sell travel.',
      },
    ],
    faq: [
      {
        question: 'What does a travel software development company do, and how is it different from a white-label booking engine?',
        answer:
          'A travel software development company builds the platform around how you sell and operate: your itineraries, inventory, integrations, and traveler support and duty-of-care workflows. A white-label booking engine provides a standardized platform that you configure around your business. Our team provides custom software development for travel and brings experience in GDS, NDC, PNR handling, and booking workflows.',
      },
      {
        question: 'What kind of travel software can you build?',
        answer:
          'Booking and reservation systems, itinerary and trip management, agency and operator back-office, travel mobile apps, GDS and OTA integrations, and analytics. Most projects combine several modules into one platform.',
      },
      {
        question: 'Can you integrate with GDS, OTA APIs, and channel managers?',
        answer:
          'Yes. We build integrations with Amadeus- and Sabre-class GDS platforms, NDC, OTA APIs, and channel managers. Access to a GDS and the contract terms governing those APIs remain your responsibility as the operator; we handle the integration work and design it into the platform from the start.',
      },
      {
        question: 'How do you handle payments and PCI DSS?',
        answer:
          'We build on PCI-aware architecture using payment-gateway tokenization, minimal handling of card data, encryption, and audit logging. Certification and final PCI compliance remain your responsibility and that of your payment providers. We design the software to support those requirements.',
      },
      {
        question: 'Do you work with Houston corporate travel programs and international agencies?',
        answer:
          'Yes. We build for international routing, crew rotations, duty-of-care for globally mobile staff, and cruise gateway operations. Demand in Houston often comes from energy and industrial travel programs, and we design the platform around the operational requirements behind them.',
      },
      {
        question: 'How long does a travel platform take to build?',
        answer:
          'A first working release is usually delivered within 3 to 6 months, depending on scope and the depth of GDS and OTA integration. Integrations and peak-load testing are scheduled early because they carry the most risk. You receive a milestone plan after scoping.',
      },
      {
        question: 'Can you take over or rebuild an existing travel product?',
        answer:
          'Yes. We take over codebases, rebuild legacy travel products, and migrate away from white-label engines in stages, keeping the existing system operational until the new one is validated so bookings never stop. The migration plan includes data preservation and documented cutover and fallback procedures.',
      },
      {
        question: 'How do we start?',
        answer:
          'With a free scoping call. Our travel software development services in Houston begin with how you operate: we map your itineraries, integrations, traveler support and duty-of-care requirements, and workflows, then send an estimate with a milestone plan.',
      },
    ],
    finalTitle: 'Build Travel Software for Complex Trips in Houston',
    finalDescription:
      'Tell us what you want to build: a booking platform, integrations, back-office, or a full product. We will scope it with engineers who understand the travel industry.',
  }),
  cleveland: buildCityPage({
    citySlug: 'cleveland',
    cityName: 'Cleveland',
    heading: 'Travel Software Development Company in Cleveland',
    description:
      'Cleveland travel teams often operate with lean staffing, and every additional subscription can create more manual work instead of reducing it. Syntecho is a travel software development company that builds custom platforms around those operations, bringing bookings, supplier management, and reporting into one system your team can use every day instead of relying on a stack of tools that only partially fit.',
    bullets: [
      'Booking and reservation systems built around your inventory and pricing rules',
      'GDS, OTA, and channel integrations (Amadeus/Sabre-class, NDC) designed in from day one',
      'Scoped around payback: we start with the workflows that consume the most staff time',
    ],
    trustStats: [
      ...commonTrustStats,
      {
        value: 'PCI-Aware — Secure Payments · Encryption · Audit Logs',
        valueClassName: 'text-base md:text-lg',
      },
    ],
    trustLine:
      'Many of these agencies operate with lean teams, so every tool must provide clear operational value. We build platforms that reduce manual work instead of adding another subscription to manage.',
    painDescription:
      'Most travel businesses start with a white-label booking engine or a template OTA build. It works until subscriptions accumulate, workarounds multiply, reports no longer align, and staff still handle bookings and settlements manually. Here is where those limitations begin to cost you.',
    painItems: [
      {
        title: 'You pay for tools that only partially fit.',
        description:
          'Booking may live in one product, supplier tracking in another, and reporting in a spreadsheet, leaving staff to bridge the gaps manually.',
      },
      {
        title: 'Back-office operations remain in spreadsheets.',
        description:
          'Supplier confirmations, settlements, and commissions are reconciled manually because the booking tool may not support the processes that follow the booking.',
      },
      {
        title: 'Inventory, bookings, payments, and CRM do not share data reliably.',
        description:
          'Staff recheck availability manually, double bookings can occur, and reports may not align.',
      },
      {
        title: 'Manual work reduces operating margin.',
        description:
          'A small team can spend hours on bookings, supplier confirmations, and re-entering data instead of serving more clients.',
      },
    ],
    servicesDescription:
      'Beyond travel software — the web, mobile, data, AI, cloud, and commerce services that help Cleveland travel companies build connected digital experiences.',
    differentiators: [
      {
        title: 'Travel Tech Engineers',
        description:
          'Teams that already understand GDS data, OTA APIs, PNR handling, and booking workflows, so discovery begins with industry context rather than from scratch.',
      },
      {
        title: 'Integration-Ready',
        description:
          'GDS, NDC, OTA APIs, channel managers, and payment gateways are designed in from the start.',
      },
      {
        title: 'Scoped Around Payback',
        description:
          'Discovery ranks workflows by the staff time they consume, so development begins where the platform can deliver operational value first.',
      },
      {
        title: 'Built for Your Business Model',
        description:
          'Your products, your pricing, your workflows; the platform adapts to how you sell travel.',
      },
    ],
    faq: [
      {
        question: 'What does a travel software development company do, and how is it different from a white-label booking engine?',
        answer:
          'A travel software development company builds the platform around how you sell and operate: your inventory, pricing, integrations, and back-office processes. A white-label booking engine provides a standardized platform that you configure around your business, sometimes alongside additional subscriptions. Our team provides custom software development for travel and brings experience in GDS, NDC, PNR handling, and booking workflows. When an off-the-shelf solution meets the requirements, we will recommend keeping it.',
      },
      {
        question: 'What kind of travel software can you build?',
        answer:
          'Booking and reservation systems, itinerary and trip management, agency and operator back-office, travel mobile apps, GDS and OTA integrations, and analytics. Most projects combine several functions in one connected platform.',
      },
      {
        question: 'Can you integrate with GDS, OTA APIs, and channel managers?',
        answer:
          'Yes. We build integrations with Amadeus- and Sabre-class GDS platforms, NDC, OTA APIs, and channel managers. Access to a GDS and the contract terms governing those APIs remain your responsibility as the operator; we handle the integration work and design it into the platform from the start.',
      },
      {
        question: 'How do you handle payments and PCI DSS?',
        answer:
          'We build on PCI-aware architecture using payment-gateway tokenization, minimal handling of card data, encryption, and audit logging. Certification and final PCI compliance remain your responsibility and that of your payment providers. We design the software to support those requirements.',
      },
      {
        question: 'How do we know a custom travel platform will pay off?',
        answer:
          'We evaluate the business case using operational data rather than assumptions. Scoping begins with the time your staff spends on bookings, supplier confirmations, and re-entering data, along with the subscriptions you already pay for. We then rank workflows by their operational cost and prioritize the areas with the clearest potential value.',
      },
      {
        question: 'How long does a travel platform take to build?',
        answer:
          'A first working release is usually delivered within 3 to 6 months, depending on scope and the depth of GDS and OTA integration. We sequence development so the first release reduces real manual work rather than delaying value until the full platform is complete. You receive a milestone plan after scoping.',
      },
      {
        question: 'Can you take over or rebuild an existing travel product?',
        answer:
          'Yes. We take over codebases, rebuild legacy travel products, and migrate away from white-label engines in stages, keeping the existing system operational until the new one is validated so bookings never stop. The migration plan includes data preservation and documented cutover and fallback procedures.',
      },
      {
        question: 'How do we start?',
        answer:
          'With a free scoping call. Our travel software development services in Cleveland begin with the manual work the platform should eliminate for your team: we map your product mix, current tools, integrations, and workflows, then send an estimate with a milestone plan.',
      },
    ],
    finalTitle: 'Build Travel Software That Delivers Operational Value in Cleveland',
    finalDescription:
      'Tell us what you want to build and what it should replace: a booking platform, integrations, back-office, or a full product. We will scope it around the areas with the clearest operational value.',
  }),
  dallas: buildCityPage({
    citySlug: 'dallas',
    cityName: 'Dallas',
    heading: 'Travel Software Development Company in Dallas',
    description:
      'Dallas travel companies often expand beyond a single market or brand, while many white-label booking engines are designed around a fixed operating model. Syntecho builds custom platforms for expansion: one system for your brands, markets, and service lines that supports the business as you continue to expand instead of requiring a separate engine for every storefront.',
    bullets: [
      'Booking and reservation systems built around your inventory and pricing rules',
      'GDS, OTA, and channel integrations (Amadeus/Sabre-class, NDC) designed in from day one',
      'Built to expand: new markets, brands, and service lines on one platform and codebase',
    ],
    trustStats: [
      ...commonTrustStats,
      {
        value: 'Multi-Brand Ready — Shared Core · Brand-Specific Storefronts · PCI-Aware',
        valueClassName: 'text-base md:text-lg',
      },
    ],
    trustLine:
      'Expansion is common here: another market this year, another brand next. We build the travel platform that supports that growth.',
    painDescription:
      'Most travel businesses start with a white-label engine configured for one brand in one market. It works until the second brand, the next market, an acquisition, or a new service line. Here is where that ceiling begins to cost you.',
    painItems: [
      {
        title: 'Standard setups may require a separate system for each brand.',
        description:
          'Each storefront can run on a separate engine with separate inventory, limiting shared operations and consistent reporting across brands.',
      },
      {
        title: 'Back-office operations remain in spreadsheets.',
        description:
          'Supplier confirmations, settlements, and commissions are reconciled manually because the booking tool may not support the processes that follow the booking.',
      },
      {
        title: 'Inventory, bookings, payments, and CRM do not share data reliably.',
        description:
          'Staff recheck availability manually, double bookings can occur, and reports may not align across brands.',
      },
      {
        title: 'New service lines may not fit a standardized template.',
        description:
          'Adding corporate, leisure, or group travel under one operation can require additional tools that the original engine was not designed to support.',
      },
    ],
    servicesDescription:
      'Beyond travel software — the web, mobile, data, AI, cloud, and commerce services that help Dallas travel companies build connected digital experiences.',
    differentiators: [
      {
        title: 'Travel Tech Engineers',
        description:
          'Teams that already understand GDS data, OTA APIs, PNR handling, and booking workflows, so discovery begins with industry context rather than from scratch.',
      },
      {
        title: 'Integration-Ready',
        description:
          'GDS, NDC, OTA APIs, channel managers, and payment gateways are designed in from the start.',
      },
      {
        title: 'Built for Expansion',
        description:
          'Brands, markets, and service lines are modeled in the architecture so the next launch is configuration, not a rebuild.',
      },
      {
        title: 'Built for Your Business Model',
        description:
          'Your products, your pricing, your workflows; the platform adapts to how you sell travel.',
      },
    ],
    faq: [
      {
        question: 'What does a travel software development company do, and how is it different from a white-label booking engine?',
        answer:
          'A travel software development company builds the platform around how you sell and operate: your brands, inventory, pricing, and integrations. A white-label booking engine provides a standardized platform that you configure around your business, and supporting several brands may require separate instances. Our team provides custom software development for travel and brings experience in GDS, NDC, PNR handling, and booking workflows. When an off-the-shelf solution meets the requirements, we will recommend keeping it.',
      },
      {
        question: 'What kind of travel software can you build?',
        answer:
          'Booking and reservation systems, itinerary and trip management, agency and operator back-office, travel mobile apps, GDS and OTA integrations, and analytics. Most projects combine several modules into one platform.',
      },
      {
        question: 'Can you integrate with GDS, OTA APIs, and channel managers?',
        answer:
          'Yes. We build integrations with Amadeus- and Sabre-class GDS platforms, NDC, OTA APIs, and channel managers. Access to a GDS and the contract terms governing those APIs remain your responsibility as the operator; we handle the integration work and design it into the platform from the start.',
      },
      {
        question: 'How do you handle payments and PCI DSS?',
        answer:
          'We build on PCI-aware architecture using payment-gateway tokenization, minimal handling of card data, encryption, and audit logging. Certification and final PCI compliance remain your responsibility and that of your payment providers. We design the software to support those requirements.',
      },
      {
        question: 'Can the platform support multiple brands, markets, and service lines?',
        answer:
          'Yes. A shared core manages inventory, bookings, and reporting, while each brand can have its own storefront, pricing, and rules. New markets and service lines are configured on that core rather than requiring a separate system for each.',
      },
      {
        question: 'How long does a travel platform take to build?',
        answer:
          'A first working release is usually delivered within 3 to 6 months, depending on scope and the depth of GDS and OTA integration. Multi-brand support is an architecture decision, so it goes into the data model in the first phase even if you launch one brand first; adding a brand later is then configuration, not surgery. You receive a milestone plan after scoping.',
      },
      {
        question: 'Can you take over or rebuild an existing travel product?',
        answer:
          'Yes. We take over codebases, rebuild legacy travel products, and migrate away from white-label engines in stages, keeping the existing system operational until the new one is validated so bookings never stop. The migration plan includes data preservation and documented cutover and fallback procedures.',
      },
      {
        question: 'How do we start?',
        answer:
          'With a free scoping call. Our travel software development services in Dallas begin with your expansion plans: we map your brands, product mix, integrations, and workflows, then send an estimate with a milestone plan.',
      },
    ],
    finalTitle: 'Build a Travel Platform for Your Next Market, Starting in Dallas',
    finalDescription:
      'Tell us what you want to build and where you plan to expand: a booking platform, integrations, back-office, or a full product. We will scope it to support your next market and brand, not just the current one.',
  }),
} satisfies Record<string, TravelSoftwareDevelopmentPageConfig>
