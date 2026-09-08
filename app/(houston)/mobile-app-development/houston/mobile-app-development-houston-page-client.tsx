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
import { mobileAppDevelopmentHoustonFaqs } from './content'

const config = {
  hero: {
    breadcrumbLabel: 'Mobile App Development in Houston',
    badge: 'Mobile App Development Company · Houston',
    heading: 'Mobile App Development Company for iOS & Android Experiences in Houston',
    description:
      'A strong app idea still depends on stable, responsive execution, especially when teams work in the field or without reliable connectivity. Syntecho is a Houston mobile app development company building iOS, Android, and cross-platform apps with senior engineers, designed to ship, perform, and support real-world field workflows.',
    bullets: [
      'Native iOS, native Android, and cross-platform apps (React Native / Flutter)',
      'Built to ship: fast, stable, and ready for App Store and Google Play submission',
      'Field, inspection, and operations apps that work offline',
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
        value: 'Houston: Energy · Healthcare · Field Operations',
        label: 'Typical Product Focus',
        sub: 'Apps shaped for field workflows and remote operating conditions',
        valueClassName: 'text-base md:text-lg',
      },
    ],
  },
  trustLine:
    'Syntecho combines senior engineering involvement with a focus on stable releases, field-ready performance, offline capability, and structured store submission support.',
  painPoints: {
    title: 'Common Risks in Houston App Development Projects',
    description:
      'Mobile projects can lose momentum when stability, offline capability, store requirements, or engineering continuity are addressed too late. These are common areas where clients ask us to help.',
    items: [
      {
        title: 'Stability issues and crashes',
        description:
          'An app may work in testing but still crash on real devices, affecting user experience and store ratings.',
      },
      {
        title: 'Limited offline capability',
        description:
          'An app may work in the office but fail at well sites or remote locations when connectivity is unavailable.',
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
      'These challenges are easier to prevent when engineering, offline behavior, QA, performance, and release planning are coordinated from the start.',
  },
  services: {
    title: 'Our Mobile App Development Services in Houston',
    description:
      'End-to-end mobile app development with direct involvement from senior engineers.',
    items: [
      {
        title: 'Web Development',
        description: 'Web applications and platforms that pair with your mobile product.',
        href: '/web-development/houston',
        icon: Globe,
      },
      {
        title: 'SaaS & Product Engineering',
        description: 'From MVP through multi-tenant product scaling.',
        href: '/saas-development/houston',
        icon: Sparkles,
      },
      {
        title: 'AI Software Development',
        description: 'Add intelligent features and automation to your mobile products.',
        href: '/ai-software-development/houston',
        icon: Bot,
      },
      {
        title: 'Ecommerce Software Development',
        description: 'Mobile commerce, checkout, and storefront platforms.',
        href: '/ecommerce-software-development/houston',
        icon: ShoppingCart,
      },
      {
        title: 'FinTech Software Development',
        description: 'Payments, wallets, and financial apps for Houston product teams.',
        href: '/fintech-software-development/houston',
        icon: Landmark,
      },
      {
        title: 'Enterprise Software Development',
        description: 'Large-scale systems and integrations behind your apps.',
        href: '/enterprise-software-development/houston',
        icon: Building2,
      },
    ],
  },
  differentiators: {
    title: 'What Sets Syntecho Apart in Houston Mobile App Development',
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
        title: 'Works in the Field',
        description:
          'Offline-capable apps are designed for well sites, facilities, and remote locations.',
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
          'Device testing, offline and field testing, and App Store and Google Play submission. Deliverable: a release-ready app, store submission, and launch support.',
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
        label: 'Native / Field',
        items: [
          'Offline sync',
          'Push',
          'Camera',
          'GPS',
          'Barcode/scanning',
          'Biometrics',
          'IoT/sensor',
        ],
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
    title: 'Build a Houston App That Ships, Performs, and Works in the Field.',
    description:
      'Tell us about your app idea or existing product. Senior engineers will help define the platforms, features, timeline, field requirements, and delivery approach before we prepare a proposal.',
    href: '/work',
    ctaLabel: 'View Case Studies',
  },
  faq: {
    title: 'Questions About Mobile App Development in Houston',
    items: mobileAppDevelopmentHoustonFaqs,
  },
}

export function MobileAppDevelopmentHoustonPageClient() {
  return <MobileAppDevelopmentPage config={config} />
}
