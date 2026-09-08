'use client'

import {
  BarChart3,
  Bot,
  Building2,
  ShoppingCart,
  Smartphone,
  Sparkles,
} from 'lucide-react'
import { ITCompanyHero } from '@/components/it-company/it-company-hero'
import { CityHubTrustLine } from '@/components/city/city-hub-trust-line'
import { CityHubPainPoints } from '@/components/city/city-hub-pain-points'
import { CityHubServices } from '@/components/city/city-hub-services'
import { CityHubDifferentiators } from '@/components/city/city-hub-differentiators'
import { CityHubProcess } from '@/components/city/city-hub-process'
import { CityHubTechStack } from '@/components/city/city-hub-tech-stack'
import { CityHubCaseStudies } from '@/components/city/city-hub-case-studies'
import { CityHubFaqSection } from '@/components/city/city-hub-faq'
import { webDevelopmentNewYorkFaqs } from './content'

const trustStats = [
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
    sub: 'Built to support speed, search visibility, and measurable business outcomes',
    valueClassName: 'text-base md:text-lg',
  },
  {
    value: 'Design + Build',
    label: 'One Team',
    sub: 'Web strategy, UX, engineering, and delivery under one accountable partner',
    valueClassName: 'text-lg md:text-xl',
  },
]

const painPoints = [
  {
    title: 'Slow performance and excessive page weight',
    description:
      'Large assets, inefficient code, and weak technical foundations can increase load times, affect user experience, and limit search performance.',
  },
  {
    title: 'Strong visual design without a clear conversion path',
    description:
      'The experience may lack clear information hierarchy, calls to action, and user flows that support business goals.',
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
]

const services = [
  {
    title: 'Mobile App Development',
    description: 'Native and cross-platform apps to extend your web product.',
    href: '/mobile-app-development/new-york',
    icon: Smartphone,
  },
  {
    title: 'SaaS & Product Engineering',
    description: 'From MVP through multi-tenant product scaling.',
    href: '/saas-development/new-york',
    icon: Sparkles,
  },
  {
    title: 'Ecommerce Software Development',
    description: 'Custom storefronts, checkout, and commerce platforms.',
    href: '/ecommerce-software-development/new-york',
    icon: ShoppingCart,
  },
  {
    title: 'AI Software Development',
    description: 'Add intelligent features and automation to your web products.',
    href: '/ai-software-development/new-york',
    icon: Bot,
  },
  {
    title: 'Enterprise Software Development',
    description: 'Large-scale systems, integrations, and platform modernization.',
    href: '/enterprise-software-development/new-york',
    icon: Building2,
  },
  {
    title: 'Data Analytics',
    description: 'Turn product and user data into dashboards and insights.',
    href: '/data-analytics/new-york',
    icon: BarChart3,
  },
]

const differentiators = [
  {
    title: 'Direct Senior-Engineer Involvement',
    description:
      'The senior engineers involved in discovery remain directly involved in architecture, implementation, and delivery through launch.',
  },
  {
    title: 'Fast & SEO-Ready',
    description:
      'Websites are engineered for performance, Core Web Vitals, technical SEO, and search-engine accessibility from the beginning.',
  },
  {
    title: 'Built to Convert',
    description:
      'Design and development are aligned around clear user journeys, calls to action, and measurable conversion goals.',
  },
  {
    title: 'Maintainable and Transferable',
    description:
      'Clean code, documented implementation, and a CMS your team can use for routine content updates.',
  },
]

const processSteps = [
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
      'We complete functional, performance, technical SEO, accessibility, and cross-device checks and testing within the agreed QA scope before launch. Deliverable: a tested production release.',
  },
  {
    number: '05',
    title: 'Iterate & Optimize',
    description:
      'Where included in the engagement, the same team continues performance, UX, and conversion optimization after launch. Deliverable: prioritized, measurable improvements.',
  },
]

const techTabs = [
  {
    label: 'Frontend',
    items: ['React', 'Next.js', 'Vue', 'Nuxt', 'TypeScript', 'Tailwind CSS'],
  },
  {
    label: 'CMS',
    items: ['WordPress', 'Sanity', 'Contentful', 'Strapi', 'Headless CMS'],
  },
  {
    label: 'E-commerce',
    items: ['Shopify', 'Shopify Hydrogen', 'Custom cart experiences', 'Stripe'],
  },
  {
    label: 'Backend / API',
    items: ['Node.js', 'Python', 'Headless APIs', 'GraphQL'],
  },
  {
    label: 'Performance / SEO',
    items: ['Core Web Vitals', 'SSR and SSG', 'CDN delivery', 'Structured data', 'Analytics'],
  },
  {
    label: 'Hosting / DevOps',
    items: ['Vercel', 'Netlify', 'AWS', 'CI/CD'],
  },
]

export function WebDevelopmentNewYorkPageClient() {
  return (
    <>
      <ITCompanyHero
        breadcrumbLabel="Web Development in New York"
        badge="Web Development Company · NYC"
        heading="Web Development Company in New York for Scalable Digital Products"
        description="New York businesses need websites and web applications that are fast, accessible, easy to manage, and aligned with measurable business goals. Syntecho provides web development services for New York companies, with senior engineers delivering custom websites, web applications, e-commerce platforms, and CMS solutions designed for performance, search visibility, and conversion."
        bullets={[
          'Websites, web applications, and e-commerce platforms built with direct senior-engineer involvement',
          'Responsive, performance-focused, and SEO-ready experiences designed to support conversion',
          'Custom development and modern CMS solutions, from marketing websites to web platforms',
        ]}
        ctaLabel="Get a Free Consultation"
        ctaMicrocopy="Free project consultation · Response within 1 business day"
        trustStats={trustStats}
      />
      <CityHubTrustLine text="Web development for New York businesses, covering responsive websites, web applications, e-commerce, and CMS solutions with direct senior-engineer involvement. One accountable team combines web strategy, UX, engineering, performance, and SEO-ready implementation for New York businesses." />
      <CityHubPainPoints
        title="Common Website Performance and Delivery Challenges"
        description="A website may look polished while still underperforming in speed, search visibility, usability, or conversion. These are some of the challenges we are often asked to address."
        items={painPoints}
        footer="Each challenge involves delivery ownership, technical quality, maintainability, and measurable performance. An experienced web development company should address all four through a coordinated process."
      />
      <CityHubServices
        title="Our Web Development Services in New York"
        description="Web strategy, design, engineering, and optimization delivered through six dedicated service areas."
        services={services}
      />
      <CityHubDifferentiators
        title="What Sets Syntecho Apart as a Web Development Company in New York"
        items={differentiators}
      />
      <CityHubProcess title="How We Build" steps={processSteps} />
      <CityHubTechStack title="Technologies and Platforms We Use for Web Products" tabs={techTabs} />
      <CityHubCaseStudies
        title="Build a New York Website Designed for Speed, Search Visibility, and Conversion"
        description="Tell us whether you need a new website, redesign, e-commerce experience, CMS, or web application. A senior engineer will help define the scope before a proposal is prepared."
        href="/work"
        ctaLabel="View Case Studies"
      />
      <CityHubFaqSection
        title="Questions About Web Development in New York"
        faqs={webDevelopmentNewYorkFaqs}
      />
    </>
  )
}
