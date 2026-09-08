'use client'

import {
  BarChart3,
  Bot,
  CreditCard,
  Globe,
  Shield,
  Sparkles,
} from 'lucide-react'
import { MobileAppDevelopmentPage } from '@/components/mobile-app/mobile-app-development-page'
import { mobileAppDevelopmentRealEstateFaqs } from './content'

const config = {
  hero: {
    breadcrumbLabel: 'Real Estate Mobile App Development',
    badge: 'Real Estate Mobile App Development',
    heading: 'Real Estate Mobile App Development Services in the USA',
    description:
      'Buyers often search for properties on their phones, so speed, listing freshness, and relevant alerts directly affect engagement. Syntecho builds real estate mobile apps for proptech companies, brokerages, and agent teams, with IDX/MLS listings, map-based search, saved searches, push notifications, and lead capture.',
    bullets: [
      'Property search, agent, and proptech apps built by senior engineers',
      'IDX/MLS listings in the app, fast map search, and alerts for new or updated listings',
      'Lead capture and saved searches designed to move buyers from discovery to inquiry',
    ],
    ctaLabel: 'Get a Free Consultation',
    ctaMicrocopy: 'Free real estate app consultation · Response within 1 business day',
    trustStats: [
      {
        value: '50+ Real Estate Apps Released',
        valueClassName: 'text-lg md:text-xl',
      },
      {
        value: 'IDX/MLS: Listings In-App',
        valueClassName: 'text-base md:text-lg',
      },
      {
        value: 'Map Search & Push Alerts',
        valueClassName: 'text-base md:text-lg',
      },
      {
        value: 'Senior Engineers: Direct Project Involvement',
        valueClassName: 'text-sm md:text-base',
      },
    ],
  },
  trustLine:
    'In real estate, mobile engagement depends on fast search, current listings, relevant alerts, and a clear path from property discovery to inquiry.',
  painPoints: {
    title: 'Common Risks in Real Estate Mobile App Projects',
    description:
      'Real estate mobile apps can lose users when search is slow, listing data is outdated, alerts are poorly timed, or the app is unstable on real devices. These are common areas where proptech companies, brokerages, and agent teams ask us to help.',
    items: [
      {
        title: 'Slow or difficult property search.',
        description:
          'Map and listing search may lag or feel difficult to use, causing buyers to leave the app.',
      },
      {
        title: 'Listings that fall out of sync.',
        description:
          'If the IDX/MLS feed is delayed or misconfigured, buyers may see sold properties, outdated prices, or incorrect statuses.',
      },
      {
        title: 'Missing alerts and lead capture.',
        description:
          'Without saved-search alerts and clear inquiry paths, the app may miss opportunities to re-engage buyers and capture leads.',
      },
      {
        title: 'Stability issues and poor reviews.',
        description:
          'Crashes and inconsistent behavior on real devices can reduce trust, retention, and store ratings.',
      },
    ],
    footer:
      'These risks are easier to manage when search performance, listing synchronization, alerts, lead capture, QA, and release planning are coordinated from the start.',
  },
  services: {
    title: 'Technology Services for FinTech',
    description:
      'Beyond the app — web, data, AI, and secure systems for financial products.',
    items: [
      {
        title: 'FinTech Software Development',
        description: 'Custom platforms for payments, lending, and financial workflows.',
        href: '/fintech-software-development',
        icon: CreditCard,
      },
      {
        title: 'Web Development',
        description: 'Web apps and dashboards that pair with your financial products.',
        href: '/web-development',
        icon: Globe,
      },
      {
        title: 'Data Analytics for FinTech',
        description: 'Transaction, risk, and portfolio performance reporting.',
        href: '/data-analytics/fintech-software-development',
        icon: BarChart3,
      },
      {
        title: 'AI Software Development',
        description: 'Fraud detection, credit scoring, and intelligent automation.',
        href: '/ai-software-development',
        icon: Bot,
      },
      {
        title: 'IT Security Services',
        description: 'Protect financial data and meet regulatory and compliance demands.',
        href: '/it-security-services',
        icon: Shield,
      },
      {
        title: 'SaaS & Product Engineering',
        description: 'Multi-tenant fintech platforms engineered to scale.',
        href: '/saas-development',
        icon: Sparkles,
      },
    ],
  },
  differentiators: {
    title: 'Why Real Estate Companies Choose Syntecho',
    items: [
      {
        title: 'IDX/MLS Listings In-App',
        description:
          'Fast, current listing search designed as a mobile-first experience rather than an embedded web page.',
      },
      {
        title: 'Push Alerts for Relevant Listings',
        description:
          'Notifications about new or updated matches help bring buyers back to the app.',
      },
      {
        title: 'Fast Map & Geo Search',
        description: 'Map-based search designed for mobile browsing and property discovery.',
      },
      {
        title: 'Lead Capture Integrated With Your CRM',
        description: 'Saved searches and inquiries routed directly to your team.',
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
          'We define the product goals, users, IDX/MLS requirements, and lead-management workflows. Deliverable: scope and roadmap.',
      },
      {
        number: '02',
        title: 'UX/UI Design',
        description:
          'We design search, map, listing, saved-search, and inquiry flows for buyers. Deliverable: approved designs and an interactive prototype.',
      },
      {
        number: '03',
        title: 'Build & IDX Integration',
        description:
          'Senior engineers build the app using native or cross-platform technologies and integrate supported IDX/MLS feeds. Deliverable: testable builds with listing data in the agreed environment.',
      },
      {
        number: '04',
        title: 'QA & Store Submission',
        description:
          'We test search, feed synchronization, push notifications, and device behavior, then prepare and manage store submission. Deliverable: a release candidate, submission materials, and launch support.',
      },
      {
        number: '05',
        title: 'Iterate & Optimize',
        description:
          'We refine search performance, lead conversion, and engagement based on production data. Deliverable: planned updates and ongoing releases.',
      },
    ],
  },
  techStack: {
    title: 'Technologies and Platforms We Use for Mobile Products',
    tabs: [
      {
        label: 'iOS / Android',
        items: ['Swift', 'SwiftUI', 'Kotlin', 'Jetpack Compose'],
      },
      {
        label: 'Cross-Platform',
        items: ['React Native', 'Flutter'],
      },
      {
        label: 'IDX / MLS',
        items: ['IDX integration', 'RESO Web API', 'RETS', 'and in-app listing feeds'],
      },
      {
        label: 'Maps / Search',
        items: ['MapKit', 'Google Maps', 'geospatial search', 'and fast filtering'],
      },
      {
        label: 'Push / Lead / CRM',
        items: [
          'Push notifications',
          'saved-search alerts',
          'and CRM routing through supported platforms such as Salesforce or Follow Up Boss',
        ],
      },
      {
        label: 'Backend / Release',
        items: [
          'Cloud backends',
          'CI/CD with Fastlane',
          'TestFlight',
          'crash reporting',
          'and analytics',
        ],
      },
    ],
  },
  caseStudy: {
    title: 'Build a Real Estate App With Fast Search and Built-In Lead Capture.',
    description:
      'Tell us about your proptech product, brokerage, or agent team. Senior engineers will help define the IDX/MLS integration, map search, saved searches, push notifications, lead routing, timeline, and delivery approach before we prepare a proposal.',
    href: '/work',
    ctaLabel: 'View Case Studies',
  },
  faq: {
    title: 'Questions About Real Estate Mobile App Development',
    items: mobileAppDevelopmentRealEstateFaqs,
  },
  finalCta: {
    title: 'Build a Real Estate App With Fast Search and Built-In Lead Capture.',
    description:
      'Tell us about your proptech product, brokerage, or agent team. Senior engineers will help define the IDX/MLS integration, map search, saved searches, push notifications, lead routing, timeline, and delivery approach before we prepare a proposal.',
  },
}

export function MobileAppDevelopmentRealEstatePageClient() {
  return <MobileAppDevelopmentPage config={config} />
}
