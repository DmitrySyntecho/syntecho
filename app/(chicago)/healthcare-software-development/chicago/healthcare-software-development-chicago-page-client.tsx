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
import { healthcareSoftwareDevelopmentChicagoFaqs } from './content'

const config = {
  hero: {
    breadcrumbLabel: 'Healthcare Software Development in Chicago',
    badge: 'Healthcare Software Development · Chicago',
    heading: 'Healthcare Software Development Company in Chicago',
    description:
      'Syntecho is a healthcare software development company in Chicago that designs, builds, integrates, and modernizes custom software for health systems, hospital networks, payers, insurers, and digital health companies. Senior engineers support EHR/EMR modules, telehealth, patient portals, remote patient monitoring, payer and claims integrations, interoperability, and technical safeguards for systems that handle PHI.',
    bullets: [
      'Custom healthcare applications, EHR/EMR modules, telehealth, patient portals, and RPM',
      'Engineering for PHI security, access control, auditability, and documented HIPAA requirements',
      'FHIR/HL7 interoperability and integration with EHRs, payer systems, labs, devices, and existing platforms',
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
    'Healthcare software must account for PHI safeguards, EHR and payer integration, clinical workflows, and documented compliance responsibilities from the beginning.',
  painPoints: {
    title: 'Common Challenges in Healthcare Software Development',
    description:
      'Healthcare software projects must account for PHI flows, security controls, interoperability, clinical and payer workflows, vendor dependencies, and organizational compliance responsibilities. These factors often shape the delivery approach as much as the application code itself.',
    items: [
      { title: 'Unclear HIPAA responsibilities.', description: 'Technical safeguards, organizational policies, vendor responsibilities, and evidence requirements may not be defined early enough.' },
      { title: 'Limited interoperability.', description: 'The product may not exchange data reliably with EHRs, payer and claims systems, laboratories, devices, or other platforms through the required interfaces and standards.' },
      { title: 'Delivery lacks healthcare and payer context.', description: 'A generic delivery model may overlook clinical terminology, payer and claims processes, data sensitivity, review requirements, and coordination with healthcare stakeholders.' },
      { title: 'Poor fit with clinical and operational workflows.', description: 'Workflow mismatches can increase training needs, create workarounds, and reduce adoption among clinical, administrative, payer, or patient users.' },
    ],
    footer:
      'Healthcare software development in Chicago must coordinate architecture, PHI safeguards, EHR and payer interoperability, clinical workflows, validation, deployment, and long-term operations.',
  },
  services: {
    title: 'Our Healthcare Technology Services in Chicago',
    description:
      'Compliant software, apps, data, and secure systems for Chicago healthcare organizations.',
    items: [
      { title: 'Web Development', description: 'Patient portals, provider dashboards, and care-team web platforms.', href: '/web-development/chicago', icon: Globe },
      { title: 'Mobile App Development', description: 'Patient, provider, and care-team apps built for healthcare.', href: '/mobile-app-development/chicago', icon: Smartphone },
      { title: 'Telemedicine Software Development', description: 'Virtual care, scheduling, and remote patient monitoring platforms.', href: '/telemedicine-software-development/chicago', icon: Video },
      { title: 'Data Analytics', description: 'Clinical, operational, and population health reporting.', href: '/data-analytics/chicago', icon: BarChart3 },
      { title: 'AI Software Development', description: 'Clinical decision support, triage, and intelligent automation.', href: '/ai-software-development/chicago', icon: Bot },
      { title: 'IT Security Services', description: 'Protect patient data and meet HIPAA and compliance demands.', href: '/it-security-services/chicago', icon: Shield },
    ],
  },
  differentiators: {
    title: 'Why Healthcare Organizations Choose Syntecho for Custom Healthcare Software Development Services in Chicago',
    items: [
      { title: 'Healthcare and Payer Domain Context', description: 'Senior engineers work with healthcare stakeholders to understand clinical terminology, payer and claims workflows, systems, constraints, and documented requirements.' },
      { title: 'PHI Security and Compliance Requirements', description: 'Security controls, access management, auditability, encryption, data flows, and compliance responsibilities are addressed in the agreed architecture and scope.' },
      { title: 'EHR, Payer, and Claims Interoperability', description: 'The integration scope can include FHIR, HL7, SMART on FHIR, supported EHR APIs, payer and claims systems, laboratories, devices, and other healthcare platforms where technically available.' },
      { title: 'Clinical and Operational Workflow Fit', description: 'Product flows are designed with clinical, administrative, payer, operational, and patient users in mind, with validation incorporated into the delivery process.' },
    ],
  },
  process: {
    title: 'How We Build',
    steps: [
      { number: '01', title: 'Discovery, Workflow & Compliance Scope', description: 'We map stakeholders, clinical, operational, payer, and claims workflows, PHI flows, integrations, security requirements, documented HIPAA responsibilities, constraints, and goals. Deliverable: scope, risk register, and architecture direction.' },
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
      { label: 'Integrations', items: ['EHRs', 'payers/claims', 'labs', 'devices/RPM', 'scheduling', 'identity'] },
    ],
  },
  caseStudy: {
    title: 'Review Healthcare Product Delivery and Interoperability Work',
    description:
      'See how Syntecho supports healthcare teams with PHI-aware product engineering, interoperability, telehealth, patient workflows, and long-term delivery ownership.',
    href: '/work',
    ctaLabel: 'View Case Studies',
  },
  faq: {
    title: 'Questions About Healthcare Software Development in Chicago',
    items: healthcareSoftwareDevelopmentChicagoFaqs,
  },
  finalCta: {
    title: 'Build Healthcare Software in Chicago for Secure PHI Workflows, EHR and Payer Integration, and Clinical Operations.',
    description:
      'Tell us about the product, users, clinical, operational, payer, and claims workflows, PHI, integrations, technical environment, security requirements, constraints, and goals. Senior engineers will help define the right discovery, architecture, development, integration, modernization, or validation engagement before we prepare a proposal.',
    ctaLabel: 'Talk to Our Healthcare Team',
  },
}

export function HealthcareSoftwareDevelopmentChicagoPageClient() {
  return <HealthcareSoftwareDevelopmentPage config={config} />
}
