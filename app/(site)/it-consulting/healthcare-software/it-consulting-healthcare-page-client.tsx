'use client'

import {
  BarChart3,
  Globe,
  Shield,
  Stethoscope,
  Users,
  Video,
} from 'lucide-react'
import { ITConsultingPage } from '@/components/it-consulting/it-consulting-page'
import { itConsultingHealthcareFaqs } from './content'

const config = {
  hero: {
    breadcrumbLabel: 'IT Consulting for Healthcare',
    badge: 'IT Consulting for Healthcare',
    heading: 'IT Consulting Services for Healthcare Software in the USA',
    description:
      'Healthcare technology decisions affect clinical workflows, patient data, compliance obligations, cost, and service continuity. Syntecho provides vendor-neutral healthcare IT consulting, including strategy, privacy and security advisory, EHR planning, and interoperability roadmaps, with senior consultants involved throughout the engagement.',
    bullets: [
      'Healthcare IT strategy, assessments, and roadmaps',
      'Privacy, security, and HIPAA-related advisory based on the agreed scope',
      'EHR strategy and selection, plus interoperability roadmaps using FHIR and HL7',
    ],
    ctaLabel: 'Book a Consultation',
    ctaMicrocopy: 'Vendor-neutral · Direct senior consultant involvement · Free initial consultation',
    trustStats: [
      {
        value: '50+ Healthcare Engagements Delivered',
        valueClassName: 'text-base md:text-lg',
      },
      {
        value: 'Vendor-Neutral: Recommendations Based on Requirements and Fit',
        valueClassName: 'text-sm md:text-base',
      },
      {
        value: 'HIPAA · EHR · Interoperability',
        valueClassName: 'text-sm md:text-base',
      },
      {
        value: 'Senior Consultants: Direct Project Involvement',
        valueClassName: 'text-sm md:text-base',
      },
    ],
  },
  trustLine:
    'Vendor-neutral consulting helps healthcare organizations evaluate technology decisions against clinical workflows, privacy and security requirements, cost, interoperability, and long-term fit.',
  painPoints: {
    title: 'Why Healthcare Organizations Need IT Consulting',
    description:
      'Healthcare technology decisions can create operational, financial, privacy, security, and patient-care risks when requirements, ownership, and integration needs are unclear. These are common challenges organizations bring to an advisory engagement.',
    items: [
      {
        title: 'No clear IT strategy.',
        description:
          'Technology spend is reactive, with no roadmap tying it to care and compliance goals.',
      },
      {
        title: 'Unclear privacy, security, and HIPAA-related requirements.',
        description:
          'The organization may need a structured review of data flows, safeguards, responsibilities, and potential gaps before defining a remediation plan.',
      },
      {
        title: 'An EHR that does not fit operational needs.',
        description:
          'EHR selection or optimization requires clear requirements, workflow analysis, cost review, integration planning, and objective evaluation.',
      },
      {
        title: 'Disconnected systems and data flows.',
        description:
          'Data may remain fragmented across EHRs, laboratories, devices, applications, and other systems without a defined interoperability approach.',
      },
    ],
    footer:
      'These challenges are easier to address with independent assessment, clear requirements, prioritized decisions, and a practical roadmap aligned with clinical and operational needs.',
  },
  services: {
    title: 'Technology Services for Healthcare',
    description:
      'From strategy to delivery — compliant software, data, and teams for healthcare organizations.',
    items: [
      {
        title: 'Healthcare Software Development',
        description: 'Turn strategy into clinical, patient, and operational platforms.',
        href: '/healthcare-software-development',
        icon: Stethoscope,
      },
      {
        title: 'Data Analytics',
        description: 'Clinical, operational, and population health reporting.',
        href: '/data-analytics/healthcare-software',
        icon: BarChart3,
      },
      {
        title: 'IT Outsourcing',
        description: 'Dedicated engineering teams experienced in healthcare delivery.',
        href: '/it-outsourcing/healthcare-software',
        icon: Users,
      },
      {
        title: 'Web Development',
        description: 'Patient portals, provider dashboards, and care-team platforms.',
        href: '/web-development/healthcare-software',
        icon: Globe,
      },
      {
        title: 'Telemedicine Software Development',
        description: 'Virtual care, scheduling, and remote patient monitoring platforms.',
        href: '/telemedicine-software-development',
        icon: Video,
      },
      {
        title: 'ERP for Healthcare',
        description: 'Unify clinical operations, finance, and supply on one system.',
        href: '/erp/healthcare-software',
        icon: Shield,
      },
    ],
  },
  differentiators: {
    title: 'Why Healthcare Organizations Choose Syntecho',
    items: [
      {
        title: 'Vendor-Neutral',
        description:
          'Our consulting approach is vendor-neutral, so recommendations are based on the organization’s requirements, workflows, risk, cost, compatibility, and long-term fit.',
      },
      {
        title: 'Healthcare Context and Workflow Awareness',
        description:
          'The engagement accounts for clinical workflows, patient data, operational constraints, integrations, and applicable privacy and security requirements identified during discovery.',
      },
      {
        title: 'Objective EHR Guidance',
        description:
          'Requirements, evaluation criteria, workflow fit, integration needs, total cost, and implementation risk are considered during EHR decision support.',
      },
      {
        title: 'Optional Implementation Oversight',
        description:
          'We lead with advisory work and can provide implementation oversight, decision support, or a structured handoff as a separate engagement.',
      },
    ],
  },
  process: {
    title: 'How an Engagement Works',
    steps: [
      {
        number: '01',
        title: 'Discovery',
        description:
          'We learn about the care or business model, users, workflows, systems, data, stakeholders, constraints, and regulatory requirements. Deliverable: scope and objectives.',
      },
      {
        number: '02',
        title: 'Assessment',
        description:
          'We review systems, data flows, privacy and security requirements, EHR fit, integration dependencies, and interoperability gaps. Deliverable: assessment findings.',
      },
      {
        number: '03',
        title: 'Strategy & Roadmap',
        description:
          'We build a prioritized roadmap aligned with clinical or operational goals, risk, cost, timing, and available resources. Deliverable: roadmap and recommendations.',
      },
      {
        number: '04',
        title: 'Decision Support',
        description:
          'We support EHR, vendor, architecture, and technology decisions. Deliverable: evaluation criteria, recommendations, options, and business case.',
      },
      {
        number: '05',
        title: 'Implementation Oversight (optional)',
        description:
          'When requested, we can provide implementation oversight, decision support, or a structured handoff to internal teams and delivery partners. Deliverable: oversight or transition support.',
      },
    ],
  },
  expertise: {
    title: 'Expertise & Coverage',
    tabs: [
      {
        label: 'Healthcare IT Strategy',
        items: ['Roadmaps', 'clinical and operational alignment', 'budgeting', 'governance', 'and decision support'],
      },
      {
        label: 'HIPAA-Related Privacy & Security',
        items: [
          'Privacy and security requirements',
          'gap assessments',
          'remediation roadmaps',
          'and HIPAA-related readiness within the agreed advisory scope',
        ],
      },
      {
        label: 'EHR/EMR',
        items: ['Vendor-neutral requirements', 'evaluation', 'optimization planning', 'and migration strategy'],
      },
      {
        label: 'Interoperability',
        items: [
          'FHIR',
          'HL7',
          'APIs',
          'data exchange strategy',
          'interface planning',
          'and system integration roadmaps',
        ],
      },
      {
        label: 'Cloud & Security',
        items: ['Healthcare cloud strategy', 'cybersecurity posture', 'data protection', 'and risk within an advisory scope'],
      },
      {
        label: 'Who We Help',
        items: ['Providers', 'hospital systems', 'payers', 'and health-tech organizations nationwide'],
      },
    ],
  },
  caseStudy: {
    title: 'Build a Clear, Vendor-Neutral Healthcare IT Strategy and Roadmap.',
    description:
      'Tell us about your organization, users, workflows, systems, data, privacy and security concerns, EHR environment, integrations, and upcoming decisions. Senior consultants will help define the right strategy, assessment, EHR, interoperability, cloud, cybersecurity, or vCIO engagement before we prepare a proposal.',
    href: '/work',
    ctaLabel: 'View Case Studies',
  },
  faq: {
    title: 'Questions About Healthcare IT Consulting',
    items: itConsultingHealthcareFaqs,
  },
  finalCta: {
    title: 'Build a Clear, Vendor-Neutral Healthcare IT Strategy and Roadmap.',
    description:
      'Tell us about your organization, users, workflows, systems, data, privacy and security concerns, EHR environment, integrations, and upcoming decisions. Senior consultants will help define the right strategy, assessment, EHR, interoperability, cloud, cybersecurity, or vCIO engagement before we prepare a proposal.',
  },
}

export function ITConsultingHealthcarePageClient() {
  return <ITConsultingPage config={config} />
}
