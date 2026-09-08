'use client'

import {
  Bot,
  Building2,
  Globe,
  Landmark,
  ShoppingCart,
  Sparkles,
} from 'lucide-react'
import { MobileAppDevelopmentPage } from '@/components/mobile-app/mobile-app-development-page'
import { mobileAppDevelopmentDallasFaqs } from './content'

const config = {
  hero: {
    breadcrumbLabel: 'Mobile App Development in Dallas',
    badge: 'Mobile App Development Company · Dallas',
    heading: 'Mobile App Development Company for iOS & Android Experiences in Dallas',
    description:
      'A strong app idea still depends on stable, responsive execution and an architecture that can support growth. Syntecho is a Dallas mobile app development company building iOS, Android, and cross-platform apps with senior engineers, designed to ship, perform, and scale with the product.',
    bullets: [
      'Native iOS, native Android, and cross-platform apps (React Native / Flutter)',
      'Built to ship: fast, stable, and ready for App Store and Google Play submission',
      'Built to scale: architecture designed to support growth from MVP to enterprise-scale use',
    ],
    ctaLabel: 'Get a Free Consultation',
    ctaMicrocopy: 'Free app consultation · Response within 1 business day',
    trustStats: [
      {
        value: '50+ Apps Released to App Stores',
        valueClassName: 'text-lg md:text-xl',
      },
      {
        value: 'Senior Engineers: Direct Project Involvement',
        valueClassName: 'text-base md:text-lg',
      },
      {
        value: 'iOS · Android · Cross-Platform',
        valueClassName: 'text-base md:text-lg',
      },
      {
        value: 'DFW: MVP to Enterprise Growth',
        valueClassName: 'text-base md:text-lg',
      },
    ],
  },
  trustLine:
    'Syntecho combines senior engineering involvement with a focus on stable releases, scalable architecture, performance, and structured store submission support.',
  painPoints: {
    title: 'Common Risks in Dallas App Development Projects',
    description:
      'Mobile projects can lose momentum when stability, performance, store requirements, or scalability are addressed too late. These are common areas where Dallas-Fort Worth companies ask us to help.',
    items: [
      {
        title: 'Stability issues and crashes',
        description:
          'An app may work in testing but still crash on real devices, affecting user experience and store ratings.',
      },
      {
        title: 'Performance issues under load',
        description:
          'An app may perform well with a small user base but slow down or become unstable as traffic and usage increase.',
      },
      {
        title: 'Store review delays',
        description:
          'Missing platform requirements or submission details can delay review and postpone the planned release.',
      },
      {
        title: 'Limited senior engineering continuity',
        description:
          'Senior engineers may be present during initial discussions but less involved during delivery, creating gaps in technical oversight.',
      },
    ],
    footer:
      'These challenges are easier to prevent when engineering, QA, performance, store submission, and scaling plans are coordinated from the start.',
  },
  services: {
    title: 'Our Mobile App Development Services in Dallas',
    description:
      'Beyond the app — web, product, AI, and platform engineering for Dallas businesses.',
    items: [
      {
        title: 'Web Development',
        description: 'Web applications and platforms that pair with your mobile product.',
        href: '/web-development/dallas',
        icon: Globe,
      },
      {
        title: 'SaaS & Product Engineering',
        description: 'From MVP through multi-tenant product scaling.',
        href: '/saas-development/dallas',
        icon: Sparkles,
      },
      {
        title: 'AI Software Development',
        description: 'Add intelligent features and automation to your mobile products.',
        href: '/ai-software-development/dallas',
        icon: Bot,
      },
      {
        title: 'Ecommerce Software Development',
        description: 'Mobile commerce, checkout, and storefront platforms.',
        href: '/ecommerce-software-development/dallas',
        icon: ShoppingCart,
      },
      {
        title: 'FinTech Software Development',
        description: 'Payments, wallets, and financial apps for the Dallas market.',
        href: '/fintech-software-development/dallas',
        icon: Landmark,
      },
      {
        title: 'Enterprise Software Development',
        description: 'Large-scale systems and integrations behind your apps.',
        href: '/enterprise-software-development/dallas',
        icon: Building2,
      },
    ],
  },
  differentiators: {
    title: 'What Sets Syntecho Apart in Dallas Mobile App Development',
    items: [
      {
        title: 'Senior Engineers, Start to Finish',
        description:
          'Senior engineers remain involved from planning through release, performance optimization, and scaling.',
      },
      {
        title: 'Built to Ship',
        description:
          'Stable, performant apps designed for App Store and Google Play submission and real-world use.',
      },
      {
        title: 'Built to Scale',
        description:
          'Architecture designed to support growth from an MVP to enterprise-scale usage.',
      },
      {
        title: 'Native or Cross-Platform',
        description:
          'We select native or cross-platform development based on your users, product requirements, timeline, and budget.',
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
          'We define the product goals, users, features, target platforms, and expected growth. Deliverable: scope and roadmap.',
      },
      {
        number: '02',
        title: 'UX/UI Design',
        description:
          'We design mobile-first user flows and screens. Deliverable: approved designs and an interactive prototype.',
      },
      {
        number: '03',
        title: 'Build',
        description:
          'Senior engineers build the app using a native or cross-platform approach with scalability in mind. Deliverable: testable builds through TestFlight or internal distribution.',
      },
      {
        number: '04',
        title: 'QA & Store Submission',
        description:
          'Device testing, performance validation, and App Store and Google Play submission. Deliverable: a release-ready app, store submission, and launch support.',
      },
      {
        number: '05',
        title: 'Scale & Grow',
        description:
          'Performance optimization, scaling, and new features as usage grows. Deliverable: ongoing releases and capacity improvements.',
      },
    ],
  },
  techStack: {
    title: 'Technologies and Platforms We Use for Mobile Products',
    tabs: [
      {
        label: 'iOS',
        items: ['Swift', 'SwiftUI', 'UIKit', 'Xcode'],
      },
      {
        label: 'Android',
        items: ['Kotlin', 'Jetpack Compose', 'Android Studio'],
      },
      {
        label: 'Cross-Platform',
        items: ['React Native', 'Flutter', 'Expo'],
      },
      {
        label: 'Backend / Scale',
        items: ['Node.js', 'Python', 'Firebase', 'GraphQL', 'scalable cloud backends'],
      },
      {
        label: 'Native Features',
        items: ['Push notifications', 'Offline', 'Camera', 'GPS', 'Payments', 'Biometrics'],
      },
      {
        label: 'DevOps / Release',
        items: [
          'CI/CD with Fastlane',
          'TestFlight',
          'Play Console',
          'Crash reporting',
          'Analytics',
          'Monitoring',
        ],
      },
    ],
  },
  caseStudy: {
    title: 'Build a Dallas App That Ships, Performs, and Scales.',
    description:
      'Tell us about your app idea or existing product. Senior engineers will help define the platforms, features, timeline, scaling requirements, and delivery approach before we prepare a proposal.',
    href: '/work',
    ctaLabel: 'View Case Studies',
  },
  faq: {
    title: 'Questions About Mobile App Development in Dallas',
    items: mobileAppDevelopmentDallasFaqs,
  },
  finalCta: {
    title: 'Build a Dallas App That Ships, Performs, and Scales.',
    description:
      'Tell us about your app idea or existing product. Senior engineers will help define the platforms, features, timeline, scaling requirements, and delivery approach before we prepare a proposal.',
  },
}

export function MobileAppDevelopmentDallasPageClient() {
  return <MobileAppDevelopmentPage config={config} />
}
