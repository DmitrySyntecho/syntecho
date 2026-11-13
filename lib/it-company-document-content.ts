import type { ITCompanyPageConfig } from '@/components/it-company/it-company-page'
import { buildITCompanyServices } from '@/components/it-company/it-company-page'

const caseStudiesBlock = {
  title: 'Review IT Delivery Work Across Software, Support, and Cloud Operations',
  description:
    'See how Syntecho approaches full-service IT delivery across custom software, managed support, cloud systems, and modernization work.',
  href: '/work',
  ctaLabel: 'View Case Studies',
} satisfies ITCompanyPageConfig['caseStudies']

const commonTrustStats = [
  { value: '50+', label: 'Projects Delivered' },
  { value: 'One Partner', label: 'Build · Run · Support' },
  { value: 'Full-Range', label: 'Software · IT Services · Cloud · Support' },
]

const standardTechTabs = [
  {
    label: 'Software / Backend',
    items: ['Node.js', 'Python', 'Java', '.NET', 'Go', 'PostgreSQL'],
  },
  {
    label: 'Frontend / Mobile',
    items: ['React', 'Angular', 'Vue', 'React Native', 'TypeScript'],
  },
  {
    label: 'Cloud / DevOps',
    items: ['AWS', 'Azure', 'GCP', 'Kubernetes', 'Docker', 'CI/CD'],
  },
  {
    label: 'Managed IT / Support',
    items: ['Monitoring with Datadog or Grafana', 'ITSM', 'help desk', 'SSO'],
  },
  {
    label: 'Data / AI',
    items: ['Snowflake', 'dbt', 'LLM integrations', 'analytics'],
  },
  {
    label: 'Security',
    items: ['Role-based access', 'encryption', 'audit logging'],
  },
]

function buildPage(config: ITCompanyPageConfig): ITCompanyPageConfig {
  return config
}

