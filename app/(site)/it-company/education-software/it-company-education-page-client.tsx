'use client'

import { BarChart3, Bot, GraduationCap, MonitorSmartphone, School, Wrench } from 'lucide-react'
import { ITCompanyHero } from '@/components/it-company/it-company-hero'
import { CityHubTrustLine } from '@/components/city/city-hub-trust-line'
import { CityHubPainPoints } from '@/components/city/city-hub-pain-points'
import { CityHubServices } from '@/components/city/city-hub-services'
import { CityHubDifferentiators } from '@/components/city/city-hub-differentiators'
import { CityHubProcess } from '@/components/city/city-hub-process'
import { CityHubTechStack } from '@/components/city/city-hub-tech-stack'
import { CityHubCaseStudies } from '@/components/city/city-hub-case-studies'
import { CityHubFaqSection } from '@/components/city/city-hub-faq'
import { itCompanyEducationFaqs } from './content'

const trustStats = [
  { value: '50+', label: 'Education Projects', sub: 'Across managed IT, integrations, and software delivery' },
  {
    value: 'Canvas · Blackboard · Google Classroom',
    label: 'LMS Integrations',
    sub: 'Experience connecting the systems used in the school day',
    valueClassName: 'text-base md:text-lg',
  },
  {
    value: 'Managed IT + Software',
    label: 'One Partner',
    sub: 'Support, device management, and software delivery under one team',
    valueClassName: 'text-lg md:text-xl',
  },
]

const painPoints = [
  {
    title: 'Gaps in student-data protection',
    description:
      'Privacy requirements and data-handling responsibilities may be unclear, increasing security, compliance, and audit risk.',
  },
  {
    title: 'Limited integration across education systems',
    description:
      'The LMS, SIS, and collaboration platforms do not exchange data effectively, creating duplicate entry and inconsistent records.',
  },
  {
    title: 'Device and help desk capacity under pressure',
    description:
      'One-to-one devices, user accounts, and classroom technology require a structured process for management and support at scale.',
  },
  {
    title: 'An EdTech product that did not reach launch',
    description:
      'The platform was not prepared for student-data requirements or expected classroom usage, preventing a successful production launch.',
  },
]

const services = [
  {
    title: 'Education Software Development',
    description: 'Custom platforms for learning, enrollment, and student management.',
    href: '/education-software-development',
    icon: GraduationCap,
  },
  {
    title: 'Mobile App Development',
    description: 'Learning apps for students, instructors, and administrators.',
    href: '/mobile-app-development/education-software',
    icon: MonitorSmartphone,
  },
  {
    title: 'Web Development',
    description: 'Course portals, LMS front-ends, and institution websites.',
    href: '/web-development',
    icon: School,
  },
  {
    title: 'SaaS & Product Engineering',
    description: 'Multi-tenant EdTech products built to scale across institutions.',
    href: '/saas-development',
    icon: Wrench,
  },
  {
    title: 'Data Analytics',
    description: 'Learning outcomes, engagement, and institutional reporting.',
    href: '/data-analytics/education-software',
    icon: BarChart3,
  },
  {
    title: 'AI Software Development',
    description: 'Adaptive learning, tutoring assistants, and intelligent grading.',
    href: '/ai-software-development',
    icon: Bot,
  },
]

const differentiators = [
  {
    title: 'Student-Data Privacy First',
    description:
      'FERPA-aware practices, secure access controls, and student-data protections are incorporated from the beginning.',
  },
  {
    title: 'Integrates With Your LMS & SIS',
    description:
      'We integrate Canvas, Blackboard, Google Classroom, and supported student information systems with the broader education technology environment.',
  },
  {
    title: 'Built for the School Day',
    description:
      'Devices, user accounts, and systems designed for availability during the school day.',
  },
  {
    title: 'Managed IT + Software, One Partner',
    description:
      'Support and custom development under one accountable team.',
  },
]

