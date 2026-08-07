import {
  BarChart3,
  Building2,
  Cloud,
  Layers3,
  Smartphone,
} from 'lucide-react'
import type { SoftwareConsultingPageConfig } from '@/components/software-consulting/software-consulting-page'

const trustStats = [
  { value: '50+ Consulting Engagements', valueClassName: 'text-xl md:text-2xl' },
  { value: 'Vendor-Neutral: No Stack Bias', valueClassName: 'text-base md:text-lg' },
  { value: 'Advice -> Roadmap: Actionable', valueClassName: 'text-base md:text-lg' },
  { value: 'Senior Software Consultants', valueClassName: 'text-base md:text-lg' },
]

const painItems = [
  { title: 'Unsure of architecture or stack.', description: 'An early mismatch can be expensive to correct later.' },
  { title: 'Inherited a complex codebase.', description: 'You need an expert assessment before making further investments.' },
  { title: 'Scaling or reliability problems.', description: 'The system that worked at a smaller scale is now showing performance or reliability limits.' },
  { title: 'No senior guidance in-house.', description: 'The team needs a second expert opinion on big decisions.' },
]

const differentiators = [
  { title: 'Senior Expertise', description: 'Senior guidance across architecture, scalability, and software delivery.' },
  { title: 'Vendor-Neutral', description: 'Recommendations grounded in your operational requirements, constraints, and long-term goals.' },
  { title: 'Actionable', description: 'A concrete plan and roadmap designed to support implementation.' },
  { title: 'Path to Build', description: 'Optional implementation support is available after the consulting engagement.' },
]

const processSteps = [
  { number: '01', title: 'Discovery', description: 'We learn your goals, product, and constraints. Deliverable: shared understanding and scope.' },
  { number: '02', title: 'Assessment', description: 'We review architecture, code, and practices. Deliverable: findings and risks.' },
  { number: '03', title: 'Recommendations', description: 'We recommend architecture, stack, and practice changes. Deliverable: prioritized recommendations.' },
  { number: '04', title: 'Roadmap', description: 'We turn recommendations into a plan. Deliverable: actionable roadmap and estimates.' },
  { number: '05', title: 'Optional Implementation', description: 'When implementation support is needed, we can work with your team or handle delivery. Deliverable: implementation support or a structured handoff.' },
]

const techStack = {
  title: 'Areas of Expertise',
  tabs: [
    { label: 'Architecture', items: ['Monolith-to-microservices', 'event-driven', 'API design'] },
    { label: 'Stacks', items: ['JS / TS', 'Python', 'Java', 'Go', '.NET (vendor-neutral)'] },
    { label: 'Cloud / Scale', items: ['AWS', 'Azure', 'GCP', 'scalability', 'reliability'] },
    { label: 'Data', items: ['Data modeling', 'databases', 'pipelines'] },
    { label: 'Practices', items: ['CI/CD', 'testing', 'code quality', 'DevOps'] },
    { label: 'Product', items: ['Discovery', 'roadmap', 'technical due diligence'] },
  ],
}

function cityServices(citySlug: string, cityName: string) {
  return [
    { title: 'Web Development', description: 'Web applications, platforms, and portals built from a clear software roadmap.', href: `/web-development/${citySlug}`, icon: Building2 },
    { title: 'Mobile App Development', description: `Native and cross-platform apps planned, designed, and delivered for ${cityName} businesses.`, href: `/mobile-app-development/${citySlug}`, icon: Smartphone },
    { title: 'SaaS & Product Engineering', description: 'Product teams for MVPs, multi-tenant platforms, and long-term SaaS growth.', href: `/saas-development/${citySlug}`, icon: Layers3 },
    { title: 'Enterprise Software Development', description: 'Large-scale systems, integrations, and modernization for complex organizations.', href: `/enterprise-software-development/${citySlug}`, icon: Building2 },
    { title: 'Cloud Migration', description: 'Cloud architecture and modernization to support scalable software delivery.', href: `/cloud-migration/${citySlug}`, icon: Cloud },
    { title: 'Data Analytics', description: 'Dashboards, reporting, and data systems that support better product and business decisions.', href: `/data-analytics/${citySlug}`, icon: BarChart3 },
  ]
}

