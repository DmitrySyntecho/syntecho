import { BarChart3, Brain, Cloud, Layers, MonitorSmartphone, Target } from 'lucide-react'
import type { CityHubPageContent } from '@/components/city/city-hub-page'

function softwareServices(slug: string, city: string) {
  return {
    title: `Software Development & IT Services in ${city}`,
    description:
      `Explore the software, AI, cloud, data, mobile, and technology consulting services that help ${city} businesses modernize operations and build scalable digital products.`,
    services: [
      {
        title: 'Enterprise Software Development',
        description:
          'Build scalable business systems that connect departments, workflows, applications, and operational data.',
        href: `/enterprise-software-development/${slug}`,
        icon: Layers,
      },
      {
        title: 'AI Software Development',
        description:
          'Create intelligent applications, automation tools, predictive systems, and AI-powered business solutions.',
        href: `/ai-software-development/${slug}`,
        icon: Brain,
      },
      {
        title: 'Cloud Migration',
        description:
          'Move applications, infrastructure, and business data to secure, scalable cloud environments.',
        href: `/cloud-migration/${slug}`,
        icon: Cloud,
      },
      {
        title: 'Data Analytics',
        description:
          'Transform business and operational data into dashboards, reports, forecasts, and actionable insights.',
        href: `/data-analytics/${slug}`,
        icon: BarChart3,
      },
      {
        title: 'Mobile App Development',
        description:
          'Develop connected mobile applications for customers, employees, and business operations.',
        href: `/mobile-app-development/${slug}`,
        icon: MonitorSmartphone,
      },
      {
        title: 'IT Consulting',
        description:
          'Define technology strategy, architecture, modernization priorities, and a practical implementation roadmap.',
        href: `/it-consulting/${slug}`,
        icon: Target,
      },
    ],
  }
}

function sharedSoftwareProcess() {
  return {
    title: 'How We Build',
    steps: [
      {
        number: '01',
        title: 'Discovery',
        description: 'Your process, systems, and goals. Deliverable: scope and requirements.',
      },
      {
        number: '02',
        title: 'Design & Architecture',
        description: 'UX, system architecture, and tech choices. Deliverable: designs and architecture.',
      },
      {
        number: '03',
        title: 'Build in Sprints',
        description:
          'We build the software in sprints with regular demos. Deliverable: working increments each sprint.',
      },
      {
        number: '04',
        title: 'Integrate & Test',
        description: 'Connect systems, migrate data, and test. Deliverable: integrated, tested software.',
      },
      {
        number: '05',
        title: 'Launch & Support',
        description: 'Deploy, monitor, and iterate. Deliverable: live software, support, and roadmap.',
      },
    ],
  }
}

function sharedSoftwareTechStack() {
  return {
    title: 'Technologies We Use',
    tabs: [
      {
        label: 'Frontend',
        items: ['React', 'Next.js', 'Vue', 'TypeScript'],
      },
      {
        label: 'Backend',
        items: ['Node.js', 'Python', '.NET', 'Go', 'REST/GraphQL'],
      },
      {
        label: 'Mobile',
        items: ['React Native', 'Flutter', 'Swift', 'Kotlin'],
      },
      {
        label: 'Data / Databases',
        items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis'],
      },
      {
        label: 'Integrations',
        items: ['REST/GraphQL APIs', 'Webhooks', 'Queues', 'Third-party systems'],
      },
      {
        label: 'Cloud / Security',
        items: ['AWS/Azure/GCP', 'Docker/K8s', 'CI/CD', 'PII handling', 'Access controls', 'Audit logging'],
      },
    ],
  }
}

