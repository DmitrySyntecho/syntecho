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
import { webDevelopmentSmallBusinessFaqs } from './content'

const config: WebDevelopmentPageConfig = {
  hero: {
    breadcrumbLabel: 'Web Development for Small Business',
    badge: 'Web Development for Small Business',
    heading: 'Small Business Web Development Company in the USA',
    description:
      'Small businesses need websites that are professional, mobile-friendly, easy to manage, and aligned with how customers search and make contact. Syntecho provides small-business web development for service companies, retailers, restaurants, professional firms, and other local businesses, without unnecessary enterprise complexity.',
    bullets: [
      'A modern, mobile-friendly website aligned with your brand and customer needs',
      'Built with local SEO foundations and clear paths from search to inquiry or purchase',
      'Scoped for small-business needs, with a practical launch plan and an easy-to-manage CMS',
    ],
    ctaLabel: 'Get a Free Quote',
    ctaMicrocopy: 'Free quote · Response within 1 business day',
    trustStats: [
      {
        value: '50+',
        label: 'Small Business Sites Launched',
        sub: 'Across service businesses, local brands, and small online stores',
      },
      {
        value: 'Mobile-Friendly & SEO-Ready',
        label: 'Core Build Standard',
        sub: 'Designed for local search visibility, usability, and strong first impressions',
        valueClassName: 'text-base md:text-lg',
      },
      {
        value: 'Easy-to-Manage CMS',
        label: 'Ownership',
        sub: 'Content can be updated without depending on the original vendor for routine changes',
        valueClassName: 'text-base md:text-lg',
      },
    ],
  },
  trustLine:
    'Web development services for small businesses, including professional websites, online stores, local SEO foundations, and optional website care. One accountable team combines strategy, design, engineering, local-search foundations, and practical website management for small businesses.',
  painPoints: {
    title: 'Common Small-Business Website Challenges',
    description:
      'Small businesses often need to balance professional presentation, clear pricing, manageable timelines, local visibility, and ongoing website upkeep. These are some of the challenges we are often asked to address.',
    items: [
      {
        title: 'No website, or an outdated one',
        description:
          'An outdated or incomplete website can make it harder for prospective customers to understand the business, services, location, or next step.',
      },
      {
        title: 'A project scope that does not match the business',
        description:
          'Small businesses may receive proposals with unnecessary complexity, features, or costs that do not align with their actual requirements.',
      },
      {
        title: 'A template-based site with limited flexibility',
        description:
          'A restrictive template can limit branding, content structure, technical SEO, and future updates.',
      },
      {
        title: 'Weak local-search foundations',
        description:
          'Incomplete local information, weak technical foundations, or inconsistent business profiles can limit organic visibility.',
      },
    ],
    footer:
      'Each challenge involves scope, usability, maintainability, and search visibility. Small-business web development should address these areas through a practical, coordinated process.',
  },
  services: {
    title: 'Web Development Services for Small Business',
    description:
      'Website strategy, design, engineering, local-search foundations, e-commerce, and optional website care for small businesses.',
    items: [
      {
        title: 'Mobile App Development',
        description: 'Native and cross-platform apps to reach customers on the go.',
        href: '/mobile-app-development/small-business',
        icon: Smartphone,
      },
      {
        title: 'Data Analytics',
        description: 'Turn your website and sales data into clear, actionable reporting.',
        href: '/data-analytics/small-business',
        icon: BarChart3,
      },
      {
        title: 'Cloud Migration',
        description: 'Move to the cloud and cut hosting and maintenance overhead.',
        href: '/cloud-migration/small-business',
        icon: Sparkles,
      },
      {
        title: 'Odoo Integration',
        description: 'Connect your website to CRM, inventory, and accounting on one platform.',
        href: '/odoo-integration/small-business',
        icon: Building2,
      },
      {
        title: 'IT Outsourcing',
        description: 'A dedicated team to build and maintain your web products affordably.',
        href: '/it-outsourcing/small-business',
        icon: ShoppingCart,
      },
      {
        title: 'AI Consulting',
        description: 'Practical, low-risk ways to add AI to your business.',
        href: '/ai-consulting/small-business',
        icon: Bot,
      },
    ],
  },
  differentiators: {
    title: 'Why Small Businesses Choose Syntecho',
    items: [
      {
        title: 'Professional Scope for Small Businesses',
        description:
          'A documented scope focused on the functionality, content, and integrations the business actually needs.',
      },
      {
        title: 'Local SEO Foundations',
        description:
          'Technical SEO, location and service content structure, and supported Google Business Profile work are incorporated where included in scope.',
      },
      {
        title: 'Easy-to-Manage Content',
        description:
          'A CMS configured for agreed routine tasks such as editing text, updating images, and managing pages.',
      },
      {
        title: 'Direct Senior-Engineer Involvement',
        description:
          'Senior engineers are directly involved in discovery, implementation, and launch. Any post-launch website care is delivered under the agreed care plan.',
      },
    ],
  },
  process: {
    title: 'How It Works',
    steps: [
      {
        number: '01',
        title: 'Free Quote & Chat',
        description:
          'We learn about the business, audience, content, functionality, and budget parameters. Deliverable: a documented scope, launch plan, and quote.',
      },
      {
        number: '02',
        title: 'Design',
        description:
          'We design page structures and interfaces aligned with the brand, customer needs, and agreed conversion goals. Deliverable: an approved design preview.',
      },
      {
        number: '03',
        title: 'Build',
        description:
          'Senior engineers build a responsive, performance-focused, SEO-ready website or store. Deliverable: a working, reviewable version in staging.',
      },
      {
        number: '04',
        title: 'Review & Launch',
        description:
          'We complete agreed revisions, functional checks, technical SEO checks, accessibility checks, and launch preparation within the defined QA scope. Deliverable: a tested production release and agreed search-engine setup.',
      },
      {
        number: '05',
        title: 'Support',
        description:
          'Where selected, we provide ongoing website updates, backups, monitoring, performance work, and website security updates. Deliverable: an optional care plan with defined services and reporting.',
      },
    ],
  },
  techStack: {
    title: 'Technologies and Platforms We Use for Small-Business Websites',
    tabs: [
      { label: 'Website Platforms', items: ['WordPress', 'Modern site builders', 'Custom implementations where appropriate'] },
      { label: 'Frontend', items: ['React', 'Next.js', 'Responsive front-end implementation'] },
      { label: 'Online Store', items: ['Shopify', 'WooCommerce', 'Supported booking tools', 'Payment integrations'] },
      { label: 'SEO & Speed', items: ['Technical SEO', 'Local SEO', 'Google Business Profile support', 'Performance optimization'] },
      { label: 'Hosting & Care', items: ['Supported hosting', 'Backups', 'Website updates', 'Monitoring', 'Website security updates'] },
    ],
  },
  caseStudy: {
    title: 'Get a Professional Website Scoped for Your Small Business',
    description:
      'Tell us about your business, customers, current website, and required functionality. We’ll provide a clear, free quote with the proposed scope and launch plan.',
    href: '/work',
    ctaLabel: 'View Case Studies',
  },
  faq: {
    title: 'Questions About Small-Business Web Development',
    items: webDevelopmentSmallBusinessFaqs,
  },
}

export function WebDevelopmentSmallBusinessPageClient() {
  return <WebDevelopmentPage config={config} />
}
