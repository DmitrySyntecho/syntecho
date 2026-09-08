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
import { itConsultingChicagoFaqs } from './content'

const config = {
  hero: {
    breadcrumbLabel: 'IT Consulting in Chicago',
    badge: 'IT Consulting · Chicago',
    heading: 'IT Consulting & Managed Service Company in Chicago',
    description:
      'Chicago businesses need clear, independent guidance before making major technology decisions. Syntecho provides vendor-neutral IT consulting, including strategy, assessments, roadmaps, and vCIO advisory, with senior consultants helping manufacturing, logistics, B2B, and professional-services organizations across Chicagoland decide what to prioritize and why.',
    bullets: [
      'IT strategy, assessments, and technology roadmaps',
      'Vendor-neutral advice from senior consultants, focused on business and operational requirements',
      'vCIO advisory, cloud and cybersecurity strategy, technology selection',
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
        value: 'Serving Chicago & Chicagoland',
        valueClassName: 'text-sm md:text-base',
      },
    ],
  },
  trustLine:
    'Vendor-neutral consulting helps Chicago businesses evaluate technology decisions against operational needs, risk, budget, and long-term business goals.',
  painPoints: {
    title: 'Why Chicago Businesses Need IT Consulting',
    description:
      'Technology decisions can create long-term cost and operational risk when priorities, ownership, and business requirements are unclear. These are common challenges Chicago businesses bring to a consulting engagement.',
    items: [
      {
        title: 'No clear IT strategy.',
        description:
          'Spending happens reactively, with no roadmap tying technology to business goals.',
      },
      {
        title: 'Recommendations shaped by a specific product.',
        description:
          'Product-specific recommendations can make it difficult to compare options objectively and determine what the business actually needs.',
      },
      {
        title: 'Aging plant-floor or back-office systems.',
        description:
          'Modernization requires a practical plan that protects production, logistics, and day-to-day operations.',
      },
      {
        title: 'No senior technologist in-house.',
        description:
          'You need CIO-level thinking without a full-time CIO salary.',
      },
    ],
    footer:
      'These challenges are easier to address with objective assessment, clear priorities, and a practical roadmap aligned with operations and business goals.',
  },
  services: {
    title: 'Our Technology Services in Chicago',
    description:
      'From strategy to delivery — engineering, cloud, data, and security for New York businesses.',
    items: [
      {
        title: 'Software Consulting',
        description: 'Architecture, technology selection, and delivery planning.',
        href: '/software-consulting/chicago',
        icon: Lightbulb,
      },
      {
        title: 'Enterprise Software Development',
        description: 'Turn strategy into large-scale systems and integrations.',
        href: '/enterprise-software-development/chicago',
        icon: Building2,
      },
      {
        title: 'Cloud Migration',
        description: 'Plan and execute your move to modern cloud infrastructure.',
        href: '/cloud-migration/chicago',
        icon: Cloud,
      },
      {
        title: 'Data Analytics',
        description: 'Turn data into dashboards, insights, and decision-ready reporting.',
        href: '/data-analytics/chicago',
        icon: BarChart3,
      },
      {
        title: 'IT Security Services',
        description: 'Assess and strengthen your security posture end to end.',
        href: '/it-security-services/chicago',
        icon: Shield,
      },
      {
        title: 'IT Outsourcing',
        description: 'Dedicated teams to execute your technology roadmap.',
        href: '/it-outsourcing/chicago',
        icon: Users,
      },
    ],
  },
  differentiators: {
    title: 'Why Chicago Businesses Choose Syntecho',
    items: [
      {
        title: 'Vendor-Neutral',
        description:
          'Our consulting approach is vendor-neutral, so recommendations are based on your goals, requirements, risks, and budget.',
      },
      {
        title: 'Senior Consultants',
        description:
          'Senior consultants remain directly involved in assessment, strategy, decision support, and roadmap development.',
      },
      {
        title: 'A Plan You Can Act On',
        description:
          'Clear assessments and prioritized roadmaps designed to support practical business decisions.',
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
          'We learn your business goals, current systems, and pain points. Deliverable: scope and objectives.',
      },
      {
        number: '02',
        title: 'Assessment',
        description:
          'We review systems, risks, costs, and gaps objectively. Deliverable: assessment findings.',
      },
      {
        number: '03',
        title: 'Strategy & Roadmap',
        description:
          'We build a prioritized roadmap tied to goals and budget. Deliverable: IT roadmap and recommendations.',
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
        label: 'IT Strategy',
        items: ['Roadmaps', 'budgeting', 'IT-business alignment', 'governance'],
      },
      {
        label: 'Cloud',
        items: ['Cloud readiness', 'migration strategy', 'cost optimization (advisory)'],
      },
      {
        label: 'Cybersecurity',
        items: ['Risk assessments', 'security posture', 'compliance readiness (advisory)'],
      },
      {
        label: 'Infrastructure & Modernization',
        items: [
          'Systems review',
          'modernization planning',
          'and technical debt across manufacturing and back-office environments',
        ],
      },
      {
        label: 'Vendor Selection',
        items: ['Vendor-neutral technology selection', 'IT due diligence', 'and M&A technology review'],
      },
      {
        label: 'Service Areas',
        items: ['Chicago', 'Chicagoland', 'Schaumburg', 'Naperville', 'Oak Brook', 'and Northern Illinois'],
      },
    ],
  },
  caseStudy: {
    title: 'Get a Clear, Vendor-Neutral IT Plan for Your Chicago Business.',
    description:
      'Tell us about your current environment, business goals, and technology priorities. Senior consultants will help define the right assessment, strategy, or advisory engagement before we prepare a proposal.',
    href: '/work',
    ctaLabel: 'View Case Studies',
  },
  faq: {
    title: 'Questions About IT Consulting in Chicago',
    items: itConsultingChicagoFaqs,
  },
  finalCta: {
    title: 'Get a Clear, Vendor-Neutral IT Plan for Your Chicago Business.',
    description:
      'Tell us about your current environment, business goals, and technology priorities. Senior consultants will help define the right assessment, strategy, or advisory engagement before we prepare a proposal.',
  },
}

export function ITConsultingChicagoPageClient() {
  return <ITConsultingPage config={config} />
}