function sharedSoftwareFaqs(city: string, area: string) {
  return [
    {
      question: 'What is custom software development, and how is it different from off-the-shelf tools?',
      answer:
        'We build custom software around your process: web and mobile apps, backends, APIs, and integrations. Off-the-shelf software is a ready-made product with limitations. Custom software is useful when the ready-made option does not fit how you work. For AI, ecommerce, or automotive software specifically, we have dedicated pages.',
    },
    {
      question: 'What can you build?',
      answer:
        'Web and mobile apps, backends and APIs, integrations with your systems, SaaS products and MVPs, internal tools, legacy replacement, and ongoing support and development.',
    },
    {
      question: 'What stack do you use?',
      answer:
        'We are tech-agnostic: React, Next.js, or Vue; Node, Python, .NET, or Go; React Native or Flutter; PostgreSQL or MongoDB; AWS, Azure, or GCP. We match the stack to the job and your team.',
    },
    {
      question: 'Do you guarantee a fixed timeline and cost?',
      answer:
        'No. Both depend on scope and integrations. We estimate after discovery and work in iterations, starting with an MVP when appropriate and continuing with development.',
    },
    {
      question: 'Do we own the software and the code?',
      answer:
        'Ownership of the software and source code we build is defined in your contract, subject to third-party library and service licenses.',
    },
    {
      question: `Do you work with ${city} companies?`,
      answer:
        `Yes. We work with ${city} and ${area} teams across SaaS and product, healthcare, hospitality and tourism tech, and other industries. On-site time can be arranged when a project calls for it.`,
    },
    {
      question: 'Can you start with an MVP or take over an existing project?',
      answer:
        'Yes. We often start with discovery or an MVP, then move into sprints toward a release. We can also take over a project from another vendor, audit the code, and continue development.',
    },
    {
      question: 'How do we start?',
      answer:
        'We start with discovery focused on your process and systems, then move into design and a sprint-based build with demos.',
    },
  ]
}

function buildSoftwareCityContent({
  city,
  slug,
  area,
  badge,
  heroDescription,
  heroBullets,
  heroCtaLabel,
  heroMicrocopy,
  trustStats,
  trustLine,
}: {
  city: string
  slug: string
  area: string
  badge: string
  heroDescription: string
  heroBullets: string[]
  heroCtaLabel: string
  heroMicrocopy: string
  trustStats: CityHubPageContent['hero']['trustStats']
  trustLine: string
}): CityHubPageContent {
  return {
    hero: {
      city,
      badge,
      heading: `Software Development Company in ${city}`,
      description: heroDescription,
      bullets: heroBullets,
      ctaLabel: heroCtaLabel,
      ctaMicrocopy: heroMicrocopy,
      trustStats,
    },
    trustLine,
    painPoints: {
      title: 'Where Off-the-Shelf Tools Fall Short',
      description:
        'Off-the-shelf tools are quick to adopt but hard to scale. They fall short when your process does not fit the tool, systems do not connect, and the one change you need is not possible.',
      items: [
        {
          title: 'The tool is the ceiling',
          description:
            'Your process does not fit the template, so the team works around the tool instead of in it.',
        },
        {
          title: 'Systems do not connect',
          description:
            'Tools are not integrated, so data is re-keyed by hand and nothing stays in sync.',
        },
        {
          title: 'Cannot customize',
          description:
            'The change you need is not supported, so you bend the business to the software.',
        },
        {
          title: 'Legacy holds you back',
          description:
            'Old software slows the team and cannot scale, but no one is responsible for replacing it safely.',
        },
      ],
      footer:
        'Custom software development closes the gap: software built around your process and integrated with your systems.',
    },
    services: softwareServices(slug, city),
    differentiators: {
      title: 'Why Teams Build Custom With Syntecho',
      items: [
        {
          title: `Among Software Development Companies in ${city}`,
          description:
            'Web, mobile, backend, and integrations stay with one team, so work starts with context instead of starting over.',
        },
        {
          title: 'Process-First',
          description:
            'We build around your workflow and the systems you use, not a fixed template.',
        },
        {
          title: 'Built to Last',
          description:
            'Clean architecture and clear code, so the software grows with you, not against you.',
        },
        {
          title: 'Ownership Terms',
          description:
            'Ownership of the software and code we build is defined in your contract.',
        },
      ],
    },
    process: sharedSoftwareProcess(),
    techStack: sharedSoftwareTechStack(),
    caseStudies: {
      title: 'See How We Deliver Across Industries',
      description:
        'Review our software delivery work to see how we approach product engineering, business systems, and platform modernization.',
      href: '/work',
      ctaLabel: 'View Case Studies',
    },
    faq: {
      title: `Questions About Working With a ${city} Software Development Company`,
      items: sharedSoftwareFaqs(city, area),
    },
    cta: {
      title: `Build Software That Fits in ${city}`,
      description:
        'Tell us where you are in the process: outgrowing a tool, missing integrations, or planning a custom build. We will scope it around your process.',
      ctaLabel: heroCtaLabel,
      microcopy: heroMicrocopy,
    },
  }
}

