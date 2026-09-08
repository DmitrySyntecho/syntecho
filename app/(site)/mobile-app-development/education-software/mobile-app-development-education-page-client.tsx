'use client'

import {
  BarChart3,
  Bot,
  Globe,
  GraduationCap,
  Sparkles,
  Users,
} from 'lucide-react'
import { MobileAppDevelopmentPage } from '@/components/mobile-app/mobile-app-development-page'
import { mobileAppDevelopmentEducationFaqs } from './content'

const config = {
  hero: {
    breadcrumbLabel: 'Education Mobile App Development',
    badge: 'Education Mobile App Development',
    heading: 'Mobile App Development for Education Software in the USA',
    description:
      'Learners increasingly use mobile devices for lessons, assignments, training, and progress tracking, so the experience needs to remain clear, reliable, and accessible across different learning environments. Syntecho builds eLearning, student, instructor, and training apps for EdTech companies, schools, universities, and training providers, with offline capabilities, LMS integration, and student data requirements considered from the start.',
    bullets: [
      'eLearning, student, and training apps built by senior engineers',
      'Engaging, offline-capable learning experiences for connected and low-connectivity environments',
      'Support for FERPA, COPPA, accessibility, and LMS integration requirements where applicable',
    ],
    ctaLabel: 'Get a Free Consultation',
    ctaMicrocopy:
      'Student data and accessibility requirements reviewed during discovery · Senior engineering involvement · Free education app consultation',
    trustStats: [
      {
        value: '50+ Education Apps Released',
        valueClassName: 'text-lg md:text-xl',
      },
      {
        value: 'Student Data: Requirements Defined Early',
        valueClassName: 'text-base md:text-lg',
      },
      {
        value: 'Offline Learning: Supported Where Required',
        valueClassName: 'text-sm md:text-base',
      },
      {
        value: 'Senior Engineers: Direct Project Involvement',
        valueClassName: 'text-base md:text-lg',
      },
    ],
  },
  trustLine:
    'Education mobile products need to balance learner engagement, accessibility, reliable content delivery, student data handling, and integration with the systems an organization already uses.',
  painPoints: {
    title: 'Common Risks in Education Mobile App Projects',
    description:
      'Education mobile projects can lose users when learning flows are unclear, offline behavior is unreliable, student data requirements are addressed too late, or accessibility is treated as an afterthought. These are common areas where EdTech companies, schools, universities, and training providers ask us to help.',
    items: [
      {
        title: 'Low learner engagement.',
        description:
          'Learning flows may lack clear progress, reminders, feedback, or other features that encourage learners to return.',
      },
      {
        title: 'Unreliable offline behavior.',
        description:
          'Learners may lose access to content or progress when connectivity is limited and offline synchronization is not designed carefully.',
      },
      {
        title: 'Student data handling gaps.',
        description:
          'Data collection, access, consent, retention, and vendor responsibilities may not be fully defined for FERPA, COPPA, or organizational privacy requirements.',
      },
      {
        title: 'Accessibility gaps.',
        description:
          'Missing support for screen readers, captions, focus order, contrast, text scaling, or other accessibility needs can exclude learners and create remediation work.',
      },
    ],
    footer:
      'These risks are easier to manage when learning design, offline behavior, privacy, accessibility, LMS integration, QA, and release planning are coordinated from the start.',
  },
  services: {
    title: 'Technology Services for Education',
    description:
      'Beyond the app — web, data, and platforms for schools, universities, and edtech.',
    items: [
      {
        title: 'Education Software Development',
        description: 'Custom platforms for learning, enrollment, and student management.',
        href: '/education-software-development',
        icon: GraduationCap,
      },
      {
        title: 'Web Development',
        description: 'Course portals, LMS front-ends, and institution websites.',
        href: '/web-development',
        icon: Globe,
      },
      {
        title: 'Data Analytics',
        description: 'Learning outcomes, engagement, and institutional reporting.',
        href: '/data-analytics/education-software',
        icon: BarChart3,
      },
      {
        title: 'SaaS & Product Engineering',
        description: 'Multi-tenant edtech products built to scale across institutions.',
        href: '/saas-development',
        icon: Sparkles,
      },
      {
        title: 'AI Software Development',
        description: 'Adaptive learning, tutoring assistants, and intelligent grading.',
        href: '/ai-software-development',
        icon: Bot,
      },
      {
        title: 'Custom CRM Development',
        description: 'Student, enrollment, and admissions relationship management.',
        href: '/custom-crm-development',
        icon: Users,
      },
    ],
  },
  differentiators: {
    title: 'Why Education Organizations Choose Syntecho',
    items: [
      {
        title: 'Designed for Learner Engagement',
        description:
          'Progress tracking, feedback, reminders, and gamification features designed to support continued participation.',
      },
      {
        title: 'Offline Learning Support',
        description:
          'Learners can access approved content without a connection and synchronize progress when connectivity returns.',
      },
      {
        title: 'Student Data Planned From the Start',
        description:
          'Data flows, access, consent, retention, and vendor responsibilities are planned around the learners, age groups, and applicable FERPA or COPPA requirements.',
      },
      {
        title: 'Accessibility From the Start',
        description:
          'Accessibility requirements can be addressed through design, implementation, and testing aligned with the agreed WCAG target.',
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
          'We define the learners, learning goals, content model, data flows, offline requirements, accessibility needs, LMS integration, and applicable privacy constraints. Deliverable: scope, architecture, and requirements plan.',
      },
      {
        number: '02',
        title: 'UX/UI Design',
        description:
          'We design clear learning flows for lessons, assessments, progress, reminders, and instructor or student tasks. Deliverable: approved designs and an interactive prototype.',
      },
      {
        number: '03',
        title: 'Build & Integrate',
        description:
          'Senior engineers implement the approved learning flows, offline behavior, data controls, accessibility requirements, and integrations. Deliverable: testable builds through TestFlight or internal distribution.',
      },
      {
        number: '04',
        title: 'Accessibility, QA & Submission Prep',
        description:
          'We test accessibility, offline behavior, synchronization, content delivery, devices, and store-submission requirements against the agreed acceptance criteria. Deliverable: a release candidate and submission materials.',
      },
      {
        number: '05',
        title: 'Release & Support',
        description:
          'We coordinate store submission and provide optional support for platform updates, content changes, fixes, analytics, and new features. Deliverable: release support and an agreed post-launch plan.',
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
        label: 'Learning / Offline',
        items: [
          'Offline content synchronization',
          'video and lesson delivery',
          'quizzes',
          'progress tracking',
          'and gamification',
        ],
      },
      {
        label: 'LMS Standards',
        items: ['LTI', 'SCORM', 'xAPI', 'and LMS APIs where supported by the existing platform'],
      },
      {
        label: 'Privacy / Accessibility',
        items: [
          'Student data controls',
          'encryption',
          'access management',
          'and WCAG-aligned accessibility requirements',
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
    title: 'Build an Education App Around Learning, Accessibility, and Reliable Delivery.',
    description:
      'Tell us about your learners, content, student data flows, offline requirements, accessibility needs, LMS, and delivery goals. Senior engineers will help define the architecture, integrations, privacy considerations, and implementation approach before we prepare a proposal.',
    href: '/work',
    ctaLabel: 'View Case Studies',
  },
  faq: {
    title: 'Questions About Education Mobile App Development',
    items: mobileAppDevelopmentEducationFaqs,
  },
  finalCta: {
    title: 'Build an Education App Around Learning, Accessibility, and Reliable Delivery.',
    description:
      'Tell us about your learners, content, student data flows, offline requirements, accessibility needs, LMS, and delivery goals. Senior engineers will help define the architecture, integrations, privacy considerations, and implementation approach before we prepare a proposal.',
  },
}

export function MobileAppDevelopmentEducationPageClient() {
  return <MobileAppDevelopmentPage config={config} />
}
