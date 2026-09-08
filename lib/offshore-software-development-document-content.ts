import {
  Briefcase,
  Building2,
  Globe,
  Layers3,
  Smartphone,
  Users,
} from 'lucide-react'
import type { OffshoreSoftwareDevelopmentPageConfig } from '@/components/offshore-software-development/offshore-software-development-page'

const commonTrustStats = [
  { value: '50+ Products Shipped Offshore', valueClassName: 'text-xl md:text-2xl' },
  { value: 'Your IP: Full Ownership & Handover', valueClassName: 'text-base md:text-lg' },
  { value: '4.9 Client Rating', valueClassName: 'text-base md:text-lg' },
  { value: 'Senior Engineers with Timezone Overlap', valueClassName: 'text-base md:text-lg' },
]

const commonTechStack = {
  title: 'Technologies and Platforms We Use for Offshore Delivery',
  tabs: [
    { label: 'Frontend', items: ['React', 'Next.js', 'Vue', 'TypeScript'] },
    { label: 'Backend', items: ['Node.js', 'Python', 'Java', 'Go', '.NET'] },
    { label: 'Mobile', items: ['React Native', 'Swift', 'Kotlin', 'Flutter'] },
    { label: 'Data / APIs', items: ['PostgreSQL', 'MongoDB', 'REST', 'GraphQL'] },
    { label: 'Cloud / DevOps', items: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'CI/CD'] },
    { label: 'Collaboration', items: ['Jira', 'Slack', 'GitHub', 'GitLab', 'your tools'] },
  ],
}

const commonPainPoints = [
  { title: 'Rework can reduce savings.', description: 'Teams with limited experience may deliver code that needs additional work, reducing the expected savings.' },
  { title: 'Communication gaps and limited overlap.', description: 'Without shared working hours, questions may wait until the next day and small issues can grow.' },
  { title: 'Limited visibility.', description: 'When progress is difficult to track, problems may become visible too close to the deadline.' },
  { title: 'IP and security concerns.', description: 'Unclear ownership and inconsistent practices can create risks for code and data.' },
]

const commonDifferentiators = [
  { title: 'Senior Engineers', description: 'Experienced offshore developers matched to the work.' },
  { title: 'Real Overlap', description: 'Shared working hours so questions can be answered the same day.' },
  { title: 'Full Visibility', description: 'Your tools, your standups, your board, real progress you can see.' },
  { title: 'Your IP', description: 'Clear ownership, secure practices, and full handover.' },
]

const commonProcess = [
  { number: '01', title: 'Scoping & Team Match', description: 'We scope the work and match senior engineers to it. Deliverable: plan, team, and engagement model.' },
  { number: '02', title: 'Onboarding & Overlap', description: 'We integrate with your tools and establish overlap hours. Deliverable: integrated team and working agreement.' },
  { number: '03', title: 'Build in Sprints', description: 'We build in sprints with standups and demos. Deliverable: working software every sprint.' },
  { number: '04', title: 'QA & Review', description: 'Testing and code review to your standards. Deliverable: production-ready release.' },
  { number: '05', title: 'Deliver, Support & Handover', description: 'Deployment, support, and full code/IP handover. Deliverable: live software, IP, and support.' },
]

function offshoreServices(citySlug?: string, cityName?: string) {
  const suffix = citySlug ? `/${citySlug}` : ''
  const consultingDescription = cityName
    ? `Architecture, delivery planning, and technical guidance for distributed software projects serving ${cityName.toLowerCase()} teams.`
    : 'Architecture, delivery planning, and technical guidance for distributed software projects.'

  return [
    { title: 'IT Outsourcing', description: 'Dedicated engineering teams that extend your capacity without expanding in-house headcount.', href: `/it-outsourcing${suffix}`, icon: Users },
    { title: 'Web Development', description: 'Web applications, portals, and platforms delivered by experienced remote teams.', href: `/web-development${suffix}`, icon: Globe },
    { title: 'Mobile App Development', description: 'Native and cross-platform apps built with scalable offshore delivery.', href: `/mobile-app-development${suffix}`, icon: Smartphone },
    { title: 'SaaS & Product Engineering', description: 'Product teams for MVPs, multi-tenant platforms, and long-term SaaS growth.', href: `/saas-development${suffix}`, icon: Layers3 },
    { title: 'Enterprise Software Development', description: 'Large-scale systems, integrations, and modernization for complex organizations.', href: `/enterprise-software-development${suffix}`, icon: Building2 },
    { title: 'IT Consulting', description: consultingDescription, href: `/it-consulting${suffix}`, icon: Briefcase },
  ]
}

