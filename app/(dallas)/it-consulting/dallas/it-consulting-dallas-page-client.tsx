'use client'

import {
  BarChart3,
  Building2,
  Cloud,
  Lightbulb,
  Shield,
  Users,
} from 'lucide-react'
import { ITConsultingPage } from '@/components/it-consulting/it-consulting-page'
import { itConsultingDallasFaqs } from './content'

const config = {
  hero: {
    breadcrumbLabel: 'IT Consulting in Dallas',
    badge: 'IT Consulting · Dallas',
    heading: 'IT Consulting & Managed Service Company in Dallas',
    description:
      'Dallas businesses need technology plans that can support growth, new markets, and acquisitions without turning every decision into a product purchase. Syntecho provides vendor-neutral IT consulting, including strategy, assessments, roadmaps, vCIO advisory, cloud and scaling strategy, and M&A IT due diligence, with senior consultants involved throughout the engagement.',
    bullets: [
      'IT strategy, assessments, and technology roadmaps built for growth',
      'Vendor-neutral advice from senior consultants, focused on growth, risk, cost, and long-term fit',
      'vCIO advisory, cloud and cybersecurity strategy, M&A IT due diligence',
    ],
    ctaLabel: 'Book a Consultation',
    ctaMicrocopy: 'Vendor-neutral · Senior consultants · Free initial consultation',
    trustStats: [
      {
        value: '50+ IT Assessments & Roadmaps Delivered',
        valueClassName: 'text-base md:text-lg',
      },
      {
        value: 'Vendor-Neutral: Recommendations Based on Fit',
        valueClassName: 'text-sm md:text-base',
      },
      {
        value: 'Senior Consultants: Direct Project Involvement',
        valueClassName: 'text-sm md:text-base',
      },
      {
        value: 'Serving Dallas & the DFW Metroplex',
        valueClassName: 'text-sm md:text-base',
      },
    ],
  },
  trustLine:
    'IT consulting companies in Dallas should help businesses evaluate technology decisions against growth plans, risk, budget, and long-term fit rather than steering every discussion toward a specific product.',
  painPoints: {
    title: 'Why Dallas Businesses Need IT Consulting',
    description:
      'Rapid growth can expose weaknesses in systems, architecture, budgets, governance, and decision ownership. Dallas organizations also need an objective way to evaluate technology investments, scaling requirements, and acquisition-related risks.',
    items: [
      {
        title: 'No clear IT strategy.',
        description:
          'Spending happens reactively, with no roadmap tying technology to growth goals.',
      },
      {
        title: 'Recommendations shaped by a specific product.',
        description:
          'Product-specific recommendations can make it difficult to compare options objectively and determine what the business actually needs.',
      },
      {
        title: 'Technology that cannot support growth.',
        description:
          'Systems that worked at an earlier stage may struggle with higher transaction volume, more users, new locations, additional integrations, or stricter operating requirements.',
      },
      {
        title: 'No senior technologist in-house.',
        description:
          'You need CIO-level thinking for growth or an acquisition, without a full-time CIO.',
      },
    ],
    footer:
      'These challenges are easier to address with an objective assessment, clear priorities, and a roadmap aligned with the company’s growth plans, operating model, and budget.',
  },
  services: {
    title: 'Our Technology Services in Dallas',
    description:
      'From strategy to delivery — engineering, cloud, data, and security for Dallas businesses.',
    items: [
      {
        title: 'Software Consulting',
        description: 'Architecture, technology selection, and delivery planning.',
        href: '/software-consulting/dallas',
        icon: Lightbulb,
      },
      {
        title: 'Enterprise Software Development',
        description: 'Turn strategy into large-scale systems and integrations.',
        href: '/enterprise-software-development/dallas',
        icon: Building2,
      },
      {
        title: 'Cloud Migration',
        description: 'Plan and execute your move to modern cloud infrastructure.',
        href: '/cloud-migration/dallas',
        icon: Cloud,
      },
      {
        title: 'Data Analytics',
        description: 'Turn data into dashboards, insights, and decision-ready reporting.',
        href: '/data-analytics/dallas',
        icon: BarChart3,
      },
      {
        title: 'IT Security Services',
        description: 'Assess and strengthen your security posture end to end.',
        href: '/it-security-services/dallas',
        icon: Shield,
      },
      {
        title: 'IT Outsourcing',
        description: 'Dedicated teams to execute your technology roadmap.',
        href: '/it-outsourcing/dallas',
        icon: Users,
      },
    ],
  },
  differentiators: {
    title: 'Why Dallas Businesses Choose Syntecho',
    items: [
      {
        title: 'Vendor-Neutral',
        description:
          'Our consulting approach is vendor-neutral, so recommendations are based on your goals, requirements, risks, budget, and long-term operating model.',
      },
      {
        title: 'Senior Consultants',
        description:
          'Senior consultants remain directly involved in assessment, strategy, decision support, and roadmap development.',
      },
      {
        title: 'Built for Growth',
        description:
          'Roadmaps are structured around current priorities while accounting for expected growth, acquisitions, new locations, and changing operational requirements.',
      },
      {
        title: 'Optional Execution Support',
        description:
          'We lead with advisory work. Execution support or a structured handoff can be arranged as a separate, optional engagement.',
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
          'We learn your business goals, growth plans, and current systems. Deliverable: scope and objectives.',
      },
      {
        number: '02',
        title: 'Assessment',
        description:
          'We review systems, risks, costs, and scalability gaps objectively. Deliverable: assessment findings.',
      },
      {
        number: '03',
        title: 'Strategy & Roadmap',
        description:
          'We build a prioritized roadmap tied to growth and budget. Deliverable: IT roadmap and recommendations.',
      },
      {
        number: '04',
        title: 'Decision Support',
        description:
          'We help you weigh options and select technology or vendors. Deliverable: selection and business case.',
      },
      {
        number: '05',
        title: 'Execution Support (optional)',
        description:
          'When requested, we can support or oversee execution, or provide a structured handoff. Deliverable: implementation oversight or transition support.',
      },
    ],
  },
  expertise: {
    title: 'Expertise & Coverage',
    tabs: [
      {
        label: 'IT Strategy & Growth',
        items: ['Roadmaps', 'scaling strategy', 'budgeting', 'IT and business alignment', 'and governance'],
      },
      {
        label: 'Cloud',
        items: ['Cloud readiness', 'scaling', 'migration strategy', 'cost optimization (advisory)'],
      },
      {
        label: 'Cybersecurity',
        items: [
          'Cybersecurity posture',
          'risk assessments',
          'and compliance readiness within the agreed advisory scope',
        ],
      },
      {
        label: 'M&A IT',
        items: ['IT due diligence', 'integration planning', 'technology rationalization'],
      },
      {
        label: 'Vendor Selection',
        items: ['Vendor-neutral technology selection', 'IT due diligence'],
      },
      {
        label: 'Service Areas',
        items: ['Dallas', 'Fort Worth', 'Plano', 'Frisco', 'Irving', 'and the DFW Metroplex'],
      },
    ],
  },
  caseStudy: {
    title: 'Get a Clear, Vendor-Neutral IT Plan for Growth, Scale, and Change.',
    description:
      'Tell us about your current environment, growth plans, acquisition activity, and technology priorities. Senior consultants will help define the right assessment, strategy, vCIO, or due diligence engagement before we prepare a proposal.',
    href: '/work',
    ctaLabel: 'View Case Studies',
  },
  faq: {
    title: 'Questions About IT Consulting in Dallas',
    items: itConsultingDallasFaqs,
  },
  finalCta: {
    title: 'Get a Clear, Vendor-Neutral IT Plan for Growth, Scale, and Change.',
    description:
      'Tell us about your current environment, growth plans, acquisition activity, and technology priorities. Senior consultants will help define the right assessment, strategy, vCIO, or due diligence engagement before we prepare a proposal.',
  },
}

export function ITConsultingDallasPageClient() {
  return <ITConsultingPage config={config} />
}
