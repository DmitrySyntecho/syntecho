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

function offshoreGrowthServices(citySlug: string, cityName: string) {
  return [
    {
      title: 'IT Outsourcing',
      description:
        'Extend internal technology teams with experienced specialists for implementation, maintenance, and long-term system improvement.',
      href: `/it-outsourcing/${citySlug}`,
      icon: Users,
    },
    {
      title: 'Software Consulting',
      description:
        'Define product requirements, architecture, technology choices, team structure, and a practical delivery roadmap.',
      href: `/software-consulting/${citySlug}`,
      icon: Briefcase,
    },
    {
      title: 'Enterprise Software Development',
      description:
        'Build large-scale business systems that connect departments, workflows, applications, and operational data.',
      href: `/enterprise-software-development/${citySlug}`,
      icon: Building2,
    },
    {
      title: 'Web Development',
      description:
        'Develop responsive websites, customer portals, business platforms, and complex web applications.',
      href: `/web-development/${citySlug}`,
      icon: Globe,
    },
    {
      title: 'Mobile App Development',
      description:
        'Create connected mobile applications for customers, employees, partners, and business operations.',
      href: `/mobile-app-development/${citySlug}`,
      icon: Smartphone,
    },
    {
      title: 'AI Software Development',
      description:
        'Build intelligent applications, automation tools, predictive systems, and AI-powered business solutions.',
      href: `/ai-software-development/${citySlug}`,
      icon: Layers3,
    },
  ]
}

