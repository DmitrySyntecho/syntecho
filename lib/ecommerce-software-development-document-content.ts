import {
  Bot,
  Cloud,
  Database,
  Layers3,
  Smartphone,
  Store,
} from 'lucide-react'
import type { EcommerceSoftwareDevelopmentPageConfig } from '@/components/ecommerce-software-development/ecommerce-software-development-page'

const commonTechStack = {
  title: 'Technologies and Platforms We Use',
  tabs: [
    { label: 'Frontend / Headless', items: ['Next.js', 'React', 'Hydrogen', 'TypeScript'] },
    { label: 'Platforms', items: ['Shopify', 'Magento', 'commercetools', 'Medusa'] },
    { label: 'Backend', items: ['Node.js', 'Python', 'GraphQL', 'REST APIs'] },
    { label: 'Payments', items: ['Stripe', 'PayPal', 'Adyen', 'PCI-aware checkout'] },
    { label: 'Integrations', items: ['ERP', 'OMS', 'CRM', 'PIM', 'tax APIs', 'shipping APIs'] },
    { label: 'Cloud / Performance', items: ['AWS', 'Azure', 'GCP', 'CDN', 'caching', 'load-ready infrastructure'] },
  ],
}

function cityServices(citySlug: string) {
  return [
    { title: 'Web Development', description: 'Custom storefronts, customer portals, and commerce platforms built for conversion.', href: `/web-development/${citySlug}`, icon: Store },
    { title: 'Mobile App Development', description: 'Shopping apps, loyalty experiences, and mobile commerce products.', href: `/mobile-app-development/${citySlug}`, icon: Smartphone },
    { title: 'SaaS & Product Engineering', description: 'Multi-tenant commerce products, marketplaces, and scalable product platforms.', href: `/saas-development/${citySlug}`, icon: Layers3 },
    { title: 'AI Software Development', description: 'Personalization, recommendations, search, and automation for ecommerce workflows.', href: `/ai-software-development/${citySlug}`, icon: Bot },
    { title: 'Data Analytics', description: 'Sales, customer, inventory, and marketing reporting for better commerce decisions.', href: `/data-analytics/${citySlug}`, icon: Database },
    { title: 'Cloud Migration', description: 'Scalable cloud infrastructure for high-traffic storefronts and commerce systems.', href: `/cloud-migration/${citySlug}`, icon: Cloud },
  ]
}

function buildCityPage(config: {
  citySlug: string
  cityName: string
  description: string
  bullets: string[]
  trustStats: { value: string; valueClassName: string }[]
  trustLine: string
  painDescription: string
  painItems: EcommerceSoftwareDevelopmentPageConfig['painPoints']['items']
  painFooter: string
  differentiators: EcommerceSoftwareDevelopmentPageConfig['differentiators']['items']
  process: EcommerceSoftwareDevelopmentPageConfig['process']['steps']
  faq: EcommerceSoftwareDevelopmentPageConfig['faq']['items']
  finalTitle: string
  finalDescription: string
}) {
  return {
    hero: {
      breadcrumbLabel: `Ecommerce Development · ${config.cityName}`,
      badge: `Ecommerce Development · ${config.cityName}`,
      heading: `Ecommerce Software Development Company for Retail & Online Growth in ${config.cityName}`,
      description: config.description,
      bullets: config.bullets,
      ctaLabel: 'Talk to Us About Your Store',
      ctaMicrocopy: 'Ecommerce engineers · Custom & headless · Free scoping consultation',
      trustStats: config.trustStats,
    },
    trustLine: config.trustLine,
    painPoints: {
      title: "When Off-the-Shelf Ecommerce Isn't Enough",
      description: config.painDescription,
      items: config.painItems,
      footer: config.painFooter,
    },
    services: {
      title: `Our Ecommerce Technology Services in ${config.cityName}`,
      description: `Beyond ecommerce development — the web, mobile, product, data, and cloud services that help ${config.cityName} commerce businesses grow.`,
      items: cityServices(config.citySlug),
    },
    differentiators: {
      items: config.differentiators,
    },
    process: {
      title: 'How We Work',
      steps: config.process,
    },
    techStack: commonTechStack,
    caseStudy: {
      title: `Review Ecommerce Platform and Commerce Delivery Work for ${config.cityName}`,
      description:
        'See how Syntecho supports ecommerce teams with custom storefronts, integrations, and headless architectures built for scale.',
      href: '/work',
      ctaLabel: 'View Case Studies',
    },
    faq: {
      title: `Questions About Ecommerce Development in ${config.cityName}`,
      items: config.faq,
    },
    finalCta: {
      title: config.finalTitle,
      description: config.finalDescription,
      ctaLabel: 'Talk to Us About Your Store',
    },
  } satisfies EcommerceSoftwareDevelopmentPageConfig
}

