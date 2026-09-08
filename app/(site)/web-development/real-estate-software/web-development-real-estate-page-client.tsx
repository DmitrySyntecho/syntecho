'use client'

import {
  BarChart3,
  Bot,
  Building2,
  ShoppingCart,
  Smartphone,
  Sparkles,
} from 'lucide-react'
import { WebDevelopmentPage, type WebDevelopmentPageConfig } from '@/components/web-development/web-development-page'
import { webDevelopmentRealEstateFaqs } from './content'

const config: WebDevelopmentPageConfig = {
  hero: {
    breadcrumbLabel: 'Web Development for Real Estate',
    badge: 'Web Development for Real Estate',
    heading: 'Web Development Services for Real Estate Software in the USA',
    description:
      'Real estate organizations need digital experiences that support property discovery, mobile users, lead capture, brand consistency, and integrations with approved listing and CRM systems. Syntecho develops websites, listing portals, on-site search, property and community directories, and lead routing workflows for brokerages, agents, teams, and property technology companies, based on the agreed project scope.',
    bullets: [
      'Real estate websites and listing portals developed with direct involvement from senior engineers',
      'On-site IDX/MLS search and listing feeds implemented through approved providers and authorized data access',
      'Mobile-friendly property search, saved searches, alerts, and lead routing workflows designed around defined conversion goals',
    ],
    ctaLabel: 'Get a Free Consultation',
    ctaMicrocopy: 'Free consultation on real estate web development · Response within 1 business day',
    trustStats: [
      {
        value: '50+',
        label: 'Real Estate Sites & Portals',
        sub: 'Brokerage websites, listing portals, and property-focused digital experiences',
      },
      {
        value: 'On-Site IDX/MLS Search',
        label: 'Search Capability',
        sub: 'Built around approved data providers, listing fields, refresh behavior, and filtering needs',
        valueClassName: 'text-base md:text-lg',
      },
      {
        value: 'Mobile Search & Performance Focus',
        label: 'User Experience',
        sub: 'Responsive search, listing details, maps, and lead capture flows designed for conversion',
        valueClassName: 'text-base md:text-lg',
      },
      {
        value: 'Direct Involvement from Senior Engineers',
        label: 'Delivery Model',
        sub: 'Senior engineers stay involved from discovery through implementation and launch',
        valueClassName: 'text-base md:text-lg',
      },
    ],
  },
  trustLine:
    'Real estate web development for organizations that need listing search, strong branding, mobile usability, lead routing, performance, and system integrations. One team coordinates real estate UX, engineering, listing integrations, mobile search, performance, content management, and lead routing.',
  painPoints: {
    title: 'Common Challenges in Real Estate Websites and Listing Search',
    description:
      'Real estate web projects may involve slow search, inconsistent listing data, unclear lead routing, limited brand flexibility, and complex third-party integrations. These are common areas where clients ask for support.',
    items: [
      {
        title: 'Limited or disconnected on-site listing search',
        description:
          'Search, filtering, mapping, and property-detail workflows may be slow, difficult to use, or disconnected from the approved listing source.',
      },
      {
        title: 'Listing freshness and status depend on external feeds',
        description:
          'Feed delays, provider limitations, mapping issues, or failed synchronization can affect listing prices, statuses, availability, and displayed property data.',
      },
      {
        title: 'Unclear paths from property search to inquiry',
        description:
          'The website may lack clear inquiry paths, saved searches, alerts, account workflows, or reliable routing into the organization’s existing CRM.',
      },
      {
        title: 'Limited flexibility in a standard template',
        description:
          'A standard implementation may offer less flexibility for brand expression, local market content, search UX, technical customization, and future development.',
      },
    ],
    footer:
      'These challenges involve search UX, external data, lead routing, branding, performance, and delivery coordination. A well-planned real estate web project brings these areas together through a clear, documented process.',
  },
  services: {
    title: 'Our Real Estate Web Development Services',
    description:
      'Real estate web strategy, UX, engineering, listing integrations, property search, lead routing, content management, and performance optimization, with direct involvement from senior engineers.',
    items: [
      {
        title: 'Real Estate Software Development',
        description: 'Custom platforms for listings, transactions, and property operations.',
        href: '/real-estate-software-development',
        icon: Building2,
      },
      {
        title: 'Mobile App Development',
        description: 'Apps for agents, tenants, and on-the-go property management.',
        href: '/mobile-app-development/real-estate-software',
        icon: Smartphone,
      },
      {
        title: 'Data Analytics',
        description: 'Valuations, market trends, and portfolio performance reporting.',
        href: '/data-analytics/real-estate-software',
        icon: BarChart3,
      },
      {
        title: 'ERP for Real Estate',
        description: 'Unify property, finance, and operations on one system.',
        href: '/erp/real-estate-software',
        icon: Sparkles,
      },
      {
        title: 'Custom CRM Development',
        description: 'Lead, contact, and deal management built for real estate workflows.',
        href: '/custom-crm-development',
        icon: ShoppingCart,
      },
      {
        title: 'AI Software Development',
        description: 'Automated valuations, lead scoring, and intelligent property search.',
        href: '/ai-software-development',
        icon: Bot,
      },
    ],
  },
  differentiators: {
    title: 'What Sets Syntecho Apart in Real Estate Web Development',
    items: [
      {
        title: 'On-Site Listing Search and Integration',
        description:
          'Property search is designed around the approved provider, feed, or API, including listing fields, refresh behavior, filters, maps, and property-detail requirements.',
      },
      {
        title: 'Defined Inquiry and CRM Routing Workflows',
        description:
          'Saved searches, alerts, inquiry forms, account workflows, and CRM routing are implemented where supported and included in the project scope.',
      },
      {
        title: 'Mobile Search and Performance Planning',
        description:
          'Responsive search, property details, maps, forms, and account workflows are designed and tested for the agreed devices, browsers, and performance targets.',
      },
      {
        title: 'Brand and Local Market Differentiation',
        description:
          'Brand positioning, markets, neighborhoods, services, agents, properties, and content strategy help shape the approved design and information architecture.',
      },
    ],
  },
  process: {
    title: 'How We Build',
    steps: [
      {
        number: '01',
        title: 'Discovery & Strategy',
        description:
          'We document business goals, audiences, markets, content, listing sources, provider access, fields, refresh expectations, search requirements, CRM routing, integrations, SEO needs, and stakeholders. Deliverable: requirements, sitemap, risks, responsibilities, and a delivery plan.',
      },
      {
        number: '02',
        title: 'Design & UX',
        description:
          'We design the key user journeys for property search, maps, listing details, inquiries, saved searches, and user accounts. Deliverable: approved designs, interaction specifications, and an interactive prototype.',
      },
      {
        number: '03',
        title: 'Build & IDX Integration',
        description:
          'Senior engineers build the website or portal and implement supported listing, map, account, and CRM integrations. Deliverable: a working implementation in a staging environment, using approved test or live data access where available.',
      },
      {
        number: '04',
        title: 'QA & Launch',
        description:
          'We complete the agreed functional, search, feed, field mapping, lead routing, mobile, performance, and SEO checks within the defined QA scope. Deliverable: documented test results, findings, remediation status, and a release candidate.',
      },
      {
        number: '05',
        title: 'Iterate & Optimize',
        description:
          'Where included, we continue improving search UX, performance, SEO, and content, while supporting feed troubleshooting and conversion optimization after launch. Deliverable: prioritized improvements, implemented changes, and reporting defined in the agreement.',
      },
    ],
  },
  techStack: {
    title: 'Technologies and Platforms We Use for Real Estate Websites and Portals',
    tabs: [
      { label: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Responsive property-search and map interfaces'] },
      { label: 'CMS', items: ['WordPress', 'Headless CMS platforms', 'Structured real estate content'] },
      { label: 'IDX / MLS', items: ['Supported IDX providers', 'RESO Web API', 'Approved interfaces', 'Listing feeds'] },
      { label: 'Search / Maps', items: ['Property search', 'Map integrations', 'Geospatial search', 'Filtering', 'Listing-detail experiences'] },
      { label: 'Lead Capture / CRM Routing', items: ['Inquiry capture', 'Saved searches', 'Alerts', 'Accounts', 'CRM routing to supported platforms'] },
      { label: 'Performance / SEO', items: ['Core Web Vitals', 'Structured data', 'Technical SEO', 'Hosting', 'CDN delivery', 'Monitoring'] },
    ],
  },
  caseStudy: {
    title: 'Real Estate Websites Designed for Property Search, Lead Routing, and a Stronger Brand Experience',
    description:
      'Tell us about your organization, markets, listing source, IDX/MLS provider, CRM, search requirements, and lead workflows. Our senior engineers will help define the right scope for your website or listing portal.',
    href: '/work',
    ctaLabel: 'View Case Studies',
  },
  faq: {
    title: 'Questions About Real Estate Web Development',
    items: webDevelopmentRealEstateFaqs,
  },
}

export function WebDevelopmentRealEstatePageClient() {
  return <WebDevelopmentPage config={config} />
}