function cityFaqs(cityName: string) {
  return [
    {
      question: 'What’s the difference between software consulting, IT consulting, and software development?',
      answer:
        'Software consulting is expert guidance on software engineering: architecture, tech stack, code and system review, roadmap, and engineering practices. It is narrower and more technical than IT consulting, which advises on broader IT, infrastructure, security, and IT strategy. And it is different from software development, which is the build itself, the hands-on delivery. We advise on what to build and how; if you then want it built, that is a separate, optional step.',
    },
    {
      question: 'What do you consult on?',
      answer:
        'Architecture and technical strategy, tech stack and platform selection, code and system review, product and roadmap planning, engineering practices and team setup, and cloud scalability. You can engage us for a focused question or a broader review, depending on the decision or problem your team needs to address.',
    },
    {
      question: 'Do you build the software too?',
      answer:
        'Yes, as an optional next step. The consulting engagement produces a standalone plan that your team can implement, or Syntecho can support delivery under a separate scope. Implementation is not bundled into the consulting engagement.',
    },
    {
      question: 'Are you vendor-neutral?',
      answer:
        'Yes. Recommendations are based on your requirements, constraints, and long-term goals rather than a preferred stack or platform. We evaluate practical options and explain the tradeoffs so your team can make an informed decision.',
    },
    {
      question: 'What do we actually get from an engagement?',
      answer:
        'You receive findings, prioritized recommendations, and an actionable roadmap with estimates. The engagement is designed to clarify what to build, what to improve, what to change, and in what order.',
    },
    {
      question: 'Can you do a codebase or tech due diligence?',
      answer:
        'Yes. We review an existing codebase or system and produce a findings report, which can support M&A, investment, modernization, or pre-development decisions. You receive a clear assessment of risks, quality, and the work required to move forward.',
    },
    {
      question: 'How long is an engagement?',
      answer:
        'It ranges from a short, focused review of a few weeks to ongoing advisory alongside your team. We scope it to the decision or problem, so you are not committing to more than you need.',
    },
    {
      question: 'How do we start?',
      answer:
        `Start with a free introductory consultation. Tell us about the decision or problem you are facing, and we will define the scope and propose next steps before you commit.`,
    },
  ]
}

function cityConfig(citySlug: string, cityName: string): SoftwareConsultingPageConfig {
  return {
    hero: {
      breadcrumbLabel: `Software Consulting in ${cityName}`,
      badge: `Software Consulting · ${cityName}`,
      heading: `Software Consulting Company in ${cityName}`,
      description:
        `When architecture, technology choices, or engineering practices are not aligned with operational needs, ${cityName} companies can end up with systems that are difficult to maintain and scale. Syntecho provides software consulting in ${cityName}, with senior guidance on what to build, how to build it, and which risks to address early.`,
      bullets: [
        'Architecture, tech stack, and engineering-practice guidance',
        'Vendor-neutral advice you can act on',
        'A clear roadmap, with optional implementation support',
      ],
      ctaLabel: 'Book a Consultation',
      ctaMicrocopy: 'Senior consultants  ·  Vendor-neutral  ·  Free intro consultation',
      trustStats,
    },
    trustLine:
      'Good software consulting ends in decisions you can act on, not a deck, so every engagement produces a concrete plan.',
    painPoints: {
      title: 'When You Need Software Consulting',
      description:
        'Many costly software issues begin with early decisions about architecture, technology choices, and engineering practices.',
      items: painItems,
      footer:
        'Software consulting provides an expert assessment, prioritized recommendations, and a practical roadmap your team can act on.',
    },
    services: {
      title: `Our Software Engineering Services in ${cityName}`,
      description:
        'Beyond consulting — the web, mobile, cloud, data, and product engineering services that turn software strategy into delivery.',
      items: cityServices(citySlug, cityName),
    },
    differentiators: {
      title: `Why ${cityName} Teams Choose Our Software Consulting`,
      items: differentiators,
    },
    process: {
      title: 'How We Work',
      steps: processSteps,
    },
    techStack,
    caseStudy: {
      title: `Review Software Strategy and Delivery Work for ${cityName}`,
      description:
        'See how Syntecho supports technical strategy, architecture reviews, and implementation roadmaps that lead to real delivery.',
      href: '/work',
      ctaLabel: 'View Case Studies',
    },
    faq: {
      title: `Questions About Software Consulting in ${cityName}`,
      items: cityFaqs(cityName),
    },
    finalCta: {
      title: `Get Senior Software Consulting in ${cityName}.`,
      description:
        'Tell us the decision or problem you are facing. We will assess, give you vendor-neutral recommendations, and hand you a plan you can act on.',
      ctaLabel: 'Book a Consultation',
    },
  }
}

export const softwareConsultingCityPages: Record<string, SoftwareConsultingPageConfig> = {
  chicago: cityConfig('chicago', 'Chicago'),
  cleveland: cityConfig('cleveland', 'Cleveland'),
  dallas: cityConfig('dallas', 'Dallas'),
  houston: cityConfig('houston', 'Houston'),
  'new-york': cityConfig('new-york', 'New York'),
}
