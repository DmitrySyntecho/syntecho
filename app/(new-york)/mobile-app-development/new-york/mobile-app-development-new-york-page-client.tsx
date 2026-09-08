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
import { mobileAppDevelopmentNewYorkFaqs } from './content'

const config = {
  hero: {
    breadcrumbLabel: 'Mobile App Development in New York',
    badge: 'Mobile App Development Company · NYC',
    heading: 'Mobile App Development Company for iOS & Android Experiences in New York',
    description:
      'A strong app idea still depends on stable, responsive execution. Syntecho is a New York mobile app development company building iOS, Android, and cross-platform apps with senior engineers, designed to ship, perform, and meet App Store and Google Play requirements.',
    bullets: [
      'Native iOS, native Android, and cross-platform apps (React Native / Flutter)',
      'Built to ship: fast, stable, and ready for App Store and Google Play submission',
      'From MVP to scale, with senior engineers involved from start to finish',
    ],
    ctaLabel: 'Get a Free Consultation',
    ctaMicrocopy: 'Free app consultation · Response within 1 business day',
    trustStats: [
      {
        value: '50+',
        label: 'Apps Released to App Stores',
        sub: 'Across iOS, Android, and cross-platform delivery',
      },
      {
        value: 'Senior Engineers: Direct Project Involvement',
        label: 'Delivery Model',
        sub: 'Senior engineers stay involved from planning through release',
        valueClassName: 'text-base md:text-lg',
      },
      {
        value: 'iOS · Android · Cross-Platform',
        label: 'Build Options',
        sub: 'Native and cross-platform delivery matched to product requirements',
        valueClassName: 'text-base md:text-lg',
      },
      {
        value: 'One Team from MVP to Scale',
        label: 'Product Lifecycle',
        sub: 'The same partner supports launch, iteration, and growth',
        valueClassName: 'text-lg md:text-xl',
      },
    ],
  },
  trustLine:
    'Syntecho combines senior engineering involvement with a focus on stable releases, responsive performance, and successful store submission.',
  painPoints: {
    title: 'Common Risks in New York App Development Projects',
    description:
      'Mobile projects can lose momentum when stability, performance, store requirements, or engineering continuity are addressed too late. These are common areas where clients ask us to help.',
    items: [
      {
        title: 'Stability issues and crashes',
        description:
          'An app may work in testing but still crash on real devices, affecting user experience and store ratings.',
      },
      {
        title: 'Store review delays',
        description:
          'Missing platform requirements or submission details can delay review and postpone the planned release.',
      },
      {
        title: 'Slow performance and high battery usage',
        description:
          'The app may perform well in a demo but lag or consume excessive battery on production devices.',
      },
      {
        title: 'Limited senior engineering continuity',
        description:
          'Senior engineers may be present during initial discussions but less involved during delivery, creating gaps in technical oversight.',
      },
    ],
    footer:
      'These challenges are easier to prevent when engineering, QA, performance, and release planning are coordinated from the start.',
  },
  services: {
    title: 'Our Mobile App Development Services in New York',
    description:
      'End-to-end mobile app development with direct involvement from senior engineers.',
    items: [
      {
        title: 'Web Development',
        description: 'Web applications and platforms that pair with your mobile product.',
        href: '/web-development/new-york',
        icon: Globe,
      },
      {
        title: 'SaaS & Product Engineering',
        description: 'From MVP through multi-tenant product scaling.',
        href: '/saas-development/new-york',
        icon: Sparkles,
      },
      {
        title: 'AI Software Development',
        description: 'Add intelligent features and automation to your mobile products.',
        href: '/ai-software-development/new-york',
        icon: Bot,
      },
      {
        title: 'Ecommerce Software Development',
        description: 'Mobile commerce, checkout, and storefront platforms.',
        href: '/ecommerce-software-development/new-york',
        icon: ShoppingCart,
      },
      {
        title: 'FinTech Software Development',
        description: 'Payments, wallets, and financial apps for the New York market.',
        href: '/fintech-software-development/new-york',
        icon: Landmark,
      },
      {
        title: 'Enterprise Software Development',
        description: 'Large-scale systems and integrations behind your apps.',
        href: '/enterprise-software-development/new-york',
        icon: Building2,
      },
    ],
  },
  differentiators: {
    title: 'What Sets Syntecho Apart in Mobile App Development',
    items: [
      {
        title: 'Senior Engineers, Start to Finish',
        description:
          'Senior engineers remain involved from planning through release and scaling.',
      },
      {
        title: 'Built to Ship',
        description:
          'Stable, performant apps designed for App Store and Google Play submission and real-world use.',
      },
      {
        title: 'Native or Cross-Platform',
        description:
          'We select native or cross-platform development based on your users, product requirements, timeline, and budget.',
      },
      {
        title: 'From MVP to Scale',
        description:
          'Launch a focused first version, then scale features and infrastructure as adoption grows.',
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
          'We define the product goals, users, features, and target platforms: iOS, Android, or both. Deliverable: scope and roadmap.',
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
          'Senior engineers build the app using a native or cross-platform approach. Deliverable: testable builds through TestFlight or internal distribution.',
      },
      {
        number: '04',
        title: 'QA & Store Submission',
        description:
          'Device testing, performance validation, and App Store and Google Play submission. Deliverable: an approved, live app.',
      },
      {
        number: '05',
        title: 'Maintain & Scale',
        description:
          'Updates, OS support, and scaling after launch. Deliverable: ongoing releases.',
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
        label: 'Backend / API',
        items: ['Node.js', 'Python', 'Firebase', 'GraphQL', 'REST'],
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
          'Analytics with Sentry and Firebase',
        ],
      },
    ],
  },
  caseStudy: {
    title: 'Build a New York App That Ships, Performs, and Passes Review.',
    description:
      'Tell us about your app idea or existing product. Senior engineers will help define the platforms, features, timeline, and delivery approach before we prepare a proposal.',
    href: '/work',
    ctaLabel: 'View Case Studies',
  },
  faq: {
    title: 'Questions About Mobile App Development in New York',
    items: mobileAppDevelopmentNewYorkFaqs,
  },
}

export function MobileAppDevelopmentNewYorkPageClient() {
  return <MobileAppDevelopmentPage config={config} />
}
