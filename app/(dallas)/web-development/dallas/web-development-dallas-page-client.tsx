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
import { webDevelopmentDallasFaqs } from './content'

const config: WebDevelopmentPageConfig = {
  hero: {
    breadcrumbLabel: 'Web Development in Dallas',
    badge: 'Web Development Company · Dallas',
    heading: 'Web Development Company in Dallas for Scalable Digital Products',
    description:
      'Dallas and DFW businesses need websites and web applications that are fast, accessible, easy to manage, and prepared for changing traffic and functionality requirements. Syntecho provides web development services for Dallas-area companies, with senior engineers delivering custom websites, web applications, e-commerce platforms, and CMS solutions designed for performance, search visibility, conversion goals, and scalability requirements identified during discovery.',
    bullets: [
      'Websites, web applications, and e-commerce platforms built with direct senior-engineer involvement',
      'Responsive, performance-focused, and SEO-ready experiences designed to support conversion and growth',
      'Custom development and modern CMS solutions, from marketing websites to web platforms',
    ],
    ctaLabel: 'Get a Free Consultation',
    ctaMicrocopy: 'Free project consultation · Response within 1 business day',
    trustStats: [
      { value: '50+', label: 'Sites & Web Apps Launched', sub: 'Across marketing sites, portals, and scalable web products' },
      {
        value: 'Direct Senior-Engineer Involvement',
        label: 'Delivery Model',
        sub: 'Senior engineers stay involved from discovery through implementation',
        valueClassName: 'text-base md:text-lg',
      },
      {
        value: 'Performance, SEO & Conversion Focus',
        label: 'Core Strengths',
        sub: 'Built to support speed, search visibility, and measurable conversion outcomes',
        valueClassName: 'text-base md:text-lg',
      },
      {
        value: 'DFW Growth & Scalability Focus',
        label: 'Planning',
        sub: 'Architecture is scoped around growth, changing traffic, and future functionality',
        valueClassName: 'text-base md:text-lg',
      },
    ],
  },
  trustLine:
    'Web development for Dallas and DFW businesses, covering responsive websites, web applications, e-commerce, and CMS solutions with direct senior-engineer involvement. One accountable team combines web strategy, UX, engineering, performance, and scalability planning for Dallas-area businesses.',
  painPoints: {
    title: 'Common Website Performance and Scalability Challenges',
    description:
      'A website may look polished while still underperforming in speed, search visibility, conversion, maintainability, or scalability. These are some of the challenges Dallas and DFW businesses ask us to address.',
    items: [
      {
        title: 'Slow performance and excessive page weight',
        description:
          'Large assets, inefficient code, and weak technical foundations can increase load times, affect user experience, and limit search performance.',
      },
      {
        title: 'Weak conversion paths and limited scalability',
        description:
          'The experience may lack clear calls to action, while the underlying architecture may not be prepared for increased traffic, integrations, or new functionality.',
      },
      {
        title: 'A rigid platform or theme that is difficult to maintain',
        description:
          'A restrictive implementation can make routine content updates, new pages, and future development unnecessarily dependent on the original vendor.',
      },
      {
        title: 'Unexpected changes in team seniority',
        description:
          'The team presented during sales may not remain directly involved in architecture, implementation, and delivery.',
      },
    ],
    footer:
      'Each challenge involves delivery ownership, technical quality, maintainability, conversion, and scalability. An experienced web development company should address these areas through a coordinated process.',
  },
  services: {
    title: 'Our Web Development Services in Dallas',
    description: 'Web strategy, design, engineering, and optimization delivered through six dedicated service areas.',
    items: [
      {
        title: 'Mobile App Development',
        description: 'Native and cross-platform apps to extend your web product.',
        href: '/mobile-app-development/dallas',
        icon: Smartphone,
      },
      {
        title: 'SaaS & Product Engineering',
        description: 'From MVP through multi-tenant product scaling.',
        href: '/saas-development/dallas',
        icon: Sparkles,
      },
      {
        title: 'Ecommerce Software Development',
        description: 'Custom storefronts, checkout, and commerce platforms.',
        href: '/ecommerce-software-development/dallas',
        icon: ShoppingCart,
      },
      {
        title: 'AI Software Development',
        description: 'Add intelligent features and automation to your web products.',
        href: '/ai-software-development/dallas',
        icon: Bot,
      },
      {
        title: 'Enterprise Software Development',
        description: 'Large-scale systems, integrations, and platform modernization.',
        href: '/enterprise-software-development/dallas',
        icon: Building2,
      },
      {
        title: 'Data Analytics',
        description: 'Turn product and user data into dashboards and insights.',
        href: '/data-analytics/dallas',
        icon: BarChart3,
      },
    ],
  },
  differentiators: {
    title: 'What Sets Syntecho Apart as a Dallas Web Development Company',
    items: [
      {
        title: 'Direct Senior-Engineer Involvement',
        description:
          'The senior engineers involved in discovery remain directly involved in architecture, implementation, and delivery through launch.',
      },
      {
        title: 'Fast & SEO-Ready',
        description:
          'Websites are engineered for performance, Core Web Vitals, technical SEO, and crawlability from the beginning.',
      },
      {
        title: 'Designed for Conversion and Scalability',
        description:
          'Design and development are aligned around clear user journeys, conversion goals, and architecture designed around agreed traffic, data, integration, and functionality requirements.',
      },
      {
        title: 'Maintainable and Transferable',
        description:
          'Clean code, documented implementation, and a CMS your team can use for routine content updates.',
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
          'We define business goals, target audiences, requirements, scalability requirements and assumptions, and success criteria. Deliverable: documented scope, sitemap, and project plan.',
      },
      {
        number: '02',
        title: 'Design & UX',
        description:
          'We design page structures, interfaces, and user flows around usability and conversion goals. Deliverable: approved designs and an interactive prototype.',
      },
      {
        number: '03',
        title: 'Build',
        description:
          'Senior engineers build responsive, performance-focused, SEO-ready pages and functionality. Deliverable: a working, reviewable website or web application in staging.',
      },
      {
        number: '04',
        title: 'QA & Launch',
        description:
          'We complete functional, performance, technical SEO, accessibility, load and scalability testing against agreed targets, and cross-device checks within the defined QA scope before launch. Deliverable: a tested production release.',
      },
      {
        number: '05',
        title: 'Iterate & Optimize',
        description:
          'Where included in the engagement, we continue performance, UX, conversion, and scalability optimization after launch. Deliverable: a prioritized optimization backlog, implemented changes, and measurement reporting.',
      },
    ],
  },
  techStack: {
    title: 'Technologies and Platforms We Use for Web Products',
    tabs: [
      { label: 'Frontend', items: ['React', 'Next.js', 'Vue', 'Nuxt', 'TypeScript', 'Tailwind CSS'] },
      { label: 'CMS', items: ['WordPress', 'Sanity', 'Contentful', 'Strapi', 'Headless CMS'] },
      { label: 'E-commerce', items: ['Shopify', 'Shopify Hydrogen', 'Custom cart experiences', 'Stripe'] },
      { label: 'Backend / API', items: ['Node.js', 'Python', 'Headless APIs', 'GraphQL'] },
      { label: 'Performance / SEO', items: ['Core Web Vitals', 'SSR and SSG', 'CDN delivery', 'Structured data', 'Analytics'] },
      { label: 'Hosting / DevOps', items: ['Vercel', 'Netlify', 'AWS', 'CI/CD'] },
    ],
  },
  caseStudy: {
    title: 'Build a Dallas Website Designed for Performance, Conversion, and Scalability',
    description:
      'Tell us whether you need a new website, redesign, e-commerce experience, CMS, or web application. A senior engineer will help define the scope and scalability requirements before a proposal is prepared.',
    href: '/work',
    ctaLabel: 'View Case Studies',
  },
  faq: {
    title: 'Questions About Web Development in Dallas',
    items: webDevelopmentDallasFaqs,
  },
}

export function WebDevelopmentDallasPageClient() {
  return <WebDevelopmentPage config={config} />
}