export const offshoreSiteCityPages: Record<string, OffshoreSoftwareDevelopmentPageConfig> = {
  orlando: {
    hero: {
      breadcrumbLabel: 'Offshore Software Development in Orlando',
      badge: 'Offshore Software Development · for Orlando',
      heading: 'Offshore Software Development Company for Orlando Businesses',
      description:
        'In-house hiring is slow. Syntecho provides offshore software development for Orlando companies through a dedicated team abroad that builds to your specifications, overlaps with your workday, and gives you one named contact.',
      bullets: [
        'Developers and QA with a project manager, assigned to your work only',
        'Shared working hours with your team, so progress is visible as it happens',
        'A dedicated team or a scoped project, with staff augmentation as a third option',
      ],
      ctaLabel: 'Talk to Us About Your Offshore Team',
      ctaMicrocopy: 'Dedicated team · US-hours overlap',
      trustStats: [
        { value: '50+', label: 'Offshore Projects Delivered', valueClassName: 'text-xl md:text-2xl' },
        { value: 'Dedicated Teams', label: 'Developers · QA · PM', valueClassName: 'text-base md:text-lg' },
        { value: 'US-Hours Overlap', label: 'Real Communication Windows', valueClassName: 'text-base md:text-lg' },
        { value: 'Your IP', label: 'Code Ownership by Contract', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'Offshore software development services for Orlando companies that need more engineering capacity at offshore rates while product decisions stay with them.',
    },
    trustLine:
      'We set the overlap hours and reporting before work starts, and we do not claim a badge we do not hold.',
    painPoints: {
      title: 'Why Offshore Often Disappoints',
      description:
        'Offshore is not risky because the team is far away. It goes wrong when the process is left vague. Take a training-simulation company whose engine team is strong but whose instructor portal keeps slipping. A previous vendor sent weekly status emails and little else, and the portal arrived late with bugs the customer found first.',
      items: [
        { title: 'No real overlap.', description: 'No shared hours means each question waits a day.' },
        { title: 'Black-box process.', description: 'Hidden progress becomes a deadline surprise.' },
        { title: 'Quality gaps.', description: 'Without testing, you pay again for fixes.' },
        { title: 'Fuzzy ownership.', description: 'If the contract is unclear on IP, so is your position.' },
      ],
      footer:
        'Among offshore software development companies working with Orlando clients, the ones worth hiring fix these four points in writing before the first sprint.',
    },
    services: {
      title: 'Offshore & Dedicated Development Services in Orlando',
      description:
        'Beyond offshore software development - the outsourcing, consulting, enterprise, web, mobile, and AI services that help Orlando businesses extend their teams and deliver scalable digital products.',
      items: offshoreGrowthServices('orlando', 'Orlando'),
    },
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        { title: 'Built Around Overlap', description: 'Each team has a fixed window inside your workday for standups and reviews, so communication is planned rather than hoped for.' },
        { title: 'Visible Process', description: 'Sprint demos show where the work stands, and a project manager flags risks early.' },
        { title: 'QA Inside the Team', description: 'Testers work alongside developers from the first sprint.' },
        { title: 'Your Code, Your IP - by Contract', description: "Code and IP ownership is set by contract with an NDA, and the team's location is in the proposal." },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'Offshore software development for an Orlando business runs in five stages, and you sign off on each.',
      steps: [
        { number: '01', title: 'Discovery & Scope', description: 'Goals and stack, plus how many shared hours you need. Deliverable: scope and engagement model.' },
        { number: '02', title: 'Team & Setup', description: 'Team assembled and the overlap window agreed. Deliverable: team and working process.' },
        { number: '03', title: 'Build in Sprints', description: 'Work in sprints, each ending with a demo. Deliverable: working increments.' },
        { number: '04', title: 'QA & Review', description: 'Testing by our QA, then your review in shared hours. Deliverable: tested, approved work.' },
        { number: '05', title: 'Deliver & Support', description: 'Release and handover, with support after. Deliverable: software and code as specified in the contract.' },
      ],
    },
    techStack: {
      title: 'What We Work With',
      description: 'We work with the stack you already run.',
      tabs: [
        { label: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Vue', 'Angular'] },
        { label: 'Backend', items: ['Node.js', 'Python', 'Java', 'Go', '.NET', 'PHP', 'REST/GraphQL'] },
        { label: 'Mobile', items: ['Swift', 'Kotlin', 'React Native', 'Flutter'] },
        { label: 'Data / Cloud', items: ['PostgreSQL', 'AWS', 'Azure', 'GCP', 'Docker', 'CI/CD'] },
        { label: 'QA', items: ['Manual and automated testing', 'Test coverage', 'Code review'] },
        { label: 'Process', items: ['Agile/Scrum with sprint demos in overlap hours'] },
      ],
    },
    caseStudy: {
      title: 'Review Offshore Delivery and Dedicated Team Work',
      description:
        'See how Syntecho supports offshore delivery with dedicated teams, visible progress, shared working hours, and long-term code ownership.',
      href: '/work',
      ctaLabel: 'View Case Studies',
    },
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        { question: 'What is an offshore development team?', answer: 'It is a dedicated team that builds custom software in another country at offshore rates, engaged in one of three models and coordinated during your working hours. For software development in general, see our software development page; for outsourcing IT operations, see IT outsourcing.' },
        { question: 'Where is the team based?', answer: 'Our engineers work offshore, with coordination during US hours. We never present the team as based in your city.' },
        { question: 'How do you handle time zones and communication?', answer: 'Through a daily overlap window with sprint demos and one point of contact. We do not promise round-the-clock coverage, only real windows and a process you can see.' },
        { question: 'How much does it cost, and how much will we save?', answer: 'Offshore rates are can be lower than in-house hiring, but we do not advertise a savings percentage. The cost depends on scope and model, estimated after discovery.' },
        { question: 'What about quality?', answer: 'Testing and code review are built in from the start. We do not guarantee in-house quality; we commit to the process that supports it.' },
        { question: 'Do we own the code and IP?', answer: 'Code and IP ownership is determined by the contract, with the terms and NDA set before work begins.' },
        { question: 'Which engagement model fits us?', answer: 'A dedicated team suits long-term product work. Staff augmentation fills specific roles, while a project-based build covers a defined scope.' },
        { question: 'Do you work with Orlando companies in other industries?', answer: 'Yes, along with SaaS firms across Central Florida.' },
      ],
    },
    finalCta: {
      title: 'Build with an Offshore Team for Your Orlando Business',
      description:
        'Tell us whether you are scaling a team, delivering a project or filling specific roles. We will scope the right engagement and its overlap hours.',
      ctaLabel: 'Talk to Us About Your Offshore Team',
    },
  },
  tampa: {
    hero: {
      breadcrumbLabel: 'Offshore Software Development in Tampa',
      badge: 'Offshore Software Development · Tampa',
      heading: 'Offshore Software Development Company for Tampa Businesses',
      description:
        'Senior engineers are slow to hire and slower to keep. Syntecho gives Tampa companies a dedicated engineering team based offshore, with working hours that overlap the Eastern business day and one lead who answers to your product owner.',
      bullets: [
        'A dedicated team that works only on your product, not shared across clients',
        'Daily overlap window for standups and for questions that cannot wait',
        'Code and IP assigned to you under the contract',
      ],
      ctaLabel: 'Talk to Us About Your Offshore Team',
      ctaMicrocopy: 'Dedicated team · US-hours overlap',
      trustStats: [
        { value: '50+', label: 'Software Projects Delivered', valueClassName: 'text-xl md:text-2xl' },
        { value: 'Dedicated Teams', label: 'Assigned to Your Product Only', valueClassName: 'text-base md:text-lg' },
        { value: 'Eastern-Time Overlap', label: 'Agreed Daily Window', valueClassName: 'text-base md:text-lg' },
        { value: 'Your Code, Your IP', label: 'Written Into the Contract', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'Offshore software development for Tampa product teams that want more engineering capacity without giving up control of the roadmap.',
    },
    trustLine:
      'We tell you where the team is based and which hours they share with you before you sign. No promised savings figure, no claim that time zones do not matter.',
    painPoints: {
      title: "Why Hiring Alone Can't Keep Up",
      description:
        'Picture a payments startup with its product lead and core team at home. The roadmap needs a partner portal this year, yet two senior backend roles have been open for months. An earlier offshore vendor kept rotating developers between clients. Afternoon questions came back the next day.',
      items: [
        { title: 'Hiring stalls delivery.', description: 'Senior roles stay open for months while the backlog grows.' },
        { title: 'Shared vendor teams churn.', description: 'Developers are moved between clients, so knowledge leaves with them.' },
        { title: 'Time zones without a plan.', description: 'With no shared hours, a simple question costs a full day.' },
        { title: 'Quality has no owner.', description: 'Testing is left to the end, and releases slip.' },
      ],
      footer:
        'What separates offshore software development companies for a Tampa business is less the price than whether the team stays on your product and its hours meet yours.',
    },
    services: {
      title: 'Offshore & Dedicated Development Services in Tampa',
      description:
        'Beyond offshore software development - the outsourcing, consulting, enterprise, web, mobile, and AI services that help Tampa businesses extend their teams and deliver scalable digital products.',
      items: offshoreGrowthServices('tampa', 'Tampa'),
    },
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        { title: 'One Team, One Product', description: 'Engineers are assigned to your product and stay on it. Any replacement comes with a handover period.' },
        { title: 'Overlap You Can Plan Around', description: 'Software offshore development for Tampa firms works when the shared hours are fixed. We agree on a daily window for standups and reviews, and the rest goes to focused work.' },
        { title: 'A Lead Who Answers for Delivery', description: 'A team lead runs sprints with your product owner and raises risks before they turn into missed releases.' },
        { title: 'Ownership in Writing', description: 'Code lives in repositories you control as specified in the contract, and IP is assigned to you under the contract.' },
      ],
    },
    process: {
      title: 'How We Work',
      description: 'Five stages, each approved by you before the next begins.',
      steps: [
        { number: '01', title: 'Scoping', description: 'Product goals and the skills your current team is missing. Deliverable: scope and engagement model.' },
        { number: '02', title: 'Team Selection', description: 'Candidates you interview, plus the overlap window. Deliverable: approved team and working agreement.' },
        { number: '03', title: 'Onboarding', description: 'Access set up, then a first sprint on real backlog. Deliverable: onboarded team.' },
        { number: '04', title: 'Delivery', description: 'Sprints with demos in the shared hours and QA built into each one. Deliverable: working releases.' },
        { number: '05', title: 'Review & Adjust', description: 'Velocity and quality reviewed, team resized if needed. Deliverable: review notes.' },
      ],
    },
    techStack: {
      title: 'Technologies Our Offshore Teams Use',
      description: 'The team adapts to your stack. Changing tools is a separate decision.',
      tabs: [
        { label: 'Frontend', items: ['React', 'Angular', 'Vue', 'TypeScript'] },
        { label: 'Backend', items: ['Node.js', 'Python', 'Java', '.NET', 'Go'] },
        { label: 'Mobile', items: ['Swift', 'Kotlin', 'React Native', 'Flutter'] },
        { label: 'Data / Cloud', items: ['AWS', 'Azure', 'GCP', 'PostgreSQL', 'Data pipelines'] },
        { label: 'QA', items: ['Manual testing', 'Playwright', 'Cypress', 'API tests in CI'] },
        { label: 'Process', items: ['Jira with GitHub or GitLab', 'Demos in the overlap window'] },
      ],
    },
    caseStudy: {
      title: 'Review Offshore Delivery and Dedicated Team Work',
      description:
        'See how Syntecho supports offshore delivery with dedicated teams, visible progress, shared working hours, and long-term code ownership.',
      href: '/work',
      ctaLabel: 'View Case Studies',
    },
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        { question: 'How is offshore development different from IT outsourcing?', answer: 'Offshore development means engineers in another country build your software. IT outsourcing covers handing over operations such as help desk or infrastructure, while software development covers building one product to a defined scope.' },
        { question: 'Where is your team located?', answer: 'Our engineers work offshore. The proposal states their location, along with the shared hours.' },
        { question: 'How many working hours overlap with Eastern Time?', answer: 'It depends on where the team is based and is agreed upon before work starts, usually as a fixed daily window. We do not promise round-the-clock coverage unless it is staffed for that.' },
        { question: 'Who owns the code and IP?', answer: 'You do, subject to the contract. The contract assigns IP to you, and code sits in repositories under your account if agreed. An NDA comes before any access.' },
        { question: 'How do you handle security and access?', answer: 'Access is role-based and set up through your accounts where possible. It is removed when an engineer leaves the project.' },
        { question: 'How is pricing set?', answer: 'By team size and seniority, plus how long the engagement runs. You get a written estimate after scoping, without savings claims we cannot back up.' },
        { question: 'Can we start small?', answer: 'Yes. Many clients start with two or three engineers on one product area, then grow the team once the working rhythm is settled.' },
        { question: 'Do you work with Tampa businesses?', answer: 'Yes. We work with product companies across Tampa Bay, remotely and within the agreed overlap hours.' },
      ],
    },
    finalCta: {
      title: 'Build Your Offshore Team for Tampa',
      description:
        'Tell us what is on the roadmap and which skills are missing. We will propose a team and its overlap hours, then a first sprint.',
      ctaLabel: 'Talk to Us About Your Offshore Team',
    },
  },
  raleigh: {
    hero: {
      breadcrumbLabel: 'Offshore Software Development in Raleigh',
      badge: 'Offshore Software Development · for Raleigh',
      heading: 'Offshore Software Development Company for Raleigh Businesses',
      description:
        'Good engineers are hard to hire. Syntecho handles offshore software development for Raleigh companies with a dedicated team overseas that builds to your requirements and keeps a record you can audit.',
      bullets: [
        'Engineers and QA under a project manager, working on your product alone',
        'Shared hours every working day, with status you can check yourself',
        'Engagement model matched to the work, from one engineer to a full team',
      ],
      ctaLabel: 'Talk to Us About Your Offshore Team',
      ctaMicrocopy: 'Dedicated team · US-hours overlap',
      trustStats: [
        { value: '50+', label: 'Offshore Projects Delivered', valueClassName: 'text-xl md:text-2xl' },
        { value: 'Dedicated Teams', label: 'Dev · QA · PM', valueClassName: 'text-base md:text-lg' },
        { value: 'US-Hours Overlap', label: 'Real Communication Windows', valueClassName: 'text-base md:text-lg' },
        { value: 'Your IP', label: 'Code Ownership by Contract', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'Offshore software development services for Raleigh companies that need more delivery capacity at offshore rates without losing sight of the work.',
    },
    trustLine:
      'Before any code is written, we agree on the shared hours and how progress is recorded. We do not claim badges we do not hold.',
    painPoints: {
      title: 'Why Offshore Often Disappoints',
      description:
        'Offshore work can fail because of vague terms, not just distance. Think of a lab software startup whose customers run audits. Its earlier vendor delivered features quickly but left no link between requirements and tests, so the team spent a month rebuilding evidence before a customer review.',
      items: [
        { title: 'No real overlap.', description: 'When nobody shares your hours, answers arrive a day late.' },
        { title: 'Black-box process.', description: 'Without demos along the way, problems surface at the end.' },
        { title: 'Quality gaps.', description: 'Code shipped without testing comes back as rework.' },
        { title: 'Fuzzy ownership.', description: 'IP terms left out of the contract put your code at risk.' },
      ],
      footer:
        'Offshore software development companies worth a Raleigh contract fix these gaps up front and leave a trail of decisions your auditors can follow.',
    },
    services: {
      title: 'Offshore & Dedicated Development Services in Raleigh',
      description:
        'Beyond offshore software development - the outsourcing, consulting, enterprise, web, mobile, and AI services that help Raleigh businesses extend their teams and deliver scalable digital products.',
      items: offshoreGrowthServices('raleigh', 'Raleigh'),
    },
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        { title: 'Hours That Meet Yours', description: 'Each team keeps a fixed window inside your Eastern Time day for standups and reviews.' },
        { title: 'Status Without Asking', description: 'Demos close each sprint, and your project manager names risks while there\'s time to act.' },
        { title: 'Testing Built In', description: 'QA engineers join from the first sprint. Each requirement maps to a test, so the record exists when someone asks for it.' },
        { title: 'Ownership on Paper', description: 'Code and IP ownership is governed by the contract and NDA. The proposal states where the team works.' },
      ],
    },
    process: {
      title: 'How We Work',
      description: 'Offshore software development for a Raleigh company follows five stages, each approved by you.',
      steps: [
        { number: '01', title: 'Discovery & Scope', description: 'Goals and stack, plus your overlap needs and any audit requirements. Deliverable: scope and engagement model.' },
        { number: '02', title: 'Team & Setup', description: 'Team assembled and shared hours fixed. Deliverable: team and working process.' },
        { number: '03', title: 'Build in Sprints', description: 'Sprints closing with a demo in shared hours. Deliverable: working increments.' },
        { number: '04', title: 'QA & Review', description: 'Our QA tests first, then you review. Deliverable: tested work with test records.' },
        { number: '05', title: 'Deliver & Support', description: 'Release and handover, followed by support. Deliverable: shipped software with code and documentation as specified in the contract.' },
      ],
    },
    techStack: {
      title: 'What We Work With',
      description: 'We work with the stack your team already uses.',
      tabs: [
        { label: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Vue', 'Angular'] },
        { label: 'Backend', items: ['Node.js', 'Python', 'Java', 'Go', '.NET', 'PHP', 'REST/GraphQL'] },
        { label: 'Mobile', items: ['Swift', 'Kotlin', 'React Native', 'Flutter'] },
        { label: 'Data / Cloud', items: ['PostgreSQL', 'AWS', 'Azure', 'GCP', 'Docker', 'CI/CD'] },
        { label: 'QA', items: ['Manual and automated testing with code review'] },
        { label: 'Process', items: ['Agile/Scrum with demos in overlap hours'] },
      ],
    },
    caseStudy: {
      title: 'Review Offshore Delivery and Dedicated Team Work',
      description:
        'See how Syntecho supports offshore delivery with dedicated teams, visible progress, shared working hours, and long-term code ownership.',
      href: '/work',
      ctaLabel: 'View Case Studies',
    },
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        { question: 'What does an offshore development team do?', answer: 'It builds custom software for you from another country at offshore rates, under an engagement model chosen for the work. For software development in general, see our software development page; for outsourced IT operations, see IT outsourcing.' },
        { question: 'Where is the team based?', answer: 'The team works offshore and coordinates with you during US hours. We do not present it as based near you.' },
        { question: 'How do you handle time zones and communication?', answer: 'A daily overlap window covers standups and demos with one contact on our side. We commit to real shared hours rather than round-the-clock coverage.' },
        { question: 'How much does it cost, and how much will we save?', answer: 'Offshore rates can be lower than in-house hiring costs, though we do not advertise a savings figure. Scope and model set the cost, estimated after discovery.' },
        { question: 'What about quality?', answer: 'Every sprint includes testing and code review. We do not guarantee matching in-house quality; we commit to the process that supports it.' },
        { question: 'Do we own the code and IP?', answer: 'The contract sets the terms for transferring code and IP to you, and an NDA is signed before work starts.' },
        { question: 'Which engagement model fits us?', answer: 'A dedicated team suits ongoing product work. Staff augmentation fills specific roles, while a project-based build fits a fixed scope.' },
        { question: 'Can an offshore team build software that has to pass audits or validation?', answer: 'Yes, if responsibilities are clear. We keep each requirement traceable to its tests for Raleigh clients in regulated fields, while validation and compliance sign-off stay with your Research Triangle team.' },
      ],
    },
    finalCta: {
      title: 'Build with an Offshore Team for Your Raleigh Business',
      description:
        'Tell us what you are trying to build and how many people it needs. We will scope the engagement and its shared hours.',
      ctaLabel: 'Talk to Us About Your Offshore Team',
    },
  },
  nashville: {
    hero: {
      breadcrumbLabel: 'Offshore Software Development in Nashville',
      badge: 'Offshore Software Development · for Nashville',
      heading: 'Offshore Software Development Company for Nashville Businesses',
      description:
        'Engineering roles take months to fill. Syntecho delivers offshore software development for Nashville companies with a dedicated team abroad, working hours that overlap yours, and a project manager you can reach.',
      bullets: [
        'Developers and testers led by a project manager, assigned only to your work',
        'Daily shared hours with progress you can check, not a black box',
        'An engagement model chosen to fit the work, not a fixed package',
      ],
      ctaLabel: 'Talk to Us About Your Offshore Team',
      ctaMicrocopy: 'Dedicated team · US-hours overlap',
      trustStats: [
        { value: '50+', label: 'Offshore Projects Delivered', valueClassName: 'text-xl md:text-2xl' },
        { value: 'Dedicated Teams', label: 'Dev · QA · PM', valueClassName: 'text-base md:text-lg' },
        { value: 'US-Hours Overlap', label: 'Real Communication Windows', valueClassName: 'text-base md:text-lg' },
        { value: 'Your IP', label: 'Code Ownership by Contract', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'Offshore software development services for Nashville companies that need engineering capacity at offshore rates and want to keep control of priorities.',
    },
    trustLine:
      'Overlap hours are agreed in writing, and we do not claim credentials we do not hold.',
    painPoints: {
      title: 'Why Offshore Often Disappoints',
      description:
        'Distance is rarely the real problem; vague terms are. Consider a health-tech company with a patient scheduling product and a list of EHR integrations it can\'t staff. Its last vendor asked for a copy of the production database to "test faster" and missed two releases anyway.',
      items: [
        { title: 'No real overlap.', description: 'A quick question costs a whole day.' },
        { title: 'Black-box process.', description: 'You learn about delays when the deadline passes.' },
        { title: 'Quality gaps.', description: 'Skipped testing returns as paid rework.' },
        { title: 'Fuzzy ownership.', description: 'A contract silent on IP weakens your claim.' },
      ],
      footer:
        'The offshore software development companies Nashville teams should shortlist are the ones that put these terms on paper and treat sensitive data as off-limits by default.',
    },
    services: {
      title: 'Offshore & Dedicated Development Services in Nashville',
      description:
        'Beyond offshore software development - the outsourcing, consulting, enterprise, web, mobile, and AI services that help Nashville businesses extend their teams and deliver scalable digital products.',
      items: offshoreGrowthServices('nashville', 'Nashville'),
    },
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        { title: 'Overlap by Design', description: 'Offshore software development for a Nashville team needs shared time on the calendar. We set a daily window inside your Central Time workday for standups and reviews.' },
        { title: 'Progress You Can See', description: 'Sprint demos and an open tracker show status, and a project manager flags risks early.' },
        { title: 'Testing From Sprint One', description: 'Testers work with the team from the start, to reduce the risk of costly fixes later.' },
        { title: 'Ownership and Data Rules in Writing', description: 'Code and IP ownership is governed by the contract and NDA. Access to production data stays with your staff unless you decide otherwise.' },
      ],
    },
    process: {
      title: 'How We Work',
      description: 'Five stages, each one approved by you.',
      steps: [
        { number: '01', title: 'Discovery & Scope', description: 'Goals and shared hours, plus any data restrictions. Deliverable: scope and engagement model.' },
        { number: '02', title: 'Team & Setup', description: 'The team is formed and the overlap window is set. Deliverable: team and agreed process.' },
        { number: '03', title: 'Build in Sprints', description: 'Sprints that end in a demo during shared hours. Deliverable: working increments.' },
        { number: '04', title: 'QA & Review', description: 'Our testers check the work before you review it. Deliverable: tested, reviewed work.' },
        { number: '05', title: 'Deliver & Support', description: 'Release and handover, then support. Deliverable: shipped software with code as specified in the contract.' },
      ],
    },
    techStack: {
      title: 'What We Work With',
      description: 'The team works in your existing stack.',
      tabs: [
        { label: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Vue', 'Angular'] },
        { label: 'Backend', items: ['Node.js', 'Python', 'Java', 'Go', '.NET', 'PHP', 'REST/GraphQL'] },
        { label: 'Mobile', items: ['Swift', 'Kotlin', 'React Native', 'Flutter'] },
        { label: 'Data / Cloud', items: ['PostgreSQL', 'AWS', 'Azure', 'GCP', 'Docker', 'CI/CD'] },
        { label: 'QA', items: ['Manual and automated testing with code review'] },
        { label: 'Process', items: ['Agile/Scrum with sprint demos in shared hours'] },
      ],
    },
    caseStudy: {
      title: 'Review Offshore Delivery and Dedicated Team Work',
      description:
        'See how Syntecho supports offshore delivery with dedicated teams, visible progress, shared working hours, and long-term code ownership.',
      href: '/work',
      ctaLabel: 'View Case Studies',
    },
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        { question: 'How does an offshore development team work?', answer: 'A team in another country builds custom software for you at offshore rates, under the engagement model that fits your work. For software development in general, see our software development page; for outsourced IT operations, see IT outsourcing.' },
        { question: 'Where is the team based?', answer: 'The team works offshore, with coordination during US hours. We never describe it as based in your city.' },
        { question: 'How do you handle time zones and communication?', answer: 'We agree on a daily overlap window for demos, with one contact on our side. We promise real shared hours, not round-the-clock coverage.' },
        { question: 'How much does it cost, and how much will we save?', answer: 'Offshore rates can be lower than in-house hiring costs, but we do not quote a savings figure up front. Cost depends on scope and model, and we estimate it after discovery.' },
        { question: 'What about quality?', answer: 'Testing and code review run inside every sprint. We cannot promise in-house quality as a guarantee, but we commit to the process behind it.' },
        { question: 'Do we own the code and IP?', answer: 'Ownership passes to you under the terms of the contract, with an NDA signed before work starts.' },
        { question: 'Which engagement model fits us?', answer: 'A dedicated team fits long-term product work. Staff augmentation covers specific roles, and a project-based build suits a fixed scope.' },
        { question: 'Can an offshore team work on healthcare software for a Nashville company?', answer: 'Yes, with limits set up front. Our engineers work on de-identified or synthetic data, while access to patient data stays with your Middle Tennessee staff. If your contracts restrict offshore access, we plan around them.' },
      ],
    },
    finalCta: {
      title: 'Build with an Offshore Team for Your Nashville Business',
      description:
        'Tell us whether you need a team, a project delivered or specific roles filled. We will scope the engagement along with its overlap hours.',
      ctaLabel: 'Talk to Us About Your Offshore Team',
    },
  },
  'west-palm-beach': {
    hero: {
      breadcrumbLabel: 'Offshore Software Development in West Palm Beach',
      badge: 'Offshore Software Development · for West Palm Beach',
      heading: 'Offshore Software Development Company for West Palm Beach Businesses',
      description:
        'Hiring senior engineers can take months. Syntecho runs offshore software development for West Palm Beach companies with a dedicated team abroad that builds to your specifications in environments you control, as agreed in the contract, during hours that overlap your own.',
      bullets: [
        'Developers and QA reporting to one project manager, assigned to you alone',
        'Overlap hours on the calendar, with work you can follow as it moves',
        'An engagement model sized to the work, from one engineer upward',
      ],
      ctaLabel: 'Talk to Us About Your Offshore Team',
      ctaMicrocopy: 'Dedicated team · US-hours overlap',
      trustStats: [
        { value: '50+', label: 'Offshore Projects Delivered', valueClassName: 'text-xl md:text-2xl' },
        { value: 'Dedicated Teams', label: 'Dev · QA · PM', valueClassName: 'text-base md:text-lg' },
        { value: 'US-Hours Overlap', label: 'Real Communication Windows', valueClassName: 'text-base md:text-lg' },
        { value: 'Your IP', label: 'Code Ownership by Contract', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'Offshore software development services for West Palm Beach firms that want offshore rates and still expect to know who touches their systems.',
    },
    trustLine:
      'Shared hours and access rules go into the agreement before work begins. We do not claim credentials we do not hold.',
    painPoints: {
      title: 'Why Offshore Often Disappoints',
      description:
        'Offshore fails on unwritten terms more than on miles. Picture a wealth-tech firm that moved down from New York with a client portal to finish. Its previous vendor worked from copied production data on its own servers, and the firm\'s compliance lead found out during a due diligence review.',
      items: [
        { title: 'No real overlap.', description: 'Without shared hours, each reply lands the next morning.' },
        { title: 'Black-box process.', description: 'Status reports that say little hide slips until launch.' },
        { title: 'Quality gaps.', description: 'Work that skips testing returns as rework on your budget.' },
        { title: 'Fuzzy ownership.', description: 'An agreement silent on IP leaves the code in question.' },
      ],
      footer:
        'Offshore software development companies that serve West Palm Beach firms well settle these terms first and agree where your data may live.',
    },
    services: {
      title: 'Offshore & Dedicated Development Services in West Palm Beach',
      description:
        'Beyond offshore software development - the outsourcing, consulting, enterprise, web, mobile, and AI services that help West Palm Beach businesses extend their teams and deliver scalable digital products.',
      items: offshoreGrowthServices('west-palm-beach', 'West Palm Beach'),
    },
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        { title: 'Shared Hours, Fixed in Advance', description: 'Offshore software development for West Palm Beach teams starts with a daily window inside your Eastern Time day, reserved for standups and reviews.' },
        { title: 'Work You Can Follow', description: 'A demo ends every sprint, and your project manager raises risks while they\'re still small.' },
        { title: 'Testers in the Team', description: 'QA starts with the first sprint to help reduce rework later.' },
        { title: 'Your Code, Your Environment', description: 'Code and IP are yours under the contract and NDA. Where agreed in the contract, the team works in your cloud accounts and repositories.' },
      ],
    },
    process: {
      title: 'How We Work',
      description: 'Five stages, each signed off by you.',
      steps: [
        { number: '01', title: 'Discovery & Scope', description: 'What you are building and the access rules your firm applies. Deliverable: scope and engagement model.' },
        { number: '02', title: 'Team & Setup', description: 'You issue accounts; we staff the team. Deliverable: team ready to start.' },
        { number: '03', title: 'Build in Sprints', description: 'Two-week cycles, each closed by a live demo. Deliverable: usable features.' },
        { number: '04', title: 'QA & Review', description: 'Tests run before anything reaches your reviewers. Deliverable: approved work.' },
        { number: '05', title: 'Deliver & Support', description: 'Go-live, handover of repositories under the agreed terms, then ongoing help. Deliverable: running software.' },
      ],
    },
    techStack: {
      title: 'What We Work With',
      description: 'We work in the stack you already run.',
      tabs: [
        { label: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Vue', 'Angular'] },
        { label: 'Backend', items: ['Node.js', 'Python', 'Java', 'Go', '.NET', 'PHP', 'REST/GraphQL'] },
        { label: 'Mobile', items: ['Swift', 'Kotlin', 'React Native', 'Flutter'] },
        { label: 'Data / Cloud', items: ['PostgreSQL', 'AWS', 'Azure', 'GCP', 'Docker', 'CI/CD'] },
        { label: 'QA', items: ['Manual and automated testing with code review'] },
        { label: 'Process', items: ['Agile/Scrum with sprint demos in overlap hours'] },
      ],
    },
    caseStudy: {
      title: 'Review Offshore Delivery and Dedicated Team Work',
      description:
        'See how Syntecho supports offshore delivery with dedicated teams, visible progress, shared working hours, and long-term code ownership.',
      href: '/work',
      ctaLabel: 'View Case Studies',
    },
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        { question: 'What is an offshore development team?', answer: 'A team in another country that builds custom software for you at offshore rates, under the engagement model that fits your work. For software development in general, see our software development page; for outsourced IT operations, see IT outsourcing.' },
        { question: 'Where is the team based?', answer: 'The team works offshore and coordinates with you during US hours. We never present it as being in your area.' },
        { question: 'How do you handle time zones and communication?', answer: 'Part of our day overlaps yours and is booked for standups and demos. One person on our side is accountable, and we do not promise round-the-clock coverage.' },
        { question: 'How much does it cost, and how much will we save?', answer: 'Offshore rates can be lower than in-house hiring costs, but we do not promise a savings percentage. You get a written estimate once discovery is done.' },
        { question: 'What about quality?', answer: 'Every change is tested and peer-reviewed before you see it. That is a process commitment, not a promise to match any particular in-house team.' },
        { question: 'Do we own the code and IP?', answer: 'The agreement defines the transfer of code and IP to you, and the NDA is signed before anyone gets access.' },
        { question: 'Which engagement model fits us?', answer: 'Ongoing product work usually calls for a dedicated team. Missing roles call for staff augmentation, while a fixed scope suits a project-based build.' },
        { question: 'Can an offshore team work on fintech or wealth-management software?', answer: 'Yes, under your controls. For West Palm Beach firms in finance, the team works in your environment on masked data, and we answer your vendor due diligence questions. Regulatory responsibility stays with your firm, as with any South Florida vendor.' },
      ],
    },
    finalCta: {
      title: 'Build with an Offshore Team for Your West Palm Beach Business',
      description:
        'Tell us what you need built and how big a team you have in mind. We will scope the engagement with its overlap hours.',
      ctaLabel: 'Talk to Us About Your Offshore Team',
    },
  },
}

export const offshoreOrlandoFaqs = offshoreSiteCityPages.orlando.faq.items
export const offshoreTampaFaqs = offshoreSiteCityPages.tampa.faq.items
export const offshoreRaleighFaqs = offshoreSiteCityPages.raleigh.faq.items
export const offshoreNashvilleFaqs = offshoreSiteCityPages.nashville.faq.items
export const offshoreWestPalmBeachFaqs = offshoreSiteCityPages['west-palm-beach'].faq.items
