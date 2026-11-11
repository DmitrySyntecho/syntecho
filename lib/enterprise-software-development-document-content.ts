import type {
  EnterpriseServiceIconKey,
  EnterpriseSoftwareDevelopmentPageConfig,
} from '@/components/enterprise-software-development/enterprise-software-development-page'

function serviceIcon(icon: EnterpriseServiceIconKey) {
  return icon
}

const commonTrustStats = [
  { value: '50+ Projects Delivered', valueClassName: 'text-lg md:text-xl' },
  { value: 'Integration-First · Built to Fit Your Enterprise Systems', valueClassName: 'text-base md:text-lg' },
  { value: 'Full-Stack · Apps · Integration · Automation · Legacy', valueClassName: 'text-base md:text-lg' },
  { value: 'Enterprise-Grade · Security · Scale', valueClassName: 'text-base md:text-lg' },
]

const commonTechStack = {
  title: 'Technology We Work With',
  tabs: [
    { label: 'Frontend', items: ['React', 'Next.js', 'Angular', 'TypeScript'] },
    { label: 'Backend', items: ['Java', '.NET', 'Node.js', 'Python', 'REST/GraphQL'] },
    { label: 'Integration', items: ['APIs', 'ESB/iPaaS', 'message queues', 'ETL/ELT'] },
    { label: 'Data / Databases', items: ['PostgreSQL', 'SQL Server', 'Oracle', 'data warehouses'] },
    { label: 'Enterprise Systems', items: ['ERP', 'CRM', 'SSO (SAML/OAuth)', 'legacy connectors'] },
    { label: 'Cloud / Security', items: ['AWS/Azure/GCP', 'Docker/Kubernetes', 'CI/CD', 'RBAC', 'PII handling', 'access controls', 'audit logging'] },
  ],
}

function cityServices(citySlug: string, cityName: string) {
  return {
    title: `Enterprise Technology Services in ${cityName}`,
    description:
      `Beyond enterprise software development — the ERP, cloud, data, AI, security, and consulting services that help ${cityName} organizations connect and modernize complex operations.`,
    items: [
      {
        title: 'ERP Software Development',
        description: 'Build custom ERP platforms that unify finance, inventory, operations, reporting, and business workflows.',
        href: `/erp-software-development/${citySlug}`,
        icon: serviceIcon('workflow'),
      },
      {
        title: 'Cloud Migration',
        description: 'Modernize enterprise applications and move critical systems to secure, scalable cloud infrastructure.',
        href: `/cloud-migration/${citySlug}`,
        icon: serviceIcon('cloud'),
      },
      {
        title: 'Data Analytics',
        description: 'Connect enterprise data sources and transform operational information into reports, dashboards, and actionable insights.',
        href: `/data-analytics/${citySlug}`,
        icon: serviceIcon('bar-chart-3'),
      },
      {
        title: 'AI Software Development',
        description: 'Add intelligent automation, predictive capabilities, and AI-powered features to enterprise workflows.',
        href: `/ai-software-development/${citySlug}`,
        icon: serviceIcon('bot'),
      },
      {
        title: 'IT Security Services',
        description: 'Protect enterprise applications, infrastructure, integrations, and sensitive organizational data.',
        href: `/it-security-services/${citySlug}`,
        icon: serviceIcon('shield'),
      },
      {
        title: 'Software Consulting',
        description: 'Define the architecture, modernization roadmap, and delivery strategy for complex enterprise systems.',
        href: `/software-consulting/${citySlug}`,
        icon: serviceIcon('database'),
      },
    ],
  }
}