function mainOffshoreFaqs() {
  return [
    {
      question: 'What is offshore software development, versus onshore, nearshore, or staff augmentation?',
      answer:
        'Offshore software development means building software with a team based in another country, often to improve cost efficiency and access specialized talent. It is a delivery model rather than a specific type of software. Onshore teams are based in your country; nearshore teams are in a nearby region or timezone; staff augmentation adds individual engineers to your existing team. Offshore delivery can support web, mobile, and platform development through a dedicated team, staff augmentation, or a project-based engagement.',
    },
    {
      question: 'How do you handle quality?',
      answer:
        'We use senior engineers, code review, and QA aligned with your standards. Because rework can reduce the expected cost advantage, we staff experienced developers, review code, and test against your definition of done. The goal is sustainable cost efficiency, not simply the lowest rate.',
    },
    {
      question: 'How do you handle timezone and communication?',
      answer:
        'We establish shared working hours, daily standups, and collaboration in your existing tools. Questions can be addressed the same day, and work remains visible in Slack, Jira, and your repositories. This reduces the communication delays that can affect offshore engagements.',
    },
    {
      question: 'Who owns the code and IP?',
      answer:
        'Under the agreed contract, you own the code, software, and IP, and we hand over the repositories and documentation. Ownership and handover terms are defined from the start so responsibilities are clear and the project is not dependent on our systems.',
    },
    {
      question: 'How do you keep our code and data secure?',
      answer:
        'We use secure development practices, access controls, and NDAs defined during scoping. Access is limited to what each engineer needs, and the required agreements are put in place before work begins. Because security and IP concerns are common in offshore delivery, we address them explicitly during scoping and contracting.',
    },
    {
      question: 'Which engagement models do you offer?',
      answer:
        'We offer three models: a dedicated offshore team focused on your product, staff augmentation in which senior engineers join your existing team, and project-based delivery of a scoped build from start to finish. We match the model to how you want to work, and it can change as your needs evolve.',
    },
    {
      question: 'How much does it cost, and how much will we save?',
      answer:
        'Costs depend on scope, engagement model, and team size, so we define the work before quoting rather than promising a fixed savings percentage. Offshore delivery can offer a cost advantage over onshore rates, but the value depends on quality and avoiding rework. That is why we prioritize senior engineers and delivery standards rather than the lowest possible rate.',
    },
    {
      question: 'How do we start?',
      answer:
        'Start with a free scoping consultation. Tell us what you are building and how you want to work. We will scope the work, match senior engineers, and propose an engagement model before you commit. We respond within one business day.',
    },
  ]
}