export const orlandoCityHubContent: CityHubPageContent = {
  hero: {
    city: 'Orlando',
    badge: 'Software Development · Orlando',
    heading: 'Software Development Company in Orlando',
    description:
      'Off-the-shelf software rarely fits how you actually work. Syntecho is an Orlando software development company that builds custom web and mobile apps, backends, APIs, and integrations around your process.',
    bullets: [
      'Custom web and mobile apps built around your process, not a template',
      'Backend, APIs, and integrations that connect the systems you use',
      'From discovery to launch and support',
    ],
    ctaLabel: 'Talk to Us About Your Build',
    ctaMicrocopy: 'Software engineers',
    trustStats: [
      { value: '50+', label: 'Software Projects Delivered' },
      { value: 'Process-First', label: 'Built Around How You Work' },
      { value: 'Full-Cycle', label: 'Discovery, Build, Integrate, Launch' },
      { value: 'Full-Stack', label: 'Web, Mobile, Backend, Cloud' },
    ],
  },
  trustLine:
    'Off-the-shelf tools become the ceiling once your process outgrows them. As an Orlando software development company, we build custom software so it fits your business, not the other way around.',
  painPoints: {
    title: 'Why Off-the-Shelf Software Hits a Ceiling',
    description:
      'Off-the-shelf software is quick to adopt but hard to adapt. It breaks down when the tool does not fit your process, systems do not connect, and legacy code slows every change. This is where off-the-shelf software hits a ceiling.',
    items: [
      {
        title: 'The tool is the ceiling',
        description:
          'Your process does not fit the software, so your team works around the tool instead of in it.',
      },
      {
        title: 'Systems do not connect',
        description:
          'The apps you use do not share data, so people re-key numbers and reports stay manual.',
      },
      {
        title: 'You cannot customize it',
        description:
          'The one workflow that matters is locked, so you cannot change what is costing you time.',
      },
      {
        title: 'Legacy slows you down',
        description:
          'Old code makes every new feature risky and slow, and the backlog only grows.',
      },
    ],
    footer:
      'Custom software development closes the gap: apps built around your process, integrations that connect your systems, and a codebase you can extend.',
  },
  services: softwareServices('orlando', 'Orlando'),
  differentiators: {
    title: 'Why Teams Build With Syntecho',
    items: [
      {
        title: 'Among Software Development Companies in Orlando',
        description:
          'One team from discovery to support, so context is not lost between vendors.',
      },
      {
        title: 'Process-First',
        description:
          'We build around how you work, not a fixed template.',
      },
      {
        title: 'Integration-Ready',
        description:
          'APIs and integrations that help your systems share data instead of creating silos.',
      },
      {
        title: 'Ownership Terms',
        description:
          'Ownership of the software and code we build is defined in your contract.',
      },
    ],
  },
  process: {
    title: 'How We Build',
    steps: [
      {
        number: '01',
        title: 'Discovery',
        description: 'Your process, systems, and goals. Deliverable: scope and requirements.',
      },
      {
        number: '02',
        title: 'Design & Architecture',
        description: 'UX and system architecture. Deliverable: designs and architecture.',
      },
      {
        number: '03',
        title: 'Build in Sprints',
        description:
          'We build apps and services in sprints. Deliverable: working increments each sprint.',
      },
      {
        number: '04',
        title: 'Integrate',
        description:
          'Connect the systems you use and migrate data. Deliverable: integrated software and data.',
      },
      {
        number: '05',
        title: 'Launch & Support',
        description:
          'Deploy, monitor, and iterate. Deliverable: live software, monitoring, and roadmap.',
      },
    ],
  },
  techStack: {
    title: 'Technologies We Use',
    tabs: [
      {
        label: 'Frontend',
        items: ['React', 'Next.js', 'TypeScript', 'Responsive UI'],
      },
      {
        label: 'Backend',
        items: ['Node.js', 'Python', '.NET', 'Java', 'REST/GraphQL'],
      },
      {
        label: 'Mobile',
        items: ['iOS (Swift)', 'Android (Kotlin)', 'React Native'],
      },
      {
        label: 'Data / Storage',
        items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis'],
      },
      {
        label: 'Cloud / DevOps',
        items: ['AWS/Azure/GCP', 'Docker', 'Kubernetes', 'CI/CD'],
      },
      {
        label: 'Security',
        items: ['PII handling', 'Encryption', 'Access controls', 'Audit logging'],
      },
    ],
  },
  caseStudies: {
    title: 'See How We Deliver Across Industries',
    description:
      'Review our software delivery work to see how we approach product engineering, business systems, and platform modernization.',
    href: '/work',
    ctaLabel: 'View Case Studies',
  },
  faq: {
    title: 'Questions About Working With an Orlando Software Development Company',
    items: [
      {
        question: 'What is custom software development, and how is it different from off-the-shelf software?',
        answer:
          'It means we build software around your process: web and mobile apps, backends, APIs, and integrations. Off-the-shelf software is a ready-made product with limitations. Custom software is useful when the ready-made option does not fit your process or connect your systems. For AI, ecommerce, or automotive software specifically, we have dedicated pages.',
      },
      {
        question: 'What can you build?',
        answer:
          'Web and mobile apps, backends and APIs, SaaS products, internal tools, and integrations across the systems you use.',
      },
      {
        question: 'Do you build for a specific industry or platform?',
        answer:
          'We build custom software across technology stacks. For AI features, ecommerce, or automotive software, we have specialized teams and pages; for everything else, we scope the work around your process rather than a fixed template.',
      },
      {
        question: 'Can you guarantee a fixed timeline or cost?',
        answer:
          'No. Scope, integrations, and unknowns shape both. We estimate after discovery, work in sprints so you can see progress early, and adjust as the scope becomes clearer.',
      },
      {
        question: 'Do we own the software and the code?',
        answer:
          'Ownership of the software and code we build is defined in your contract, subject to third-party licenses.',
      },
      {
        question: 'Do you work with Orlando companies?',
        answer:
          'Yes. We work with Orlando and Central Florida teams across SaaS and product, operations, and other industries. On-site time can be arranged when a project calls for it.',
      },
      {
        question: 'Can you take over or modernize an existing system?',
        answer:
          'Yes. We audit the current system, stabilize it, and modernize or rebuild it in stages. We can take over a project from another vendor.',
      },
      {
        question: 'How do we start?',
        answer:
          'We start with discovery focused on your process, systems, and goals, then move into design and a sprint-based build with demos.',
      },
    ],
  },
  cta: {
    title: 'Build Software That Fits in Orlando',
    description:
      'Tell us where you are in the process: outgrowing off-the-shelf tools, missing integrations, or planning a custom build. We will scope it around your process.',
    ctaLabel: 'Talk to Us About Your Build',
    microcopy: 'Software engineers',
  },
}