function buildEnterpriseCityPage(config: {
  citySlug: string
  cityName: string
  heroDescription: string
  heroBullets: string[]
  trustSummary: string
  trustLine: string
  painDescription: string
  painItems: EnterpriseSoftwareDevelopmentPageConfig['painPoints']['items']
  painFooter: string
  differentiators: EnterpriseSoftwareDevelopmentPageConfig['differentiators']['items']
  processSteps: EnterpriseSoftwareDevelopmentPageConfig['process']['steps']
  faqItems: EnterpriseSoftwareDevelopmentPageConfig['faq']['items']
  finalTitle: string
  finalDescription: string
}) {
  return {
    hero: {
      breadcrumbLabel: `Enterprise Software Development · ${config.cityName}`,
      badge: `Enterprise Software · ${config.cityName}`,
      heading: `Custom Enterprise Software Development in ${config.cityName}`,
      description: config.heroDescription,
      bullets: config.heroBullets,
      ctaLabel: 'Talk to Us About Your Enterprise Project',
      ctaMicrocopy: 'Enterprise software',
      trustStats: commonTrustStats,
      trustSummary: config.trustSummary,
    },
    trustLine: config.trustLine,
    painPoints: {
      title: 'Where Enterprise Systems Break Down',
      description: config.painDescription,
      items: config.painItems,
      footer: config.painFooter,
    },
    services: cityServices(config.citySlug, config.cityName),
    differentiators: {
      title: 'Why Build Custom With Syntecho',
      items: config.differentiators,
    },
    process: {
      title: 'How We Work',
      steps: config.processSteps,
    },
    techStack: commonTechStack,
    caseStudy: {
      title: 'Review Enterprise Delivery, Integration, and Modernization Work',
      description:
        'See how Syntecho supports enterprise teams with complex application delivery, systems integration, modernization, cloud migration, and security-aware engineering.',
      href: '/work',
      ctaLabel: 'View Case Studies',
    },
    faq: {
      title: 'Frequently Asked Questions',
      items: config.faqItems,
    },
    finalCta: {
      title: config.finalTitle,
      description: config.finalDescription,
      ctaLabel: 'Talk to Us About Your Enterprise Project',
    },
  } satisfies EnterpriseSoftwareDevelopmentPageConfig
}