export const itCompanyCityPages = {
  orlando: buildPage({
    hero: {
      breadcrumbLabel: 'IT Company in Orlando',
      badge: 'Full-Service IT Company · Orlando',
      heading: 'A Full-Service IT Company in Orlando',
      description:
        'Most growing companies end up with one vendor for the application and others for hosting and help desk. When something breaks, each provider points to the others. Syntecho is a software and IT company in Orlando that builds and supports systems through one team, from development to help desk.',
      bullets: [
        'Software development and managed IT under one contract',
        'One point of coordination when something breaks instead of a round of calls',
        'Support from the same team that built and hosts your systems',
      ],
      ctaLabel: 'Get an IT Consultation',
      ctaMicrocopy: 'Full-service IT',
      trustStats: [
        ...commonTrustStats,
        { value: 'Team Integration', label: 'One Team Across the Stack' },
      ],
      trustSummary:
        'Many IT companies in Orlando specialize in one layer of the stack. We work across the full stack, so there is one team to contact.',
    },
    trustLine:
      'Service levels and ownership terms for code and systems are defined in the contract before work starts.',
    painPoints: {
      title: 'One IT Partner, Not Five Vendors',
      description:
        'Picture a 150-person distribution company. An agency built its customer portal, while a hosting provider runs the servers. Laptops and help desk are managed by another service provider. One Saturday, the portal goes down. The agency blames hosting, and the host points to a DNS change made by the help desk. The operations manager spends four hours on calls while orders wait. Each vendor handled its own part, but no one coordinated the whole system.',
      items: [
        {
          title: 'Finger-pointing when something breaks.',
          description:
            'During an outage, each vendor checks its own area and reports that it is working.',
        },
        {
          title: 'Support and development do not coordinate.',
          description:
            'The help desk cannot fix what another firm built, so tickets bounce between companies.',
        },
        {
          title: 'Systems are not built to fit together.',
          description:
            'Each vendor designs its own part, and connections between systems come later.',
        },
        {
          title: 'More overhead and slower resolution.',
          description:
            'Several contracts and renewal dates mean several negotiations, while cross-vendor issues take longer to resolve.',
        },
      ],
      footer:
        'One partner across build and support reduces handoffs between systems and vendors.',
    },
    services: {
      title: 'IT Services & Technology Solutions in Orlando',
      description:
        'Explore the consulting, managed services, outsourcing, security, cloud, and enterprise software capabilities that help Orlando businesses build and maintain reliable technology environments.',
      items: buildITCompanyServices('orlando'),
    },
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'A Full-Service IT Company in Orlando',
          description:
            'Development and support work from the same documentation, so new work starts with existing context instead of a new handover.',
        },
        {
          title: 'One Point of Accountability',
          description:
            'When something breaks, one team coordinates the issue across the relevant layers until it is resolved.',
        },
        {
          title: 'Built to Fit Together',
          description:
            'Software is designed with hosting and support in mind, so integrations are considered from the start.',
        },
        {
          title: 'Close to Your Business',
          description: 'On-site visits can be arranged for rollouts or larger changes.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'As a full-service IT company in Orlando, we use one roadmap across the work we handle for you. Each stage ends with a deliverable you approve.',
      steps: [
        {
          number: '01',
          title: 'Discovery',
          description:
            'We review your current systems and the vendors behind them. Deliverable: assessment and scope.',
        },
        {
          number: '02',
          title: 'Plan & Roadmap',
          description:
            'We create one plan covering what to build and what to keep. Deliverable: roadmap and scope.',
        },
        {
          number: '03',
          title: 'Build & Deliver',
          description:
            'One coordinated team runs the sprints, with regular demos. Deliverable: working increments.',
        },
        {
          number: '04',
          title: 'Launch & QA',
          description:
            'We test the full setup before go-live, not just the new component. Deliverable: tested release and sign-off.',
        },
        {
          number: '05',
          title: 'Run & Support',
          description:
            'Managed services and support continue through the same delivery team. Deliverable: SLA, monitoring, and help desk.',
        },
      ],
    },
    techStack: {
      title: 'Technologies We Work With',
      description: 'We work across the stack and keep the tools you already rely on when they still fit.',
      tabs: standardTechTabs,
    },
    caseStudies: caseStudiesBlock,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        {
          question: 'What does a full-service IT partner do?',
          answer:
            'A full-service IT partner covers the technology stack through one coordinated team: software development, managed IT and support, cloud, security, and consulting.',
        },
        {
          question: 'What services do you offer?',
          answer:
            'Custom software development, managed IT and support, cloud and infrastructure, data and AI, IT security, and IT consulting. You can use one service or several under a single agreement.',
        },
        {
          question: 'Why one IT partner instead of several vendors?',
          answer:
            'Because one team coordinates delivery across the stack. Support has context on what development built, and an outage has one point of contact instead of several.',
        },
        {
          question: 'Do you guarantee cost savings or SLAs?',
          answer:
            'We do not promise a savings percentage because it depends on your current setup and what you move to us. Service levels are agreed in the contract once the scope is clear, and we report against them.',
        },
        {
          question: 'Do you provide on-site IT support?',
          answer:
            'Yes, by arrangement, alongside remote support. Coverage is set in the SLA. Ownership of the code and systems we build is defined in your contract.',
        },
        {
          question: 'What industries do you work with?',
          answer:
            'We work with SMBs and mid-market companies across Central Florida in healthcare, logistics and distribution, SaaS and tech, and professional services.',
        },
        {
          question: 'Can you take over from our existing vendors?',
          answer:
            'Yes. We can consolidate several vendors into one engagement, taking over in stages with documented handovers so responsibilities remain clear throughout the transition.',
        },
        {
          question: 'How do we start?',
          answer:
            'We start with an IT consultation. We then review your current systems and vendors and propose a scope and plan.',
        },
      ],
    },
    cta: {
      title: 'One IT Partner for Your Whole Stack in Orlando',
      description:
        'Tell us what you are working with today, whether you need a build, managed services, or both. We will scope the engagement with one team and one point of contact.',
      ctaLabel: 'Get an IT Consultation',
      microcopy: 'Full-service IT',
    },
  }),
  tampa: buildPage({
    hero: {
      breadcrumbLabel: 'IT Company in Tampa',
      badge: 'Full-Service IT Company · Tampa',
      heading: 'A Full-Service IT Company in Tampa',
      description:
        'Vendor sprawl rarely appears as one major problem. It shows up as six invoices and a cloud account no one is sure they control. Syntecho is a Tampa IT service company that brings software and IT work under one agreement, with responsibilities defined across the stack.',
      bullets: [
        'Software development and managed IT from one partner, on one contract',
        'One team to contact, regardless of which system is causing the problem',
        'Clear records of every account and system we manage for you',
      ],
      ctaLabel: 'Get an IT Consultation',
      ctaMicrocopy: 'Full-service IT',
      trustStats: [
        ...commonTrustStats,
        { value: 'Team Integration', label: 'One Team Across the Stack' },
      ],
      trustSummary:
        'As a Tampa IT solutions company, we start by mapping what you already have, then consolidate the work under one engagement at a pace you set.',
    },
    trustLine:
      'Ownership terms for code and data are defined in the contract, and service levels are agreed in writing.',
    painPoints: {
      title: 'One IT Partner, Not Five Vendors',
      description:
        'Picture a 120-person claims services firm. During budget season, the CFO counts six separate IT vendors. Two of them bill for overlapping monitoring tools. The main cloud account is registered to an email address at an agency the firm stopped using last year. Setting up a new hire requires tickets with three different companies. Each vendor is competent on its own, but together the setup creates overlapping costs and unclear responsibility.',
      items: [
        {
          title: 'Finger-pointing when something breaks.',
          description:
            'When systems stop communicating, each vendor confirms that its own area works while the issue remains unresolved.',
        },
        {
          title: 'Support and development do not coordinate.',
          description:
            'The help desk cannot change software another firm built, so requests bounce between companies.',
        },
        {
          title: 'Systems are not designed to fit together.',
          description:
            'Tools were purchased by different vendors for different reasons, and they overlap more than they connect.',
        },
        {
          title: 'More overhead and slower resolution.',
          description:
            'Separate contracts and renewal dates add administrative work, and no one sees the total spend in one place.',
        },
      ],
      footer:
        'Consolidating under one partner gives you a single inventory of what you run and one team coordinating the work across it.',
    },
    services: {
      title: 'IT Services & Technology Solutions in Tampa',
      description:
        'Explore the consulting, managed services, outsourcing, security, cloud, and enterprise software capabilities that help Tampa businesses build and maintain reliable technology environments.',
      items: buildITCompanyServices('tampa'),
    },
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'A Full-Service IT Company in Tampa',
          description:
            'Software and IT operations sit with one team, so changes to one system can be made with the rest of the stack in view.',
        },
        {
          title: 'One Point of Accountability',
          description:
            'One team coordinates each issue across the relevant layers until it is resolved.',
        },
        {
          title: 'Built to Fit Together',
          description:
            'We identify duplicate tools and connect the ones you keep, so the stack can become simpler over time.',
        },
        {
          title: 'Close to Your Business',
          description: 'On-site visits can be arranged for handovers or rollouts.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'Our transition process in Tampa has five stages for moving work from your current vendors.',
      steps: [
        {
          number: '01',
          title: 'Discovery',
          description:
            'We inventory your systems and vendor contracts. Deliverable: assessment and scope.',
        },
        {
          number: '02',
          title: 'Plan & Roadmap',
          description:
            'We define a sequence for moving each part, timed around contract end dates. Deliverable: roadmap and scope.',
        },
        {
          number: '03',
          title: 'Build & Deliver',
          description:
            'One coordinated team handles software work and migrations. Deliverable: working increments.',
        },
        {
          number: '04',
          title: 'Launch & QA',
          description:
            'We test each handover before the previous vendor steps away. Deliverable: tested transition and sign-off.',
        },
        {
          number: '05',
          title: 'Run & Support',
          description:
            'Ongoing managed services and support continue through the same delivery team. Deliverable: SLA, monitoring, and help desk.',
        },
      ],
    },
    techStack: {
      title: 'Technologies We Work With',
      description:
        'As a software and IT company in Tampa, we work across the stack and keep the tools that still fit the environment.',
      tabs: standardTechTabs,
    },
    caseStudies: caseStudiesBlock,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        {
          question: 'What does a full-service IT partner do?',
          answer:
            'A full-service IT partner coordinates technology work across software development, managed IT and support, cloud, security, outsourcing, and consulting.',
        },
        {
          question: 'What services do you offer?',
          answer:
            'Custom software development, managed IT and support, cloud and infrastructure, data and AI, IT security, and IT consulting. Services can be combined under one engagement.',
        },
        {
          question: 'Why one IT partner instead of several vendors?',
          answer:
            'One team coordinates delivery across the stack. You get one contract and one point of contact when something breaks instead of several vendors checking their own areas.',
        },
        {
          question: 'Do you guarantee cost savings or SLAs?',
          answer:
            'We do not promise a savings percentage because it depends on what you spend now and what you move to us. Service levels are set in the contract once the scope is agreed, and we report against them.',
        },
        {
          question: 'Do you provide on-site IT support?',
          answer:
            'Yes, by arrangement, alongside remote support. Coverage is defined in the SLA. Ownership of the code and systems we build or manage is defined in your contract.',
        },
        {
          question: 'What industries do you work with?',
          answer:
            'We work with SMBs and mid-market companies across Tampa Bay in insurance and financial services, healthcare, logistics, and professional services.',
        },
        {
          question: 'Can you take over from our existing vendors?',
          answer:
            'Yes. We move one vendor at a time, usually as contracts end, with documented handovers so responsibilities remain clear throughout the transition.',
        },
        {
          question: 'How do we start?',
          answer:
            'We start with an IT consultation. If you can share a list of your current vendors, we will use it to propose a scope and consolidation plan.',
        },
      ],
    },
    cta: {
      title: 'One IT Partner for Your Whole Stack in Tampa',
      description:
        'Send us your vendor list or describe what you are working with. We will outline what consolidation could look like.',
      ctaLabel: 'Get an IT Consultation',
      microcopy: 'Full-service IT',
    },
  }),
  raleigh: buildPage({
    hero: {
      breadcrumbLabel: 'IT Company in Raleigh',
      badge: 'Full-Service IT Company · Raleigh',
      heading: 'A Full-Service IT Company in Raleigh',
      description:
        'Fast-growing companies often add IT vendors one at a time as new needs appear. By year three, the gaps sit between those vendors. Syntecho coordinates software and IT through one team, so work between systems does not fall between providers.',
      bullets: [
        'Software development and managed IT from one partner as you grow',
        'One team coordinating the handoffs that usually fall between vendors',
        'Capacity that can scale with headcount as needs change',
      ],
      ctaLabel: 'Get an IT Consultation',
      ctaMicrocopy: 'Full-service IT',
      trustStats: [
        ...commonTrustStats,
        { value: 'Team Integration', label: 'One Team Across the Stack' },
      ],
      trustSummary:
        'A software and IT company in Raleigh that builds your product and supports the systems around it, from laptops to cloud accounts.',
    },
    trustLine:
      'Service levels are agreed in writing, and ownership terms for the code and systems we build are defined in the contract.',
    painPoints: {
      title: 'One IT Partner, Not Five Vendors',
      description:
        'Picture a 60-person software company that started with two founders and a freelance developer. A development shop came next, followed by a managed service provider once laptops needed ongoing support. Now an enterprise customer asks how offboarding works. The honest answer involves three companies. The development shop removes application access, the MSP wipes the laptop, and someone in operations remembers to check the cloud console. Usually.',
      items: [
        {
          title: 'Finger-pointing when something breaks.',
          description:
            'When something fails between two systems, each vendor confirms that its own side is working.',
        },
        {
          title: 'Support and development do not coordinate.',
          description:
            'The help desk cannot modify the product, and the development shop does not manage accounts or devices.',
        },
        {
          title: 'Systems are not built to fit together.',
          description:
            'Tools were selected by whoever needed them first, so they rarely share data or sign-ins.',
        },
        {
          title: 'More overhead and slower resolution.',
          description:
            'Each new hire or customer requirement means another round of tickets across vendors.',
        },
      ],
      footer:
        'Growing teams often hire IT companies in Raleigh one problem at a time. Bringing that work under one partner reduces the gaps between vendors.',
    },
    services: {
      title: 'IT Services & Technology Solutions in Raleigh',
      description:
        'Explore the consulting, managed services, outsourcing, security, cloud, and enterprise software capabilities that help Raleigh businesses build and maintain reliable technology environments.',
      items: buildITCompanyServices('raleigh'),
    },
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'A Full-Service IT Company in Raleigh',
          description:
            'Product work and IT operations sit with one team, so laptop setup and application access can be coordinated during onboarding.',
        },
        {
          title: 'One Point of Accountability',
          description: 'One team coordinates each request across the systems it touches.',
        },
        {
          title: 'Built to Fit Together',
          description:
            'We tie device and cloud access to one identity system, so onboarding and offboarding can follow one workflow.',
        },
        {
          title: 'On-Site Sessions When Needed',
          description: 'In-person sessions can be arranged for planning or onboarding.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'Our Raleigh transition process brings your existing vendors\' work under one plan in five stages.',
      steps: [
        {
          number: '01',
          title: 'Discovery',
          description:
            'We map your systems and the vendors involved with each one. Deliverable: assessment and scope.',
        },
        {
          number: '02',
          title: 'Plan & Roadmap',
          description:
            'We create one roadmap for product work and IT, ordered by what growth demands next. Deliverable: roadmap and scope.',
        },
        {
          number: '03',
          title: 'Build & Deliver',
          description:
            'One coordinated team handles sprints and migrations. Deliverable: working increments.',
        },
        {
          number: '04',
          title: 'Launch & QA',
          description:
            'We test each change across the systems it affects before release. Deliverable: tested release and sign-off.',
        },
        {
          number: '05',
          title: 'Run & Support',
          description:
            'Managed services and support continue through the same delivery team. Deliverable: SLA, monitoring, and help desk.',
        },
      ],
    },
    techStack: {
      title: 'Technologies We Work With',
      description:
        'As a Raleigh IT solutions company, we work with the stack you already use and add tools only when they solve a real gap.',
      tabs: standardTechTabs,
    },
    caseStudies: caseStudiesBlock,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        {
          question: 'What does a full-service IT partner do?',
          answer:
            'A full-service IT partner coordinates technology work across product development, managed IT and support, cloud, security, outsourcing, and consulting.',
        },
        {
          question: 'What services do you offer?',
          answer:
            'Custom software development, managed IT and support, cloud and infrastructure, data and AI, IT security, and IT consulting. Services can be combined under one engagement.',
        },
        {
          question: 'Why one IT partner instead of several vendors?',
          answer:
            'Because some of the hardest problems sit between systems. One coordinated team has context across account setup and product work, reducing handoffs between systems.',
        },
        {
          question: 'Do you guarantee cost savings or SLAs?',
          answer:
            'We do not promise savings percentages because they depend on what you spend now and what you move to us. Service levels are agreed in the contract once the scope is clear, and we report against them.',
        },
        {
          question: 'Do you provide on-site IT support?',
          answer:
            'Yes, by arrangement, alongside remote support. Coverage is set in the SLA. Ownership of the code and systems we build is defined in your contract.',
        },
        {
          question: 'What industries do you work with?',
          answer:
            'We work with startups and mid-market companies across the Research Triangle in SaaS and tech, life sciences, healthcare, and professional services.',
        },
        {
          question: 'Can you take over from our existing vendors?',
          answer:
            'Yes. We take over one vendor\'s work at a time, with documented handovers so responsibilities remain clear throughout the transition.',
        },
        {
          question: 'How do we start?',
          answer:
            'We start with an IT consultation about where the company is heading. We then map your systems and vendors and propose a scope and plan.',
        },
      ],
    },
    cta: {
      title: 'One IT Partner for Your Whole Stack in Raleigh',
      description:
        'Tell us how many vendors you work with today and where the company is headed. We will outline what one partner could cover.',
      ctaLabel: 'Get an IT Consultation',
      microcopy: 'Full-service IT',
    },
  }),
  nashville: buildPage({
    hero: {
      breadcrumbLabel: 'IT Company in Nashville',
      badge: 'Full-Service IT Company · Nashville',
      heading: 'A Full-Service IT Company in Nashville',
      description:
        'When your busiest hours are evenings and weekends, gaps between software and IT support are harder to manage. Syntecho coordinates your software and the IT around it through one team, so the people handling an issue already have context on how the systems connect.',
      bullets: [
        'Software development and managed IT from one partner, on one contract',
        'One team to contact when the application or network has an issue',
        'Support from the same team that built and set up your systems',
      ],
      ctaLabel: 'Get an IT Consultation',
      ctaMicrocopy: 'Full-service IT',
      trustStats: [
        ...commonTrustStats,
        { value: 'Team Integration', label: 'One Team Across the Stack' },
      ],
      trustSummary:
        'As a Nashville IT service company, we cover custom software and the infrastructure it runs on under a single agreement.',
    },
    trustLine:
      'Support hours and response times are set in the contract, and ownership terms for the code and systems we build are defined there.',
    painPoints: {
      title: 'One IT Partner, Not Five Vendors',
      description:
        'Picture a live-events company that runs ticketing and entry for several venues. An agency built the scanning app and a separate contractor installed the venue networks. Office laptops sit with a managed service provider. On a sold-out Friday, scanners at one door stop syncing an hour before doors open. The agency says the app is fine. The network contractor is off until Monday. Staff wave people through with paper lists.',
      items: [
        {
          title: 'Finger-pointing when something breaks.',
          description:
            'During an outage, each vendor checks its own area, and no one looks at how the systems connect.',
        },
        {
          title: 'Support and development do not coordinate.',
          description:
            'The help desk can reset a password but cannot modify the application the agency built.',
        },
        {
          title: 'Systems are not built to fit together.',
          description:
            'The application was built without considering how the venue networks were set up, and no one tested them together.',
        },
        {
          title: 'More overhead and slower resolution.',
          description:
            'Separate contracts mean separate support hours, and the gaps can appear when you are busiest.',
        },
      ],
      footer:
        'A Nashville IT solutions company that handles the full setup can test the systems together before they are needed in production.',
    },
    services: {
      title: 'IT Services & Technology Solutions in Nashville',
      description:
        'Explore the consulting, managed services, outsourcing, security, cloud, and enterprise software capabilities that help Nashville businesses build and maintain reliable technology environments.',
      items: buildITCompanyServices('nashville'),
    },
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'A Full-Service IT Company in Nashville',
          description:
            'Applications and the networks they run on are handled by one team, so changes on one side can be tested against the other.',
        },
        {
          title: 'One Point of Accountability',
          description:
            'One team coordinates each problem across the relevant systems until it is resolved.',
        },
        {
          title: 'Built to Fit Together',
          description:
            'We design software with its real operating conditions in mind, from venue Wi-Fi to office laptops.',
        },
        {
          title: 'On-Site Visits When Needed',
          description: 'On-site visits can be arranged for rollouts or large events.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'The process has five stages, each ending with a deliverable you review before we move on.',
      steps: [
        {
          number: '01',
          title: 'Discovery',
          description:
            'We review your systems and the vendors behind each one. Deliverable: assessment and scope.',
        },
        {
          number: '02',
          title: 'Plan & Roadmap',
          description:
            'We create one plan for product work and IT, built around your busy seasons. Deliverable: roadmap and scope.',
        },
        {
          number: '03',
          title: 'Build & Deliver',
          description:
            'One coordinated team handles sprints and migrations. Deliverable: working increments.',
        },
        {
          number: '04',
          title: 'Launch & QA',
          description:
            'We test under real operating conditions before go-live, not just in the office. Deliverable: tested release and sign-off.',
        },
        {
          number: '05',
          title: 'Run & Support',
          description:
            'Managed services and support continue through the same delivery team. Deliverable: SLA, monitoring, and help desk.',
        },
      ],
    },
    techStack: {
      title: 'Technologies We Work With',
      description:
        'As a software and IT company in Nashville, we work across the stack and keep the tools your team already relies on when they still fit the environment.',
      tabs: standardTechTabs,
    },
    caseStudies: caseStudiesBlock,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        {
          question: 'What does a full-service IT partner do?',
          answer:
            'A full-service IT partner coordinates technology work across product development, managed IT and support, cloud, security, outsourcing, and consulting.',
        },
        {
          question: 'What services do you offer?',
          answer:
            'Custom software development, managed IT and support, cloud and infrastructure, data and AI, IT security, and IT consulting. Services can be combined under one engagement.',
        },
        {
          question: 'Why one IT partner instead of several vendors?',
          answer:
            'One coordinated team has context across the stack. Support has context on what development built, and an outage has one point of contact instead of several.',
        },
        {
          question: 'Do you guarantee cost savings or SLAs?',
          answer:
            'We do not promise savings percentages because they depend on your current setup and what you hand over. Service levels and support hours are agreed in the contract, and we report against them.',
        },
        {
          question: 'Do you provide on-site IT support?',
          answer:
            'Yes, by arrangement, alongside remote support. Coverage is set in the SLA. Ownership of the code and systems we build is defined in your contract.',
        },
        {
          question: 'What industries do you work with?',
          answer:
            'We work with SMBs and mid-market companies across Middle Tennessee in music and live entertainment, healthcare, logistics, and professional services.',
        },
        {
          question: 'Can you take over from our existing vendors?',
          answer:
            'Yes. We take over one vendor at a time with documented handovers, timed around quieter periods where possible.',
        },
        {
          question: 'How do we start?',
          answer:
            'We start with an IT consultation. We then map your systems and vendors and propose a scope and plan.',
        },
      ],
    },
    cta: {
      title: 'One IT Partner for Your Whole Stack in Nashville',
      description:
        'When you talk to IT companies in Nashville, ask how they handle issues that span two systems. Tell us what you run today, and we will outline how one partner could coordinate the setup.',
      ctaLabel: 'Get an IT Consultation',
      microcopy: 'Full-service IT',
    },
  }),
  'west-palm-beach': buildPage({
    hero: {
      breadcrumbLabel: 'IT Company in West Palm Beach',
      badge: 'Full-Service IT Company · West Palm Beach',
      heading: 'A Full-Service IT Company in West Palm Beach',
      description:
        'Firms that relocate here often bring their old vendors along, and those vendors are now a plane ride away. Syntecho is a software and IT company in West Palm Beach that coordinates your applications and the IT around them through one local office.',
      bullets: [
        'Software development and managed IT from one partner, on one contract',
        'One local office coordinating the whole setup instead of vendors in three states',
        'Support from the same team that built and configured your systems',
      ],
      ctaLabel: 'Get an IT Consultation',
      ctaMicrocopy: 'Full-service IT',
      trustStats: [
        ...commonTrustStats,
        { value: 'Local Presence', label: 'Downtown Office' },
      ],
      trustSummary:
        'One partner for the software you depend on and the IT it runs on, with a downtown office and on-site visits available by arrangement.',
    },
    trustLine:
      'Service levels are written into the contract, and ownership terms for the code and systems we build are defined there.',
    painPoints: {
      title: 'One IT Partner, Not Five Vendors',
      description:
        'Picture an investment firm that moves its headquarters south from Manhattan. It keeps its New York managed service provider, which now works remotely. The client portal stays with a development shop in another state. A local contractor wires the new office. During move-in week, the VPN drops for remote staff and the conference rooms will not connect to calls. Every vendor is reachable by phone, but none is in the building.',
      items: [
        {
          title: 'Finger-pointing when something breaks.',
          description:
            'Remote vendors each confirm that their own area works while the problem remains in the office.',
        },
        {
          title: 'Support and development do not coordinate.',
          description:
            'The help desk cannot change the portal, and the developers have never seen the office network.',
        },
        {
          title: 'Systems are not built to fit together.',
          description:
            'Systems set up by different firms in different cities were never tested together.',
        },
        {
          title: 'More overhead and slower resolution.',
          description:
            'Contracts signed for the old location do not match how the firm works now.',
        },
      ],
      footer:
        'After a move, firms often keep their old vendors and add IT companies in West Palm Beach for the remaining work. Bringing that work under one local partner reduces the number of handoffs.',
    },
    services: {
      title: 'IT Services & Technology Solutions in West Palm Beach',
      description:
        'Explore the consulting, managed services, outsourcing, security, cloud, and enterprise software capabilities that help West Palm Beach businesses build and maintain reliable technology environments.',
      items: buildITCompanyServices('west-palm-beach'),
    },
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'A Full-Service IT Company in West Palm Beach',
          description:
            'Your applications and office IT sit with one team, so a problem that crosses both can be handled through one delivery process.',
        },
        {
          title: 'One Point of Accountability',
          description:
            'One team coordinates each issue across the relevant systems until it is resolved.',
        },
        {
          title: 'Built to Fit Together',
          description:
            'We test software against the network and devices it will actually run on, not just in a lab.',
        },
        {
          title: 'Close By',
          description:
            'Our office is downtown, and on-site visits can be arranged for rollouts or office moves.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'Our West Palm Beach transition process brings your existing vendors\' work under one plan in five stages.',
      steps: [
        {
          number: '01',
          title: 'Discovery',
          description:
            'We map your systems and the vendors behind each one, wherever they are based. Deliverable: assessment and scope.',
        },
        {
          number: '02',
          title: 'Plan & Roadmap',
          description:
            'We create one plan for software and IT, timed around your contract end dates. Deliverable: roadmap and scope.',
        },
        {
          number: '03',
          title: 'Build & Deliver',
          description:
            'One coordinated team handles software work and migrations. Deliverable: working increments.',
        },
        {
          number: '04',
          title: 'Launch & QA',
          description:
            'We test each handover on site before the previous vendor steps away. Deliverable: tested transition and sign-off.',
        },
        {
          number: '05',
          title: 'Run & Support',
          description:
            'Managed services and support continue through the same delivery team. Deliverable: SLA, monitoring, and help desk.',
        },
      ],
    },
    techStack: {
      title: 'Technologies We Work With',
      description:
        'We work across the stack and keep the tools your team already relies on when they still fit the environment.',
      tabs: standardTechTabs,
    },
    caseStudies: caseStudiesBlock,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        {
          question: 'What does a full-service IT partner do?',
          answer:
            'A full-service IT partner coordinates technology work across software development, managed IT and support, cloud, security, outsourcing, and consulting.',
        },
        {
          question: 'What services do you offer?',
          answer:
            'Custom software development, managed IT and support, cloud and infrastructure, data and AI, IT security, and IT consulting. Firms that have recently relocated can start with office IT and add other services as existing contracts end.',
        },
        {
          question: 'Why one IT partner instead of several vendors?',
          answer:
            'One team coordinates delivery across the stack. Support has context on what development built, and an office issue has one point of contact.',
        },
        {
          question: 'Do you guarantee cost savings or SLAs?',
          answer:
            'We do not promise a savings percentage because it depends on what you spend now and what you move to us. Service levels are agreed in the contract once the scope is clear, and we report against them.',
        },
        {
          question: 'Do you provide on-site IT support?',
          answer:
            'Yes, by arrangement, alongside remote support. Coverage is set in the SLA. Ownership of the code and systems we build is defined in your contract.',
        },
        {
          question: 'What industries do you work with?',
          answer:
            'Our office is in downtown West Palm Beach, and we work with firms across South Florida in financial services and wealth management, real estate, healthcare, and professional services.',
        },
        {
          question: 'Can you take over from our existing vendors?',
          answer:
            'Yes, including vendors based in other cities. We take over in stages with documented handovers so responsibilities remain clear throughout the transition.',
        },
        {
          question: 'How do we start?',
          answer:
            'We start with an IT consultation, in person or by video. We then map your systems and vendors and propose a scope and plan.',
        },
      ],
    },
    cta: {
      title: 'One IT Partner for Your Whole Stack in West Palm Beach',
      description:
        'Tell us what you run today, whether you have just moved here or are managing vendors from a distance. We will outline what one local partner could cover.',
      ctaLabel: 'Get an IT Consultation',
      microcopy: 'Full-service IT',
    },
  }),
}
