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
import { webDevelopmentClevelandFaqs } from './content'

const config: WebDevelopmentPageConfig = {
  hero: {
    breadcrumbLabel: 'Web Development in Cleveland',
    badge: 'Web Development Company · Cleveland',
    heading: 'Web Development Company in Cleveland for Scalable Digital Products',
    description:
      'Cleveland and Northeast Ohio businesses need websites and web applications that are fast, accessible, easy to manage, and supported after launch. Syntecho provides web development services for Cleveland-area companies, with senior engineers delivering custom websites, web applications, e-commerce platforms, CMS solutions, and ongoing website care. The same senior engineers remain involved after launch to provide ongoing website care and improvement.',
    bullets: [
      'Websites, web applications, and e-commerce platforms built with direct senior-engineer involvement',
      'Responsive, performance-focused, and SEO-ready experiences designed to support lead generation',
      'The same senior engineers remain involved after launch for ongoing website care and improvement',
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
        value: 'Performance, SEO & Lead-Generation Focus',
        label: 'Core Strengths',
        sub: 'Built to support speed, search visibility, and qualified inquiries',
        valueClassName: 'text-base md:text-lg',
      },
      {
        value: 'Same Senior Team After Launch',
        label: 'Continuity',
        sub: 'Ongoing website care and improvement stay with the same senior engineers',
        valueClassName: 'text-base md:text-lg',
      },
    ],
  },
  trustLine:
    'Web development for Cleveland and Northeast Ohio businesses, covering responsive websites, web applications, e-commerce, CMS solutions, and ongoing website care with continued senior-engineer involvement. One accountable team combines web strategy, UX, engineering, performance, and ongoing website care for Cleveland-area businesses.',
  painPoints: {
    title: 'Common Website Performance and Support Challenges',
    description:
      'A website may look polished while still underperforming in speed, search visibility, usability, lead generation, or post-launch maintenance. These are some of the challenges Cleveland and Northeast Ohio businesses ask us to address.',
    items: [
      {
        title: 'Slow performance and excessive page weight',
        description:
          'Large assets, inefficient code, and weak technical foundations can increase load times, affect user experience, and limit search performance.',
      },
      {
        title: 'No clear path from visit to inquiry',
        description:
          'The experience may lack clear information hierarchy, calls to action, and user flows that support qualified inquiries.',
      },
      {
        title: 'Limited continuity after launch',
        description:
          'After launch, ownership may become unclear and routine updates, performance work, and website security updates may be delayed.',
      },
      {
        title: 'A rigid platform or theme that is difficult to maintain',
        description:
          'A restrictive implementation can make routine content updates, new pages, and future development unnecessarily dependent on the original vendor.',
      },
    ],
    footer:
      'Each challenge involves delivery ownership, technical quality, maintainability, and continuity after launch. An experienced web development company should address all four through a coordinated process.',
  },
  services: {
    title: 'Our Web Development Services in Cleveland',
    description:
      'Web strategy, design, engineering, optimization, and ongoing website care delivered through six dedicated service areas.',
    items: [
      {
        title: 'Mobile App Development',
        description: 'Native and cross-platform apps to extend your web product.',
        href: '/mobile-app-development/cleveland',
        icon: Smartphone,
      },
      {
        title: 'SaaS & Product Engineering',
        description: 'From MVP through multi-tenant product scaling.',
        href: '/saas-development/cleveland',
        icon: Sparkles,
      },
      {
        title: 'Ecommerce Software Development',
        description: 'Custom storefronts, checkout, and commerce platforms.',
        href: '/ecommerce-software-development/cleveland',
        icon: ShoppingCart,
      },
      {
        title: 'AI Software Development',
        description: 'Add intelligent features and automation to your web products.',
        href: '/ai-software-development/cleveland',
        icon: Bot,
      },
      {
        title: 'Enterprise Software Development',
        description: 'Large-scale systems, integrations, and platform modernization.',
        href: '/enterprise-software-development/cleveland',
        icon: Building2,
      },
      {
        title: 'Data Analytics',
        description: 'Turn product and user data into dashboards and insights.',
        href: '/data-analytics/cleveland',
        icon: BarChart3,
      },
    ],
  },
  differentiators: {
    title: 'What Sets Syntecho Apart as a Cleveland Web Development Company',
    items: [
      {
        title: 'Direct Senior-Engineer Involvement',
        description:
          'The senior engineers involved in discovery remain directly involved in architecture, implementation, and delivery through launch.',
      },
      {
        title: 'The Same Senior Engineers Stay Involved',
        description:
          'The senior engineers who build your website remain involved after launch to provide ongoing website care, maintenance, and improvement.',
      },
      {
        title: 'Fast & SEO-Ready',
        description:
          'Websites are engineered for performance, Core Web Vitals, technical SEO, and crawlability from the beginning.',
      },
      {
        title: 'Designed to Support Lead Generation',
        description:
          'Design and development are aligned around clear user journeys, calls to action, and defined inquiry goals.',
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
          'We define business goals, target audiences, requirements, and success criteria. Deliverable: documented scope, sitemap, and project plan.',
      },
      {
        number: '02',
        title: 'Design & UX',
        description:
          'We design page structures, interfaces, and user flows around usability and inquiry goals. Deliverable: approved designs and an interactive prototype.',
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
          'We complete functional, performance, technical SEO, accessibility, and cross-device checks and testing within the agreed QA scope before launch. Deliverable: a tested production release.',
      },
      {
        number: '05',
        title: 'Website Care & Optimization',
        description:
          'The same senior engineers remain involved after launch for ongoing website maintenance, performance work, updates, and agreed website security updates. Deliverable: a defined care plan, implemented updates, monitoring, and reporting.',
      },
    ],
  },
  techStack: {
    title: 'Technologies and Platforms We Use for Web Products',
    tabs: [
      { label: 'Frontend', items: ['React', 'Next.js', 'Vue', 'Nuxt', 'TypeScript', 'Tailwind CSS'] },
      { label: 'CMS', items: ['WordPress', 'Sanity', 'Contentful', 'Strapi', 'Headless CMS'] },
      { label: 'E-commerce', items: ['Shopify', 'Custom cart experiences', 'Stripe'] },
      { label: 'Backend / API', items: ['Node.js', 'Python', 'Headless APIs', 'GraphQL'] },
      { label: 'Performance / SEO', items: ['Core Web Vitals', 'SSR and SSG', 'CDN delivery', 'Structured data', 'Analytics'] },
      { label: 'Hosting / DevOps', items: ['Vercel', 'Netlify', 'AWS', 'CI/CD'] },
    ],
  },
  caseStudy: {
    title: 'Build a Cleveland Website Designed for Performance and Long-Term Support',
    description:
      'Tell us whether you need a new website, redesign, e-commerce experience, CMS, web application, or ongoing website care. Senior engineers will help define the scope and remain involved through delivery and after launch.',
    href: '/work',
    ctaLabel: 'View Case Studies',
  },
  faq: {
    title: 'Questions About Web Development in Cleveland',
    items: webDevelopmentClevelandFaqs,
  },
}

export function WebDevelopmentClevelandPageClient() {
  return <WebDevelopmentPage config={config} />
}