const processSteps = [
  {
    number: '01',
    title: 'Discovery & Assessment',
    description:
      'We assess your systems, devices, and student-data flows. Deliverable: documented privacy and security findings relevant to applicable FERPA requirements.',
  },
  {
    number: '02',
    title: 'Plan & Architecture',
    description:
      'We design managed IT services or software around privacy requirements and LMS or SIS integration needs. Deliverable: implementation plan and documented scope.',
  },
  {
    number: '03',
    title: 'Build / Onboard',
    description:
      'We build software or onboard managed IT with a plan to minimize disruption to teaching and school operations. Deliverable: working, reviewable increments or connected systems.',
  },
  {
    number: '04',
    title: 'QA & Integration',
    description:
      'Quality assurance, review against agreed FERPA-related requirements, and LMS or SIS integration testing. Deliverable: a tested release with verified connections and documented privacy controls.',
  },
  {
    number: '05',
    title: 'Run & Support',
    description:
      'Ongoing support and maintenance throughout the school year. Deliverable: defined SLA, help desk coverage, and monitoring.',
  },
]

const techTabs = [
  {
    label: 'Education Standards',
    items: ['LTI', 'SCORM', 'xAPI', 'OneRoster', 'SIS APIs', 'Clever', 'ClassLink'],
  },
  {
    label: 'LMS / Platforms',
    items: ['Canvas', 'Blackboard', 'Moodle', 'Google Classroom'],
  },
  {
    label: 'Software / Frontend',
    items: ['Node.js', 'Python', '.NET', 'React', 'React Native'],
  },
  {
    label: 'Security / Privacy',
    items: ['FERPA-aware controls', 'COPPA-aware controls', 'Google SSO', 'Microsoft SSO', 'MFA', 'Encryption'],
  },
  {
    label: 'Device / Cloud',
    items: ['Jamf', 'Intune', 'Chromebook management', 'iPad management', 'AWS', 'Azure', 'GCP'],
  },
  {
    label: 'Data / AI',
    items: ['Learning analytics', 'Reporting', 'AI / ML', 'Student-data safeguards'],
  },
]

export function ITCompanyEducationPageClient() {
  return (
    <>
      <ITCompanyHero
        breadcrumbLabel="IT Company for Education"
        badge="Education IT Services & Software"
        heading="IT Company for Education Software Development in the USA"
        description="Schools, districts, and EdTech companies depend on systems used every day by students, teachers, administrators, and support teams. Syntecho provides managed IT services for education, including support, device management, security, LMS and SIS integration, and custom software developed with student-data privacy requirements in mind."
        bullets={[
          'Managed IT, help desk, and device management for schools and districts',
          'Custom education software: LMS and SIS integrations, student portals, and parent portals',
          'FERPA-aware student-data privacy practices incorporated into delivery',
        ]}
        ctaLabel="Get a Free Consultation"
        ctaMicrocopy="Free education IT assessment · Response within 1 business day"
        trustStats={trustStats}
      />
      <CityHubTrustLine text="Managed IT services for the education industry, including support, security, device management, and custom software designed to support classroom operations and protect student data. Education IT for schools, districts, and EdTech teams, delivered by one team across managed IT, education-system integrations, and custom software with FERPA-aware practices." />
      <CityHubPainPoints
        title="Common Education IT and Integration Challenges"
        description="In education, device failures, LMS outages, and student-data issues can disrupt teaching, administration, and support operations. These are some of the challenges we are often asked to address."
        items={painPoints}
        footer="Each challenge involves education-specific requirements around privacy, integration, scale, and delivery. An experienced education IT partner should address all four through a coordinated approach."
      />
      <CityHubServices
        title="Our Managed IT Services & Software for Education"
        description="Education IT services and custom software across six dedicated service areas."
        services={services}
      />
      <CityHubDifferentiators
        title="Why Schools and EdTech Teams Choose Syntecho"
        items={differentiators}
      />
      <CityHubProcess title="How We Work" steps={processSteps} />
      <CityHubTechStack title="Technologies and Platforms We Use for Education Systems" tabs={techTabs} />
      <CityHubCaseStudies
        title="Review Delivery Work Across Education IT, Integrations, and Product Development"
        description="Review our work to see how we approach managed IT, student-data-aware delivery, and custom software for schools and EdTech products."
        href="/work"
        ctaLabel="View Case Studies"
      />
      <CityHubFaqSection
        title="Questions About Education IT Services and Software"
        faqs={itCompanyEducationFaqs}
      />
    </>
  )
}