function cityOffshoreFaqs(cityName: string) {
  return [
    {
      question: `What is offshore software development for a ${cityName} company, versus onshore, nearshore, or staff augmentation?`,
      answer:
        `Offshore software development for a ${cityName} company means working with a team based in another country, often to improve cost efficiency and access specialized talent. It is a delivery model rather than a specific type of software. Onshore teams are based in the US; nearshore teams are in a nearby region or timezone; staff augmentation adds individual engineers to your existing team. Offshore delivery can support web, mobile, and platform development through a dedicated team, staff augmentation, or a project-based engagement.`,
    },
    {
      question: 'How do you handle quality?',
      answer:
        'We use senior engineers, code review, and QA aligned with your standards. Because rework can reduce the expected cost advantage over local hiring, we staff experienced developers, review code, and test against your definition of done. The goal is sustainable cost efficiency, not simply the lowest rate.',
    },
    {
      question: `How do you handle timezone and communication with our ${cityName} team?`,
      answer:
        `We establish shared working hours with ${cityName}, daily standups, and collaboration in your existing tools. Questions can be addressed the same day, and work remains visible in Slack, Jira, and your repositories. This reduces the communication delays that can affect offshore engagements.`,
    },
    {
      question: 'Who owns the code and IP?',
      answer:
        'Under the agreed contract, you own the code, software, and IP, and we hand over the repositories and documentation. Ownership and handover terms are defined from the start so responsibilities are clear and the project is not dependent on our systems.',
    },
    {
      question: 'How do you keep our code and data secure?',
      answer:
        'We use secure development practices, access controls, and NDAs defined during scoping. Access is limited to what each engineer needs, and the required agreements are put in place before work begins. Because security and IP concerns are common in offshore delivery, we address them explicitly during scoping and contracting.',
    },
    {
      question: 'Which engagement models do you offer?',
      answer:
        `We offer three models: a dedicated offshore team focused on your product, staff augmentation in which senior engineers join your existing ${cityName} team, and project-based delivery of a scoped build from start to finish. We match the model to how you want to work, and it can change as your needs evolve.`,
    },
    {
      question: 'How much does it cost, and how much will we save?',
      answer:
        'Costs depend on scope, engagement model, and team size, so we define the work before quoting rather than promising a fixed savings percentage. Offshore delivery can offer a cost advantage over local engineering rates, but the value depends on quality and avoiding rework. That is why we prioritize senior engineers and delivery standards rather than the lowest possible rate.',
    },
    {
      question: 'How do we start?',
      answer:
        'Start with a free scoping consultation. Tell us what you are building and how you want to work. We will scope the work, match senior engineers, and propose an engagement model before you commit. We respond within one business day.',
    },
  ]
}

export const offshoreMainFaqs = mainOffshoreFaqs()

export const offshoreMainPageConfig: OffshoreSoftwareDevelopmentPageConfig = {
  hero: {
    breadcrumbLabel: 'Offshore Software Development',
    badge: 'Offshore Software Development',
    heading: 'Offshore Software Development Company in United States',
    description:
      'Offshore development can offer meaningful cost advantages, but common challenges include rework, communication gaps, and limited visibility. Syntecho is an offshore software development company that addresses these issues with senior offshore engineers, real timezone overlap, and code and IP that remain yours.',
    bullets: [
      'Senior offshore engineers with relevant experience',
      'Real timezone overlap and clear communication',
      'Your code, your IP, full visibility and control',
    ],
    ctaLabel: 'Talk to Us About Offshore',
    ctaMicrocopy: 'Senior engineers  ·  Timezone overlap  ·  Free scoping consultation',
    trustStats: commonTrustStats,
  },
  trustLine:
    'Offshore savings are meaningful only when code quality, communication, and control remain strong, so we build the delivery model around all three.',
  painPoints: {
    title: 'Why Offshore Projects Can Go Wrong',
    description:
      'Many offshore challenges are not about talent; they involve quality control, communication, and limited visibility into what is being built.',
    items: commonPainPoints,
    footer:
      'These challenges can be addressed with the right offshore model: senior engineers, real overlap, a transparent process, and clear IP ownership.',
  },
  services: {
    title: 'Our Offshore Software Development Services',
    description:
      'Beyond offshore delivery — the teams, platforms, consulting, and engineering services that help you scale software development.',
    items: offshoreServices(),
  },
  differentiators: {
    title: 'Why Companies Choose Our Offshore Software Development',
    items: commonDifferentiators,
  },
  process: {
    title: 'How We Work',
    steps: commonProcess,
  },
  techStack: commonTechStack,
  caseStudy: {
    title: 'Review Offshore Delivery and Remote Engineering Work',
    description:
      'See how Syntecho supports offshore product delivery with senior engineers, transparent collaboration, and long-term code ownership.',
    href: '/work',
    ctaLabel: 'View Case Studies',
  },
  faq: {
    title: 'Questions About Offshore Software Development',
    items: offshoreMainFaqs,
  },
  finalCta: {
    title: 'Get the Offshore Advantage with Greater Control.',
    description:
      'Tell us what you are building and how you want to work. We will match senior offshore engineers, set real overlap hours, and keep the code and IP yours.',
    ctaLabel: 'Talk to Us About Offshore',
  },
}

