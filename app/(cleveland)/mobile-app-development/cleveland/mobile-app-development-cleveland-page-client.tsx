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
import { mobileAppDevelopmentClevelandFaqs } from './content'

const config = {
  hero: {
    breadcrumbLabel: 'Mobile App Development in Cleveland',
    badge: 'Mobile App Development Company · Cleveland',
    heading: 'Mobile App Development Company for iOS & Android Experiences in Cleveland',
    description:
      'A mobile app requires ongoing updates as iOS, Android, devices, and user needs change. Syntecho is a Cleveland mobile app development company building iOS, Android, and cross-platform apps with senior engineers who remain involved through release, maintenance, and future improvements.',
    bullets: [
      'Native iOS, native Android, and cross-platform apps (React Native / Flutter)',
      'Built to ship: fast, stable, and ready for App Store and Google Play submission',
      'Continuity after launch: OS updates, fixes, and new features from the team that built the app',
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
        value: 'NE Ohio: Long-Term App Support',
        valueClassName: 'text-base md:text-lg',
      },
    ],
  },
  trustLine:
    'Syntecho combines senior engineering involvement with a focus on stable releases, platform updates, ongoing maintenance, and structured store submission support.',
  painPoints: {
    title: 'Common Risks in Cleveland App Development Projects',
    description:
      'Mobile projects can lose momentum when stability, store requirements, platform updates, or post-launch ownership are addressed too late. These are common areas where Northeast Ohio businesses ask us to help.',
    items: [
      {
        title: 'Stability issues and crashes',
        description:
          'An app may work in testing but still crash on real devices, affecting user experience and store ratings.',
      },
      {
        title: 'Limited post-launch continuity',
        description:
          'After launch, unclear ownership can leave an app without timely support for new iOS and Android versions.',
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
      'These challenges are easier to prevent when engineering, QA, store submission, maintenance, and platform-update planning are coordinated from the start.',
  },
  services: {
    title: 'Our Mobile App Development Services in Cleveland',
    description:
      'Beyond the app — web, product, AI, and platform engineering for Cleveland businesses.',
    items: [
      {
        title: 'Web Development',
        description: 'Web applications and platforms that pair with your mobile product.',
        href: '/web-development/cleveland',
        icon: Globe,
      },
      {
        title: 'SaaS & Product Engineering',
        description: 'From MVP through multi-tenant product scaling.',
        href: '/saas-development/cleveland',
        icon: Sparkles,
      },
      {
        title: 'AI Software Development',
        description: 'Add intelligent features and automation to your mobile products.',
        href: '/ai-software-development/cleveland',
        icon: Bot,
      },
      {
        title: 'Ecommerce Software Development',
        description: 'Mobile commerce, checkout, and storefront platforms.',
        href: '/ecommerce-software-development/cleveland',
        icon: ShoppingCart,
      },
      {
        title: 'FinTech Software Development',
        description: 'Payments, wallets, and financial apps for the Cleveland market.',
        href: '/fintech-software-development/cleveland',
        icon: Landmark,
      },
      {
        title: 'Enterprise Software Development',
        description: 'Large-scale systems and integrations behind your apps.',
        href: '/enterprise-software-development/cleveland',
        icon: Building2,
      },
    ],
  },
  differentiators: {
    title: 'What Sets Syntecho Apart in Cleveland Mobile App Development',
    items: [
      {
        title: 'Senior Engineers, Start to Finish',
        description:
          'Senior engineers remain involved from planning through release, maintenance, and future improvements.',
      },
      {
        title: 'The Same Team, Long-Term',
        description:
          'The developers who build the app remain involved as iOS, Android, devices, and product requirements change.',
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
          'Device testing, performance validation, and App Store and Google Play submission. Deliverable: a release-ready app, store submission, and launch support.',
      },
      {
        number: '05',
        title: 'Maintain (long-term)',
        description:
          'The same team handles OS updates, fixes, and new features. Deliverable: ongoing releases with continuity from the original development team.',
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
    title: 'Build a Cleveland App That Ships — and Stays Supported.',
    description:
      'Tell us about your app idea or existing product. Senior engineers will help define the platforms, features, timeline, maintenance requirements, and delivery approach before we prepare a proposal.',
    href: '/work',
    ctaLabel: 'View Case Studies',
  },
  faq: {
    title: 'Questions About Mobile App Development in Cleveland',
    items: mobileAppDevelopmentClevelandFaqs,
  },
  finalCta: {
    title: 'Build a Cleveland App That Ships — and Stays Supported.',
    description:
      'Tell us about your app idea or existing product. Senior engineers will help define the platforms, features, timeline, maintenance requirements, and delivery approach before we prepare a proposal.',
  },
}

export function MobileAppDevelopmentClevelandPageClient() {
  return <MobileAppDevelopmentPage config={config} />
}
