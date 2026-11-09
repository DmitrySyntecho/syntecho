import type {
  FintechServiceIconKey,
  FintechSoftwareDevelopmentPageConfig,
} from '@/components/fintech-software-development/fintech-software-development-page'

function serviceIcon(icon: FintechServiceIconKey) {
  return icon
}

const commonTrustStats = [
  { value: '50+ Projects Delivered', valueClassName: 'text-lg md:text-xl' },
  {
    value: 'Compliance-Aware  Security & Regulatory Requirements',
    valueClassName: 'text-base md:text-lg',
  },
  {
    value: 'Full-Stack  Payments · Banking · APIs · KYC/AML',
    valueClassName: 'text-base md:text-lg',
  },
  {
    value: 'Secure  Encryption · Access Controls · Audit Trails',
    valueClassName: 'text-base md:text-lg',
  },
]

const commonTechStack = {
  title: 'Technology We Work With',
  tabs: [
    { label: 'Frontend', items: ['React', 'Next.js', 'TypeScript'] },
    { label: 'Backend', items: ['Node.js', 'Python', 'Java', 'Go', 'REST/GraphQL'] },
    { label: 'Payments / Financial APIs', items: ['Stripe', 'Adyen', 'Plaid', 'open banking APIs'] },
    { label: 'Data / Ledgers', items: ['PostgreSQL', 'double-entry ledgers', 'reconciliation'] },
    { label: 'Compliance', items: ['KYC/AML providers', 'audit trails', 'monitoring', 'reporting'] },
    {
      label: 'Cloud / Security',
      items: [
        'AWS/Azure/GCP',
        'encryption',
        'least-privilege access',
        'access controls',
        'audit logging',
      ],
    },
  ],
}

function cityServices(citySlug: string, cityName: string) {
  return {
    title: `Financial Technology Services in ${cityName}`,
    description:
      `Beyond FinTech software development — the mobile, AI, data, security, cloud, and enterprise services that help ${cityName} businesses build connected financial ecosystems.`,
    items: [
      {
        title: 'Mobile App Development',
        description:
          'Build secure mobile banking, payment, investment, lending, and personal finance applications.',
        href: `/mobile-app-development/${citySlug}`,
        icon: serviceIcon('smartphone'),
      },
      {
        title: 'AI Software Development',
        description:
          'Add intelligent automation, fraud detection, risk analysis, and personalized financial capabilities.',
        href: `/ai-software-development/${citySlug}`,
        icon: serviceIcon('bot'),
      },
      {
        title: 'Data Analytics',
        description:
          'Transform financial, customer, transaction, and operational data into actionable business insights.',
        href: `/data-analytics/${citySlug}`,
        icon: serviceIcon('bar-chart-3'),
      },
      {
        title: 'IT Security Services',
        description:
          'Protect financial applications, transactions, infrastructure, and sensitive customer data.',
        href: `/it-security-services/${citySlug}`,
        icon: serviceIcon('shield'),
      },
      {
        title: 'Cloud Migration',
        description:
          'Move financial platforms and data to secure, scalable, and resilient cloud infrastructure.',
        href: `/cloud-migration/${citySlug}`,
        icon: serviceIcon('cloud'),
      },
      {
        title: 'Enterprise Software Development',
        description:
          'Connect financial platforms with organization-wide systems, workflows, and business operations.',
        href: `/enterprise-software-development/${citySlug}`,
        icon: serviceIcon('building-2'),
      },
    ],
  }
}