function cityConfig(citySlug: string, cityName: string): OffshoreSoftwareDevelopmentPageConfig {
  return {
    hero: {
      breadcrumbLabel: `Offshore Software Development in ${cityName}`,
      badge: `Offshore Software Development · ${cityName}`,
      heading: `Offshore Software Development Company in ${cityName}`,
      description:
        `Offshore software development in ${cityName} can offer a meaningful cost advantage, but quality, communication, and control still matter. Syntecho is an offshore software development company serving ${cityName} teams, with senior offshore engineers, real timezone overlap, and code and IP that remain yours.`,
      bullets: [
        'Senior offshore engineers in a cost-efficient delivery model',
        `Real timezone overlap with your ${cityName} team`,
        'Your code, your IP, full visibility and control',
      ],
      ctaLabel: 'Talk to Us About Offshore',
      ctaMicrocopy: 'Senior engineers  ·  Timezone overlap  ·  Free scoping consultation',
      trustStats: commonTrustStats,
    },
    trustLine:
      'Offshore savings are meaningful only when code quality, communication, and control remain strong, so we build the delivery model around all three.',
    painPoints: {
      title: 'Why Offshore Projects Can Go Wrong',
      description:
        'Many offshore challenges are not about talent; they involve quality control, communication, and limited visibility into what is being built.',
      items: [
        { title: 'Rework can reduce savings.', description: `Teams with limited experience may deliver code that needs additional work, reducing the expected savings compared with ${cityName} hiring.` },
        commonPainPoints[1],
        commonPainPoints[2],
        commonPainPoints[3],
      ],
      footer:
        `These challenges can be addressed with the right offshore model: senior engineers, real overlap with ${cityName}, a transparent process, and clear IP ownership.`,
    },
    services: {
      title: `Our Offshore Development Services in ${cityName}`,
      description:
        `Beyond offshore delivery — the teams, platforms, consulting, and engineering services that help ${cityName} companies scale software development.`,
      items: offshoreServices(citySlug, cityName),
    },
    differentiators: {
      title: `Why ${cityName} Companies Choose Our Offshore Software Development`,
      items: [
        commonDifferentiators[0],
        { title: 'Real Overlap', description: `Shared working hours with ${cityName} so questions can be answered the same day.` },
        commonDifferentiators[2],
        commonDifferentiators[3],
      ],
    },
    process: {
      title: 'How We Work',
      steps: [
        commonProcess[0],
        { number: '02', title: 'Onboarding & Overlap', description: `We integrate with your tools and establish overlap hours with ${cityName}. Deliverable: integrated team and working agreement.` },
        commonProcess[2],
        commonProcess[3],
        commonProcess[4],
      ],
    },
    techStack: commonTechStack,
    caseStudy: {
      title: `Review Offshore Delivery Work for ${cityName} Teams`,
      description:
        'See how Syntecho supports distributed software delivery with senior engineers, transparent collaboration, and long-term code ownership.',
      href: '/work',
      ctaLabel: 'View Case Studies',
    },
    faq: {
      title: `Questions About Offshore Software Development in ${cityName}`,
      items: cityOffshoreFaqs(cityName),
    },
    finalCta: {
      title: `Get the Offshore Advantage with Greater Control for Your ${cityName} Team.`,
      description:
        `Tell us what you are building and how you want to work. We will match senior offshore engineers, establish shared working hours with your ${cityName} team, and keep the code and IP yours.`,
      ctaLabel: 'Talk to Us About Offshore',
    },
  }
}

export const offshoreCityPages: Record<string, OffshoreSoftwareDevelopmentPageConfig> = {
  chicago: cityConfig('chicago', 'Chicago'),
  cleveland: cityConfig('cleveland', 'Cleveland'),
  dallas: cityConfig('dallas', 'Dallas'),
  houston: cityConfig('houston', 'Houston'),
  'new-york': cityConfig('new-york', 'New York'),
}

export const offshoreChicagoFaqs = offshoreCityPages.chicago.faq.items
export const offshoreClevelandFaqs = offshoreCityPages.cleveland.faq.items
export const offshoreDallasFaqs = offshoreCityPages.dallas.faq.items
export const offshoreHoustonFaqs = offshoreCityPages.houston.faq.items
export const offshoreNewYorkFaqs = offshoreCityPages['new-york'].faq.items
