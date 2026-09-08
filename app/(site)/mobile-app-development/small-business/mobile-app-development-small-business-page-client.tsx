'use client'

import {
  BarChart3,
  Bot,
  Cloud,
  Globe,
  Settings,
  Users,
} from 'lucide-react'
import { MobileAppDevelopmentPage } from '@/components/mobile-app/mobile-app-development-page'
import { mobileAppDevelopmentSmallBusinessFaqs } from './content'

const config = {
  hero: {
    breadcrumbLabel: 'Mobile App Development for Small Business',
    badge: 'Mobile App Development for Small Business',
    heading: 'Small Business Mobile App Development Company in the USA',
    description:
      'A focused mobile app can make booking, loyalty, ordering, payments, and customer communication easier to manage. Syntecho builds professional iOS, Android, and cross-platform apps for small businesses, with features and technical scope aligned to the business need.',
    bullets: [
      'A focused iOS / Android app that does what your business needs',
      'Focused scope and efficient delivery: start with what matters',
      'Professional and stable: designed for App Store and Google Play submission',
    ],
    ctaLabel: 'Get a Free Consultation',
    ctaMicrocopy: 'Free project consultation · Response within 1 business day',
    trustStats: [
      {
        value: '50+ Small Business Apps Launched',
        valueClassName: 'text-lg md:text-xl',
      },
      {
        value: 'Focused Delivery: First Version',
        valueClassName: 'text-base md:text-lg',
      },
      {
        value: 'iOS & Android: Both Covered',
        valueClassName: 'text-base md:text-lg',
      },
      {
        value: 'Budget-Conscious Project Scope',
        valueClassName: 'text-base md:text-lg',
      },
    ],
  },
  trustLine:
    'Small businesses benefit from a clearly defined app scope, experienced engineering, and a delivery plan aligned with operational priorities and budget.',
  painPoints: {
    title: 'Common Barriers to Small Business App Development',
    description:
      'Small businesses may delay an app project because the scope, cost, technical requirements, or post-launch responsibilities are unclear. These are common concerns that can be addressed through focused planning.',
    items: [
      {
        title: 'The proposed scope exceeds the business need',
        description:
          'A proposal may include more features, infrastructure, or delivery complexity than the business currently requires.',
      },
      {
        title: 'Unclear project starting point',
        description:
          'The business has an idea but needs help defining realistic features, priorities, costs, and delivery stages.',
      },
      {
        title: 'Template and no-code platform limitations',
        description:
          'A template-based app may not reflect the brand, workflow, integrations, or customer experience the business requires.',
      },
      {
        title: 'Unclear post-launch maintenance',
        description:
          'The business needs a clear plan for OS updates, fixes, support, and future feature changes after launch.',
      },
    ],
    footer:
      'These concerns are easier to manage when the app scope, delivery process, launch requirements, and maintenance plan are defined from the start.',
  },
  services: {
    title: 'Mobile App Development Services for Small Business',
    description:
      'Beyond the app — web, automation, and data sized for growing businesses.',
    items: [
      {
        title: 'Web Development',
        description: 'Websites and web apps that pair with your mobile product.',
        href: '/web-development/small-business',
        icon: Globe,
      },
      {
        title: 'Data Analytics',
        description: 'Turn app and customer data into clear, actionable reporting.',
        href: '/data-analytics/small-business',
        icon: BarChart3,
      },
      {
        title: 'Cloud Migration',
        description: 'Reliable, low-maintenance cloud hosting for your app backend.',
        href: '/cloud-migration/small-business',
        icon: Cloud,
      },
      {
        title: 'Odoo Integration',
        description: 'Connect your app to CRM, inventory, and accounting on one platform.',
        href: '/odoo-integration/small-business',
        icon: Settings,
      },
      {
        title: 'IT Outsourcing',
        description: 'A dedicated team to build and maintain your apps affordably.',
        href: '/it-outsourcing/small-business',
        icon: Users,
      },
      {
        title: 'AI Consulting',
        description: 'Practical, low-risk ways to add AI to your app and business.',
        href: '/ai-consulting/small-business',
        icon: Bot,
      },
    ],
  },
  differentiators: {
    title: 'Why Small Businesses Choose Syntecho',
    items: [
      {
        title: 'Professional Scope for Small Business',
        description:
          'A professional app with features, architecture, and delivery scope aligned to the business case and available budget.',
      },
      {
        title: 'Start Focused',
        description:
          'We prioritize the most important workflows first, reducing initial complexity and supporting an earlier, more focused release.',
      },
      {
        title: 'Built for Ongoing Use',
        description:
          'Stable apps designed for store submission, production use, and future iOS and Android compatibility updates.',
      },
      {
        title: 'Senior Engineering and Support',
        description:
          'Senior engineers remain accessible through planning, development, release, and post-launch support.',
      },
    ],
  },
  process: {
    title: 'How It Works',
    steps: [
      {
        number: '01',
        title: 'Discovery & Scope',
        description:
          'We learn about the business, users, goals, required features, and budget. Deliverable: an agreed scope, delivery plan, and project proposal.',
      },
      {
        number: '02',
        title: 'Design',
        description:
          'We design clear user flows and screens around the customer journey and business workflow. Deliverable: approved designs and a prototype.',
      },
      {
        number: '03',
        title: 'Build',
        description:
          'Senior engineers build a focused first version. Deliverable: testable builds through TestFlight or internal distribution.',
      },
      {
        number: '04',
        title: 'Review & Launch',
        description:
          'You review the app, we address agreed changes, and then we prepare and manage App Store and Google Play submission. Deliverable: a release-ready app, store submission, and launch support.',
      },
      {
        number: '05',
        title: 'Support',
        description:
          'We provide optional app maintenance, OS compatibility updates, fixes, and feature support. Deliverable: an agreed post-launch support plan.',
      },
    ],
  },
  techStack: {
    title: 'Technologies and Platforms We Use for Mobile Products',
    tabs: [
      {
        label: 'App Platforms',
        items: ['iOS (Swift)', 'Android (Kotlin)', 'cross-platform (React Native / Flutter)'],
      },
      {
        label: 'Cross-Platform Options',
        items: [
          'One shared codebase for both platforms where it fits the product and reduces duplicated development effort',
        ],
      },
      {
        label: 'Common Features',
        items: ['Booking', 'payments', 'loyalty', 'push notifications', 'maps'],
      },
      {
        label: 'Backend',
        items: [
          'Firebase and cloud backends selected for the product scope, integrations, and operating requirements',
        ],
      },
      {
        label: 'Release & Support',
        items: [
          'App Store and Google Play submission',
          'app updates',
          'crash reporting',
          'analytics',
        ],
      },
    ],
  },
  caseStudy: {
    title: 'Get a Mobile App That Fits Your Business and Budget.',
    description:
      'Tell us about your business, users, and app idea. Senior engineers will help define the initial features, platforms, timeline, and delivery approach before we prepare a proposal.',
    href: '/work',
    ctaLabel: 'View Case Studies',
  },
  faq: {
    title: 'Questions About Mobile App Development for Small Business',
    items: mobileAppDevelopmentSmallBusinessFaqs,
  },
  finalCta: {
    title: 'Get a Mobile App That Fits Your Business and Budget.',
    description:
      'Tell us about your business, users, and app idea. Senior engineers will help define the initial features, platforms, timeline, and delivery approach before we prepare a proposal.',
  },
}

export function MobileAppDevelopmentSmallBusinessPageClient() {
  return <MobileAppDevelopmentPage config={config} />
}