function buildFintechCityPage(config: {
  citySlug: string
  cityName: string
  heroDescription: string
  heroBullets: string[]
  trustSummary: string
  trustLine: string
  painDescription: string
  painItems: FintechSoftwareDevelopmentPageConfig['painPoints']['items']
  painFooter: string
  differentiatorsTitle: string
  differentiators: FintechSoftwareDevelopmentPageConfig['differentiators']['items']
  processLead?: string
  processSteps: FintechSoftwareDevelopmentPageConfig['process']['steps']
  techLead?: string
  faqItems: FintechSoftwareDevelopmentPageConfig['faq']['items']
  finalTitle: string
  finalDescription: string
}) {
  return {
    hero: {
      breadcrumbLabel: `Fintech Software · ${config.cityName}`,
      badge: `Fintech Software · ${config.cityName}`,
      heading: `Custom Fintech Software Development in ${config.cityName}`,
      description: config.heroDescription,
      bullets: config.heroBullets,
      ctaLabel: 'Talk to Us About Your Fintech Project',
      ctaMicrocopy: 'Fintech software',
      trustStats: commonTrustStats,
      trustSummary: config.trustSummary,
    },
    trustLine: config.trustLine,
    painPoints: {
      title: 'Where Fintech Builds Go Wrong',
      description: config.painDescription,
      items: config.painItems,
      footer: config.painFooter,
    },
    services: cityServices(config.citySlug, config.cityName),
    differentiators: {
      title: config.differentiatorsTitle,
      items: config.differentiators,
    },
    process: {
      title: 'How We Work',
      steps: config.processLead
        ? [
            {
              number: '00',
              title: config.processLead,
              description: '',
            },
            ...config.processSteps,
          ].filter((step) => step.number !== '00' || step.title)
        : config.processSteps,
    },
    techStack: config.techLead
      ? {
          title: commonTechStack.title,
          tabs: commonTechStack.tabs,
        }
      : commonTechStack,
    caseStudy: {
      title: 'Review Fintech Delivery Across Payments, Lending, and Financial Platforms',
      description:
        'See how Syntecho approaches fintech software delivery for payment systems, lending products, financial integrations, and compliance-aware platform engineering.',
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
      ctaLabel: 'Talk to Us About Your Fintech Project',
    },
  } satisfies FintechSoftwareDevelopmentPageConfig
}

export const fintechSoftwareDevelopmentCityPages: Record<
  string,
  FintechSoftwareDevelopmentPageConfig
