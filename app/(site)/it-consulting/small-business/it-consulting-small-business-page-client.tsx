'use client'

import {
  BarChart3,
  Bot,
  Cloud,
  Headset,
  Settings,
  Users,
} from 'lucide-react'
import { ITConsultingPage } from '@/components/it-consulting/it-consulting-page'
import { itConsultingSmallBusinessFaqs } from './content'

const config = {
  hero: {
    breadcrumbLabel: 'IT Consulting for Small Business',
    badge: 'IT Consulting for Small Business',
    heading: 'Small Business IT Consulting Company in the USA',
    description:
      'Many small business owners make technology decisions without an internal IT leader. Syntecho provides vendor-neutral IT consulting with practical strategy, assessments, roadmaps, and vCIO guidance from senior consultants who explain what to prioritize, why it matters, and how to move forward in a way that fits the needs and budget of a smaller organization.',
    bullets: [
      'Practical IT strategy and roadmaps sized for a small business',
      'Vendor-neutral guidance without product pressure or unnecessary jargon',
      'vCIO guidance: CIO-level thinking without a full-time hire',
    ],
    ctaLabel: 'Get a Free Consultation',
    ctaMicrocopy: 'Vendor-neutral · Scoped for small business · Free initial consultation',
    trustStats: [
      {
        value: '50+ Small Businesses Advised',
        valueClassName: 'text-base md:text-lg',
      },
      {
        value: 'Vendor-Neutral: Recommendations Based on Fit',
        valueClassName: 'text-sm md:text-base',
      },
      {
        value: 'Engagement Scope: Business Size and Budget',
        valueClassName: 'text-sm md:text-base',
      },
      {
        value: 'Senior Consultants: Clear, Direct Guidance',
        valueClassName: 'text-sm md:text-base',
      },
    ],
  },
  trustLine:
    'Small businesses benefit from objective technology guidance that separates genuine priorities from unnecessary complexity or spending.',
  painPoints: {
    title: 'Why Small Businesses Need IT Consulting',
    description:
      'Technology decisions can create avoidable cost, risk, and disruption when a small business does not have an experienced IT leader in-house. These are common challenges owners bring to a consulting engagement.',
    items: [
      {
        title: 'Limited internal IT guidance.',
        description:
          'Without an experienced IT lead on staff, important technology decisions may be delayed or made without enough information.',
      },
      {
        title: 'Recommendations that do not fit the business.',
        description:
          'Product-specific recommendations can make it difficult to determine which tools, contracts, and services are actually necessary.',
      },
      {
        title: 'Unclear cloud or cybersecurity priorities.',
        description:
          'The business may recognize a need for improvement without having an objective assessment or prioritized plan.',
      },
      {
        title: 'No full-time technology leadership.',
        description:
          'The business needs senior technology guidance without requiring a full-time executive role.',
      },
    ],
    footer:
      'These challenges are easier to manage with clear, objective advice and a practical roadmap tailored to the size, priorities, and budget of the business.',
  },
  services: {
    title: 'Technology Services for Small Businesses',
    description:
      'From advice to action — cloud, data, automation, and teams sized for growing businesses.',
    items: [
      {
        title: 'Cloud Migration',
        description: 'Plan and execute a move to affordable, low-maintenance cloud.',
        href: '/cloud-migration/small-business',
        icon: Cloud,
      },
      {
        title: 'Data Analytics',
        description: 'Turn your business data into clear, decision-ready reporting.',
        href: '/data-analytics/small-business',
        icon: BarChart3,
      },
      {
        title: 'AI Consulting',
        description: 'Practical, low-risk ways to put AI to work in your business.',
        href: '/ai-consulting/small-business',
        icon: Bot,
      },
      {
        title: 'Odoo Integration',
        description: 'Connect CRM, inventory, and accounting on one affordable platform.',
        href: '/odoo-integration/small-business',
        icon: Settings,
      },
      {
        title: 'IT Outsourcing',
        description: 'Dedicated teams to execute your technology plan without hiring.',
        href: '/it-outsourcing/small-business',
        icon: Users,
      },
      {
        title: 'IT Support',
        description: 'Ongoing technical support to keep your systems running.',
        href: '/it-support/small-business',
        icon: Headset,
      },
    ],
  },
  differentiators: {
    title: 'Why Small Businesses Choose Syntecho',
    items: [
      {
        title: 'Vendor-Neutral',
        description:
          'Our consulting approach is vendor-neutral, so recommendations are based on the business’s goals, requirements, risks, budget, and long-term fit.',
      },
      {
        title: 'Scoped for Small Business',
        description:
          'The engagement is scoped around the business’s size, priorities, and available budget.',
      },
      {
        title: 'Clear, Practical Guidance',
        description:
          'We explain recommendations, tradeoffs, and next steps in language business owners can use to make decisions.',
      },
      {
        title: 'Optional Execution Support',
        description:
          'We lead with advisory work. Execution support or a structured handoff to an internal team or another provider can be arranged separately.',
      },
    ],
  },
  process: {
    title: 'How It Works',
    steps: [
      {
        number: '01',
        title: 'Discovery',
        description:
          'We learn about the business, its goals, current systems, constraints, and decision priorities. Deliverable: scope and objectives.',
      },
      {
        number: '02',
        title: 'Assessment',
        description:
          'We review current systems, risks, costs, dependencies, and gaps. Deliverable: assessment findings.',
      },
      {
        number: '03',
        title: 'Strategy & Roadmap',
        description:
          'We build a prioritized plan aligned with business goals, risk, timing, and budget. Deliverable: IT roadmap and recommendations.',
      },
      {
        number: '04',
        title: 'Decision Support',
        description:
          'We help evaluate tools, vendors, and contracts against the agreed requirements. Deliverable: recommendations and decision support.',
      },
      {
        number: '05',
        title: 'Ongoing Advisory or Execution Support (optional)',
        description:
          'We can remain involved as a vCIO, support implementation, or provide a structured handoff. Deliverable: ongoing advisory, oversight, or transition support.',
      },
    ],
  },
  expertise: {
    title: 'Expertise & Coverage',
    tabs: [
      {
        label: 'IT Strategy',
        items: ['Practical roadmaps', 'budgeting', 'and IT and business alignment'],
      },
      {
        label: 'Cloud',
        items: ['Cloud readiness', 'migration planning', 'and cost analysis within an advisory scope'],
      },
      {
        label: 'Cybersecurity',
        items: [
          'Risk assessments',
          'security priorities',
          'and compliance readiness within the agreed advisory scope',
        ],
      },
      {
        label: 'Tools & Productivity',
        items: ['Microsoft 365 / Google Workspace strategy', 'app selection', 'automation advice'],
      },
      {
        label: 'Vendor Selection',
        items: ['Vendor-neutral tool selection', 'provider evaluation', 'and contract review'],
      },
      {
        label: 'Who We Help',
        items: ['Small businesses nationwide', 'from solo operators and microbusinesses to growing teams of 50+'],
      },
    ],
  },
  caseStudy: {
    title: 'Get a Clear, Vendor-Neutral IT Plan for Your Small Business.',
    description:
      'Tell us about your business, current systems, major concerns, and upcoming decisions. Senior consultants will help define a practical assessment, roadmap, vCIO, cloud, cybersecurity, or vendor-selection engagement before we prepare a proposal.',
    href: '/work',
    ctaLabel: 'View Case Studies',
  },
  faq: {
    title: 'Questions About IT Consulting for Small Business',
    items: itConsultingSmallBusinessFaqs,
  },
  finalCta: {
    title: 'Get a Clear, Vendor-Neutral IT Plan for Your Small Business.',
    description:
      'Tell us about your business, current systems, major concerns, and upcoming decisions. Senior consultants will help define a practical assessment, roadmap, vCIO, cloud, cybersecurity, or vendor-selection engagement before we prepare a proposal.',
  },
}

export function ITConsultingSmallBusinessPageClient() {
  return <ITConsultingPage config={config} />
}
