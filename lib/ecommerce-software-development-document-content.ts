import {
  Bot,
  Cloud,
  Database,
  Layers3,
  Smartphone,
  Store,
} from 'lucide-react'
import type { EcommerceSoftwareDevelopmentPageConfig } from '@/components/ecommerce-software-development/ecommerce-software-development-page'

const trustStats = {
  chicago: [
    { value: '50+ Ecommerce Builds Delivered', valueClassName: 'text-xl md:text-2xl' },
    { value: 'Custom & Headless - No Platform Limits', valueClassName: 'text-base md:text-lg' },
    { value: 'Integrations - ERP / OMS / CRM / Payments', valueClassName: 'text-base md:text-lg' },
    { value: 'Built to Scale - Fast Checkout', valueClassName: 'text-base md:text-lg' },
  ],
  default: [
    { value: '50+ Ecommerce Projects Delivered', valueClassName: 'text-xl md:text-2xl' },
    { value: 'Custom & Headless Commerce', valueClassName: 'text-base md:text-lg' },
    { value: 'ERP / OMS / CRM / Payments', valueClassName: 'text-base md:text-lg' },
    { value: 'Built for Conversion and Scale', valueClassName: 'text-base md:text-lg' },
  ],
}

const commonPainPoints = [
  { title: 'Platform limits.', description: 'Shopify or Magento may not support your pricing tiers, quote workflows, or catalog logic.' },
  { title: 'Slow or cumbersome checkout.', description: 'Additional steps and slow load times can create friction in both B2C purchases and B2B reorders.' },
  { title: 'Disconnected systems.', description: 'The store, ERP, OMS, and CRM may maintain inconsistent data, leading to inventory discrepancies and duplicate order entry.' },
  { title: 'Volume limitations.', description: 'Seasonal demand, larger catalogs, or higher order volume can expose performance and reliability limits.' },
]

const chicagoPainPoints = [
  commonPainPoints[0],
  commonPainPoints[1],
  { title: 'Disconnected systems.', description: 'The store, ERP, OMS, and CRM may maintain inconsistent data, leading to inventory discrepancies across warehouses and duplicate order entry.' },
  commonPainPoints[3],
]

function cityServices(citySlug: string, cityName: string) {
  return [
    { title: 'Web Development', description: 'Custom storefronts, customer portals, and commerce platforms built for conversion.', href: `/web-development/${citySlug}`, icon: Store },
    { title: 'Mobile App Development', description: `Shopping apps, loyalty experiences, and mobile commerce products for ${cityName} teams.`, href: `/mobile-app-development/${citySlug}`, icon: Smartphone },
    { title: 'SaaS & Product Engineering', description: 'Multi-tenant commerce products, marketplaces, and scalable product platforms.', href: `/saas-development/${citySlug}`, icon: Layers3 },
    { title: 'AI Software Development', description: 'Personalization, recommendations, search, and automation for ecommerce workflows.', href: `/ai-software-development/${citySlug}`, icon: Bot },
    { title: 'Data Analytics', description: 'Sales, customer, inventory, and marketing reporting for better commerce decisions.', href: `/data-analytics/${citySlug}`, icon: Database },
    { title: 'Cloud Migration', description: 'Scalable cloud infrastructure for high-traffic storefronts and commerce systems.', href: `/cloud-migration/${citySlug}`, icon: Cloud },
  ]
}

const commonDifferentiators = [
  { title: 'Ecommerce Engineers', description: 'Engineers experienced in storefronts, checkout flows, catalogs, B2B pricing, and commerce integrations.' },
  { title: 'Performance & Conversion', description: 'Fast pages and checkout flows designed to reduce friction and support completed orders.' },
  { title: 'Integrated by Default', description: 'ERP, OMS, CRM, and payment integrations are included in the implementation scope rather than deferred automatically to a later phase.' },
  { title: 'Custom or Headless', description: 'Architecture designed to support catalog expansion and higher order volume without being constrained by a standard template.' },
]

const commonProcess = [
  { number: '01', title: 'Discovery & Commerce Scope', description: 'We map your catalog, pricing rules, checkout flows, and integration points. Deliverable: a scope document with ecommerce requirements.' },
  { number: '02', title: 'UX & Architecture', description: 'We design the storefront experience and select the appropriate custom or headless architecture. Deliverable: designs and technical architecture.' },
  { number: '03', title: 'Build in Sprints', description: 'We build the store and its features in short review cycles. Deliverable: working functionality at the end of each sprint.' },
  { number: '04', title: 'Integrate & Optimize', description: 'ERP, OMS, CRM, and payment integrations are implemented, and performance is tuned. Deliverable: a connected, optimized store.' },
  { number: '05', title: 'Test, Launch & Support', description: 'QA, launch, and ongoing support. Deliverable: a live store with monitoring and an agreed SLA.' },
]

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