> = {
  orlando: buildFintechCityPage({
    citySlug: 'orlando',
    cityName: 'Orlando',
    heroDescription:
      'In fintech, the app is the easy part. The ledger and the compliance evidence behind it decide whether you launch. Syntecho is an Orlando fintech software development company that builds payment and lending platforms with KYC/AML flows and audit trails designed in from the start.',
    heroBullets: [
      'Payment, wallet, and lending platforms with ledgers that reconcile',
      'KYC/AML flows and audit trails designed in from the first sprint',
      'One team from architecture through launch and support',
    ],
    trustSummary:
      'We build financial products around their money flows and compliance requirements, then integrate the payment and banking APIs they depend on.',
    trustLine:
      'As a fintech software development company in Orlando, we treat security and compliance as product requirements, not a final checklist.',
    painDescription:
      'Picture a B2B payments startup moving suppliers from paper checks to ACH and virtual cards. The demo works. But the ledger is a set of tables that do not always balance, business verification runs in a spreadsheet, and the sponsor bank\'s due-diligence questionnaire asks for audit logs that were never built. The launch is delayed while the team retrofits the parts that should have come first.',
    painItems: [
      {
        title: 'Compliance as an afterthought.',
        description:
          'KYC/AML checks and audit trails get added late, and the product stalls in partner or regulator review.',
      },
      {
        title: 'APIs not integrated.',
        description:
          'Payment and banking APIs are wired in quickly, so failed transfers and webhooks go unhandled.',
      },
      {
        title: 'Security shortcuts.',
        description:
          'Access control is loose, and sensitive financial data ends up in logs or shared tools.',
      },
      {
        title: 'Cannot scale safely.',
        description:
          'The architecture cannot absorb higher transaction volume or a new product line without a rebuild.',
      },
    ],
    painFooter:
      'The fix is to design the money flow and the compliance evidence first, then build the product on top of them.',
    differentiatorsTitle: 'Why Build Fintech With Syntecho',
    differentiators: [
      {
        title: 'A Fintech Software Development Company in Orlando',
        description:
          'Payments, ledgers, APIs, and compliance flows are designed by one team, so the pieces work together at launch.',
      },
      {
        title: 'Compliance-Aware',
        description:
          'KYC/AML steps, audit trails, and data retention are part of the first design. We work alongside your compliance team and auditors, and the sign-off stays with them.',
      },
      {
        title: 'Secure by Design',
        description:
          'Encryption and least-privilege access are built into the design from the start. PCI DSS requirements are design constraints we account for.',
      },
      {
        title: 'Ownership Terms',
        description:
          'Ownership of the platform and the code we write is defined in your contract, subject to licenses for payment providers and other third-party services.',
      },
    ],
    processSteps: [
      {
        number: '01',
        title: 'Discovery & Compliance',
        description:
          'We map your money flows and the regulatory obligations attached to them. Deliverable: scope and compliance requirements.',
      },
      {
        number: '02',
        title: 'Design & Secure Architecture',
        description:
          'Ledger design and a security architecture your auditors can review. Deliverable: designs and architecture.',
      },
      {
        number: '03',
        title: 'Build in Sprints',
        description:
          'Each sprint produces working software, demonstrated to product and compliance stakeholders. Deliverable: tested increments.',
      },
      {
        number: '04',
        title: 'Integrate & Secure',
        description:
          'We connect payment, banking, and KYC/AML providers, then test them against failure cases, not only happy paths. Deliverable: an integrated, tested platform.',
      },
      {
        number: '05',
        title: 'Launch & Support',
        description:
          'Production release with monitoring and alerting, then ongoing development. Deliverable: a live platform with support.',
      },
    ],
    faqItems: [
      {
        question: 'What makes fintech software different from general software?',
        answer:
          'Fintech software moves or records money, so it needs accurate ledgers, secure data handling, and compliance steps like KYC/AML built into the product. General software development covers products without those requirements, and online stores and checkouts belong to ecommerce software development.',
      },
      {
        question: 'What can you build for a fintech?',
        answer:
          'Payment systems and wallets, banking and lending platforms, trading and investment tools, KYC/AML workflows, financial API integrations, and the web or mobile apps customers use.',
      },
      {
        question: 'Which payment and financial APIs do you work with?',
        answer:
          'We work with processors such as Stripe and Adyen, bank data and open banking APIs such as Plaid, and established KYC/AML providers. We choose based on your product, markets, and regulatory needs.',
      },
      {
        question: 'Can you guarantee compliance with PCI DSS or KYC requirements?',
        answer:
          'No. Compliance depends on your product, your operations, and your auditors. We build KYC/AML flows, audit trails, and encryption into the product, account for PCI DSS requirements in the design, and work alongside your legal and audit teams.',
      },
      {
        question: 'Do we own the fintech software and the code?',
        answer:
          'Ownership of the platform and the code we write is defined in your contract, subject to licenses for payment processors and other third-party services.',
      },
      {
        question: 'Do you work with local fintech companies?',
        answer:
          'Yes. We work with fintech startups, credit unions, lenders, payment companies, and insurtech teams across Central Florida. On-site sessions can be arranged when a project calls for them.',
      },
      {
        question: 'Can you start with an MVP or take over an existing fintech build?',
        answer:
          'Yes. We can scope and build an MVP in sprints, or audit an existing platform and strengthen its security and compliance layers before extending it.',
      },
      {
        question: 'How do we start?',
        answer:
          'Start with a discovery call about your product, money flows, and regulatory needs. From there, we move into design and a sprint-based build with regular demos.',
      },
    ],
    finalTitle: 'Build Fintech That Ships in Orlando',
    finalDescription:
      'Tell us where you are in the process, whether you are working on an idea, an MVP, or a live platform with evolving compliance needs. We will scope the work around your product and regulatory needs.',
  }),
  tampa: buildFintechCityPage({
    citySlug: 'tampa',
    cityName: 'Tampa',
    heroDescription:
      'Much of the work behind lending and payment products happens below the interface, in reconciliation and the audit evidence partners ask for. Syntecho is a Tampa fintech software development company that builds that layer first, then the product your customers see.',
    heroBullets: [
      'Lending and payment platforms built on ledgers that balance',
      'KYC/KYB and AML workflows with audit trails from the first release',
      'One team from architecture through launch and support',
    ],
    trustSummary:
      'We build the money flows and controls behind financial products as one piece of work, then connect them to the APIs you rely on.',
    trustLine:
      "It is easier to answer a partner's due-diligence questions through the architecture than in a meeting, so that is where we address them.",
    painDescription:
      'Picture a commercial lender serving small and mid-sized businesses. Loan structures vary deal by deal, so covenants are tracked in spreadsheets, draw requests arrive by email, and borrower documents sit in a shared drive. Each quarter, the credit team rebuilds the portfolio view by hand before the board meeting. The loan system records balances. Everything around it still depends on manual effort.',
    painItems: [
      {
        title: 'Compliance as an afterthought.',
        description:
          'Business verification and AML checks happen outside the system, so there is no clean record when examiners or partners ask.',
      },
      {
        title: 'APIs not integrated.',
        description:
          'Bank data and credit sources are not connected properly, so staff key in what the software should pull.',
      },
      {
        title: 'Security shortcuts.',
        description:
          'Borrower documents and financial data move through email and shared folders instead of controlled storage.',
      },
      {
        title: 'Cannot scale safely.',
        description:
          'Each new loan product or partner means another workaround because the platform was not designed to extend.',
      },
    ],
    painFooter:
      'The fix is to design the platform around the money flows and compliance evidence first, with the customer experience built on top.',
    differentiatorsTitle: 'Why Build Fintech With Syntecho',
    differentiators: [
      {
        title: 'A Fintech Software Development Company in Tampa',
        description:
          'Ledgers, integrations, and compliance workflows are designed together by one team, so they stay consistent as the product grows.',
      },
      {
        title: 'Compliance-Aware',
        description:
          'Verification steps, audit trails, and retention rules are part of the first release. Your compliance officers and auditors decide what is sufficient, and we build to their requirements.',
      },
      {
        title: 'Secure by Design',
        description:
          'Encryption and least-privilege access are built into the architecture from day one. PCI DSS requirements are design constraints we account for.',
      },
      {
        title: 'Ownership Terms',
        description:
          'Ownership of the platform and the code we write is defined in your contract, subject to payment processor and third-party licenses.',
      },
    ],
    processSteps: [
      {
        number: '01',
        title: 'Discovery & Compliance',
        description:
          'We map your money flows and the regulatory obligations that come with them. Deliverable: scope and compliance requirements.',
      },
      {
        number: '02',
        title: 'Design & Secure Architecture',
        description:
          'A ledger model and security architecture your partners and auditors can review. Deliverable: designs and architecture.',
      },
      {
        number: '03',
        title: 'Build in Sprints',
        description:
          'Each sprint produces working software, demonstrated to product and compliance stakeholders. Deliverable: tested increments.',
      },
      {
        number: '04',
        title: 'Integrate & Secure',
        description:
          'We connect payment and verification providers and test failure cases alongside the happy path. Deliverable: an integrated, tested platform.',
      },
      {
        number: '05',
        title: 'Launch & Support',
        description:
          'We release with monitoring in place, followed by continued development based on a shared roadmap. Deliverable: a live platform with support.',
      },
    ],
    faqItems: [
      {
        question: 'What makes fintech software different from general software?',
        answer:
          'As a fintech software development company in Tampa, we build software that moves or records money, which means accurate ledgers, secure data handling, and compliance steps like KYC/AML inside the product. Products without those requirements are covered by general software development, and online stores and checkouts are covered by ecommerce software development.',
      },
      {
        question: 'What can you build for a fintech?',
        answer:
          'Payment systems and wallets, lending and banking platforms, investment tools, KYC/KYB and AML workflows, financial API integrations, and the web and mobile apps your customers use.',
      },
      {
        question: 'Which payment and financial APIs do you work with?',
        answer:
          'We work with processors such as Stripe and Adyen, bank data and open banking APIs such as Plaid, and established KYC/AML providers. We select based on your product, customers, and regulatory scope.',
      },
      {
        question: 'Can you guarantee our product will be compliant?',
        answer:
          'No. Compliance depends on your product, your operations, and your auditors or examiners. We build KYC/KYB and AML flows, audit trails, and encryption into the product, account for PCI DSS requirements in the design, and work alongside your legal and compliance teams.',
      },
      {
        question: 'Do we own the fintech software and the code?',
        answer:
          'Ownership of the platform and the code we write is defined in your contract, subject to processor and third-party licenses.',
      },
      {
        question: 'Do you work with local fintech and financial companies?',
        answer:
          'Yes. We work with fintech startups, commercial and consumer lenders, credit unions, payment companies, and insurtech teams across Tampa Bay. On-site sessions can be arranged when a project calls for them.',
      },
      {
        question: 'Can you start with an MVP or take over an existing fintech build?',
        answer:
          'Yes. We can start with discovery and an MVP, or audit an existing platform and strengthen its ledger and compliance layers before adding features.',
      },
      {
        question: 'How do we start?',
        answer:
          'We start with a discovery call about your product, money flows, and regulatory scope. From there, we move into design and a sprint-based build with regular demos.',
      },
    ],
    finalTitle: 'Build Fintech That Ships in Tampa',
    finalDescription:
      'Tell us where you are in the process, whether you have an early idea or a live platform that needs stronger controls. We will scope the work around your product and regulatory needs.',
  }),
  raleigh: buildFintechCityPage({
    citySlug: 'raleigh',
    cityName: 'Raleigh',
    heroDescription:
      'A fintech product lives or dies on the parts customers never see: the ledger underneath it and the evidence that your controls work. Syntecho is a Raleigh fintech software development company that builds payment and lending software with those components designed in from the first sprint.',
    heroBullets: [
      'Embedded payments and lending platforms built on a ledger that reconciles',
      'KYC/KYB and AML flows with audit trails your partners can review',
      'One team from architecture through launch and support',
    ],
    trustSummary:
      'We design money flows and controls together, so product reviews and compliance reviews move in step.',
    trustLine:
      'As a Raleigh fintech software development company, we treat bank-partner and auditor questions as design inputs, not late surprises.',
    painDescription:
      'Picture a vertical SaaS company adding embedded payments so its customers can take cards and ACH inside the product. The revenue case looks strong, but merchant onboarding checks happen over email, chargebacks are tracked in a spreadsheet, and payouts are reconciled by hand every morning. The payment processor is solid. The surrounding systems are not ready for real volume.',
    painItems: [
      {
        title: 'Compliance as an afterthought.',
        description:
          'Merchant and customer verification is added late, so partner reviews stall the launch.',
      },
      {
        title: 'APIs not integrated.',
        description:
          'Failed transfers and missed webhooks are not handled, so money movement failures can go unnoticed.',
      },
      {
        title: 'Security shortcuts.',
        description:
          'Payment data and credentials are stored where they should not be, and access is broader than intended.',
      },
      {
        title: 'Cannot scale safely.',
        description:
          'Reconciliation that works at launch volume falls apart as transactions grow.',
      },
    ],
    painFooter:
      'Software development for fintech in Raleigh should close that gap by building the ledger and failure handling first, then the features on top.',
    differentiatorsTitle: 'What Syntecho Brings to Fintech Builds',
    differentiators: [
      {
        title: 'A Fintech Software Development Company in Raleigh',
        description:
          'One team covers ledgers, payment integrations, and compliance workflows, so a decision in one area does not create a problem in another.',
      },
      {
        title: 'Compliance-Aware',
        description:
          'Verification steps and audit trails are part of the first design. Your compliance team and auditors decide what is sufficient, and we build to their requirements.',
      },
      {
        title: 'Secure by Design',
        description:
          'Encryption and least-privilege access are built into the design from the start. PCI DSS requirements are design constraints we account for.',
      },
      {
        title: 'Ownership Terms',
        description:
          'Ownership of the platform and the code we write is defined in your contract, subject to payment processor and third-party licenses.',
      },
    ],
    processSteps: [
      {
        number: '01',
        title: 'Discovery & Compliance',
        description:
          'We document your money flows and the regulations that apply to them. Deliverable: scope and compliance requirements.',
      },
      {
        number: '02',
        title: 'Design & Secure Architecture',
        description:
          'A ledger model and security architecture designed for partner and auditor review. Deliverable: designs and architecture.',
      },
      {
        number: '03',
        title: 'Build in Sprints',
        description:
          'Each sprint ends with a demo of working software. Deliverable: tested increments.',
      },
      {
        number: '04',
        title: 'Integrate & Secure',
        description:
          'We connect payment and verification providers, then test them against failure scenarios. Deliverable: an integrated, tested platform.',
      },
      {
        number: '05',
        title: 'Launch & Support',
        description:
          'Release with monitoring and alerts in place, then continued development. Deliverable: a live platform with support.',
      },
    ],
    faqItems: [
      {
        question: 'What makes fintech software different from general software?',
        answer:
          'It moves or records money, so it depends on reliable ledgers, secure handling of financial data, and compliance steps such as KYC/AML inside the product. Products without those requirements are covered by general software development, and online stores and checkouts are covered by ecommerce software development.',
      },
      {
        question: 'What can you build for a fintech?',
        answer:
          'Embedded payments and wallets, banking and lending platforms, investment tools, KYC/KYB and AML workflows, financial API integrations, and customer-facing web and mobile apps.',
      },
      {
        question: 'Which payment and financial APIs do you work with?',
        answer:
          'We work with processors such as Stripe and Adyen, bank data and open banking APIs such as Plaid, and established KYC/AML providers. The choice depends on your product, customers, and regulatory scope.',
      },
      {
        question: 'Can you guarantee compliance with PCI DSS or KYC requirements?',
        answer:
          'No. Compliance depends on your product, your processes, and your auditors. We build KYC/KYB and AML flows, audit trails, and encryption into the product, account for PCI DSS requirements in the design, and work alongside your legal and audit teams.',
      },
      {
        question: 'Do we own the fintech software and the code?',
        answer:
          'Ownership of the platform and the code we write is defined in your contract, subject to processor and third-party licenses.',
      },
      {
        question: 'Do you work with local fintech and financial companies?',
        answer:
          'Yes. We offer fintech custom software development in Raleigh for startups, credit unions, community banks, lenders, and SaaS companies adding payments across the Research Triangle. On-site sessions can be arranged when a project calls for them.',
      },
      {
        question: 'Can you start with an MVP or take over an existing fintech build?',
        answer:
          'Yes. We can scope and build an MVP in sprints, or review an existing platform and strengthen its ledger and compliance layers before adding features.',
      },
      {
        question: 'How do we start?',
        answer:
          'We start with a discovery call about your product, money flows, and regulatory scope. From there, we move into design and sprint-based delivery with regular demos.',
      },
    ],
    finalTitle: 'Build Fintech That Ships in Raleigh',
    finalDescription:
      'Tell us where you are in the process, whether you are at the idea stage or running a platform that needs stronger controls. We will scope the work around your product and regulatory needs.',
  }),
  nashville: buildFintechCityPage({
    citySlug: 'nashville',
    cityName: 'Nashville',
    heroDescription:
      'Financial products often fail because of the parts nobody demos, such as a ledger that does not balance or compliance questions no one can answer. Syntecho is a Nashville fintech software development company that builds those foundations first for payment and lending products, including healthcare finance.',
    heroBullets: [
      'Payment and lending platforms with reconciliation built in',
      'KYC/AML flows and audit trails designed alongside the product',
      'One team from architecture through launch and support',
    ],
    trustSummary:
      'We design money flows and controls as one system, so your product and compliance teams work from the same plan.',
    trustLine:
      'Security and compliance shortcuts do not stay hidden in fintech. They surface in a partner review or an audit, usually at the worst time.',
    painDescription:
      'Picture a company offering patient payment plans to physician groups. Patients enroll cards and bank accounts for autopay, but card data and health details share the same database, failed payments are retried by hand, and the processor\'s security questionnaire asks questions no one can answer yet. The product works for the pilot clinic. It is not ready for the clinics waiting to sign on.',
    painItems: [
      {
        title: 'Compliance as an afterthought.',
        description:
          'Identity checks and audit trails arrive late, so partner and processor reviews hold up the launch.',
      },
      {
        title: 'APIs not integrated.',
        description:
          'Returned payments and webhook failures are not handled, so payment failures can go unresolved.',
      },
      {
        title: 'Security shortcuts.',
        description:
          'Payment data and sensitive personal details sit together without clear boundaries.',
      },
      {
        title: 'Cannot scale safely.',
        description:
          'Adding a new client or product line means rework because the design was not built for growth.',
      },
    ],
    painFooter:
      'The fix is to design the ledger and compliance evidence before the screens, then build the product on that foundation.',
    differentiatorsTitle: 'Why Teams Build Fintech With Syntecho',
    differentiators: [
      {
        title: 'A Fintech Software Development Company in Nashville',
        description:
          'Ledgers, integrations, and compliance flows are designed by one team, so nothing gets lost between specialists.',
      },
      {
        title: 'Compliance-Aware',
        description:
          'Verification steps and audit trails are designed in from the start. We work with your compliance and legal teams, who have the final say.',
      },
      {
        title: 'Secure by Design',
        description:
          'Encryption and least-privilege access are built into the design from the start, and sensitive data is segmented from the first release. PCI DSS requirements are design constraints we account for.',
      },
      {
        title: 'Ownership Terms',
        description:
          'Ownership of the platform and the code we write is defined in your contract, subject to processor and third-party licenses.',
      },
    ],
    processSteps: [
      {
        number: '01',
        title: 'Discovery & Compliance',
        description:
          'We trace your money flows and the regulatory requirements that apply to them. Deliverable: scope and compliance requirements.',
      },
      {
        number: '02',
        title: 'Design & Secure Architecture',
        description:
          'We prepare a ledger design and security architecture for partner review. Deliverable: designs and architecture.',
      },
      {
        number: '03',
        title: 'Build in Sprints',
        description:
          'Each sprint ends with working software your stakeholders can test. Deliverable: tested increments.',
      },
      {
        number: '04',
        title: 'Integrate & Secure',
        description:
          'We connect payment and verification providers and test them against real failure cases. Deliverable: an integrated, tested platform.',
      },
      {
        number: '05',
        title: 'Launch & Support',
        description:
          'We release with monitoring and alerts in place, followed by continued development based on a shared roadmap. Deliverable: a live platform with support.',
      },
    ],
    faqItems: [
      {
        question: 'What makes fintech software different from general software?',
        answer:
          'Software development for fintech in Nashville deals directly with money and regulation: accurate ledgers, secure handling of financial data, and compliance steps like KYC/AML inside the product. Products without those requirements are covered by general software development, and online stores and checkouts are covered by ecommerce software development.',
      },
      {
        question: 'What can you build for a fintech?',
        answer:
          'Payment and autopay systems, lending and financing platforms, wealth and retirement tools, KYC/AML workflows, financial API integrations, and the apps your customers use.',
      },
      {
        question: 'Which payment and financial APIs do you work with?',
        answer:
          'We work with processors such as Stripe and Adyen, bank data and open banking APIs such as Plaid, and established KYC/AML providers. We select based on your product, customers, and regulatory scope.',
      },
      {
        question: 'Can you guarantee compliance with PCI DSS or KYC requirements?',
        answer:
          'No. Compliance depends on your product, your operations, and your auditors. We build KYC/AML flows, audit trails, and encryption into the product, account for PCI DSS requirements in the design, and work alongside your legal and compliance teams.',
      },
      {
        question: 'Do we own the fintech software and the code?',
        answer:
          'Ownership of the platform and the code we write is defined in your contract, subject to processor and third-party licenses.',
      },
      {
        question: 'Do you work with local fintech and financial companies?',
        answer:
          'Yes. We work with fintech startups, healthcare payment companies, lenders, banks, and wealth platforms across Middle Tennessee. On-site sessions can be arranged when a project calls for them.',
      },
      {
        question: 'Can you start with an MVP or take over an existing fintech build?',
        answer:
          'Yes. We can start with discovery and an MVP, or audit an existing platform and strengthen its ledger and compliance layers before extending it.',
      },
      {
        question: 'How do we start?',
        answer:
          'We start with a discovery call about your product, money flows, and regulatory scope. From there, we move into design and sprint-based delivery with regular demos.',
      },
    ],
    finalTitle: 'Build Fintech That Ships in Nashville',
    finalDescription:
      'Tell us where you are in the process, whether you are validating an idea or strengthening a live platform. We will scope the work around your product and its regulatory requirements.',
  }),
  'west-palm-beach': buildFintechCityPage({
    citySlug: 'west-palm-beach',
    cityName: 'West Palm Beach',
    heroDescription:
      'Money that moves across borders or between accounts leaves a trail regulators expect you to explain. Syntecho is a West Palm Beach fintech software development company that builds payment and wealth platforms with that trail designed in from the start.',
    heroBullets: [
      'Payment and wealth platforms built on ledgers that reconcile',
      'KYC/AML and sanctions screening designed into onboarding',
      'One team from architecture through launch and support',
    ],
    trustSummary:
      'We design money movement and compliance controls together, so every transaction can be explained after the fact.',
    trustLine:
      'As a West Palm Beach fintech software development company, we build for the review that comes after launch, not just the demo before it.',
    painDescription:
      'Picture a money transfer app serving families who send funds to Latin America. Each payout partner has its own API and settlement schedule, sanctions screening runs as an overnight batch, and FX margins are tracked in a spreadsheet. As volume grows, reconciliation across countries falls further behind, and the next partner audit is already on the calendar.',
    painItems: [
      {
        title: 'Compliance as an afterthought.',
        description:
          'Sanctions screening and identity checks were added after launch, so gaps show up in partner audits.',
      },
      {
        title: 'APIs not integrated.',
        description:
          'Each payout partner is wired differently, and failed or delayed transfers need manual follow-up.',
      },
      {
        title: 'Security shortcuts.',
        description:
          'Customer identity documents and account details sit in tools without proper access controls.',
      },
      {
        title: 'Cannot scale safely.',
        description:
          'Adding a new country or product means another round of custom fixes instead of configuration.',
      },
    ],
    painFooter:
      'Fintech custom software development in West Palm Beach should address these problems at their source: the ledger and the compliance trail, before the app screens.',
    differentiatorsTitle: 'Why Build Fintech With Syntecho',
    differentiators: [
      {
        title: 'A Fintech Software Development Company in West Palm Beach',
        description:
          'One team handles the ledger, the integrations, and the compliance flows, so a change in one does not break the others.',
      },
      {
        title: 'Compliance-Aware',
        description:
          'Identity checks and record retention are part of the first design. Your compliance officers and auditors decide what is sufficient, and we build to their requirements.',
      },
      {
        title: 'Secure by Design',
        description:
          'Encryption and least-privilege access are built into the design from the start. PCI DSS requirements are design constraints we account for.',
      },
      {
        title: 'Ownership Terms',
        description:
          'Ownership of the platform and the code we write is defined in your contract, subject to licenses for processors and other third-party services.',
      },
    ],
    processSteps: [
      {
        number: '01',
        title: 'Discovery & Compliance',
        description:
          'We map how money moves through your product and which rules apply where. Deliverable: scope and compliance requirements.',
      },
      {
        number: '02',
        title: 'Design & Secure Architecture',
        description:
          'A ledger model and security architecture designed for partner and auditor review. Deliverable: designs and architecture.',
      },
      {
        number: '03',
        title: 'Build in Sprints',
        description:
          'Each sprint produces working software, demonstrated to product and compliance stakeholders. Deliverable: tested increments.',
      },
      {
        number: '04',
        title: 'Integrate & Secure',
        description:
          'We connect payment and verification providers, then test them against failure scenarios. Deliverable: an integrated, tested platform.',
      },
      {
        number: '05',
        title: 'Launch & Support',
        description:
          'Release with monitoring and alerts, followed by continued development. Deliverable: a live platform with support.',
      },
    ],
    faqItems: [
      {
        question: 'What makes fintech software different from general software?',
        answer:
          'It moves or records money, so it needs accurate ledgers, secure handling of financial data, and compliance steps like KYC/AML and sanctions screening inside the product. Products without those requirements are covered by general software development, and online stores and checkouts are covered by ecommerce software development.',
      },
      {
        question: 'What can you build for a fintech?',
        answer:
          'Payment and transfer systems, wallets, banking and lending platforms, wealth and advisor tools, KYC/AML workflows, financial API integrations, and customer-facing apps.',
      },
      {
        question: 'Which payment and financial APIs do you work with?',
        answer:
          'We work with processors such as Stripe and Adyen, bank data and open banking APIs such as Plaid, and established KYC/AML and screening providers. We choose based on your product, markets, and regulatory scope.',
      },
      {
        question: 'Can you guarantee our platform will pass compliance reviews?',
        answer:
          'No. Compliance outcomes depend on your product, your operations, and your auditors. We build KYC/AML flows, audit trails, and encryption into the product, account for PCI DSS requirements in the design, and work alongside your legal and compliance teams.',
      },
      {
        question: 'Do we own the fintech software and the code?',
        answer:
          'Ownership of the platform and the code we write is defined in your contract, subject to processor and third-party licenses.',
      },
      {
        question: 'Do you work with West Palm Beach companies?',
        answer:
          'Yes. We work with fintech startups, wealth and investment firms, lenders, payment companies, and banks across South Florida. On-site sessions can be arranged when a project calls for them.',
      },
      {
        question: 'Can you start with an MVP or take over an existing fintech build?',
        answer:
          'Yes. We can start with discovery and an MVP, or audit an existing platform and strengthen its ledger and compliance layers before extending it.',
      },
      {
        question: 'How do we start?',
        answer:
          'We start with a discovery call about your product, money flows, and regulatory scope. From there, we move into design and a sprint-based build with regular demos.',
      },
    ],
    finalTitle: 'Build Fintech That Ships in West Palm Beach',
    finalDescription:
      'Tell us where you are in the process, whether you have an early concept or a live platform that needs stronger controls. We will scope the work around your product and regulatory needs.',
  }),
}
