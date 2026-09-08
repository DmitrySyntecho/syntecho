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
import { itConsultingClevelandFaqs } from './content'

const config = {
  hero: {
    breadcrumbLabel: 'IT Consulting in Cleveland',
    badge: 'IT Consulting · Cleveland',
    heading: 'IT Consulting & Managed Service Company in Cleveland',
    description:
      'Cleveland and Northeast Ohio businesses need independent guidance that continues beyond an initial assessment. Syntecho provides vendor-neutral IT consulting, including strategy, assessments, roadmaps, and ongoing vCIO advisory, with senior consultants who remain involved as priorities and conditions change.',
    bullets: [
      'IT strategy, assessments, and technology roadmaps',
      'Vendor-neutral advice from senior consultants, focused on business requirements and long-term fit',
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
        value: 'Senior Consultants: Long-Term Advisors',
        valueClassName: 'text-sm md:text-base',
      },
      {
        value: 'Serving Cleveland & Northeast Ohio',
        valueClassName: 'text-sm md:text-base',
      },
    ],
  },
  trustLine:
    'Vendor-neutral consulting is most useful when the advisory relationship continues through planning, decision-making, and roadmap updates.',
  painPoints: {
    title: 'Why Cleveland Businesses Need IT Consulting',
    description:
      'Technology decisions can create long-term cost and operational risk when priorities, ownership, and business requirements are unclear. Northeast Ohio organizations also need continuity after the initial assessment so recommendations can be revisited as conditions change.',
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
        title: 'Recommendations without follow-through.',
        description:
          'An assessment may be completed without clear ownership, implementation support, or a process for revisiting the roadmap.',
      },
      {
        title: 'No senior technologist in-house.',
        description:
          'You need CIO-level thinking without a full-time CIO salary.',
      },
    ],
    footer:
      'These challenges are easier to address with objective assessment, clear priorities, and ongoing senior guidance as the organization changes.',
  },
  services: {
    title: 'Our Technology Services in Cleveland',
    description:
      'From strategy to delivery — engineering, cloud, data, and security for Cleveland businesses.',
    items: [
      {
        title: 'Software Consulting',
        description: 'Architecture, technology selection, and delivery planning.',
        href: '/software-consulting/cleveland',
        icon: Lightbulb,
      },
      {
        title: 'Enterprise Software Development',
        description: 'Turn strategy into large-scale systems and integrations.',
        href: '/enterprise-software-development/cleveland',
        icon: Building2,
      },
      {
        title: 'Cloud Migration',
        description: 'Plan and execute your move to modern cloud infrastructure.',
        href: '/cloud-migration/cleveland',
        icon: Cloud,
      },
      {
        title: 'Data Analytics',
        description: 'Turn data into dashboards, insights, and decision-ready reporting.',
        href: '/data-analytics/cleveland',
        icon: BarChart3,
      },
      {
        title: 'IT Security Services',
        description: 'Assess and strengthen your security posture end to end.',
        href: '/it-security-services/cleveland',
        icon: Shield,
      },
      {
        title: 'IT Outsourcing',
        description: 'Dedicated teams to execute your technology roadmap.',
        href: '/it-outsourcing/cleveland',
        icon: Users,
      },
    ],
  },
  differentiators: {
    title: 'Why Cleveland Businesses Choose Syntecho',
    items: [
      {
        title: 'Vendor-Neutral',
        description:
          'Our consulting approach is vendor-neutral, so recommendations are based on your goals, requirements, risks, and budget.',
      },
      {
        title: 'Ongoing Senior Advisory',
        description:
          'Senior consultants remain involved over time, helping the organization revisit priorities and act on the roadmap.',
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
        title: 'Ongoing Advisory',
        description:
          'We can remain involved as a long-term advisor, revisiting priorities and the roadmap as the organization changes. Deliverable: scheduled reviews and updated recommendations, with optional execution support or a structured handoff.',
      },
    ],
  },
  expertise: {
    title: 'Expertise & Coverage',
    tabs: [
      {
        label: 'IT Strategy',
        items: ['Roadmaps', 'budgeting', 'IT and business alignment', 'governance'],
      },
      {
        label: 'Cloud',
        items: ['Cloud readiness', 'migration strategy', 'cost optimization (advisory)'],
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
        items: ['Cleveland', 'Akron', 'Canton', 'and Greater Northeast Ohio'],
      },
    ],
  },
  caseStudy: {
    title: 'Get a Clear IT Plan for Your Cleveland Business With Ongoing Senior Guidance.',
    description:
      'Tell us about your current environment, business goals, and technology priorities. Senior consultants will help define the right assessment, strategy, or ongoing advisory engagement before we prepare a proposal.',
    href: '/work',
    ctaLabel: 'View Case Studies',
  },
  faq: {
    title: 'Questions About IT Consulting in Cleveland',
    items: itConsultingClevelandFaqs,
  },
  finalCta: {
    title: 'Get a Clear IT Plan for Your Cleveland Business With Ongoing Senior Guidance.',
    description:
      'Tell us about your current environment, business goals, and technology priorities. Senior consultants will help define the right assessment, strategy, or ongoing advisory engagement before we prepare a proposal.',
  },
}

export function ITConsultingClevelandPageClient() {
  return <ITConsultingPage config={config} />
}