function cityFaqs(cityName: string) {
  return [
    {
      question: "What's the difference between custom or headless ecommerce, Shopify or Magento, and web development?",
      answer:
        'Custom and headless development is intended for stores that require complex catalogs, custom checkout or pricing logic, extensive integrations, or greater control over scalability. Shopify and Magento are established ecommerce platforms, and we also build on them when they fit the requirements. Web development focuses on websites and digital experiences, while ecommerce development covers catalog, checkout, orders, payments, and the systems that support transactions.',
    },
    {
      question: `When does custom or headless development make sense for a ${cityName} company?`,
      answer:
        'It is appropriate when the platform becomes a constraint, such as when it cannot support pricing tiers, quote workflows, catalog logic, integrations, or expected order volumes. When those constraints are not present, an off-the-shelf platform may remain the appropriate option.',
    },
    {
      question: 'What exactly do you build?',
      answer:
        'We build storefronts, checkout and payment flows, catalog and PIM systems, marketplace platforms, and B2B portals with wholesale pricing. Engagements can cover a complete build or specific components of an existing store.',
    },
    {
      question: 'What can you integrate the store with?',
      answer:
        'We integrate ERP, OMS, CRM, PIM, payment providers, and shipping and tax APIs. For manufacturers, distributors, and multi-channel commerce teams, these integrations are often central to reducing manual order and inventory workflows.',
    },
    {
      question: 'Is the checkout secure?',
      answer:
        'We build PCI-aware checkout flows using providers such as Stripe, PayPal, and Adyen and follow payment security practices throughout development. Compliance depends on the complete implementation and operating environment, so requirements are defined as part of the project scope.',
    },
    {
      question: 'Can you replatform an existing store or take it headless?',
      answer:
        'Yes. We handle migrations that include catalog, customer data, and order history, with URL mapping designed to preserve existing SEO signals during the transition.',
    },
    {
      question: 'Will it scale for traffic?',
      answer:
        'Yes. CDN, caching, and load-ready architecture are included in every build. Capacity requirements and expected traffic patterns are defined during discovery and validated through testing.',
    },
    {
      question: 'How do we start?',
      answer:
        `Start with a free scoping consultation. We map your catalog, checkout, pricing rules, and integrations, translate them into ecommerce requirements, and provide an estimate before you commit.`,
    },
  ]
}

function cityConfig(citySlug: string, cityName: string): EcommerceSoftwareDevelopmentPageConfig {
  const isChicago = cityName === 'Chicago'
  return {
    hero: {
      breadcrumbLabel: `Ecommerce Development · ${cityName}`,
      badge: `Ecommerce Development · ${cityName}`,
      heading: `Ecommerce Software Development Company for Retail & Online Growth in ${cityName}`,
      description: isChicago
        ? 'As Chicago companies expand B2B and wholesale operations, off-the-shelf platforms can create limits around customer-specific pricing, quote workflows, multi-warehouse inventory, and ERP integrations. Syntecho provides ecommerce development in Chicago, building custom and headless software around how companies sell and how order volume grows.'
        : `Syntecho specializes in ecommerce software in ${cityName}, delivering scalable solutions to help businesses drive conversions and grow digital revenue.`,
      bullets: isChicago
        ? [
            'Custom and headless storefronts, checkout, and catalog',
            'Integrated with your ERP, OMS, CRM, and payments',
            'Fast, scalable, and built for conversion',
          ]
        : [
            'Custom and headless storefronts, checkout, and catalog',
            'Integrated with your ERP, OMS, CRM, and payments',
            'Fast, scalable, and built for conversion',
          ],
      ctaLabel: 'Talk to Us About Your Store',
      ctaMicrocopy: 'Ecommerce engineers  ·  Custom & headless  ·  Free scoping consultation',
      trustStats: isChicago ? trustStats.chicago : trustStats.default,
    },
    trustLine: isChicago
      ? 'An ecommerce build only pays off if it converts and scales. So we build for performance first, and a checkout that works under load.'
      : 'An ecommerce build only pays off if it converts and scales, so we build for performance first and a checkout that works under load.',
    painPoints: {
      title: isChicago ? "When Off-the-Shelf Ecommerce Isn't Enough" : `When ${cityName} Sellers Outgrow Off-the-Shelf Ecommerce`,
      description: isChicago
        ? 'Standard platforms may be sufficient until your catalog, checkout, pricing rules, or integrations outgrow them. Chicago sellers commonly encounter constraints in four areas:'
        : 'Standard platforms may be sufficient until your catalog, checkout, pricing rules, or integrations outgrow them.',
      items: isChicago ? chicagoPainPoints : commonPainPoints,
      footer:
        'Custom or headless ecommerce addresses these constraints with a system built around your catalog and pricing, integrated with your back office, and engineered to maintain performance as volume grows.',
    },
    services: {
      title: `Our Ecommerce Technology Services in ${cityName}`,
      description: `Beyond ecommerce development — the web, mobile, product, data, and cloud services that help ${cityName} commerce businesses grow.`,
      items: cityServices(citySlug, cityName),
    },
    differentiators: {
      items: commonDifferentiators,
    },
    process: {
      title: 'How We Work',
      steps: commonProcess,
    },
    techStack: commonTechStack,
    caseStudy: {
      title: `Review Ecommerce Platform and Commerce Delivery Work for ${cityName}`,
      description:
        'See how Syntecho supports ecommerce teams with custom storefronts, integrations, and headless architectures built for scale.',
      href: '/work',
      ctaLabel: 'View Case Studies',
    },
    faq: {
      title: `Questions About Ecommerce Development in ${cityName}`,
      items: cityFaqs(cityName),
    },
    finalCta: {
      title: `Build an Ecommerce Store That Fits Your ${cityName} Business.`,
      description:
        "Tell us where off-the-shelf software falls short. We'll scope your catalog, pricing, checkout, and integrations, then build a custom or headless store designed for performance, scalability, and ownership.",
      ctaLabel: 'Talk to Us About Your Store',
    },
  }
}

export const ecommerceCityPages: Record<string, EcommerceSoftwareDevelopmentPageConfig> = {
  chicago: cityConfig('chicago', 'Chicago'),
  cleveland: cityConfig('cleveland', 'Cleveland'),
  dallas: cityConfig('dallas', 'Dallas'),
  houston: cityConfig('houston', 'Houston'),
  'new-york': cityConfig('new-york', 'New York'),
}
