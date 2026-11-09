import {
  Bot,
  Cloud,
  Database,
  Layers3,
  Link2,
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

function buildNextCityPage(config: {
  citySlug: string
  cityName: string
  regionLabel: string
  trustSummary: string
  trustLine: string
  workWithAnswer: string
  finalTitle: string
  finalDescription: string
}) {
  return {
    hero: {
      breadcrumbLabel: `Ecommerce Development · ${config.cityName}`,
      badge: `Ecommerce Software · ${config.cityName}`,
      heading: `Ecommerce Software Development in ${config.cityName}`,
      description:
        `A rigid template store fights how you actually sell. Syntecho is ${/^[AEIOU]/i.test(config.cityName) ? 'an' : 'a'} ${config.cityName} ecommerce software development company that builds custom stores and headless commerce: your catalog, your checkout, and the integrations behind them.`,
      bullets: [
        'Custom online stores and headless commerce, not a rigid template',
        'Cart, checkout, and payment integrations that fit your flow',
        'From build to launch and optimization',
      ],
      ctaLabel: 'Talk to Us About Your Ecommerce Build',
      ctaMicrocopy: 'Ecommerce engineers',
      trustStats: [
        { value: '50+ Ecommerce Builds Delivered', valueClassName: 'text-lg md:text-xl' },
        { value: 'Built to Sell · Store Shaped Around Your Flow', valueClassName: 'text-base md:text-lg' },
        { value: 'Full-Cycle · Discovery · Build · Integrate · Launch', valueClassName: 'text-base md:text-lg' },
        { value: 'Platform-Agnostic · Custom or Headless', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary: config.trustSummary,
    },
    trustLine: config.trustLine,
    painPoints: {
      title: 'Why Template Stores Hit a Ceiling',
      description:
        'A template store is fast to start and hard to grow. It breaks when your flow does not fit the theme, integrations are not supported, and checkout cannot be changed. Here is where template stores hit a ceiling.',
      items: [
        {
          title: 'The theme is the ceiling:',
          description:
            'Your flow does not fit the template, so you work around the store instead of in it.',
        },
        {
          title: 'Integrations not supported:',
          description:
            'The payment, OMS, or ERP connection you need is not there, so data stays manual.',
        },
        {
          title: 'Checkout you cannot change:',
          description:
            'The one flow that drives revenue is locked, so you cannot fix what loses customers.',
        },
        {
          title: 'Growth hits a wall:',
          description:
            'Catalog, traffic, or B2B rules outgrow the platform, and there is no room to extend.',
        },
      ],
      footer:
        'Custom ecommerce software development closes the gap: a store built around your catalog, a checkout you control, and integrations that connect.',
    },
    services: {
      title: `Ecommerce Technology Services in ${config.cityName}`,
      description:
        `Beyond ecommerce development — the web, mobile, integration, analytics, and AI services that help ${config.cityName} businesses connect digital storefronts with everyday operations.`,
      items: [
        {
          title: 'Web Development',
          description:
            'Build responsive storefronts, customer portals, and web applications for seamless online shopping experiences.',
          href: `/web-development/${config.citySlug}`,
          icon: Store,
        },
        {
          title: 'Mobile App Development',
          description:
            'Create mobile shopping applications with personalized experiences and connected customer workflows.',
          href: `/mobile-app-development/${config.citySlug}`,
          icon: Smartphone,
        },
        {
          title: 'Odoo Shopify Integration',
          description:
            'Synchronize Shopify products, orders, inventory, and customers with Odoo business workflows.',
          href: `/odoo-integration/shopify/${config.citySlug}`,
          icon: Link2,
        },
        {
          title: 'Odoo WooCommerce Integration',
          description:
            'Connect WooCommerce storefronts with Odoo inventory, sales, accounting, and fulfillment processes.',
          href: `/odoo-integration/woocommerce/${config.citySlug}`,
          icon: Link2,
        },
        {
          title: 'Data Analytics',
          description:
            'Analyze sales, customer behavior, conversions, inventory, and fulfillment performance to guide ecommerce decisions.',
          href: `/data-analytics/${config.citySlug}`,
          icon: Database,
        },
        {
          title: 'AI Software Development',
          description:
            'Add intelligent product recommendations, customer personalization, forecasting, and ecommerce automation.',
          href: `/ai-software-development/${config.citySlug}`,
          icon: Bot,
        },
      ],
    },
    differentiators: {
      title: 'Why Teams Build Their Store With Syntecho',
      items: [
        {
          title: 'Custom Ecommerce Builders:',
          description:
            `We do custom ecommerce software development in ${config.cityName}, not just theme tweaks.`,
        },
        {
          title: 'Flow-First:',
          description:
            'We build around your catalog, checkout, and fulfillment, not a fixed template.',
        },
        {
          title: 'Integration-Ready:',
          description:
            'Payment, PIM, OMS, and ERP connected, so the store is not an island.',
        },
        {
          title: 'Platform-Agnostic:',
          description:
            'Custom, headless, or on the right platform for you, not a one-vendor pitch.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      steps: [
        {
          number: '01',
          title: 'Discovery',
          description:
            'Your catalog, flow, integrations, and goals. Deliverable: scope and requirements.',
        },
        {
          number: '02',
          title: 'Design & Architecture',
          description:
            'Storefront UX and commerce architecture (custom or headless). Deliverable: designs and architecture.',
        },
        {
          number: '03',
          title: 'Build in Sprints',
          description:
            'Store, cart, and checkout built in sprints. Deliverable: working increments each sprint.',
        },
        {
          number: '04',
          title: 'Integrate',
          description:
            'Connect payment, PIM, OMS, ERP, and shipping, then migrate catalog and orders. Deliverable: integrated store and data.',
        },
        {
          number: '05',
          title: 'Launch & Optimize',
          description:
            'Deploy, monitor, and improve. Deliverable: live store, monitoring, and roadmap.',
        },
      ],
    },
    techStack: {
      title: 'Tech Stack',
      tabs: [
        { label: 'Frontend / Storefront', items: ['React', 'Next.js', 'TypeScript', 'responsive UI'] },
        { label: 'Commerce Platforms', items: ['Shopify', 'Magento', 'BigCommerce', 'commercetools (platform-agnostic)'] },
        { label: 'Backend / API', items: ['Node.js', 'Python', '.NET', 'REST/GraphQL', 'PostgreSQL'] },
        { label: 'Payments / Checkout', items: ['Stripe', 'PayPal', 'Adyen-class', 'cart and checkout flows'] },
        { label: 'Integrations', items: ['PIM', 'OMS', 'ERP', 'shipping', 'tax', 'webhooks/queues'] },
        { label: 'Cloud / Security', items: ['AWS/Azure/GCP', 'PCI-aware', 'PII handling', 'access controls', 'audit logging'] },
      ],
    },
    caseStudy: {
      title: `Review Ecommerce Platform and Commerce Delivery Work for ${config.cityName}`,
      description:
        'See how Syntecho supports ecommerce teams with custom storefronts, integrations, and headless architectures built for scale.',
      href: '/work',
      ctaLabel: 'View Case Studies',
    },
    faq: {
      title: `Questions About Ecommerce Development in ${config.cityName}`,
      items: [
        {
          question: 'What is ecommerce software development, and how is it different from using a template store?',
          answer:
            'It means we build custom ecommerce software around your process: stores and headless commerce, cart and checkout, and the integrations behind them. A template store is a ready-made theme with limits. Custom is worth it when the ready-made option does not fit your flow, checkout, or integrations.',
        },
        {
          question: 'What can you build for an ecommerce business?',
          answer:
            'Custom stores and storefronts, headless and API commerce, cart, checkout, and payments, marketplaces, and PIM, OMS, ERP, and shipping integrations, plus custom features and modules.',
        },
        {
          question: 'Custom, headless, or a platform like Shopify or Magento?',
          answer:
            'We are platform-agnostic. We build custom or headless, or on the right platform for your catalog, budget, and team.',
        },
        {
          question: 'Do you guarantee more sales or conversion?',
          answer:
            'No. The result depends on your traffic, catalog, pricing, and processes. We build a fast, flexible, integrated store without “triple your sales” claims.',
        },
        {
          question: 'Do we own the store and the code?',
          answer:
            'Ownership of the store and code we build is defined in the contract, subject to platform and third-party service licenses.',
        },
        {
          question: `Do you work with ${config.cityName} ecommerce businesses?`,
          answer: config.workWithAnswer,
        },
        {
          question: 'Can you replatform or take over our store?',
          answer:
            'Yes. We audit the current store and integrations, migrate catalog and orders, replatform or move to headless, and keep developing. We can pick up a project from another vendor.',
        },
        {
          question: 'How do we start?',
          answer:
            'We start with discovery on your catalog, flow, and integrations, then move into design and sprint-based build with demos.',
        },
      ],
    },
    finalCta: {
      title: config.finalTitle,
      description: config.finalDescription,
      ctaLabel: 'Talk to Us About Your Ecommerce Build',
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
  orlando: buildNextCityPage({
    citySlug: 'orlando',
    cityName: 'Orlando',
    regionLabel: 'Orlando and Central Florida',
    trustSummary:
      'Ecommerce software development services in Orlando: custom stores, headless commerce, cart and checkout, and payment, PIM, OMS, and ERP integrations. An Orlando ecommerce software development company that builds around your catalog and how you sell.',
    trustLine:
      'A template store you cannot change becomes the ceiling. As an Orlando ecommerce software development company, we build custom so the store fits your business, not the reverse.',
    workWithAnswer:
      'Yes. We work with Orlando and Central Florida teams across DTC and retail, B2B commerce, hospitality and tourism commerce, and marketplaces, with onsite time by arrangement.',
    finalTitle: 'Build an Ecommerce Store That Fits, in Orlando',
    finalDescription:
      'Tell us where you are: outgrowing a template, missing integrations, or planning a custom build. We will scope it around your catalog and flow.',
  }),
  tampa: buildNextCityPage({
    citySlug: 'tampa',
    cityName: 'Tampa',
    regionLabel: 'Tampa and Tampa Bay',
    trustSummary:
      'Ecommerce software development services in Tampa: custom stores, headless commerce, cart and checkout, and payment, PIM, OMS, and ERP integrations. A Tampa ecommerce software development company that builds around your catalog and how you sell.',
    trustLine:
      'A template store you cannot change becomes the ceiling. As a Tampa ecommerce software development company, we build custom so the store fits your business, not the reverse.',
    workWithAnswer:
      'Yes. We work with Tampa and Tampa Bay teams across DTC and retail, B2B commerce, hospitality and tourism commerce, and marketplaces, with onsite time by arrangement.',
    finalTitle: 'Build an Ecommerce Store That Fits, in Tampa',
    finalDescription:
      'Tell us where you are: outgrowing a template, missing integrations, or planning a custom build. We will scope it around your catalog and flow.',
  }),
  raleigh: buildNextCityPage({
    citySlug: 'raleigh',
    cityName: 'Raleigh',
    regionLabel: 'Raleigh and the Research Triangle',
    trustSummary:
      'Ecommerce software development services in Raleigh: custom stores, headless commerce, cart and checkout, and payment, PIM, OMS, and ERP integrations. A Raleigh ecommerce software development company that builds around your catalog and how you sell.',
    trustLine:
      'A template store you cannot change becomes the ceiling. As a Raleigh ecommerce software development company, we build custom so the store fits your business, not the reverse.',
    workWithAnswer:
      'Yes. We work with Raleigh and the Research Triangle teams across DTC and retail, B2B commerce, hospitality and tourism commerce, and marketplaces, with onsite time by arrangement.',
    finalTitle: 'Build an Ecommerce Store That Fits, in Raleigh',
    finalDescription:
      'Tell us where you are: outgrowing a template, missing integrations, or planning a custom build. We will scope it around your catalog and flow.',
  }),
  nashville: buildNextCityPage({
    citySlug: 'nashville',
    cityName: 'Nashville',
    regionLabel: 'Nashville and Middle Tennessee',
    trustSummary:
      'Ecommerce software development services in Nashville: custom stores, headless commerce, cart and checkout, and payment, PIM, and OMS integrations. A Nashville ecommerce software development company that builds around your catalog and how you sell.',
    trustLine:
      'A template store you cannot change becomes the ceiling. As a Nashville ecommerce software development company, we build custom so the store fits your business, not the reverse.',
    workWithAnswer:
      'Yes. We work with Nashville and Middle Tennessee teams across DTC and retail, B2B commerce, hospitality and tourism commerce, and marketplaces, with onsite time by arrangement.',
    finalTitle: 'Build an Ecommerce Store That Fits, in Nashville',
    finalDescription:
      'Tell us where you are: outgrowing a template, missing integrations, or planning a custom build. We will scope it around your catalog and flow.',
  }),
  'west-palm-beach': {
    hero: {
      breadcrumbLabel: 'Ecommerce Development · West Palm Beach',
      badge: 'Ecommerce Software · West Palm Beach',
      heading: 'Ecommerce Software Development in West Palm Beach',
      description:
        'Template stores are built around a standard cart and card payment. High-ticket sales often need quotes and deposits instead. Syntecho is a West Palm Beach ecommerce software development company that builds stores and checkout flows around how your customers actually buy.',
      bullets: [
        'Custom storefronts and headless commerce built around your sales flow',
        'Checkout that handles quotes and deposits when a standard cart does not fit',
        'Inventory and orders synchronized between your showroom and the site',
      ],
      ctaLabel: 'Talk to Us About Your Ecommerce Build',
      ctaMicrocopy: 'Ecommerce engineers',
      trustStats: [
        { value: '50+ Projects Delivered', valueClassName: 'text-lg md:text-xl' },
        { value: 'Built to Sell · Store Shaped Around Your Flow', valueClassName: 'text-base md:text-lg' },
        { value: 'Full-Cycle · Discovery · Build · Integrate · Launch', valueClassName: 'text-base md:text-lg' },
        { value: 'Platform-Agnostic · Custom or Headless', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'Our ecommerce software development services in West Palm Beach cover the storefront and the order systems behind it so data stays consistent across both.',
    },
    trustLine:
      'As a West Palm Beach ecommerce software development company, we build the store and its integrations. Sales depend on your products and traffic, so we do not promise conversion numbers.',
    painPoints: {
      title: 'Why Template Stores Hit a Ceiling',
      description:
        'Picture a home furnishings brand with a showroom in town and customers across the country. Stock items sell online without trouble. Most of the revenue, though, comes from custom pieces: a client chooses fabric and size, receives a quote, pays a deposit, and books white-glove delivery. The template store cannot handle that flow, so it happens over email. Showroom and warehouse stock are tracked separately, and twice last season the site sold a piece that was already gone.',
      items: [
        {
          title: 'The theme becomes the limit.',
          description:
            'It controls how products are shown and sold, so configured items get pushed to email.',
        },
        {
          title: 'Unsupported integrations.',
          description:
            'The OMS or ERP connection you need is not available, so orders are re-entered manually.',
        },
        {
          title: 'Inflexible checkout.',
          description:
            'Deposits and scheduled delivery do not fit a standard cart.',
        },
        {
          title: 'Growth creates more workarounds.',
          description:
            'Each new sales channel or product type adds another exception.',
        },
      ],
      footer:
        'Custom ecommerce software development in West Palm Beach starts with the way you actually sell, including orders that do not fit a standard cart.',
    },
    services: {
      title: 'Ecommerce Technology Services in West Palm Beach',
      description:
        'Beyond ecommerce development — the web, mobile, integration, analytics, and AI services that help West Palm Beach businesses connect digital storefronts with everyday operations.',
      items: [
        {
          title: 'Web Development',
          description:
            'Build responsive storefronts, customer portals, and web applications for seamless online shopping experiences.',
          href: '/web-development/west-palm-beach',
          icon: Store,
        },
        {
          title: 'Mobile App Development',
          description:
            'Create mobile shopping applications with personalized experiences and connected customer workflows.',
          href: '/mobile-app-development/west-palm-beach',
          icon: Smartphone,
        },
        {
          title: 'Odoo Shopify Integration',
          description:
            'Synchronize Shopify products, orders, inventory, and customers with Odoo business workflows.',
          href: '/odoo-integration/shopify/west-palm-beach',
          icon: Link2,
        },
        {
          title: 'Odoo WooCommerce Integration',
          description:
            'Connect WooCommerce storefronts with Odoo inventory, sales, accounting, and fulfillment processes.',
          href: '/odoo-integration/woocommerce/west-palm-beach',
          icon: Link2,
        },
        {
          title: 'Data Analytics',
          description:
            'Analyze sales, customer behavior, conversions, inventory, and fulfillment performance to guide ecommerce decisions.',
          href: '/data-analytics/west-palm-beach',
          icon: Database,
        },
        {
          title: 'AI Software Development',
          description:
            'Add intelligent product recommendations, customer personalization, forecasting, and ecommerce automation.',
          href: '/ai-software-development/west-palm-beach',
          icon: Bot,
        },
      ],
    },
    differentiators: {
      title: 'Why Build With Syntecho',
      items: [
        {
          title: 'Custom Builds, Not Theme Tweaks',
          description:
            'We provide custom ecommerce software development in West Palm Beach, building the parts your platform cannot handle, from configurable products to deposit checkout, instead of stacking plugins.',
        },
        {
          title: 'Flow-First',
          description:
            'We map how a sale moves from the first visit through delivery before designing a page.',
        },
        {
          title: 'Integration-Ready',
          description:
            'Payment and ERP connections keep the store aligned with the rest of the business.',
        },
        {
          title: 'Platform-Agnostic',
          description:
            'Custom, headless, or an established platform: we recommend what fits your catalog and team rather than a single vendor.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      steps: [
        {
          number: '01',
          title: 'Discovery',
          description:
            'We review your catalog, sales flow, and the systems the store must connect to. Deliverable: scope and requirements.',
        },
        {
          number: '02',
          title: 'Design & Architecture',
          description:
            'We create storefront designs and define a custom or headless commerce architecture. Deliverable: designs and architecture.',
        },
        {
          number: '03',
          title: 'Build in Sprints',
          description:
            'We deliver working features in each sprint and show them in a demo. Deliverable: working increments.',
        },
        {
          number: '04',
          title: 'Integrate',
          description:
            'We connect payment and order systems and migrate the catalog and order history. Deliverable: integrated store and data.',
        },
        {
          number: '05',
          title: 'Launch & Optimize',
          description:
            'We launch with monitoring, then continue improvements on a shared roadmap. Deliverable: live store and roadmap.',
        },
      ],
    },
    techStack: {
      title: 'Technologies We Use',
      tabs: [
        { label: 'Frontend / Storefront', items: ['React', 'Next.js', 'TypeScript', 'responsive UI'] },
        { label: 'Commerce Platforms', items: ['Shopify', 'Magento', 'BigCommerce', 'commercetools'] },
        { label: 'Backend / API', items: ['Node.js', 'Python', '.NET', 'REST/GraphQL', 'PostgreSQL'] },
        { label: 'Payments / Checkout', items: ['Stripe', 'PayPal', 'Adyen', 'deposit and split payments'] },
        { label: 'Integrations', items: ['PIM', 'OMS', 'ERP', 'shipping and tax services', 'webhooks'] },
        { label: 'Cloud / Security', items: ['AWS', 'Azure', 'GCP', 'PII handling'] },
      ],
    },
    caseStudy: {
      title: 'Review Ecommerce Platform and Commerce Delivery Work for West Palm Beach',
      description:
        'See how Syntecho supports ecommerce teams with custom storefronts, integrations, and headless architectures built for scale.',
      href: '/work',
      ctaLabel: 'View Case Studies',
    },
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        {
          question: 'What is custom ecommerce development, and when is a template store not enough?',
          answer:
            'It means building the store and its integrations around your sales process instead of adapting the process to a theme. A template store works well until your products or back-office systems need something it cannot do. Software beyond the store falls under general software development.',
        },
        {
          question: 'What can you build for an ecommerce business?',
          answer:
            'Custom storefronts, headless commerce, cart and checkout flows including quotes and deposits, marketplaces, PIM, OMS, and ERP integrations, and custom features or modules.',
        },
        {
          question: 'Custom, headless, or a platform like Shopify or Magento?',
          answer:
            'It depends on your catalog and budget. We build custom and headless stores and also work with established platforms, and we do not claim partner status we do not hold.',
        },
        {
          question: 'Do you guarantee more sales or conversion?',
          answer:
            'No. Sales depend on traffic, products, pricing, and operations. We build a store that is fast and fits your process, and we are clear about what software can and cannot change.',
        },
        {
          question: 'Do we own the store and the code?',
          answer:
            'Ownership of the code we write is defined in your contract, while platform and third-party licenses remain with their providers.',
        },
        {
          question: 'Do you work with local ecommerce businesses?',
          answer:
            'Yes. Our office is in downtown West Palm Beach, and we work with DTC brands and showroom retailers across South Florida.',
        },
        {
          question: 'Can you replatform or take over our store?',
          answer:
            'Yes. We start with an audit of the store and its integrations, then migrate the catalog and order history whether you are moving platforms, going headless, or switching from another developer.',
        },
        {
          question: 'How do we start?',
          answer:
            'We start with a discovery call about your catalog and how a sale actually happens. Design and sprint-based development with regular demos follow.',
        },
      ],
    },
    finalCta: {
      title: 'Build an Ecommerce Store That Fits in West Palm Beach',
      description:
        'Tell us how you sell, whether you have outgrown a template or your best orders still happen over email. We will scope the store around that process.',
      ctaLabel: 'Talk to Us About Your Ecommerce Build',
    },
  },
} satisfies Record<string, EcommerceSoftwareDevelopmentPageConfig>
