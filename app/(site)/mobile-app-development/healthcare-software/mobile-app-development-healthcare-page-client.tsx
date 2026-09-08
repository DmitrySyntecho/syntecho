'use client'

import {
  Activity,
  BarChart3,
  Globe,
  MonitorCog,
  Stethoscope,
  Users,
} from 'lucide-react'
import { MobileAppDevelopmentPage } from '@/components/mobile-app/mobile-app-development-page'
import { mobileAppDevelopmentHealthcareFaqs } from './content'

const config = {
  hero: {
    breadcrumbLabel: 'Mobile App Development for Healthcare',
    badge: 'Mobile App Development for Healthcare',
    heading: 'Healthcare Mobile App Development Company in the USA',
    description:
      'Healthcare mobile apps may handle sensitive patient information, so privacy, security, accessibility, and data flows need to be addressed from the start. Syntecho builds patient, provider, telehealth, and remote-monitoring apps for healthcare organizations and health-tech companies, with senior engineers involved through release.',
    bullets: [
      'Patient, provider, and telehealth apps built by senior engineers',
      'Architecture and delivery planned around PHI handling, security controls, and applicable HIPAA requirements',
      'Accessible, stable, and prepared for App Store and Google Play submission',
    ],
    ctaLabel: 'Get a Free Consultation',
    ctaMicrocopy:
      'Security and privacy requirements assessed during discovery · Senior engineering involvement · Free healthcare app consultation',
    trustStats: [
      {
        value: '50+ Healthcare Apps Released',
        valueClassName: 'text-lg md:text-xl',
      },
      {
        value: 'PHI Handling: Security Requirements Planned',
        valueClassName: 'text-base md:text-lg',
      },
      {
        value: 'Patient · Provider · Telehealth',
        valueClassName: 'text-base md:text-lg',
      },
      {
        value: 'Senior Engineers: Direct Project Involvement',
        valueClassName: 'text-base md:text-lg',
      },
    ],
  },
  trustLine:
    'Healthcare mobile delivery requires coordination across privacy, security, accessibility, clinical workflows, integrations, distribution, and ongoing support.',
  painPoints: {
    title: 'Common Risks in Healthcare Mobile App Projects',
    description:
      'Healthcare mobile projects can lose momentum when PHI handling, security requirements, accessibility, store submission, clinical integrations, or operational ownership are addressed too late. These are common areas where organizations ask us to help.',
    items: [
      {
        title: 'PHI handling and security gaps',
        description:
          'Sensitive data flows, access controls, storage, encryption, logging, or vendor responsibilities may not be fully defined.',
      },
      {
        title: 'Store review delays',
        description:
          'Privacy disclosures, data-use details, account requirements, medical claims, or submission materials may need additional work during review.',
      },
      {
        title: 'Stability and usability issues',
        description:
          'Crashes, slow performance, or unclear workflows can reduce adoption among patients and clinical teams.',
      },
      {
        title: 'Clinical integration gaps',
        description:
          'The app may lack a clear integration plan for EHR platforms, clinical systems, identity, or available APIs.',
      },
    ],
    footer:
      'These risks are easier to manage when product design, privacy, security, accessibility, integration, QA, submission, and support are coordinated from the start.',
  },
  services: {
    title: 'Technology Services for Healthcare',
    description:
      'Beyond the app — web, data, and compliant systems for healthcare organizations.',
    items: [
      {
        title: 'Healthcare Software Development',
        description: 'Custom platforms for clinical, patient, and operational workflows.',
        href: '/healthcare-software-development',
        icon: Stethoscope,
      },
      {
        title: 'Web Development',
        description: 'Patient portals, provider dashboards, and care-team web platforms.',
        href: '/web-development/healthcare-software',
        icon: Globe,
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
        icon: MonitorCog,
      },
      {
        title: 'Telemedicine Software Development',
        description: 'Virtual care, scheduling, and remote patient monitoring platforms.',
        href: '/telemedicine-software-development',
        icon: Activity,
      },
      {
        title: 'IT Outsourcing',
        description: 'Dedicated engineering teams experienced in healthcare delivery.',
        href: '/it-outsourcing/healthcare-software',
        icon: Users,
      },
    ],
  },
  differentiators: {
    title: 'Why Healthcare Organizations Choose Syntecho',
    items: [
      {
        title: 'Security and HIPAA Requirements by Design',
        description:
          'PHI flows, access controls, encryption, secure storage, logging, and hosting requirements are defined for the agreed scope.',
      },
      {
        title: 'Designed for Patients and Clinicians',
        description:
          'Accessible, clear workflows designed around patient, clinician, and operational needs.',
      },
      {
        title: 'Store Submission Preparedness',
        description:
          'Privacy, data-use disclosures, content, account requirements, medical claims, and submission materials are considered during delivery.',
      },
      {
        title: 'Clinical System Integration',
        description:
          'Integration with EHRs, identity services, devices, and healthcare platforms through supported interfaces.',
      },
    ],
  },
  process: {
    title: 'How We Build',
    steps: [
      {
        number: '01',
        title: 'Discovery & Requirements',
        description:
          'We define the users, workflows, data flows, PHI handling, integrations, accessibility needs, security requirements, and applicable regulatory constraints. Deliverable: scope and an architecture plan.',
      },
      {
        number: '02',
        title: 'UX/UI Design',
        description:
          'We design accessible user flows and interfaces for patients, clinicians, or healthcare operations. Deliverable: approved designs and an interactive prototype.',
      },
      {
        number: '03',
        title: 'Build & Integrate',
        description:
          'Senior engineers implement the approved architecture, security controls, and integrations. Deliverable: testable builds through TestFlight or internal distribution.',
      },
      {
        number: '04',
        title: 'Security, QA & Submission Prep',
        description:
          'QA, accessibility checks, privacy and security validation, and submission preparation are completed against the agreed requirements. Deliverable: a release candidate and review materials.',
      },
      {
        number: '05',
        title: 'Release & Support',
        description:
          'Store submission is coordinated, followed by optional OS updates, fixes, monitoring, and feature support. Deliverable: release support and an agreed post-launch plan.',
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
        label: 'Health Frameworks',
        items: ['HealthKit', 'Google Fit', 'device/wearable SDKs (RPM)'],
      },
      {
        label: 'Security / Privacy',
        items: [
          'Encryption',
          'secure storage',
          'MFA',
          'audit logging',
          'approved cloud services based on the project requirements',
        ],
      },
      {
        label: 'Integration',
        items: [
          'EHR and clinical-system integration through available FHIR, HL7, REST, or GraphQL interfaces',
          'telehealth SDKs where required',
        ],
      },
      {
        label: 'DevOps / Release',
        items: [
          'CI/CD with Fastlane',
          'TestFlight',
          'Play Console',
          'crash reporting',
          'analytics',
        ],
      },
    ],
  },
  caseStudy: {
    title: 'Plan a Healthcare App Around Privacy, Integration, and Real-World Use.',
    description:
      'Tell us about your users, workflows, patient data, integrations, devices, and delivery requirements. Senior engineers will help define the architecture, privacy and security considerations, accessibility needs, and implementation approach before we prepare a proposal.',
    href: '/work',
    ctaLabel: 'View Case Studies',
  },
  faq: {
    title: 'Questions About Healthcare Mobile App Development',
    items: mobileAppDevelopmentHealthcareFaqs,
  },
  finalCta: {
    title: 'Plan a Healthcare App Around Privacy, Integration, and Real-World Use.',
    description:
      'Tell us about your users, workflows, patient data, integrations, devices, and delivery requirements. Senior engineers will help define the architecture, privacy and security considerations, accessibility needs, and implementation approach before we prepare a proposal.',
  },
}

export function MobileAppDevelopmentHealthcarePageClient() {
  return <MobileAppDevelopmentPage config={config} />
}
