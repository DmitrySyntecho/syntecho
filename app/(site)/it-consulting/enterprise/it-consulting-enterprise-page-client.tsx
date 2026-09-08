'use client'

import {
  BarChart3,
  Building2,
  Cloud,
  Shield,
  Users,
  Workflow,
} from 'lucide-react'
import { ITConsultingPage } from '@/components/it-consulting/it-consulting-page'
import { itConsultingEnterpriseFaqs } from './content'

const config = {
  hero: {
    breadcrumbLabel: 'Enterprise IT Consulting',
    badge: 'Enterprise IT Consulting',
    heading: 'IT Consulting Services for Enterprise in the USA',
    description:
      'Enterprise technology decisions often span business units, vendors, budgets, architecture, risk, and governance. Syntecho provides vendor-neutral enterprise IT consulting, including strategy, governance, architecture, transformation roadmaps, and M&A IT advisory, with senior consultants involved throughout the engagement.',
    bullets: [
      'Enterprise IT strategy, governance, and transformation roadmaps',
      'Vendor-neutral advice across complex, multi-vendor environments',
      'Enterprise architecture advisory and M&A IT due diligence',
    ],
    ctaLabel: 'Talk to Our Enterprise Team',
    ctaMicrocopy: 'Vendor-neutral · Direct senior consultant involvement · NDA available on request',
    trustStats: [
      {
        value: '50+Enterprise Engagements Delivered',
        valueClassName: 'text-base md:text-lg',
      },
      {
        value: 'Vendor-Neutral: Recommendations Based on Requirements and Fit',
        valueClassName: 'text-sm md:text-base',
      },
      {
        value: 'Strategy · Governance · Architecture',
        valueClassName: 'text-sm md:text-base',
      },
      {
        value: 'Senior Consultants: Direct Project Involvement',
        valueClassName: 'text-sm md:text-base',
      },
    ],
  },
  trustLine:
    'An independent perspective helps leadership evaluate enterprise technology decisions across business units, vendors, risk, cost, and long-term operating requirements.',
  painPoints: {
    title: 'Why Enterprises Bring in IT Consultants',
    description:
      'At enterprise scale, technology decisions cross business units, vendor relationships, architecture, budgets, governance, and risk. These are common challenges organizations bring to an advisory engagement.',
    items: [
      {
        title: 'No unified strategy.',
        description:
          'Divisions run their own IT, with no enterprise roadmap or governance tying it together.',
      },
      {
        title: 'A fragmented vendor landscape.',
        description:
          'Overlapping platforms, contracts, and responsibilities can make it difficult to assess cost, risk, duplication, and long-term fit.',
      },
      {
        title: 'Transformation without clear governance.',
        description:
          'A major initiative may lack an agreed strategy, target architecture, decision model, or governance structure.',
      },
      {
        title: 'Conflicting priorities and unclear decision ownership.',
        description:
          'Leadership may need an independent perspective to align stakeholders and evaluate competing options.',
      },
    ],
    footer:
      'These challenges are easier to address with independent assessment, clear decision rights, a shared roadmap, and governance aligned with the organization’s operating model.',
  },
  services: {
    title: 'Technology Services for Enterprises',
    description:
      'From strategy to delivery — platforms, cloud, security, and systems built for scale.',
    items: [
      {
        title: 'Enterprise Software Development',
        description: 'Turn strategy into large-scale systems, integrations, and modernization.',
        href: '/enterprise-software-development',
        icon: Building2,
      },
      {
        title: 'IT Security Services',
        description: 'Assess and strengthen security posture across the enterprise.',
        href: '/it-security/enterprise',
        icon: Shield,
      },
      {
        title: 'Cloud Migration',
        description: 'Plan and execute enterprise-grade cloud modernization.',
        href: '/cloud-migration',
        icon: Cloud,
      },
      {
        title: 'ERP Software Development',
        description: 'Unify core business operations on a custom ERP platform.',
        href: '/erp-software-development',
        icon: Workflow,
      },
      {
        title: 'Data Analytics',
        description: 'Enterprise reporting, governance, and decision intelligence.',
        href: '/data-analytics',
        icon: BarChart3,
      },
      {
        title: 'IT Outsourcing',
        description: 'Dedicated teams to execute your enterprise technology roadmap.',
        href: '/it-outsourcing',
        icon: Users,
      },
    ],
  },
  differentiators: {
    title: 'Why Enterprises Choose Syntecho',
    items: [
      {
        title: 'Vendor-Neutral',
        description:
          'Our consulting approach is vendor-neutral, so recommendations are based on business requirements, risk, cost, compatibility, and long-term fit.',
      },
      {
        title: 'Independent Perspective',
        description:
          'An independent perspective can help leadership align stakeholders and evaluate competing priorities.',
      },
      {
        title: 'Designed for Enterprise Scale and Governance',
        description:
          'Strategy and roadmaps structured around business units, vendors, decision rights, risk, and investment priorities.',
      },
      {
        title: 'Optional Governance and Implementation Support',
        description:
          'We lead with advisory work and can provide implementation governance, decision support, or a structured handoff as a separate engagement.',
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
          'We map business goals, stakeholders, business units, vendors, systems, constraints, and decision priorities. Deliverable: scope and objectives.',
      },
      {
        number: '02',
        title: 'Assessment',
        description:
          'We review systems, architecture, risk, costs, dependencies, governance, and the vendor landscape. Deliverable: assessment findings.',
      },
      {
        number: '03',
        title: 'Strategy & Roadmap',
        description:
          'We develop the enterprise strategy, target architecture, priorities, roadmap, and governance model. Deliverable: roadmap and governance framework.',
      },
      {
        number: '04',
        title: 'Decision Support',
        description:
          'We support technology, architecture, investment, and vendor decisions. Deliverable: recommendations, options, and business case.',
      },
      {
        number: '05',
        title: 'Governance and Implementation Oversight (optional)',
        description:
          'When requested, we can provide implementation governance, decision support, or a structured handoff to internal teams and delivery partners. Deliverable: oversight and governance.',
      },
    ],
  },
  expertise: {
    title: 'Expertise & Coverage',
    tabs: [
      {
        label: 'IT Strategy & Governance',
        items: ['Enterprise roadmaps', 'IT governance', 'operating models', 'and IT and business alignment'],
      },
      {
        label: 'Enterprise Architecture',
        items: ['Target architecture', 'modernization strategy', 'technical debt at scale'],
      },
      {
        label: 'Cloud',
        items: [
          'Enterprise cloud strategy',
          'migration planning',
          'and FinOps or cost optimization advisory where applicable',
        ],
      },
      {
        label: 'Cybersecurity & Risk',
        items: ['Cybersecurity posture', 'risk', 'and compliance readiness within the agreed advisory scope'],
      },
      {
        label: 'M&A and Vendor Strategy',
        items: ['M&A IT due diligence', 'integration planning', 'and vendor-neutral evaluation'],
      },
      {
        label: 'Who We Help',
        items: [
          'Enterprises and large organizations nationwide',
          'including complex, multi-division, and multi-vendor environments',
        ],
      },
    ],
  },
  caseStudy: {
    title: 'Build a Clear, Vendor-Neutral Enterprise IT Strategy and Roadmap.',
    description:
      'Tell us about your organization, current environment, business priorities, stakeholders, and upcoming decisions. Senior consultants will help define the right strategy, assessment, architecture, transformation, governance, or M&A advisory engagement before we prepare a proposal.',
    href: '/work',
    ctaLabel: 'View Case Studies',
  },
  faq: {
    title: 'Questions About Enterprise IT Consulting',
    items: itConsultingEnterpriseFaqs,
  },
  finalCta: {
    title: 'Build a Clear, Vendor-Neutral Enterprise IT Strategy and Roadmap.',
    description:
      'Tell us about your organization, current environment, business priorities, stakeholders, and upcoming decisions. Senior consultants will help define the right strategy, assessment, architecture, transformation, governance, or M&A advisory engagement before we prepare a proposal.',
  },
}

export function ITConsultingEnterprisePageClient() {
  return <ITConsultingPage config={config} />
}