export const ecommerceCityPages = {
  chicago: buildCityPage({
    citySlug: 'chicago',
    cityName: 'Chicago',
    description:
      'As Chicago companies expand B2B and wholesale operations, off-the-shelf platforms can create limits around customer-specific pricing, quote workflows, multi-warehouse inventory, and ERP integrations. Syntecho provides ecommerce development in Chicago, building custom and headless software around how companies sell and how order volume grows.',
    bullets: [
      'Custom and headless storefronts, checkout, and catalog',
      'Integrated with your ERP, OMS, CRM, and payments',
      'Fast, scalable, and built for conversion',
    ],
    trustStats: [
      { value: '50+ — Ecommerce Builds Delivered', valueClassName: 'text-xl md:text-2xl' },
      { value: 'Custom & Headless — No Platform Limits', valueClassName: 'text-base md:text-lg' },
      { value: 'Integrations — ERP / OMS / CRM / Payments', valueClassName: 'text-base md:text-lg' },
      { value: 'Built to Scale — Fast Checkout', valueClassName: 'text-base md:text-lg' },
    ],
    trustLine:
      'An ecommerce build only pays off if it converts and scales. So we build for performance first, and a checkout that works under load.',
    painDescription:
      'Standard platforms may be sufficient until your catalog, checkout, pricing rules, or integrations outgrow them. Chicago sellers commonly encounter constraints in four areas:',
    painItems: [
      { title: 'Platform limits.', description: 'Shopify or Magento may not support your pricing tiers, quote workflows, or catalog logic.' },
      { title: 'Slow or cumbersome checkout.', description: 'Additional steps and slow load times can create friction in both B2C purchases and B2B reorders.' },
      { title: 'Disconnected systems.', description: 'The store, ERP, OMS, and CRM may maintain inconsistent data, leading to inventory discrepancies across warehouses and duplicate order entry.' },
      { title: 'Volume limitations.', description: 'Seasonal demand, larger catalogs, or higher order volume can expose performance and reliability limits.' },
    ],
    painFooter:
      'Custom or headless ecommerce addresses these constraints with a system built around your catalog and pricing, integrated with your back office, and engineered to maintain performance as volume grows.',
    differentiators: [
      { title: 'Ecommerce Engineers', description: 'Engineers experienced in storefronts, checkout flows, catalogs, B2B pricing, and commerce integrations.' },
      { title: 'Performance & Conversion', description: 'Fast pages and checkout flows designed to reduce friction and support completed orders.' },
      { title: 'Integrated by Default', description: 'ERP, OMS, CRM, and payment integrations are included in the implementation scope rather than deferred automatically to a later phase.' },
      { title: 'Custom or Headless', description: 'Architecture designed to support catalog expansion and higher order volume without being constrained by a standard template.' },
    ],
    process: [
      { number: '01', title: 'Discovery & Commerce Scope', description: 'We map your catalog, pricing rules, checkout flows, and integration points. Deliverable: a scope document with ecommerce requirements.' },
      { number: '02', title: 'UX & Architecture', description: 'We design the storefront experience and select the appropriate custom or headless architecture. Deliverable: designs and technical architecture.' },
      { number: '03', title: 'Build in Sprints', description: 'We build the store and its features in short review cycles. Deliverable: working functionality at the end of each sprint.' },
      { number: '04', title: 'Integrate & Optimize', description: 'ERP, OMS, CRM, and payment integrations are implemented, and performance is tuned. Deliverable: a connected, optimized store.' },
      { number: '05', title: 'Test, Launch & Support', description: 'QA, launch, and ongoing support. Deliverable: a live store with monitoring and an agreed SLA.' },
    ],
    faq: [
      { question: "What's the difference between custom or headless ecommerce, Shopify or Magento, and web development?", answer: 'Custom and headless development is intended for stores that require complex catalogs, custom checkout or pricing logic, extensive integrations, or greater control over scalability. Shopify and Magento are established ecommerce platforms, and we also build on them when they fit the requirements. Web development focuses on websites and digital experiences, while ecommerce development covers catalog, checkout, orders, payments, and the systems that support transactions.' },
      { question: 'When does custom or headless development make sense for a Chicago company?', answer: 'It is appropriate when the platform becomes a constraint, such as when it cannot support pricing tiers, quote workflows, catalog logic, integrations, or expected order volumes. When those constraints are not present, an off-the-shelf platform may remain the appropriate option.' },
      { question: 'What exactly do you build?', answer: 'We build storefronts, checkout and payment flows, catalog and PIM systems, marketplace platforms, and B2B portals with wholesale pricing. Engagements can cover a complete build or specific components of an existing store.' },
      { question: 'What can you integrate the store with?', answer: 'We integrate ERP, OMS, CRM, PIM, payment providers, and shipping and tax APIs. For manufacturers, distributors, and multi-channel commerce teams, these integrations are often central to reducing manual order and inventory workflows.' },
      { question: 'Is the checkout secure?', answer: 'We build PCI-aware checkout flows using providers such as Stripe, PayPal, and Adyen and follow payment security practices throughout development. Compliance depends on the complete implementation and operating environment, so requirements are defined as part of the project scope.' },
      { question: 'Can you replatform an existing store or take it headless?', answer: 'Yes. We handle migrations that include catalog, customer data, and order history, with URL mapping designed to preserve existing SEO signals during the transition.' },
      { question: 'Will it scale for traffic?', answer: 'Yes. CDN, caching, and load-ready architecture are included in every build. Capacity requirements and expected traffic patterns are defined during discovery and validated through testing.' },
      { question: 'How do we start?', answer: 'Start with a free scoping consultation. We map your catalog, checkout, pricing rules, and integrations, translate them into ecommerce requirements, and provide an estimate before you commit.' },
    ],
    finalTitle: 'Build an Ecommerce Store That Fits Your Chicago Business.',
    finalDescription:
      "Tell us where off-the-shelf software falls short. We'll scope your catalog, pricing, checkout, and integrations, then build a custom or headless store designed for performance, scalability, and ownership.",
  }),
  cleveland: buildCityPage({
    citySlug: 'cleveland',
    cityName: 'Cleveland',
    description:
      'A custom ecommerce build only makes sense if it can pay for itself. When off-the-shelf platforms cannot support your B2B pricing, wholesale workflows, or ERP integrations, Syntecho provides ecommerce development in Cleveland, building custom and headless systems around the catalog, checkout, and back-office processes your business relies on.',
    bullets: [
      'Custom and headless storefronts, checkout, and catalog',
      'Integrated with your ERP, OMS, CRM, and payments',
      'Fast, scalable, and built for conversion',
    ],
    trustStats: [
      { value: '50+ — Ecommerce Builds Delivered', valueClassName: 'text-xl md:text-2xl' },
      { value: 'Custom & Headless — No Platform Limits', valueClassName: 'text-base md:text-lg' },
      { value: 'Integrations — ERP / OMS / CRM / Payments', valueClassName: 'text-base md:text-lg' },
      { value: 'Built to Scale — Fast Checkout', valueClassName: 'text-base md:text-lg' },
    ],
    trustLine:
      'An ecommerce build only pays off if it converts and scales. So we build for performance first, and a checkout that turns visits into orders.',
    painDescription:
      'Standard platforms may be sufficient until your catalog, checkout, pricing rules, or integrations outgrow them. At that point, every workaround carries a cost in lost orders, staff time, or recurring app fees.',
    painItems: [
      { title: 'Platform limits.', description: 'Shopify or Magento may not support the catalog structure, checkout logic, or B2B pricing your business requires.' },
      { title: 'Slow or cumbersome checkout.', description: 'Additional steps and slow load times can create friction and reduce completed orders.' },
      { title: 'Disconnected systems.', description: 'The store may not exchange data reliably with your ERP, OMS, or CRM, leading to duplicate order entry, inventory discrepancies, and manual spreadsheet work.' },
      { title: 'Growth limitations.', description: 'Sales peaks, catalog expansion, or higher order volume can expose performance and reliability constraints.' },
    ],
    painFooter:
      'Custom or headless ecommerce addresses these constraints with a system built around your catalog, connected to your back office, and engineered to maintain performance as the business grows. The goal is to replace recurring workarounds with an investment that can pay off over time.',
    differentiators: [
      { title: 'Ecommerce Engineers', description: 'Engineers experienced in storefronts, checkout flows, catalogs, B2B pricing, and commerce integrations.' },
      { title: 'Performance & Conversion', description: 'Fast pages and checkout flows designed to reduce friction and support completed orders.' },
      { title: 'Integrated by Default', description: 'ERP, OMS, CRM, and payment integrations are included in the implementation scope rather than deferred automatically to a later phase.' },
      { title: 'Custom or Headless', description: 'Architecture designed to support catalog expansion and traffic growth without forcing another replatform as requirements evolve.' },
    ],
    process: [
      { number: '01', title: 'Discovery & Commerce Scope', description: 'We map your catalog, pricing rules, checkout flows, and integration points. Deliverable: a scope document with ecommerce requirements.' },
      { number: '02', title: 'UX & Architecture', description: 'We design the storefront experience and select the appropriate custom or headless architecture. Deliverable: designs and technical architecture.' },
      { number: '03', title: 'Build in Sprints', description: 'We build the store and its features in short review cycles. Deliverable: working functionality at the end of each sprint.' },
      { number: '04', title: 'Integrate & Optimize', description: 'ERP, OMS, CRM, and payment integrations are implemented, and performance is tuned. Deliverable: a connected, optimized store.' },
      { number: '05', title: 'Test, Launch & Support', description: 'QA, launch, and ongoing support. Deliverable: a live store with monitoring and an agreed SLA.' },
    ],
    faq: [
      { question: "What's the difference between custom or headless ecommerce, Shopify or Magento, and web development?", answer: 'Custom and headless development is intended for stores that require complex catalogs, custom checkout or pricing logic, extensive integrations, or greater control over scalability. Shopify and Magento are established ecommerce platforms, and we also build on them when they fit the requirements. Web development focuses on websites and digital experiences, while ecommerce development covers catalog, checkout, orders, payments, and the systems that support transactions.' },
      { question: 'When does custom or headless development make sense for a Cleveland company?', answer: 'It makes sense when the economics justify it. Typical triggers include B2B pricing the platform cannot model, checkout constraints that reduce completed orders, recurring app costs, staff time spent on manual workarounds, or ERP integrations that fail repeatedly. When an off-the-shelf platform still fits the requirements, it may remain the appropriate option.' },
      { question: 'What exactly do you build?', answer: 'We build storefronts, checkout and payment flows, catalog and PIM systems, marketplace platforms, and B2B portals with wholesale pricing. Engagements can cover a complete build or specific components of an existing store.' },
      { question: 'What can you integrate the store with?', answer: 'We integrate ERP, OMS, CRM, PIM, payment providers, and shipping and tax APIs. For Cleveland manufacturers and distributors, ERP integration is often central to reducing manual order, inventory, and fulfillment workflows.' },
      { question: 'Is the checkout secure?', answer: 'We build PCI-aware checkout flows using providers such as Stripe, PayPal, and Adyen and follow payment security practices throughout development. Compliance depends on the complete implementation and operating environment, so requirements are defined as part of the project scope.' },
      { question: 'Can you replatform an existing store or take it headless?', answer: 'Yes. We handle migrations that include catalog, customer data, and order history, with URL mapping designed to preserve existing SEO signals during the transition.' },
      { question: 'Will it scale for traffic?', answer: 'Yes. CDN, caching, and load-ready architecture are part of every build. Capacity requirements and expected traffic patterns are defined during discovery and validated through testing.' },
      { question: 'How do we start?', answer: 'Start with a free scoping consultation. We map your catalog, checkout, pricing rules, and integrations, translate them into ecommerce requirements, and provide a clear scope and estimate so you can evaluate the potential payback before committing. For teams evaluating ecommerce development in Cleveland, the consultation clarifies what a custom build would require.' },
    ],
    finalTitle: 'Build an Ecommerce Store That Fits Your Cleveland Business.',
    finalDescription:
      "Tell us where off-the-shelf software falls short. We'll scope your catalog, pricing, checkout, and integrations, then build a custom or headless store designed for performance, scalability, and ownership.",
  }),
  dallas: buildCityPage({
    citySlug: 'dallas',
    cityName: 'Dallas',
    description:
      'As Dallas companies grow, off-the-shelf platforms can become a constraint around traffic capacity, catalog structure, checkout logic, and integrations. Syntecho provides ecommerce development in Dallas, building custom and headless systems that fit the store today and are designed to support higher traffic, larger catalogs, and more complex operations over time.',
    bullets: [
      'Custom and headless storefronts, checkout, and catalog',
      'Integrated with your ERP, OMS, CRM, and payments',
      'Fast, scalable, and built for conversion',
    ],
    trustStats: [
      { value: '50+ — Ecommerce Builds Delivered', valueClassName: 'text-xl md:text-2xl' },
      { value: 'Custom & Headless — No Platform Limits', valueClassName: 'text-base md:text-lg' },
      { value: 'Integrations — ERP / OMS / CRM / Payments', valueClassName: 'text-base md:text-lg' },
      { value: 'Built to Scale — Fast Checkout', valueClassName: 'text-base md:text-lg' },
    ],
    trustLine:
      'An ecommerce build only pays off if it converts and scales. So we build for performance first, and a checkout that holds up when traffic doubles.',
    painDescription:
      'Standard platforms may be sufficient until your catalog, checkout, integrations, or traffic requirements outgrow them. As a store expands, workarounds can begin to affect completed orders, staff time, and operating efficiency.',
    painItems: [
      { title: 'Platform limits.', description: 'Shopify or Magento may not support the catalog structure, checkout logic, or custom workflows your store now requires.' },
      { title: 'Slow or cumbersome checkout.', description: 'Additional steps and slow load times can create friction, and that effect grows as traffic increases.' },
      { title: 'Disconnected systems.', description: 'The store may not exchange data reliably with your ERP, OMS, or CRM, turning growth into more manual work instead of more efficient operations.' },
      { title: 'Traffic and catalog limitations.', description: 'Sales peaks, catalog expansion, or higher order volume can expose performance and reliability constraints.' },
    ],
    painFooter:
      'Custom or headless ecommerce addresses these constraints with a system built around your catalog, connected to your back office, and engineered with room to support future growth.',
    differentiators: [
      { title: 'Ecommerce Engineers', description: 'Engineers experienced in storefronts, checkout flows, catalogs, B2B pricing, and commerce integrations.' },
      { title: 'Performance & Conversion', description: 'Fast pages and checkout flows designed to reduce friction and support completed orders.' },
      { title: 'Integrated by Default', description: 'ERP, OMS, CRM, and payment integrations are included in the implementation scope rather than deferred automatically to a later phase.' },
      { title: 'Custom or Headless', description: 'Architecture designed to support traffic growth and catalog expansion without allowing the platform to become the next constraint.' },
    ],
    process: [
      { number: '01', title: 'Discovery & Commerce Scope', description: 'We map your catalog, checkout flows, growth requirements, and integration points. Deliverable: a scope document with ecommerce requirements.' },
      { number: '02', title: 'UX & Architecture', description: 'We design the storefront experience and select the appropriate custom or headless architecture. Deliverable: designs and technical architecture.' },
      { number: '03', title: 'Build in Sprints', description: 'We build the store and its features in short review cycles. Deliverable: working functionality at the end of each sprint.' },
      { number: '04', title: 'Integrate & Optimize', description: 'ERP, OMS, CRM, and payment integrations are implemented, and performance is tuned. Deliverable: a connected, optimized store.' },
      { number: '05', title: 'Test, Launch & Support', description: 'QA, launch, and ongoing support. Deliverable: a live store with monitoring and an agreed SLA.' },
    ],
    faq: [
      { question: "What's the difference between custom or headless ecommerce, Shopify or Magento, and web development?", answer: 'Custom and headless development is intended for stores that require complex catalogs, custom checkout logic, extensive integrations, or greater control over scalability. Shopify and Magento are established ecommerce platforms, and we also build on them when they fit the requirements. Web development focuses on websites and digital experiences, while ecommerce development covers catalog, checkout, orders, payments, and the systems that support transactions.' },
      { question: 'When does custom or headless development make sense for a Dallas company?', answer: 'It makes sense when growth is outpacing the platform. Typical triggers include a catalog the platform can no longer model, checkout limitations that affect completed orders as traffic grows, integrations that fail repeatedly, or traffic spikes the current setup cannot support. When an off-the-shelf platform still fits the requirements, it may remain the appropriate option.' },
      { question: 'What exactly do you build?', answer: 'We build storefronts, checkout and payment flows, catalog and PIM systems, marketplace platforms, and B2B portals with wholesale pricing. Engagements can cover a complete build or specific components of an existing store.' },
      { question: 'What can you integrate the store with?', answer: 'We integrate ERP, OMS, CRM, PIM, payment providers, and shipping and tax APIs. For Dallas retailers and B2B sellers, connecting the store to fulfillment and back-office systems is often central to preventing growth from creating more manual work.' },
      { question: 'Is the checkout secure?', answer: 'We build PCI-aware checkout flows using providers such as Stripe, PayPal, and Adyen and follow payment security practices throughout development. Compliance depends on the complete implementation and operating environment, so requirements are defined as part of the project scope.' },
      { question: 'Can you replatform an existing store or take it headless?', answer: 'Yes. We handle migrations that include catalog, customer data, and order history, with URL mapping designed to preserve existing SEO signals during the transition.' },
      { question: 'Will it scale for traffic?', answer: 'Yes. CDN, caching, and load-ready architecture are part of every build. Capacity requirements and expected traffic patterns are defined during discovery and validated through testing.' },
      { question: 'How do we start?', answer: "Start with a free scoping consultation. We map your catalog, checkout, growth requirements, and integrations, translate them into ecommerce requirements, and provide an estimate. For teams comparing an ecommerce development company in Dallas, USA, the consultation helps determine whether a custom build is the right fit for the store's next stage of growth." },
    ],
    finalTitle: 'Build an Ecommerce Store That Fits Your Dallas Business.',
    finalDescription:
      "Tell us where off-the-shelf software falls short. We'll scope your catalog, checkout, growth requirements, and integrations, then build a custom or headless store designed for performance, scalability, and ownership.",
  }),
  houston: buildCityPage({
    citySlug: 'houston',
    cityName: 'Houston',
    description:
      'As Houston companies expand B2B, distribution, and complex catalog operations, off-the-shelf platforms can create limits around pricing tiers, wholesale workflows, checkout logic, and ERP integrations. Syntecho provides ecommerce development in Houston, building custom and headless software around the catalog, back-office systems, and transaction flows the business requires.',
    bullets: [
      'Custom and headless storefronts, checkout, and catalog',
      'Integrated with your ERP, OMS, CRM, and payment stack',
      'Fast pages and a checkout built for conversion',
    ],
    trustStats: [
      { value: '50+ — Ecommerce Builds Delivered', valueClassName: 'text-xl md:text-2xl' },
      { value: 'Custom & Headless — No Platform Limits', valueClassName: 'text-base md:text-lg' },
      { value: 'Integrations — ERP / OMS / CRM / Payments', valueClassName: 'text-base md:text-lg' },
      { value: 'Built to Scale — Fast Checkout', valueClassName: 'text-base md:text-lg' },
    ],
    trustLine:
      'An ecommerce build only pays off if it converts and scales. So we build for performance first, and a checkout that works every time.',
    painDescription:
      'Standard platforms may be sufficient until your catalog, checkout, pricing rules, or integrations outgrow them. Houston companies commonly encounter constraints in four areas:',
    painItems: [
      { title: 'Platform limits.', description: 'Shopify or Magento may not support the catalog structure, checkout logic, or pricing rules your business requires.' },
      { title: 'Slow or cumbersome checkout.', description: 'Additional steps and slow load times can create friction and reduce completed orders.' },
      { title: 'Disconnected systems.', description: 'The store may not exchange data reliably with your ERP, OMS, or CRM, leading to duplicate order entry, inventory discrepancies, and inconsistent reporting.' },
      { title: 'Traffic and volume limitations.', description: 'Sales peaks, larger catalogs, or increased order volume can expose performance and reliability constraints.' },
    ],
    painFooter:
      'Custom or headless ecommerce addresses these constraints with a system built around your catalog, integrated with your back office, and engineered to maintain performance as volume grows.',
    differentiators: [
      { title: 'Ecommerce Engineers', description: 'Engineers experienced in storefronts, checkout flows, catalogs, B2B pricing, and commerce integrations.' },
      { title: 'Performance & Conversion', description: 'Fast pages and checkout flows designed to reduce friction and support completed orders.' },
      { title: 'Integrated by Default', description: 'ERP, OMS, CRM, and payment integrations are included in the implementation scope rather than deferred automatically to a later phase.' },
      { title: 'Custom or Headless', description: 'Architecture designed to support catalog expansion and traffic growth without being constrained by a standard template.' },
    ],
    process: [
      { number: '01', title: 'Discovery & Commerce Scope', description: 'We map your catalog, pricing rules, checkout flows, and integration points. Deliverable: a scope document with ecommerce requirements.' },
      { number: '02', title: 'UX & Architecture', description: 'We design the storefront experience and select the appropriate custom or headless architecture. Deliverable: designs and technical architecture.' },
      { number: '03', title: 'Build in Sprints', description: 'We build the store and its features in short review cycles. Deliverable: working functionality at the end of each sprint.' },
      { number: '04', title: 'Integrate & Optimize', description: 'ERP, OMS, CRM, and payment integrations are implemented, and performance is tuned. Deliverable: a connected, optimized store.' },
      { number: '05', title: 'Test, Launch & Support', description: 'QA, launch, and ongoing support. Deliverable: a live store with monitoring and an agreed SLA.' },
    ],
    faq: [
      { question: "What's the difference between custom or headless ecommerce, Shopify or Magento, and web development?", answer: 'Custom and headless development is intended for stores that require complex catalogs, custom checkout or pricing logic, extensive integrations, or greater control over scalability. Shopify and Magento are established ecommerce platforms, and we also build on them when they fit the requirements. Web development focuses on websites and digital experiences, while ecommerce development covers catalog, checkout, orders, payments, and the systems that support transactions.' },
      { question: 'When does custom or headless development make sense for a Houston business?', answer: 'It is appropriate when the platform becomes a constraint, such as when it cannot support your catalog structure, pricing model, checkout logic, integrations, or expected traffic and order volumes. When those constraints are not present, an off-the-shelf platform may remain the appropriate option.' },
      { question: 'What exactly do you build?', answer: 'We build storefronts, checkout and payment flows, catalog and PIM systems, marketplace platforms, and B2B portals with wholesale pricing. Engagements can cover a complete build or specific components of an existing store.' },
      { question: 'What can you integrate the store with?', answer: 'We integrate ERP, OMS, CRM, PIM, payment providers, and shipping and tax APIs. For Houston distributors and industrial suppliers, ERP integration is often central to reducing manual order, inventory, and fulfillment workflows.' },
      { question: 'Is the checkout secure?', answer: 'We build PCI-aware checkout flows using providers such as Stripe, PayPal, and Adyen and follow payment security practices throughout development. Compliance depends on the complete implementation and operating environment, so requirements are defined as part of the project scope.' },
      { question: 'Can you replatform an existing store or take it headless?', answer: 'Yes. We handle migrations that include catalog, customer data, and order history, with URL mapping designed to preserve existing SEO signals during the transition.' },
      { question: 'Will it scale when traffic spikes?', answer: 'Yes. CDN, caching, and load-ready architecture are part of every build. Capacity requirements and expected traffic patterns are defined during discovery and validated through testing.' },
      { question: 'How do we start?', answer: 'Start with a free scoping consultation. We map your catalog, checkout, pricing rules, and integrations, translate them into ecommerce requirements, and provide an estimate. For teams comparing an ecommerce development company in Houston, USA, the consultation helps determine whether a custom build is the right fit.' },
    ],
    finalTitle: 'Build an Ecommerce Store That Fits Your Houston Business.',
    finalDescription:
      "Tell us where off-the-shelf software falls short. We'll scope your catalog, pricing, checkout, and integrations, then build a custom or headless store designed for performance, scalability, and ownership.",
  }),
  'new-york': buildCityPage({
    citySlug: 'new-york',
    cityName: 'New York',
    description:
      'As a store grows, off-the-shelf platforms can create limits around catalog structure, checkout customization, and integrations. Syntecho provides ecommerce development in New York, building custom and headless software for brands that need a storefront aligned with their catalog, checkout, back-office systems, and growth plans.',
    bullets: [
      'Custom and headless storefronts, checkout, and catalog',
      'Integrated with your ERP, OMS, CRM, and payments',
      'Fast, scalable, and built for conversion',
    ],
    trustStats: [
      { value: '50+ — Ecommerce Builds Delivered', valueClassName: 'text-xl md:text-2xl' },
      { value: 'Custom & Headless — No Platform Limits', valueClassName: 'text-base md:text-lg' },
      { value: 'Integrations — ERP / OMS / CRM / Payments', valueClassName: 'text-base md:text-lg' },
      { value: 'Built to Scale — Fast Checkout', valueClassName: 'text-base md:text-lg' },
    ],
    trustLine:
      'An ecommerce build only pays off if it converts and scales. So we build for performance first, and a checkout that closes the sale.',
    painDescription:
      'Standard platforms may be sufficient until your catalog, checkout, or integrations outgrow them. New York brands commonly encounter constraints in four areas:',
    painItems: [
      { title: 'Platform limits.', description: 'Shopify or Magento may not support the brand experience, catalog structure, or checkout logic your store needs.' },
      { title: 'Slow or cumbersome checkout.', description: 'Additional fields and slow load times can create friction in the checkout process.' },
      { title: 'Disconnected systems.', description: 'The store does not exchange data reliably with your ERP, OMS, or CRM. This can create inventory discrepancies, duplicate order entry, and manual return workflows.' },
      { title: 'Traffic limitations.', description: 'Product launches, press coverage, and seasonal peaks can create traffic spikes that the current setup may not handle reliably.' },
    ],
    painFooter:
      'Custom or headless ecommerce addresses these constraints with a system built around your catalog, integrated with your back office, and engineered to maintain performance as volume grows.',
    differentiators: [
      { title: 'Ecommerce Engineers', description: 'Engineers experienced in storefronts, checkout flows, catalogs, and commerce integrations.' },
      { title: 'Performance & Conversion', description: 'Fast pages and a checkout designed to reduce friction and support completed orders.' },
      { title: 'Integrated by Default', description: 'ERP, OMS, CRM, and payment integrations are included in the implementation scope rather than deferred automatically to a later phase.' },
      { title: 'Custom or Headless', description: 'Architecture designed to support catalog growth and higher traffic volumes without being constrained by a standard template.' },
    ],
    process: [
      { number: '01', title: 'Discovery & Commerce Scope', description: 'We map your catalog, checkout flows, and integration points. Deliverable: a scope document with ecommerce requirements.' },
      { number: '02', title: 'UX & Architecture', description: 'We design the storefront experience and select the appropriate custom or headless architecture. Deliverable: designs and technical architecture.' },
      { number: '03', title: 'Build in Sprints', description: 'We build the store and its features in short review cycles. Deliverable: working functionality at the end of each sprint.' },
      { number: '04', title: 'Integrate & Optimize', description: 'ERP, OMS, CRM, and payment integrations are implemented, and performance is tuned. Deliverable: a connected, optimized store.' },
      { number: '05', title: 'Test, Launch & Support', description: 'QA, launch, and ongoing support. Deliverable: a live store with monitoring and an agreed SLA.' },
    ],
    faq: [
      { question: "What's the difference between custom or headless ecommerce, Shopify or Magento, and web development?", answer: 'Custom and headless development is intended for stores that require complex catalogs, custom checkout logic, extensive integrations, or greater control over scalability. Shopify and Magento are established ecommerce platforms, and we also build on them when they fit the requirements. Web development focuses on websites and digital experiences, while ecommerce development covers catalog, checkout, orders, payments, and the systems that support transactions.' },
      { question: 'When does custom or headless development make sense for a New York brand?', answer: 'It is appropriate when the platform becomes a constraint, such as when it cannot support the required catalog structure, merchandising model, checkout logic, brand experience, integrations, or traffic volumes. When those constraints are not present, an off-the-shelf platform may remain the appropriate option.' },
      { question: 'What exactly do you build?', answer: 'We build storefronts, checkout and payment flows, catalog and PIM systems, marketplace platforms, and B2B portals with wholesale pricing. Engagements can cover a complete build or specific components of an existing store.' },
      { question: 'What can you integrate the store with?', answer: 'We integrate ERP, OMS, CRM, PIM, payment providers, and shipping and tax APIs. For New York retail and DTC operations, OMS and fulfillment integrations are often central to reducing manual order and inventory workflows.' },
      { question: 'Is the checkout secure?', answer: 'We build PCI-aware checkout flows using providers such as Stripe, PayPal, and Adyen and follow payment security practices throughout development. Compliance depends on the complete implementation and operating environment, so requirements are defined as part of the project scope.' },
      { question: 'Can you replatform an existing store or take it headless?', answer: 'Yes. We handle migrations that include catalog, customer data, and order history, with URL mapping designed to preserve existing SEO signals during the transition.' },
      { question: 'Will it scale for traffic?', answer: 'We design for traffic growth using CDN, caching, and load-ready architecture appropriate to the project. Capacity requirements and expected traffic patterns are defined during discovery and validated through testing.' },
      { question: 'How do we start?', answer: 'Start with a free scoping consultation. We map your catalog, checkout, and integrations, translate them into ecommerce requirements, and provide an estimate. For companies comparing ecommerce development services in New York, the consultation also helps determine whether an ecommerce development company focused on custom implementation is the right fit.' },
    ],
    finalTitle: 'Build an Ecommerce Store That Fits Your New York Business.',
    finalDescription:
      "Tell us where off-the-shelf software falls short. We'll scope your catalog, checkout, and integrations, then build a custom or headless store designed for performance, scalability, and ownership.",
  }),
} satisfies Record<string, EcommerceSoftwareDevelopmentPageConfig>