export const tampaCityHubContent = buildSoftwareCityContent({
  city: 'Tampa',
  slug: 'tampa',
  area: 'Tampa Bay',
  badge: 'Custom Software · Tampa',
  heroDescription:
    'Off-the-shelf tools take you only so far before they start working against your process. Syntecho is a Tampa software development company that builds custom web and mobile software: apps, backends, APIs, and integrations, scoped around how you work.',
  heroBullets: [
    'Custom web and mobile apps built around your process',
    'Backend, APIs, and integrations with the systems you use',
    'From discovery to launch and support',
  ],
  heroCtaLabel: 'Talk to Us About Your Software Project',
  heroMicrocopy: 'Custom software',
  trustStats: [
    { value: '50+', label: 'Custom Software Projects Delivered' },
    { value: 'Process-First', label: 'Software Shaped Around How You Work' },
    { value: 'Full-Stack', label: 'Web, Mobile, Backend, APIs' },
    { value: 'Tampa', label: 'Tampa Bay' },
  ],
  trustLine:
    'Off-the-shelf tools become the ceiling. As a Tampa software development company, we build custom software so it fits your business, not the other way around.',
})

export const raleighCityHubContent = buildSoftwareCityContent({
  city: 'Raleigh',
  slug: 'raleigh',
  area: 'Research Triangle',
  badge: 'Custom Software · Raleigh',
  heroDescription:
    'Off-the-shelf tools take you only so far before they start working against your process. Syntecho is a Raleigh software development company that builds custom web and mobile software: apps, backends, APIs, and integrations, scoped around how you work.',
  heroBullets: [
    'Custom web and mobile apps built around your process',
    'Backend, APIs, and integrations with the systems you use',
    'From discovery to launch and support',
  ],
  heroCtaLabel: 'Talk to Us About Your Software Project',
  heroMicrocopy: 'Custom software',
  trustStats: [
    { value: '50+', label: 'Custom Software Projects Delivered' },
    { value: 'Process-First', label: 'Software Shaped Around How You Work' },
    { value: 'Full-Stack', label: 'Web, Mobile, Backend, APIs' },
    { value: 'Raleigh', label: 'Research Triangle' },
  ],
  trustLine:
    'Off-the-shelf tools become the ceiling. As a Raleigh software development company, we build custom software so it fits your business, not the other way around.',
})

