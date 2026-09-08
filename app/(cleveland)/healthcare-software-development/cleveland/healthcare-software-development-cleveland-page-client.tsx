'use client'

import {
  BarChart3,
  Bot,
  Globe,
  Shield,
  Smartphone,
  Video,
} from 'lucide-react'
import { HealthcareSoftwareDevelopmentPage } from '@/components/healthcare-software-development/healthcare-software-development-page'
import { healthcareSoftwareDevelopmentClevelandFaqs } from './content'

const config = {
  hero: {
    breadcrumbLabel: 'Healthcare Software Development in Cleveland',
    badge: 'Custom Healthcare Software Development · Cleveland',
    heading: 'Healthcare Software Development Company in Cleveland',
    description:
      'Syntecho is a healthcare software development company in Cleveland that designs, builds, integrates, and modernizes custom software for health systems, provider organizations, medical groups, and digital health companies across Northeast Ohio. Senior engineers support EHR/EMR modules, telehealth, patient portals, remote patient monitoring, interoperability, and technical safeguards for systems that handle PHI.',
    bullets: [
      'Custom healthcare applications, EHR/EMR modules, telehealth, patient portals, and RPM',
      'Engineering for PHI security, access control, auditability, and documented HIPAA requirements',
      'FHIR/HL7 interoperability and integration with EHRs, laboratories, devices, and existing systems',
    ],
    ctaLabel: 'Talk to Our Healthcare Team',
    ctaMicrocopy:
      'Direct senior engineer involvement  ·  Healthcare architecture and interoperability  ·  Free healthcare scoping consultation',
    trustStats: [
      { value: '50+ Healthcare Products Shipped', valueClassName: 'text-xl md:text-2xl' },
      { value: 'PHI Security · Access Control · Auditability', valueClassName: 'text-base md:text-lg' },
      { value: 'EHR · Telehealth · Patient Portals · RPM', valueClassName: 'text-base md:text-lg' },
      { value: 'Senior Engineers: Direct Project Involvement', valueClassName: 'text-base md:text-lg' },
    ],
  },
  trustLine:
    'Healthcare software must account for PHI safeguards, EHR integration, clinical workflows, documented compliance responsibilities, and a clear business case from the beginning.',
  painPoints: {
    title: 'Common Challenges in Healthcare Software Development',
    description:
      'Healthcare software projects must account for PHI flows, security controls, interoperability, clinical and operational workflows, vendor dependencies, and organizational compliance responsibilities. These factors often shape the delivery approach as much as the application code itself.',
    items: [
      { title: 'Unclear HIPAA responsibilities.', description: 'Technical safeguards, organizational policies, vendor responsibilities, and evidence requirements may not be defined early enough.' },
      { title: 'Limited interoperability.', description: 'The product may not exchange data reliably with EHRs, laboratories, devices, or other systems through the required interfaces and standards.' },
      { title: 'Delivery lacks healthcare context.', description: 'A generic delivery model may overlook clinical terminology, review processes, data sensitivity, and coordination with healthcare stakeholders.' },
      { title: 'Poor fit with clinical and operational workflows.', description: 'Workflow mismatches can increase training needs, create workarounds, and reduce adoption among clinical, administrative, or patient users.' },
    ],
    footer:
      'Healthcare software development in Cleveland must coordinate architecture, PHI safeguards, EHR interoperability, clinical workflows, validation, deployment, and long-term operations.',
  },
  services: {
    title: 'Our Healthcare Technology Services in Cleveland',
    description:
      'Compliant software, apps, data, and secure systems for Cleveland healthcare organizations.',
    items: [
      { title: 'Web Development', description: 'Patient portals, provider dashboards, and care-team web platforms.', href: '/web-development/cleveland', icon: Globe },
      { title: 'Mobile App Development', description: 'Patient, provider, and care-team apps built for healthcare.', href: '/mobile-app-development/cleveland', icon: Smartphone },
      { title: 'Telemedicine Software Development', description: 'Virtual care, scheduling, and remote patient monitoring platforms.', href: '/telemedicine-software-development/cleveland', icon: Video },
      { title: 'Data Analytics', description: 'Clinical, operational, and population health reporting.', href: '/data-analytics/cleveland', icon: BarChart3 },
      { title: 'AI Software Development', description: 'Clinical decision support, triage, and intelligent automation.', href: '/ai-software-development/cleveland', icon: Bot },
      { title: 'IT Security Services', description: 'Protect patient data and meet HIPAA and compliance demands.', href: '/it-security-services/cleveland', icon: Shield },
    ],
  },
  differentiators: {
    title: 'Why Healthcare Organizations Choose Syntecho for Custom Healthcare Software Development in Cleveland',
    items: [
      { title: 'Healthcare Domain Context', description: 'Senior engineers work with healthcare stakeholders to understand clinical terminology, workflows, systems, constraints, and documented requirements.' },
      { title: 'PHI Security and Compliance Requirements', description: 'Security controls, access management, auditability, encryption, data flows, and compliance responsibilities are addressed in the agreed architecture and scope.' },
      { title: 'Interoperability and Integration', description: 'The integration scope can include FHIR, HL7, SMART on FHIR, supported EHR APIs, laboratory systems, devices, and other healthcare platforms where technically available.' },
      { title: 'Practical Delivery and Business-Case Alignment', description: 'Product flows, delivery priorities, maintainability, and measurable success criteria are defined around clinical operations and the organization’s business case.' },
    ],
  },
  process: {
    title: 'How We Build',
    steps: [
      { number: '01', title: 'Discovery, Workflow & Compliance Scope', description: 'We map stakeholders, clinical and operational workflows, PHI flows, integrations, security requirements, documented HIPAA responsibilities, constraints, business goals, and success criteria. Deliverable: scope, risk register, and architecture direction.' },
      { number: '02', title: 'UX/UI & Architecture', description: 'We design the key user flows, data exchanges, access model, interfaces, and deployment architecture. Deliverable: product designs and architecture plan.' },
      { number: '03', title: 'Build & Integrate', description: 'Senior engineers build the application, technical safeguards, and integrations within the agreed scope. Deliverable: testable, integrated software build.' },
      { number: '04', title: 'QA, Security & Validation', description: 'We complete functional, integration, security, performance, and user-acceptance testing for the agreed scope. Deliverable: production release candidate and deployment plan.' },
      { number: '05', title: 'Deploy & Support', description: 'We support deployment, integration rollout, knowledge transfer, documentation, and the agreed post-launch services. Deliverable: deployed software and separately scoped support components.' },
    ],
  },
  techStack: {
    title: 'Technologies and Platforms We Use for Healthcare Products',
    tabs: [
      { label: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'React Native (mobile)'] },
      { label: 'Backend', items: ['Node.js', 'Python', '.NET', 'REST/GraphQL'] },
      { label: 'Interoperability', items: ['FHIR', 'HL7', 'SMART on FHIR', 'and supported EHR APIs'] },
      { label: 'Data / Security', items: ['PostgreSQL', 'encryption at rest and in transit', 'audit logging', 'and role-based access control'] },
      { label: 'Cloud / HIPAA', items: ['AWS, Azure, or GCP services selected according to workload, security, and BAA requirements', 'Docker', 'Kubernetes'] },
      { label: 'Integrations', items: ['EHRs', 'labs', 'devices/RPM', 'scheduling', 'identity'] },
    ],
  },
  caseStudy: {
    title: 'Review Healthcare Delivery and Interoperability Work',
    description:
      'See how Syntecho supports healthcare organizations with secure PHI workflows, interoperability delivery, telehealth capabilities, and measurable clinical operations outcomes.',
    href: '/work',
    ctaLabel: 'View Case Studies',
  },
  faq: {
    title: 'Questions About Healthcare Software Development in Cleveland',
    items: healthcareSoftwareDevelopmentClevelandFaqs,
  },
  finalCta: {
    title: 'Build Healthcare Software in Cleveland for Secure PHI Workflows, Interoperability, and Clinical Operations.',
    description:
      'Tell us about the product, users, clinical and operational workflows, PHI, integrations, technical environment, security requirements, constraints, business goals, and expected outcomes. Senior engineers will help define the right discovery, architecture, development, integration, modernization, or validation engagement before we prepare a proposal.',
    ctaLabel: 'Talk to Our Healthcare Team',
  },
}

export function HealthcareSoftwareDevelopmentClevelandPageClient() {
  return <HealthcareSoftwareDevelopmentPage config={config} />
}
