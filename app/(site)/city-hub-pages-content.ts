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
    badge: 'Ecommerce Software · Nashville',
    heading: 'Ecommerce Software Development in Nashville',
    description:
      'A rigid template store works against how you actually sell. Syntecho is a Nashville ecommerce software development company that builds custom stores and headless commerce: your catalog, your checkout, and the integrations behind them.',
    bullets: [
      'Custom online stores and headless commerce, not a rigid template',
      'Cart, checkout, and payment integrations that fit your flow',
      'From build to launch and optimization',
    ],
    ctaLabel: 'Talk to Us About Your Ecommerce Build',
    ctaMicrocopy: 'Ecommerce engineers',
    trustStats: [
      { value: '50+', label: 'Ecommerce Builds Delivered' },
      { value: 'Built to Sell', label: 'Store Shaped Around Your Flow' },
      { value: 'Full-Cycle', label: 'Discovery, Build, Integrate, Launch' },
      { value: 'Platform-Agnostic', label: 'Custom or Headless' },
    ],
  },
  trustLine:
    'A template store you cannot change becomes the ceiling. As a Nashville ecommerce software development company, we build custom software so the store fits your business, not the other way around.',
  painPoints: {
    title: 'Why Template Stores Hit a Ceiling',
    description:
      'A template store is quick to launch but hard to adapt. It falls short when your flow does not fit the theme, integrations are not supported, and checkout cannot be changed. This is where template stores hit a ceiling.',
    items: [
      {
        title: 'The theme is the ceiling',
        description:
          'Your flow does not fit the template, so you work around the store instead of in it.',
      },
      {
        title: 'Integrations not supported',
        description:
          'The payment, OMS, or ERP connection you need is not available, so data stays manual.',
      },
      {
        title: 'Checkout you cannot change',
        description:
          'The one flow that drives revenue is locked, so you cannot fix what loses customers.',
      },
      {
        title: 'Growth hits a wall',
        description:
          'Catalog, traffic, or B2B rules outgrow the platform, and there is no room to extend.',
      },
    ],
    footer:
      'Custom ecommerce software development closes the gap: a store built around your catalog, a checkout you control, and integrations that connect.',
  },
  services: softwareServices('nashville', 'Nashville'),
  differentiators: {
    title: 'Why Teams Build Their Store With Syntecho',
    items: [
      {
        title: 'Custom Ecommerce Builders',
        description:
          'We do custom ecommerce software development in Nashville, not just theme tweaks.',
      },
      {
        title: 'Flow-First',
        description:
          'We build around your catalog, checkout, and fulfillment, not a fixed template.',
      },
      {
        title: 'Integration-Ready',
        description:
          'Payment, PIM, OMS, and ERP are connected, so the store is not isolated.',
      },
      {
        title: 'Platform-Agnostic',
        description:
          'We build custom or headless solutions, or use the platform that fits your needs, rather than pushing a single vendor.',
      },
    ],
  },
  process: {
    title: 'How We Build',
    steps: [
      {
        number: '01',
        title: 'Discovery',
        description: 'Your catalog, flow, integrations, and goals. Deliverable: scope and requirements.',
      },
      {
        number: '02',
        title: 'Design & Architecture',
        description:
          'Storefront UX and commerce architecture (custom or headless). Deliverable: designs and architecture.',
      },
      {
        number: '03',
        title: 'Build in Sprints',
        description:
          'We build the store, cart, and checkout in sprints. Deliverable: working increments each sprint.',
      },
      {
        number: '04',
        title: 'Integrate',
        description:
          'Connect payment, PIM, OMS, ERP, and shipping, then migrate catalog and orders. Deliverable: integrated store and data.',
      },
      {
        number: '05',
        title: 'Launch & Optimize',
        description:
          'Deploy, monitor, and improve. Deliverable: live store, monitoring, and roadmap.',
      },
    ],
  },
  techStack: {
    title: 'Technologies We Use',
    tabs: [
      {
        label: 'Frontend / Storefront',
        items: ['React', 'Next.js', 'TypeScript', 'Responsive UI'],
      },
      {
        label: 'Commerce Platforms',
        items: ['Shopify', 'Magento', 'BigCommerce', 'commercetools'],
      },
      {
        label: 'Backend / API',
        items: ['Node.js', 'Python', '.NET', 'REST/GraphQL', 'PostgreSQL'],
      },
      {
        label: 'Payments / Checkout',
        items: ['Stripe', 'PayPal', 'Adyen-class', 'Cart and checkout flows'],
      },
      {
        label: 'Integrations',
        items: ['PIM', 'OMS', 'ERP', 'Shipping', 'Tax', 'Webhooks/queues'],
      },
      {
        label: 'Cloud / Security',
        items: ['AWS/Azure/GCP', 'PII handling', 'Access controls', 'Audit logging'],
      },
    ],
  },
  caseStudies: {
    title: 'Review Ecommerce Platform and Commerce Delivery Work for Nashville',
    description:
      'See how Syntecho supports ecommerce teams with custom storefronts, integrations, and headless architectures built for scale.',
    href: '/work',
    ctaLabel: 'View Case Studies',
  },
  faq: {
    title: 'Questions About Working With a Nashville Ecommerce Development Team',
    items: [
      {
        question: 'What is ecommerce software development, and how is it different from using a template store?',
        answer:
          'It means we build custom ecommerce software around your process: stores and headless commerce, cart and checkout, and the integrations behind them. A template store is a ready-made theme with limitations. Custom software is useful when the ready-made option does not fit your flow, checkout, or integrations.',
      },
      {
        question: 'What can you build for an ecommerce business?',
        answer:
          'Custom stores and storefronts, headless and API commerce, cart, checkout, and payments, marketplaces, and PIM, OMS, ERP, and shipping integrations, plus custom features and modules.',
      },
      {
        question: 'Custom, headless, or a platform like Shopify or Magento?',
        answer:
          'We are platform-agnostic. We build custom or headless solutions, or use the platform that fits your catalog, budget, and team.',
      },
      {
        question: 'Do you guarantee more sales or conversion?',
        answer:
          'No. The result depends on your traffic, catalog, pricing, and processes. We build a fast, flexible, integrated store without making sales or conversion guarantees.',
      },
      {
        question: 'Do we own the store and the code?',
        answer:
          'Ownership of the store and code we build is defined in your contract, subject to platform and third-party service licenses.',
      },
      {
        question: 'Do you work with Nashville ecommerce businesses?',
        answer:
          'Yes. We work with Nashville and Middle Tennessee teams across DTC and retail, B2B commerce, hospitality and tourism commerce, and marketplaces. On-site time can be arranged when a project calls for it.',
      },
      {
        question: 'Can you replatform or take over our store?',
        answer:
          'Yes. We audit the current store and integrations, migrate the catalog and orders, replatform or move to headless, and continue development. We can take over a project from another vendor.',
      },
      {
        question: 'How do we start?',
        answer:
          'We start with discovery focused on your catalog, flow, and integrations, then move into design and a sprint-based build with demos.',
      },
    ],
  },
  cta: {
    title: 'Build an Ecommerce Store That Fits in Nashville',
    description:
      'Tell us where you are in the process: outgrowing a template, missing integrations, or planning a custom build. We will scope it around your catalog and flow.',
    ctaLabel: 'Talk to Us About Your Ecommerce Build',
    microcopy: 'Ecommerce engineers',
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