export const enterpriseSoftwareDevelopmentCityPages: Record<string, EnterpriseSoftwareDevelopmentPageConfig> = {
  orlando: buildEnterpriseCityPage({
    citySlug: 'orlando',
    cityName: 'Orlando',
    heroDescription:
      'Once a company runs on dozens of systems, the expensive part is not any single tool. It is the gaps between them. Syntecho is an Orlando enterprise software development company that builds custom platforms around your ERP, CRM, and data, and modernizes the legacy pieces holding the business back.',
    heroBullets: [
      'Custom enterprise apps and platforms built to scale',
      'Integration with your ERP, CRM, and core data',
      'One team from architecture through launch and support',
    ],
    trustSummary:
      'Enterprise apps, integrations, and legacy modernization designed to work within the stack you already run, not alongside it.',
    trustLine:
      'As an Orlando enterprise software development company, we build for integration and scale, not to add one more silo.',
    painDescription:
      'Enterprise IT grows in layers, and after a few years the layers stop fitting together. Finance closes the month in the ERP while the sales team forecasts in the CRM, and the two numbers never match. There is rarely one big failure. There is friction in every department, every week.',
    painItems: [
      {
        title: 'Siloed systems.',
        description:
          'Customer and order data sit in separate tools, so teams re-key records by hand and argue over whose report is right.',
      },
      {
        title: 'Legacy systems block change.',
        description:
          'The system behind your core process was written for a different business. Every change is slow and risky.',
      },
      {
        title: 'No single platform.',
        description:
          'One workflow crosses five or six tools with manual handoffs. When it stalls, nobody notices until a customer does.',
      },
      {
        title: 'Scale and compliance risks.',
        description:
          'Load grows, audits get stricter, and access rules still live in spreadsheets.',
      },
    ],
    painFooter:
      'A custom enterprise platform closes those gaps. It is wired into your ERP and data from the first sprint.',
    differentiators: [
      {
        title: 'A Custom Enterprise Software Development Company in Orlando',
        description:
          'Apps, integration, automation, and modernization stay with one team. Nothing starts over at a vendor handoff.',
      },
      {
        title: 'Integration-First',
        description:
          'We design around your ERP, CRM, and data model. The goal is fewer silos, not a new one.',
      },
      {
        title: 'Built to Scale',
        description:
          'Role-based access, encryption, and logging are built into the design from the start. HIPAA requirements are design constraints we account for.',
      },
      {
        title: 'Ownership Terms',
        description:
          'Ownership of the platform and the source code we write is defined in your contract, subject to licenses for third-party products, including your ERP.',
      },
    ],
    processSteps: [
      {
        number: '01',
        title: 'Discovery & Architecture',
        description: 'We map your systems and the workflows between them. Deliverable: scope and target architecture.',
      },
      {
        number: '02',
        title: 'Design & Integration Plan',
        description: 'UX, platform design, and how data moves between systems. Deliverable: designs and an integration plan.',
      },
      {
        number: '03',
        title: 'Build in Sprints',
        description: 'Working software every sprint, with demos your stakeholders can react to. Deliverable: tested increments.',
      },
      {
        number: '04',
        title: 'Integrate & Migrate',
        description: 'We connect ERP, CRM, and data, then migrate from legacy systems under realistic load. Deliverable: an integrated, tested platform.',
      },
      {
        number: '05',
        title: 'Launch & Managed Development',
        description: 'We deploy and monitor, then keep building against a shared roadmap. Deliverable: a live platform with support and a roadmap.',
      },
    ],
    faqItems: [
      {
        question: 'What is enterprise software, and how is it different from general custom software or ERP?',
        answer:
          'Enterprise software is custom development at organizational scale: platforms, integrations across ERP, CRM, and data, workflow automation, and legacy modernization. General custom software development covers smaller, single-product builds. ERP is one product category, and enterprise work often includes it but extends beyond it.',
      },
      {
        question: 'What can you build for an enterprise?',
        answer:
          'Custom platforms and internal applications, ERP, CRM, and data integrations, multi-system workflow automation, and replacements for legacy software. Most engagements combine a few of these.',
      },
      {
        question: 'What stack do you use, and do you integrate with our ERP and CRM?',
        answer:
          'We are tech-agnostic. We commonly work in Java, .NET, Node.js, and Python on AWS, Azure, or GCP, and integrate with ERP, CRM, SSO, and legacy systems through APIs and iPaaS.',
      },
      {
        question: 'Do you guarantee a fixed timeline and cost?',
        answer:
          'No. Enterprise timelines depend on scope, integrations, and the state of your legacy systems, so guaranteeing a fixed timeline and cost up front would not be honest. We work in phases and give you an estimate once discovery and architecture are done.',
      },
      {
        question: 'Do we own the enterprise software and the code?',
        answer:
          'Ownership of the platform and the source code we write is defined in your contract, subject to licenses for third-party services and ERP platforms.',
      },
      {
        question: 'Do you work with local companies?',
        answer:
          'Yes. We provide enterprise custom software development in Orlando for companies in SaaS, healthcare, finance, hospitality, and other industries. In-person working sessions can be arranged when a project calls for them.',
      },
      {
        question: 'Can you modernize legacy or take over an existing enterprise system?',
        answer:
          'Yes. We start with an architecture and code audit, then refactor or replace components in phases. If another vendor built your current system, we can take it over.',
      },
      {
        question: 'How do we start?',
        answer:
          'With a discovery session on your processes and systems. From there we move into design and a sprint-based build with regular demos.',
      },
    ],
    finalTitle: 'Build Enterprise Software That Scales in Orlando',
    finalDescription:
      'Tell us where things stand, whether that means legacy code blocking change or a new platform still on the whiteboard. We will scope the work around your architecture.',
  }),
  tampa: buildEnterpriseCityPage({
    citySlug: 'tampa',
    cityName: 'Tampa',
    heroDescription:
      'In a large organization, much of the cost is hidden between systems, in manual exports and reports nobody fully trusts. Syntecho is a Tampa enterprise software development company that builds custom platforms on top of your ERP, CRM, and data, and replaces the legacy code that slows every change.',
    heroBullets: [
      'Enterprise apps and platforms designed to scale as users and data grow',
      'Integration with your ERP, CRM, and the systems you already use',
      'One team from architecture through launch and support',
    ],
    trustSummary:
      'One team for enterprise apps, integration, and legacy modernization. We add capability to your stack without adding another system to reconcile.',
    trustLine:
      'As a Tampa enterprise software development company, we judge a build by how well it fits what you already run, not by how much new software it adds.',
    painDescription:
      "Enterprise systems rarely fail all at once. They drift. A policy system from the early 2000s feeds a newer CRM through a nightly batch job, and when the batch breaks, the business runs on yesterday's data. Each workaround adds a layer, and the next change gets harder.",
    painItems: [
      {
        title: 'Siloed systems.',
        description:
          'Finance and operations pull from different tools, so every month-end turns into a reconciliation project.',
      },
      {
        title: 'Legacy systems block change.',
        description:
          'Core logic lives in code few people still understand. Small updates sit in the backlog because the risk feels too high.',
      },
      {
        title: 'No single platform.',
        description:
          'A single request passes through several tools and inboxes. Nobody sees the whole process, so delays surface late.',
      },
      {
        title: 'Scale and compliance risks.',
        description:
          'User counts and data volumes have outgrown the original design, and auditors now ask for access logs the system cannot produce.',
      },
    ],
    painFooter:
      'A custom enterprise platform stops the drift. You get one architecture, connected to your ERP and data, that your teams can keep changing safely.',
    differentiators: [
      {
        title: 'A Custom Enterprise Software Development Company in Tampa',
        description:
          'Integration and modernization stay with the team that designed the architecture, so decisions made in discovery still hold at go-live.',
      },
      {
        title: 'Integration-First',
        description:
          'The first thing we produce is a map of your existing systems. New software is designed to fit into it.',
      },
      {
        title: 'Built to Scale',
        description:
          'Access control, audit logging, and encryption are built into the design early. HIPAA or PCI requirements are design constraints we account for.',
      },
      {
        title: 'Ownership Terms',
        description:
          'Ownership of the platform and the source code we write is defined in your contract, subject to third-party licenses, including your ERP.',
      },
    ],
    processSteps: [
      {
        number: '01',
        title: 'Discovery & Architecture',
        description: 'We document your systems, data flows, and goals. Deliverable: scope and target architecture.',
      },
      {
        number: '02',
        title: 'Design & Integration Plan',
        description: 'Interface design plus a plan for every system connection. Deliverable: designs and an integration plan.',
      },
      {
        number: '03',
        title: 'Build in Sprints',
        description: 'Short sprints with a live demo at the end of each. Deliverable: working, tested increments.',
      },
      {
        number: '04',
        title: 'Integrate & Migrate',
        description: 'We connect ERP, CRM, and data sources, then migrate records from legacy systems with validation checks. Deliverable: an integrated, tested platform.',
      },
      {
        number: '05',
        title: 'Launch & Managed Development',
        description: 'Go-live and monitoring, followed by roadmap-driven development. Deliverable: a live platform with ongoing support.',
      },
    ],
    faqItems: [
      {
        question: 'What is enterprise software, and how is it different from general custom software or ERP?',
        answer:
          'Enterprise software is custom development built for organizational scale: platforms, ERP, CRM, and data integration, workflow automation, and legacy modernization. General custom software development suits smaller, single-product projects. ERP is one product category that enterprise work often touches, but enterprise work extends beyond it.',
      },
      {
        question: 'What can you build for an enterprise?',
        answer:
          'Core platforms, internal tools and portals, system integrations, cross-system workflow automation, and replacements for legacy applications. Many projects combine several of these and then continue with managed development.',
      },
      {
        question: 'What stack do you use, and do you integrate with our ERP and CRM?',
        answer:
          'Whatever fits your environment. Most of our enterprise work runs on Java, .NET, Node.js, or Python across AWS, Azure, or GCP. We connect to ERP, CRM, SSO, and legacy systems through APIs and iPaaS tools.',
      },
      {
        question: 'Do you guarantee a fixed timeline and cost?',
        answer:
          'No. Scope, integrations, and legacy complexity drive the timeline, so guaranteeing a fixed timeline and cost before discovery would be a guess. We estimate after the architecture work and deliver in phases.',
      },
      {
        question: 'Do we own the enterprise software and the code?',
        answer:
          'Ownership of the platform and the code we write is defined in your contract, subject to third-party and ERP licenses.',
      },
      {
        question: 'Do you work with Tampa companies?',
        answer:
          'Yes. We offer enterprise custom software development in Tampa for organizations across Tampa Bay in finance, healthcare, SaaS, and other industries. In-person working sessions can be arranged when a project needs them.',
      },
      {
        question: 'Can you modernize legacy or take over an existing enterprise system?',
        answer:
          'Yes. We begin with an architecture and code audit, then refactor or replace components in phases and migrate data with validation. We often take over systems built by other vendors.',
      },
      {
        question: 'How do we start?',
        answer:
          'Book a discovery call about your processes and systems. From there, we move into design and a sprint-based build with regular demos.',
      },
    ],
    finalTitle: 'Build Enterprise Software That Scales in Tampa',
    finalDescription:
      'Whether you are untangling legacy code or planning a new platform, start with a scoping conversation built around your architecture.',
  }),
  raleigh: buildEnterpriseCityPage({
    citySlug: 'raleigh',
    cityName: 'Raleigh',
    heroDescription:
      'Enterprise teams rarely lack software. They lack systems that agree with each other. Syntecho is a Raleigh enterprise software development company that builds custom platforms connected to your ERP, CRM, and data, and modernizes the aging Java or .NET code that turns every release into a risk.',
    heroBullets: [
      'Custom platforms and enterprise apps designed for your user base',
      'Direct integration with your ERP, CRM, and data sources',
      'One team that stays on after launch',
    ],
    trustSummary:
      'Apps, integration, and modernization delivered together within the stack you already run.',
    trustLine:
      'As a Raleigh enterprise software development company, we start from the systems you have and build what connects them.',
    painDescription:
      'Most enterprise stacks were not designed. They accumulated. A bank adds a digital onboarding tool, the core system cannot accept its data in real time, and a team of analysts ends up copying records between the two every morning. The systems work. The seams between them do not.',
    painItems: [
      {
        title: 'Siloed systems.',
        description:
          'Customer data lives in the CRM and billing lives somewhere else, so every report starts with an export.',
      },
      {
        title: 'Legacy systems block change.',
        description:
          'A monolith built fifteen years ago still runs core operations. Releases are rare because each one needs weeks of manual testing.',
      },
      {
        title: 'No single platform.',
        description:
          'Approvals move by email and spreadsheet. When the one person who knows the process is out, it quietly stops.',
      },
      {
        title: 'Scale and compliance risks.',
        description:
          'Regulators and customers expect audit trails and access controls the current architecture was never built to provide.',
      },
    ],
    painFooter:
      'A custom enterprise platform replaces those seams with one designed system, integrated with your ERP and data and built with the next audit in mind.',
    differentiators: [
      {
        title: 'A Custom Enterprise Software Development Company in Raleigh',
        description:
          'One team handles the work from architecture through support, so there is no gap between the people who plan the system and the people who build it.',
      },
      {
        title: 'Integration-First',
        description:
          'Every project starts with your current systems of record. The new platform has to work with them before it adds anything.',
      },
      {
        title: 'Built to Scale',
        description:
          'Access controls and audit logging are built into the design from the start, which matters in banking and healthcare. HIPAA requirements are design constraints we account for.',
      },
      {
        title: 'Ownership Terms',
        description:
          'Ownership of the platform and the code we write is defined in your contract, subject to ERP and other third-party licenses.',
      },
    ],
    processSteps: [
      {
        number: '01',
        title: 'Discovery & Architecture',
        description: 'We inventory systems, integrations, and data ownership, then agree on goals. Deliverable: scope and target architecture.',
      },
      {
        number: '02',
        title: 'Design & Integration Plan',
        description: 'Screens, platform design, and the contract for each integration. Deliverable: designs and an integration plan.',
      },
      {
        number: '03',
        title: 'Build in Sprints',
        description: 'A demo at the end of each sprint, so stakeholders can judge progress based on working software. Deliverable: tested increments.',
      },
      {
        number: '04',
        title: 'Integrate & Migrate',
        description: 'Integrations go live with real ERP and CRM data, and legacy records are migrated with reconciliation checks. Deliverable: an integrated, tested platform.',
      },
      {
        number: '05',
        title: 'Launch & Managed Development',
        description: 'Production release with monitoring, then development continues according to a shared roadmap. Deliverable: a live platform with support.',
      },
    ],
    faqItems: [
      {
        question: 'What is enterprise software, and how is it different from general custom software or ERP?',
        answer:
          'Enterprise software is custom development for organizational scale, spanning platforms, ERP, CRM, and data integration, workflow automation, and legacy modernization. Smaller single-product builds fall under general custom software development. ERP is a product category; enterprise work may include it but extends beyond it.',
      },
      {
        question: 'What can you build for an enterprise?',
        answer:
          'Core business platforms, internal and customer-facing portals, integrations across ERP, CRM, and data, automated cross-system workflows, and modernized versions of legacy applications. Projects usually combine a few of these.',
      },
      {
        question: 'What stack do you use, and do you integrate with our ERP and CRM?',
        answer:
          'We fit your environment, not the other way around. Typical work uses Java, .NET, Node.js, or Python with React or Angular, on AWS, Azure, or GCP. ERP, CRM, SSO, and legacy integrations run through APIs or iPaaS.',
      },
      {
        question: 'Do you guarantee a fixed timeline and cost?',
        answer:
          'No. Timelines depend on scope, the number of integrations, and how much legacy code is involved. We estimate after discovery and architecture, then deliver in phases.',
      },
      {
        question: 'Do we own the enterprise software and the code?',
        answer:
          'Ownership of the platform and the source code we write is defined in your contract, subject to third-party and ERP licenses.',
      },
      {
        question: 'Do you work with companies in the area?',
        answer:
          'Yes. We work with organizations across the Research Triangle in banking, fintech, healthcare, life sciences, and SaaS. In-person sessions can be arranged when a project calls for them.',
      },
      {
        question: 'Can you modernize legacy or take over an existing enterprise system?',
        answer:
          'Yes. We begin with an architecture and code audit, then refactor or replace components in phases while migrating data. If another enterprise software development agency in Raleigh built your current system, we can take over the project from there.',
      },
      {
        question: 'How do we start?',
        answer:
          'Start with a discovery call about your processes and systems. From there, we move into design and a sprint-based build with regular demos.',
      },
    ],
    finalTitle: 'Build Enterprise Software That Scales in Raleigh',
    finalDescription:
      'Tell us what is slowing you down, whether that means a legacy core or a platform that does not exist yet. We will scope the work around your architecture.',
  }),
  nashville: buildEnterpriseCityPage({
    citySlug: 'nashville',
    cityName: 'Nashville',
    heroDescription:
      'When a business runs on many systems, the real work happens in the handoffs between them, and that is usually where things break. Syntecho is a Nashville enterprise software development company that builds custom platforms connected to your ERP, CRM, and data, and modernizes the legacy applications your teams have learned to work around.',
    heroBullets: [
      'Enterprise platforms and apps built for multi-department use',
      'Integration with your ERP, CRM, and the industry systems you already use',
      'One team accountable from the first workshop through post-launch support',
    ],
    trustSummary:
      'We handle the build and the connections around it, so a new platform is already connected to the systems you depend on.',
    trustLine:
      'As a Nashville enterprise software development company, we measure success by how many manual handoffs disappear, not by how much new software ships.',
    painDescription:
      'Enterprise complexity builds up one reasonable decision at a time. Picture a health services group that grows by acquisition: each new practice arrives with its own scheduling and billing tools, and headquarters stitches the numbers together in spreadsheets at quarter end. No single system is broken. The organization has outgrown the way they connect.',
    painItems: [
      {
        title: 'Siloed systems.',
        description:
          'Each department runs its own tool, and the same customer or patient record exists in several versions.',
      },
      {
        title: 'Legacy systems block change.',
        description:
          'The system everyone depends on is the one nobody wants to touch, so new requirements get workarounds instead of fixes.',
      },
      {
        title: 'No single platform.',
        description:
          'Processes that cross departments run on email and memory. Ownership blurs at every handoff.',
      },
      {
        title: 'Scale and compliance risks.',
        description:
          'Growth adds locations and data faster than the architecture can absorb, while HIPAA and security reviews get stricter.',
      },
    ],
    painFooter:
      'Enterprise custom software development in Nashville should fix the connections, not just the parts: one platform built around your ERP and data, ready to accommodate the next acquisition.',
    differentiators: [
      {
        title: 'A Custom Enterprise Software Development Company in Nashville',
        description:
          'The team that maps your systems is the team that builds and supports the platform. Context does not get lost between vendors.',
      },
      {
        title: 'Integration-First',
        description:
          'We treat your ERP, CRM, and data as fixed points and design around them. Replacing them is rarely the goal.',
      },
      {
        title: 'Built to Scale',
        description:
          'Access controls and audit logging are built into the design from the start. In healthcare work, HIPAA requirements are design constraints we account for.',
      },
      {
        title: 'Ownership Terms',
        description:
          'Ownership of the platform and the source code we write is defined in your contract, subject to licensed third-party components, including your ERP.',
      },
    ],
    processSteps: [
      {
        number: '01',
        title: 'Discovery & Architecture',
        description: 'Stakeholder interviews and a full inventory of your systems. Deliverable: scope and target architecture.',
      },
      {
        number: '02',
        title: 'Design & Integration Plan',
        description: 'User flows, platform design, and a defined interface for each integration. Deliverable: designs and an integration plan.',
      },
      {
        number: '03',
        title: 'Build in Sprints',
        description: 'Iterative builds, each ending with a working demo. Deliverable: tested increments every sprint.',
      },
      {
        number: '04',
        title: 'Integrate & Migrate',
        description: 'Integrations are enabled in live systems, with legacy data migrated and reconciled. Deliverable: an integrated, tested platform.',
      },
      {
        number: '05',
        title: 'Launch & Managed Development',
        description: 'Release to production with monitoring, followed by continued work based on a shared roadmap. Deliverable: a live platform with support.',
      },
    ],
    faqItems: [
      {
        question: 'What is enterprise software, and how is it different from general custom software or ERP?',
        answer:
          'Enterprise software is custom development at organizational scale: platforms, ERP, CRM, and data integration, workflow automation, and legacy modernization. Single-product builds belong to general custom software development. ERP is one product category; enterprise work often includes it but extends beyond it.',
      },
      {
        question: 'What can you build for an enterprise?',
        answer:
          'Enterprise platforms, internal and external portals, integrations across ERP, CRM, and data, automated cross-department workflows, and modern replacements for legacy applications. Most engagements combine several of these and continue after launch.',
      },
      {
        question: 'What stack do you use, and do you integrate with our ERP and CRM?',
        answer:
          'We adapt to your environment. Common choices are .NET, Java, Node.js, or Python with React or Angular, hosted on Azure, AWS, or GCP. ERP, CRM, SSO, and legacy connections run through APIs or iPaaS.',
      },
      {
        question: 'Do you guarantee a fixed timeline and cost?',
        answer:
          'No. Scope, integrations, and legacy complexity determine the timeline, and none is clear until discovery is complete. After the architecture work, we provide an estimate and deliver in phases.',
      },
      {
        question: 'Do we own the enterprise software and the code?',
        answer:
          'Ownership of the platform and the source code we write is defined in your contract, subject to third-party and ERP licenses.',
      },
      {
        question: 'Do you work with organizations in the region?',
        answer:
          'Yes. We work with companies across Middle Tennessee in healthcare, finance, logistics, and SaaS. On-site sessions can be arranged when a project calls for them.',
      },
      {
        question: 'Can you modernize legacy or take over an existing enterprise system?',
        answer:
          'Yes. We start with an architecture and code audit, then refactor or replace components in phases and migrate data with reconciliation. Taking over a system built by another vendor is a common starting point for us.',
      },
      {
        question: 'How do we start?',
        answer:
          'We start with a discovery call about your processes and systems. From there, we move into design and a sprint-based build with regular demos.',
      },
    ],
    finalTitle: 'Build Enterprise Software That Scales in Nashville',
    finalDescription:
      'Tell us which system is holding you back, or what a new platform needs to do. We will scope the work around your architecture.',
  }),
  'west-palm-beach': buildEnterpriseCityPage({
    citySlug: 'west-palm-beach',
    cityName: 'West Palm Beach',
    heroDescription:
      'Most enterprise costs do not show up on a license invoice. They show up in the hours spent moving data between systems that were never meant to connect. Syntecho is a West Palm Beach enterprise software development company that builds custom platforms around your ERP, CRM, and data, and modernizes the legacy systems that slow down change.',
    heroBullets: [
      'Enterprise platforms and apps built to grow with your organization',
      'Integration with your ERP, CRM, and the data sources you rely on',
      'One team from the first scoping session through long-term support',
    ],
    trustSummary:
      'We build enterprise software that strengthens the stack you already run instead of competing with it.',
    trustLine:
      'As a West Palm Beach enterprise software development company, we start every engagement with the systems you have, not a pitch for new ones.',
    painDescription:
      'Enterprise systems usually fail quietly. Take a wealth management firm where client data sits in the CRM, holdings in the portfolio system, and communications in a compliance archive. Advisors retype the same details in each one, and every audit request turns into a manual search. Each tool does its job. Together, they slow everyone down.',
    painItems: [
      {
        title: 'Siloed systems.',
        description:
          'Front office and back office work from different records, so reconciling them becomes a standing task.',
      },
      {
        title: 'Legacy systems block change.',
        description:
          'A core application written years ago still holds critical logic. Every update needs a specialist and a long test cycle.',
      },
      {
        title: 'No single platform.',
        description:
          'Work passes between systems through exports and emails, and no one can see where a request stands.',
      },
      {
        title: 'Scale and compliance risks.',
        description:
          'Recordkeeping and access requirements tighten as the business grows, but the architecture cannot enforce them.',
      },
    ],
    painFooter:
      'A custom enterprise platform eliminates the retyping: one system tied into your ERP and data, with the controls auditors expect built in.',
    differentiators: [
      {
        title: 'A Custom Enterprise Software Development Company in West Palm Beach',
        description:
          'One team carries your project from architecture to support, so nothing gets lost in a handoff between vendors.',
      },
      {
        title: 'Integration-First',
        description:
          'Your ERP, CRM, and data stay at the center. New software is built to fit around them.',
      },
      {
        title: 'Built to Scale',
        description:
          'Role-based access and audit logging are built into the design from the start. Industry regulations are treated as requirements from the start, not a later retrofit.',
      },
      {
        title: 'Ownership Terms',
        description:
          'Ownership of the platform and the code we write is defined in your contract, subject to third-party and ERP licenses.',
      },
    ],
    processSteps: [
      {
        number: '01',
        title: 'Discovery & Architecture',
        description: 'We map your systems and data flows with the people who use them. Deliverable: scope and target architecture.',
      },
      {
        number: '02',
        title: 'Design & Integration Plan',
        description: 'Interface design and a plan for each integration point. Deliverable: designs and an integration plan.',
      },
      {
        number: '03',
        title: 'Build in Sprints',
        description: 'Regular sprints, each ending in a demo of working software. Deliverable: tested increments.',
      },
      {
        number: '04',
        title: 'Integrate & Migrate',
        description: 'We connect the platform to ERP, CRM, and data, then migrate legacy records with validation. Deliverable: an integrated, tested platform.',
      },
      {
        number: '05',
        title: 'Launch & Managed Development',
        description: 'Production release with monitoring, followed by ongoing development. Deliverable: a live platform with support.',
      },
    ],
    faqItems: [
      {
        question: 'What is enterprise software, and how is it different from general custom software or ERP?',
        answer:
          'Enterprise software is custom development at organizational scale: platforms, ERP, CRM, and data integration, workflow automation, and legacy modernization. Single-product builds fall under general custom software development. ERP is one product category; enterprise work can include it but extends well beyond it.',
      },
      {
        question: 'What can you build for an enterprise?',
        answer:
          'Enterprise platforms, internal tools and client portals, ERP, CRM, and data integrations, automated cross-system workflows, and replacements for legacy applications. Most projects combine a few of these.',
      },
      {
        question: 'What stack do you use, and do you integrate with our ERP and CRM?',
        answer:
          'Whatever suits your environment. We regularly work in Java, .NET, Node.js, and Python with React or Angular, across AWS, Azure, and GCP. Integrations with ERP, CRM, SSO, and legacy systems run through APIs or iPaaS.',
      },
      {
        question: 'Do you guarantee a fixed timeline and cost?',
        answer:
          'No. The timeline depends on scope, integrations, and the condition of your legacy systems. We provide an estimate after discovery and architecture, then deliver in phases.',
      },
      {
        question: 'Do we own the enterprise software and the code?',
        answer:
          'Ownership of the platform and the source code we write is defined in your contract, subject to third-party and ERP licenses.',
      },
      {
        question: 'Do you work with West Palm Beach companies?',
        answer:
          'Yes. We work with organizations across South Florida in financial services, healthcare, real estate, and other industries. On-site sessions can be arranged when a project needs them.',
      },
      {
        question: 'Can you modernize legacy or take over an existing enterprise system?',
        answer:
          'Yes. We start with an architecture and code audit, then refactor or replace components in phases and migrate the data. Taking over a system built by another vendor is a common starting point.',
      },
      {
        question: 'How do we start?',
        answer:
          'We start with a discovery call about your processes and systems. From there, we move into design and a sprint-based build with regular demos.',
      },
    ],
    finalTitle: 'Build Enterprise Software That Scales in West Palm Beach',
    finalDescription:
      'Tell us about the system that is slowing you down, or the platform you have not built yet. We will scope the work around your architecture.',
  }),
}
