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
import { webDevelopmentHealthcareFaqs } from './content'

const config: WebDevelopmentPageConfig = {
  hero: {
    breadcrumbLabel: 'Web Development for Healthcare',
    badge: 'Web Development for Healthcare',
    heading: 'Web Development Company for Healthcare Software in the USA',
    description:
      'Healthcare organizations need websites and patient-facing web experiences that support clear navigation, provider discovery, scheduling, accessibility goals, privacy requirements, and appropriate handling of sensitive information. Syntecho provides healthcare web development for providers and health-technology companies, including websites, web-based portal interfaces, forms, directories, and integrations within the agreed scope.',
    bullets: [
      'Healthcare websites and web-based patient experiences built with direct senior-engineer involvement',
      'Accessibility work aligned with agreed WCAG criteria and documented PHI-handling requirements where the approved scope involves PHI',
      'Online scheduling, intake workflows, provider directories, and supported integrations',
    ],
    ctaLabel: 'Get a Free Consultation',
    ctaMicrocopy: 'PHI and BAA scope defined where applicable · Accessibility-focused delivery · Free healthcare web consultation',
    trustStats: [
      {
        value: '50+',
        label: 'Healthcare Sites & Portals',
        sub: 'Patient-facing websites, directories, portal interfaces, and workflow experiences',
      },
      {
        value: 'Accessibility & WCAG Focus',
        label: 'Usability Standard',
        sub: 'Planned around agreed accessibility criteria, UX clarity, and content quality',
        valueClassName: 'text-base md:text-lg',
      },
      {
        value: 'PHI & BAA Scope Defined Where Applicable',
        label: 'Privacy Planning',
        sub: 'Data handling, vendors, safeguards, and contracting are documented before implementation',
        valueClassName: 'text-base md:text-lg',
      },
    ],
  },
  trustLine:
    'Healthcare web development for organizations with accessibility, privacy, patient-experience, integration, and content-management requirements. One accountable team coordinates healthcare UX, engineering, accessibility work, privacy requirements, web integrations, and content management.',
  painPoints: {
    title: 'Common Healthcare Website and Patient-Experience Challenges',
    description:
      'Healthcare web projects can be affected by accessibility gaps, unclear privacy requirements, fragmented scheduling or portal workflows, outdated content, and complex integrations. These are some of the challenges we are often asked to address.',
    items: [
      {
        title: 'Accessibility gaps and inconsistent implementation',
        description:
          'Accessibility requirements may be inconsistently implemented, tested, documented, or maintained across content, design, and engineering.',
      },
      {
        title: 'Forms and workflows with unclear PHI-handling requirements',
        description:
          'Intake, contact, or scheduling workflows may collect sensitive information without clearly defined data flows, vendors, safeguards, retention, and contracting responsibilities.',
      },
      {
        title: 'Fragmented patient-facing workflows',
        description:
          'Scheduling, forms, provider search, messaging, and portal access may be disconnected or difficult to navigate.',
      },
      {
        title: 'Outdated content, design, or technical foundations',
        description:
          'Slow performance, unclear content, outdated provider information, or inconsistent mobile experiences can reduce usability and confidence.',
      },
    ],
    footer:
      'Each challenge involves accessibility, privacy requirements, patient experience, integration, content accuracy, and delivery ownership. Healthcare web development should address these areas through a documented, coordinated process.',
  },
  services: {
    title: 'Our Healthcare Web Development Services',
    description:
      'Healthcare web strategy, UX, engineering, accessibility work, forms, directories, portal interfaces, and supported integrations delivered with direct senior-engineer involvement.',
    items: [
      {
        title: 'Healthcare Software Development',
        description: 'Custom platforms for clinical, patient, and operational workflows.',
        href: '/healthcare-software-development',
        icon: Building2,
      },
      {
        title: 'Mobile App Development',
        description: 'Patient, provider, and care-team apps built for healthcare.',
        href: '/mobile-app-development/healthcare-software',
        icon: Smartphone,
      },
      {
        title: 'Data Analytics',
        description: 'Clinical, operational, and population health reporting.',
        href: '/data-analytics/healthcare-software',
        icon: BarChart3,
      },
      {
        title: 'IT Consulting',
        description: 'Compliance-aware technology strategy and architecture.',
        href: '/it-consulting/healthcare-software',
        icon: Sparkles,
      },
      {
        title: 'IT Outsourcing',
        description: 'Dedicated engineering teams experienced in healthcare delivery.',
        href: '/it-outsourcing/healthcare-software',
        icon: ShoppingCart,
      },
      {
        title: 'Telemedicine Software Development',
        description: 'Virtual care, scheduling, and remote patient monitoring platforms.',
        href: '/telemedicine-software-development',
        icon: Bot,
      },
    ],
  },
  differentiators: {
    title: 'What Sets Syntecho Apart in Healthcare Web Development',
    items: [
      {
        title: 'Accessibility Requirements Incorporated Early',
        description:
          'Agreed accessibility criteria are incorporated into UX, content, components, development, and QA planning from the beginning.',
      },
      {
        title: 'Documented PHI and HIPAA-Aware Scope',
        description:
          'Where the approved scope involves PHI, data flows, vendors, hosting, safeguards, access, retention, and BAA responsibilities are documented before implementation.',
      },
      {
        title: 'Patient-Facing UX and Content',
        description:
          'Navigation, provider discovery, scheduling, forms, content, and responsive behavior are designed around agreed patient and caregiver journeys.',
      },
      {
        title: 'Direct Senior-Engineer Involvement',
        description:
          'Senior engineers remain directly involved in discovery, architecture, implementation, QA, and launch; any post-launch support is defined in the agreement.',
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
          'We document business goals, patient and caregiver journeys, content, integrations, accessibility criteria, data flows, PHI exposure, vendors, hosting, privacy inputs, and stakeholders. Deliverable: requirements, sitemap, risks, responsibilities, and a delivery plan.',
      },
      {
        number: '02',
        title: 'Design & UX',
        description:
          'We design priority user journeys, content structures, forms, and interfaces around clarity and agreed accessibility criteria. Deliverable: approved designs, interaction specifications, and an interactive prototype.',
      },
      {
        number: '03',
        title: 'Build',
        description:
          'Senior engineers build responsive, performance-focused pages, forms, directories, and portal interfaces according to the approved accessibility, integration, and data-handling scope. Deliverable: a working, reviewable implementation in staging.',
      },
      {
        number: '04',
        title: 'Accessibility & QA',
        description:
          'We perform agreed functional, accessibility, performance, privacy-related, form-handling, and cross-device checks within the defined QA scope. Deliverable: documented test results, findings, remediation status, and a release candidate.',
      },
      {
        number: '05',
        title: 'Launch & Support',
        description:
          'We coordinate production launch and, where included, provide content updates, monitoring, performance work, accessibility remediation, and website maintenance. Deliverable: a production release and the support terms defined in the agreement.',
      },
    ],
  },
  techStack: {
    title: 'Technologies and Platforms We Use for Healthcare Web Experiences',
    tabs: [
      { label: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Accessible component libraries'] },
      { label: 'CMS', items: ['WordPress', 'Sanity', 'Contentful', 'Accessible themes and components'] },
      { label: 'Portals / Forms', items: ['Patient portal interfaces', 'HIPAA-aware form workflows where applicable', 'Scheduling integrations'] },
      { label: 'Accessibility', items: ['WCAG testing', 'Keyboard checks', 'Screen-reader checks', 'axe', 'Lighthouse'] },
      { label: 'Security / Privacy', items: ['HIPAA-eligible hosting where required', 'Encryption requirements', 'Documented form handling', 'BAA execution where applicable'] },
      { label: 'Hosting / Performance', items: ['HIPAA-eligible hosting where required', 'Core Web Vitals', 'CDN delivery', 'Monitoring'] },
    ],
  },
  caseStudy: {
    title: 'Healthcare Web Designed for Accessibility, Privacy Requirements, and Patient Experience',
    description:
      'Tell us about your organization, users, workflows, integrations, accessibility criteria, and potential PHI exposure. We’ll define the appropriate website or patient-facing web scope with senior engineers.',
    href: '/work',
    ctaLabel: 'View Case Studies',
  },
  faq: {
    title: 'Questions About Healthcare Web Development',
    items: webDevelopmentHealthcareFaqs,
  },
}

export function WebDevelopmentHealthcarePageClient() {
  return <WebDevelopmentPage config={config} />
}
