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
import { healthcareSoftwareDevelopmentDallasFaqs } from './content'

const config = {
  hero: {
    breadcrumbLabel: 'Healthcare Software Development in Dallas',
    badge: 'Custom Healthcare Software Development · Dallas',
    heading: 'Healthcare Software Development Company in Dallas',
    description:
      'Syntecho is a healthcare software development company in Dallas that designs, builds, integrates, and modernizes custom software for health systems, payers, provider organizations, and digital health companies across the Dallas-Fort Worth area. Senior engineers support EHR/EMR modules, telehealth, patient portals, remote patient monitoring, payer and claims integrations, interoperability, and technical safeguards for systems that handle PHI.',
    bullets: [
      'Custom healthcare applications, EHR/EMR modules, telehealth, patient portals, and RPM',
      'Engineering for PHI security, access control, auditability, and documented HIPAA requirements',
      'FHIR/HL7 interoperability, payer integrations, and architecture planned for growth',
    ],
    ctaLabel: 'Talk to Our Healthcare Team',
    ctaMicrocopy:
      'Direct senior engineer involvement  ·  Healthcare architecture and interoperability  ·  Free healthcare scoping consultation',
    trustStats: [
      { value: '50+ Healthcare Products Delivered', valueClassName: 'text-xl md:text-2xl' },
      { value: 'PHI Security · Access Control · Auditability', valueClassName: 'text-base md:text-lg' },
      { value: 'EHR · Telehealth · Patient Portals · RPM', valueClassName: 'text-base md:text-lg' },
      { value: 'Senior Engineers: Direct Project Involvement', valueClassName: 'text-base md:text-lg' },
    ],
  },
  trustLine:
    'Healthcare software must account for PHI safeguards, EHR and payer integration, clinical workflows, documented compliance responsibilities, and expected growth from the beginning.',
  painPoints: {
    title: 'Common Challenges in Healthcare Software Development',
    description:
      'Healthcare software projects must account for PHI flows, security controls, interoperability, clinical and payer workflows, vendor dependencies, organizational compliance responsibilities, and expected workload growth. These factors often shape the delivery approach as much as the application code itself.',
    items: [
      { title: 'Unclear HIPAA responsibilities.', description: 'Technical safeguards, organizational policies, vendor responsibilities, and evidence requirements may not be defined early enough.' },
      { title: 'Limited interoperability.', description: 'The product may not exchange data reliably with EHRs, payer and claims systems, laboratories, devices, or other platforms through the required interfaces and standards.' },
      { title: 'Capacity planning is incomplete.', description: 'An early release may require additional architecture, observability, infrastructure, and performance work as users, data, transactions, and integrations grow.' },
      { title: 'Delivery lacks healthcare and payer context.', description: 'A generic delivery model may overlook clinical terminology, payer and claims processes, data sensitivity, review requirements, and coordination with healthcare stakeholders.' },
    ],
    footer:
      'Healthcare software development in Dallas must coordinate architecture, PHI safeguards, EHR and payer interoperability, clinical workflows, validation, deployment, capacity planning, and long-term operations.',
  },
  services: {
    title: 'Our Healthcare Technology Services in Dallas',
    description:
      'Compliant software, apps, data, and secure systems for Dallas healthcare organizations.',
    items: [
      { title: 'Web Development', description: 'Patient portals, provider dashboards, and care-team web platforms.', href: '/web-development/dallas', icon: Globe },
      { title: 'Mobile App Development', description: 'Patient, provider, and care-team apps built for healthcare.', href: '/mobile-app-development/dallas', icon: Smartphone },
      { title: 'Telemedicine Software Development', description: 'Virtual care, scheduling, and remote patient monitoring platforms.', href: '/telemedicine-software-development/dallas', icon: Video },
      { title: 'Data Analytics', description: 'Clinical, operational, and population health reporting.', href: '/data-analytics/dallas', icon: BarChart3 },
      { title: 'AI Software Development', description: 'Clinical decision support, triage, and intelligent automation.', href: '/ai-software-development/dallas', icon: Bot },
      { title: 'IT Security Services', description: 'Protect patient data and meet HIPAA and compliance demands.', href: '/it-security-services/dallas', icon: Shield },
    ],
  },
  differentiators: {
    title: 'Why Healthcare Organizations Choose Syntecho for Custom Healthcare Software Development Services in Dallas',
    items: [
      { title: 'Healthcare and Payer Domain Context', description: 'Senior engineers work with healthcare stakeholders to understand clinical terminology, payer and claims workflows, systems, constraints, and documented requirements.' },
      { title: 'PHI Security and Compliance Requirements', description: 'Security controls, access management, auditability, encryption, data flows, and compliance responsibilities are addressed in the agreed architecture and scope.' },
      { title: 'EHR, Payer, and Claims Interoperability', description: 'The integration scope can include FHIR, HL7, SMART on FHIR, supported EHR APIs, payer and claims systems, laboratories, devices, and other healthcare platforms where technically available.' },
      { title: 'Architecture for Expected Growth', description: 'Architecture and infrastructure are planned around expected users, data volumes, transaction patterns, integrations, latency, availability, recovery, and cost targets.' },
    ],
  },
  process: {
    title: 'How We Build',
    steps: [
      { number: '01', title: 'Discovery, Workflow & Compliance Scope', description: 'We map stakeholders, clinical, operational, payer, and claims workflows, PHI flows, integrations, security requirements, documented HIPAA responsibilities, constraints, expected growth, and goals. Deliverable: scope, risk register, and architecture direction.' },
      { number: '02', title: 'UX/UI & Architecture', description: 'We design the key user flows, data exchanges, access model, interfaces, deployment architecture, and capacity assumptions. Deliverable: product designs and architecture plan.' },
      { number: '03', title: 'Build & Integrate', description: 'Senior engineers build the application, technical safeguards, and integrations within the agreed scope. Deliverable: testable, integrated software build.' },
      { number: '04', title: 'QA, Security & Validation', description: 'We complete functional, integration, security, performance, and user-acceptance testing for the agreed scope. Deliverable: production release candidate and deployment plan.' },
      { number: '05', title: 'Deploy & Support', description: 'We support deployment, integration rollout, knowledge transfer, documentation, capacity tuning, and the agreed post-launch services. Deliverable: deployed software and separately scoped support components.' },
    ],
  },
  techStack: {
    title: 'Technologies and Platforms We Use for Healthcare Products',
    tabs: [
      { label: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'React Native (mobile)'] },
      { label: 'Backend', items: ['Node.js', 'Python', '.NET', 'REST/GraphQL'] },
      { label: 'Interoperability', items: ['FHIR', 'HL7', 'SMART on FHIR', 'and supported EHR APIs'] },
      { label: 'Data / Security', items: ['PostgreSQL', 'encryption at rest and in transit', 'audit logging', 'and role-based access control'] },
      { label: 'Cloud / HIPAA', items: ['AWS, Azure, or GCP services selected according to workload, security, and BAA requirements, with autoscaling where appropriate', 'Docker', 'Kubernetes'] },
      { label: 'Integrations', items: ['EHRs', 'payers/claims', 'labs', 'devices/RPM', 'scheduling', 'identity'] },
    ],
  },
  caseStudy: {
    title: 'Review Healthcare Delivery, Payer Integration, and Scalable Product Work',
    description:
      'See how Syntecho supports healthcare teams with PHI-aware product delivery, payer and EHR interoperability, remote care workflows, and growth planning.',
    href: '/work',
    ctaLabel: 'View Case Studies',
  },
  faq: {
    title: 'Questions About Healthcare Software Development in Dallas',
    items: healthcareSoftwareDevelopmentDallasFaqs,
  },
  finalCta: {
    title: 'Build Healthcare Software in Dallas for Secure PHI Workflows, EHR and Payer Integration, and Architecture Planned for Growth.',
    description:
      'Tell us about the product, users, clinical, operational, payer, and claims workflows, PHI, integrations, technical environment, security requirements, constraints, expected growth, and goals. Senior engineers will help define the right discovery, architecture, development, integration, modernization, or validation engagement before we prepare a proposal.',
    ctaLabel: 'Talk to Our Healthcare Team',
  },
}

export function HealthcareSoftwareDevelopmentDallasPageClient() {
  return <HealthcareSoftwareDevelopmentPage config={config} />
}