export const nashvilleCityHubContent: CityHubPageContent = {
  hero: {
    city: 'Nashville',
    badge: 'Software Development · Nashville',
    heading: 'Software Development Company in Nashville',
    description:
      'Most packaged tools handle common cases well. Your business runs on the less common ones. Syntecho provides custom software development in Nashville: web and mobile apps and the integrations behind them, built around how your team actually works.',
    bullets: [
      'Web and mobile software shaped around your real workflow',
      'APIs and integrations with the systems you already use',
      'One delivery team from discovery through launch and support',
    ],
    ctaLabel: 'Talk to Us About Your Project',
    ctaMicrocopy: 'Custom build · Integration-ready',
    trustStats: [
      { value: '50+', label: 'Projects Delivered' },
      { value: 'Process-First', label: 'Built Around How You Work' },
      { value: 'Full-Stack', label: 'Web · Mobile · Backend · APIs' },
      { value: 'Integration-Ready', label: 'Your CRM · ERP · Payments · Data' },
    ],
    trustSummary:
      'We build software for the part of your business that no subscription tool was designed for.',
  },
  trustLine:
    'Estimates follow discovery, not guesswork, and ownership of the code we write is defined in your contract.',
  painPoints: {
    title: 'Where Off-the-Shelf Software Falls Short',
    description:
      'Picture a music publishing company that pays royalties to a few hundred songwriters. Statements arrive from distributors and collection societies, each in its own format. The royalty software it licensed cannot handle co-writer splits that change by territory, so two people rebuild the numbers in spreadsheets every quarter. Writers email to ask why a payment looks low, and the answer takes days to find.',
    items: [
      {
        title: 'Does not fit your process.',
        description:
          'The tool sets the workflow, so your team covers the gaps with spreadsheets and manual steps.',
      },
      {
        title: 'Systems do not connect.',
        description:
          'Data is re-entered between tools that were never designed to work together.',
      },
      {
        title: 'Cannot customize the core.',
        description:
          'You can change settings at the edges, but not the rules your business actually runs on.',
      },
      {
        title: 'Legacy slows you down.',
        description:
          'An aging system blocks new features and becomes riskier to change each year.',
      },
    ],
    footer:
      'Custom software closes that gap. It follows your rules and can evolve as the business does.',
  },
  services: softwareServices('nashville', 'Nashville'),
  differentiators: {
    title: 'Why Build With Syntecho',
    items: [
      {
        title: 'A Software Development Company in Nashville',
        description:
          'Frontend and backend work are handled by one team, so changes to the data model are reflected correctly across the applications that use it.',
      },
      {
        title: 'Flow-First',
        description:
          'We learn how your team works before designing a screen, then test the designs with the people who will use them.',
      },
      {
        title: 'Integration-Ready',
        description:
          'APIs and connectors link the new software to the CRM, ERP, payment, and data systems you already use.',
      },
      {
        title: 'Designed to Evolve',
        description:
          'Ownership of the code and roadmap is defined in your contract, so the product can keep evolving with or without us.',
      },
    ],
  },
  process: {
    title: 'How We Work',
    steps: [
      {
        number: '01',
        title: 'Discovery & Scope',
        description: 'We review how your team works today and which systems the software must connect to. Deliverable: scope and requirements.',
      },
      {
        number: '02',
        title: 'Design & Architecture',
        description:
          'We test screens with real users and define the technical architecture behind them. Deliverable: designs and architecture.',
      },
      {
        number: '03',
        title: 'Build in Sprints',
        description:
          'We deliver working software in each sprint and show it in a demo. Deliverable: working increments.',
      },
      {
        number: '04',
        title: 'Integrate & Test',
        description:
          'We connect your systems and APIs, then test them end to end. Deliverable: an integrated, tested product.',
      },
      {
        number: '05',
        title: 'Launch & Support',
        description:
          'We handle release, monitoring, and continued work on a shared roadmap. Deliverable: live product and support.',
      },
    ],
  },
  techStack: {
    title: 'Technologies We Use',
    tabs: [
      {
        label: 'Frontend',
        items: ['React', 'Next.js', 'TypeScript', 'Vue'],
      },
      {
        label: 'Backend',
        items: ['Node.js', 'Python', 'Java', 'Go', '.NET', 'REST/GraphQL'],
      },
      {
        label: 'Mobile',
        items: ['Swift', 'Kotlin', 'React Native', 'Flutter'],
      },
      {
        label: 'Data / Integrations',
        items: ['PostgreSQL', 'APIs', 'webhooks', 'ERP/CRM/payment connectors'],
      },
      {
        label: 'Cloud / DevOps',
        items: ['AWS', 'Azure', 'GCP', 'Docker', 'CI/CD'],
      },
      {
        label: 'Security / Quality',
        items: ['Automated testing', 'code review', 'encryption'],
      },
    ],
  },
  caseStudies: {
    title: 'See How We Deliver Across Industries',
    description:
      'Review our software delivery work to see how we approach product engineering, business systems, and platform modernization.',
    href: '/work',
    ctaLabel: 'View Case Studies',
  },
  faq: {
    title: 'Frequently Asked Questions',
    items: [
      {
        question: 'What does a custom software partner do?',
        answer:
          'We design and build software around your process: web and mobile apps, backends, APIs, integrations, and SaaS products. Work runs from discovery and design through sprint-based development, launch, and ongoing support. Industry-specific software is covered on the dedicated industry pages.',
      },
      {
        question: 'What can you build?',
        answer:
          'Web applications, portals, and internal tools; iOS and Android apps; backends and APIs; SaaS products from MVP to scale; integrations with CRM, ERP, payment, and data systems; and continued development after launch.',
      },
      {
        question: 'Do you build for a specific industry?',
        answer:
          'Yes. We have dedicated pages for AI, e-commerce, automotive, edtech, fintech, healthcare, logistics, enterprise, and ERP software development. This page covers custom software in general.',
      },
      {
        question: 'How much does it cost and how long does it take?',
        answer:
          'It depends on the scope and how many systems the software needs to connect to. We do not quote fixed dates or budgets before discovery. After discovery, you receive an estimate, and the work runs in sprints with regular demos so you can see progress.',
      },
      {
        question: 'Do we own the code?',
        answer:
          'Ownership of the product, the source code we write, and your data is defined in your contract, while third-party licenses remain with their vendors.',
      },
      {
        question: 'Do you work with local companies?',
        answer:
          'Yes. We work with startups and service businesses across Middle Tennessee, including healthcare, music and entertainment technology, finance, and logistics. On-site sessions can be arranged.',
      },
      {
        question: 'Can you start with an MVP or take over an existing build?',
        answer:
          'Yes. We can start with discovery and an MVP, or audit an existing product and continue from there, addressing fragile areas before adding features.',
      },
      {
        question: 'How do we start?',
        answer:
          'We start with a discovery call about your process and the systems involved. Design and sprint-based development follow.',
      },
    ],
  },
  cta: {
    title: 'Build Software That Fits in Nashville',
    description:
      'Tell us where you are, whether you are starting from an idea or working with a product that needs rebuilding. We will scope the work around how your team works.',
    ctaLabel: 'Talk to Us About Your Project',
    microcopy: 'Custom build · Integration-ready',
  },
}

export const westPalmBeachCityHubContent = buildSoftwareCityContent({
  city: 'West Palm Beach',
  slug: 'west-palm-beach',
  area: 'South Florida',
  badge: 'Custom Software · West Palm Beach',
  heroDescription:
    'Off-the-shelf tools take you only so far before they start working against your process. Syntecho is a West Palm Beach software development company that builds custom web and mobile software: apps, backends, APIs, and integrations, scoped around how you work.',
  heroBullets: [
    'Custom web and mobile apps built around your process',
    'Backend, APIs, and integrations with the systems you use',
    'From discovery to launch and support',
  ],
  heroCtaLabel: 'Talk to Us About Your Software Project',
  heroMicrocopy: 'Custom software',
  trustStats: [
    { value: '50+', label: 'Custom Software Projects Delivered' },
    { value: 'Process-First', label: 'Software Shaped Around How You Work' },
    { value: 'Full-Stack', label: 'Web, Mobile, Backend, APIs' },
    { value: 'West Palm Beach', label: 'South Florida', valueClassName: 'text-xl md:text-2xl' },
  ],
  trustLine:
    'Off-the-shelf tools become the ceiling. As a West Palm Beach software development company, we build custom software so it fits your business, not the other way around.',
})
