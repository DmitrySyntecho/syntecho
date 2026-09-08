import {
  BarChart3,
  Bot,
  Building2,
  Building,
  Shield,
  Users,
} from 'lucide-react'
import type { InsuranceSoftwareDevelopmentPageConfig } from '@/components/insurance-software-development/insurance-software-development-page'

const trustStats = [
  { value: '50+ - Insurance Systems Built', valueClassName: 'text-xl md:text-2xl' },
  { value: 'Custom - Fits Your Lines', valueClassName: 'text-base md:text-lg' },
  { value: 'Integrations - PAS / Claims / Billing / CRM', valueClassName: 'text-base md:text-lg' },
  { value: 'Compliance-Aware - State / NAIC', valueClassName: 'text-base md:text-lg' },
]

const basePainPoints = [
  {
    title: 'The platform does not fit your products.',
    description:
      'Lines of business, endorsements, rating logic, or approval workflows may not align with the core, turning each product change into a lengthy customization effort.',
  },
  {
    title: 'Claims and underwriting rely on manual work.',
    description:
      'FNOL, triage, underwriting review, approvals, documents, and settlement may depend on re-keyed data and disconnected tools, increasing cycle time and operational effort.',
  },
  {
    title: 'Systems maintain conflicting policy records.',
    description:
      'Policy administration, claims, billing, CRM, payments, and documents may each hold different versions of customer, policy, or transaction data, leaving reconciliation to manual processes.',
  },
  {
    title: 'Regulatory and audit requirements are added too late.',
    description:
      'State DOI expectations, NAIC model regulations, audit trails, data retention, reporting, and controlled access can become difficult and costly to retrofit after the platform is already in use.',
  },
]

const baseTechStack = {
  title: 'Technologies and Platforms We Use',
  tabs: [
    { label: 'Backend', items: ['Node.js', 'Java', '.NET', 'Python'] },
    { label: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'portals'] },
    { label: 'Data', items: ['PostgreSQL', 'insurance data modeling', 'reporting'] },
    {
      label: 'Insurance Standards',
      items: ['ACORD', 'rating engines', 'policy administration and claims APIs'],
    },
    {
      label: 'Integrations',
      items: [
        'policy administration',
        'claims',
        'billing',
        'CRM',
        'payments',
        'documents',
        'reporting',
      ],
    },
    {
      label: 'Cloud / Security',
      items: ['AWS', 'Azure', 'GCP', 'encryption', 'role-based access', 'SOC 2-aware architecture'],
    },
  ],
}

const chicagoTechStack = {
  title: 'Technologies and Platforms We Use',
  tabs: [
    { label: 'Backend', items: ['Node.js', 'Java', '.NET', 'Python'] },
    { label: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'portals'] },
    { label: 'Data', items: ['PostgreSQL', 'insurance data modeling', 'reporting'] },
    {
      label: 'Insurance Standards',
      items: ['ACORD', 'rating engines', 'policy administration and claims APIs'],
    },
    {
      label: 'Integrations',
      items: [
        'policy administration',
        'claims',
        'billing',
        'CRM',
        'payments',
        'documents',
        'AMS platforms',
        'reporting',
      ],
    },
    {
      label: 'Cloud / Security',
      items: [
        'AWS',
        'Azure',
        'GCP',
        'encryption',
        'role-based access',
        'architecture informed by SOC 2 and state insurance requirements',
      ],
    },
  ],
}

const clevelandTechStack = {
  title: 'Technologies and Platforms We Use',
  tabs: [
    { label: 'Backend', items: ['Node.js', 'Java', '.NET', 'Python'] },
    { label: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'portals'] },
    { label: 'Data', items: ['PostgreSQL', 'insurance data modeling', 'reporting'] },
    {
      label: 'Insurance Standards',
      items: ['ACORD', 'rating engines', 'policy administration and claims APIs'],
    },
    {
      label: 'Integrations',
      items: [
        'policy administration',
        'claims',
        'billing',
        'CRM',
        'payments',
        'documents',
        'member and producer systems',
        'reporting',
      ],
    },
    {
      label: 'Cloud / Security',
      items: [
        'AWS',
        'Azure',
        'GCP',
        'encryption',
        'role-based access',
        'architecture informed by SOC 2, state insurance, and applicable HIPAA requirements',
      ],
    },
  ],
}

const houstonTechStack = {
  title: 'Technologies and Platforms We Use',
  tabs: [
    { label: 'Backend', items: ['Node.js', 'Java', '.NET', 'Python'] },
    { label: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'portals'] },
    { label: 'Data', items: ['PostgreSQL', 'insurance data modeling', 'reporting'] },
    {
      label: 'Insurance Standards',
      items: ['ACORD', 'rating engines', 'policy administration and claims APIs'],
    },
    {
      label: 'Integrations',
      items: [
        'policy administration',
        'claims',
        'billing',
        'CRM',
        'payments',
        'documents',
        'TPA platforms',
        'reporting',
      ],
    },
    {
      label: 'Cloud / Security',
      items: [
        'AWS',
        'Azure',
        'GCP',
        'encryption',
        'role-based access',
        'architecture informed by SOC 2 and state insurance requirements',
      ],
    },
  ],
}

const newYorkTechStack = {
  title: 'Technologies and Platforms We Use',
  tabs: [
    { label: 'Backend', items: ['Node.js', 'Java', '.NET', 'Python'] },
    { label: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'portals'] },
    { label: 'Data', items: ['PostgreSQL', 'insurance data modeling', 'reporting'] },
    {
      label: 'Insurance Standards',
      items: ['ACORD', 'rating engines', 'policy administration and claims APIs'],
    },
    {
      label: 'Integrations',
      items: [
        'policy administration',
        'claims',
        'billing',
        'CRM',
        'payments',
        'documents',
        'bordereaux',
        'cession reporting',
      ],
    },
    {
      label: 'Cloud / Security',
      items: [
        'AWS',
        'Azure',
        'GCP',
        'encryption',
        'role-based access',
        'architecture informed by SOC 2 and NYDFS requirements',
      ],
    },
  ],
}

function mainServices() {
  return [
    {
      title: 'ERP for Insurance',
      description: 'Unify policy, finance, claims, and operations on one connected system.',
      href: '/erp/insurance-software',
      icon: Building2,
    },
    {
      title: 'Data Analytics',
      description: 'Risk scoring, claims trends, portfolio performance, and operational reporting.',
      href: '/data-analytics',
      icon: BarChart3,
    },
    {
      title: 'AI Software Development',
      description: 'Automated underwriting, fraud detection, claims triage, and intelligent automation.',
      href: '/ai-software-development',
      icon: Bot,
    },
    {
      title: 'Custom CRM Development',
      description: 'Policyholder, lead, broker, and customer relationship management workflows.',
      href: '/custom-crm-development',
      icon: Users,
    },
    {
      title: 'Enterprise Software Development',
      description: 'Large-scale policy, claims, billing, and integration systems for insurance operations.',
      href: '/enterprise-software-development',
      icon: Building,
    },
    {
      title: 'IT Security Services',
      description: 'Protect policyholder data, financial records, access controls, and compliance-sensitive systems.',
      href: '/it-security-services',
      icon: Shield,
    },
  ]
}

function cityServices(citySlug: string) {
  return [
    {
      title: 'ERP for Insurance',
      description: 'Unify policy, finance, claims, and operations on one connected system.',
      href: '/erp/insurance-software',
      icon: Building2,
    },
    {
      title: 'Data Analytics',
      description: 'Risk scoring, claims trends, portfolio performance, and operational reporting.',
      href: `/data-analytics/${citySlug}`,
      icon: BarChart3,
    },
    {
      title: 'AI Software Development',
      description: 'Automated underwriting, fraud detection, claims triage, and intelligent automation.',
      href: `/ai-software-development/${citySlug}`,
      icon: Bot,
    },
    {
      title: 'Custom CRM Development',
      description: 'Policyholder, lead, broker, and customer relationship management workflows.',
      href: '/custom-crm-development',
      icon: Users,
    },
    {
      title: 'Enterprise Software Development',
      description: 'Large-scale policy, claims, billing, and integration systems for insurance operations.',
      href: `/enterprise-software-development/${citySlug}`,
      icon: Building,
    },
    {
      title: 'IT Security Services',
      description: 'Protect policyholder data, financial records, access controls, and compliance-sensitive systems.',
      href: `/it-security-services/${citySlug}`,
      icon: Shield,
    },
  ]
}

const mainDifferentiators = [
  {
    title: 'Insurance-Domain Engineers',
    description:
      'Engineers who understand policy lifecycles, claims, underwriting, rating logic, ACORD data, billing, renewals, and the systems that support them.',
  },
  {
    title: 'Compliance Requirements in the Architecture',
    description:
      'Applicable state DOI expectations, NAIC model regulations, audit trails, retention rules, reporting needs, and controlled access are incorporated into the design and delivery process.',
  },
  {
    title: 'Integrated Core Workflows',
    description:
      'Policy administration, claims, billing, CRM, payments, documents, and reporting systems are connected through defined interfaces and validated data flows.',
  },
  {
    title: 'Built for Your Lines and Ownership Model',
    description:
      "Products, endorsements, rules, workflows, portals, and operating responsibilities are structured around the insurer's actual business rather than a generic template.",
  },
]

const mainProcess = [
  {
    number: '01',
    title: 'Discovery & Insurance Scope',
    description:
      'We map lines of business, products, users, workflows, rating logic, integrations, data, migration needs, regulatory requirements, and performance targets. Deliverable: a scope document with insurance software requirements.',
  },
  {
    number: '02',
    title: 'Architecture & Data Model',
    description:
      'We design the application architecture, policy and claims data models, rating approach, integration plan, access model, and deployment strategy. Deliverable: technical architecture and data model.',
  },
  {
    number: '03',
    title: 'Build in Sprints',
    description:
      'We build modules in short review cycles with underwriting, claims, operations, product, technology, and compliance stakeholders involved throughout development. Deliverable: working modules at the end of each sprint.',
  },
  {
    number: '04',
    title: 'Integrate, Migrate & Test',
    description:
      'Policy administration, claims, billing, CRM, payment, document, and reporting integrations are implemented alongside data migration and validation. Testing uses approved representative policy and claims data. Deliverable: a connected, tested system.',
  },
  {
    number: '05',
    title: 'Launch & Support',
    description:
      'We complete reconciliation, cutover, validation, launch, monitoring, and ongoing support. Deliverable: a live system with monitoring and an agreed SLA.',
  },
]

export const insuranceMainFaqs = [
  {
    question:
      "What's the difference between custom insurance software, platform cores such as Guidewire or Duck Creek, and general software development?",
    answer:
      "Custom insurance software is built around an organization's lines of business, products, rating logic, workflows, integrations, and regulatory requirements. Platform cores such as Guidewire or Duck Creek can be appropriate when their operating model fits the insurer's needs, and we can integrate with them when that is the right approach. General software development covers a broader range of products, while insurance software requires domain knowledge in policy lifecycles, claims, underwriting, rating, ACORD data, state filings, and audit requirements.",
  },
  {
    question: 'When does custom insurance software make sense?',
    answer:
      "It makes sense when the platform is shaping the insurer's products instead of supporting them. Typical triggers include lines or endorsements the core cannot model, rating changes that take too long to release, integrations that repeatedly fail, or a legacy core that is due for replacement. When an off-the-shelf platform still fits, we'll say so, because a custom build should solve a real operational problem rather than replace a working system.",
  },
  {
    question: 'What exactly do you build?',
    answer:
      'We build policy administration systems, claims-management platforms, underwriting and rating engines, billing and payment applications, and agent and broker portals. Engagements can cover a complete core platform or specific modules within an existing insurance technology stack.',
  },
  {
    question: 'What can you integrate with, and which standards do you support?',
    answer:
      'We integrate policy administration, claims, billing, CRM, payment, document, and reporting systems. We also work with ACORD data, rating-engine APIs, carrier interfaces, and other insurance-specific integrations. Integration scope, data ownership, field mapping, and validation requirements are defined during discovery.',
  },
  {
    question: 'How do you handle insurance compliance requirements?',
    answer:
      'We design around applicable state Department of Insurance expectations and NAIC model regulations, including audit trails, data retention, reporting, and controlled access. Insurance requirements vary by state and line of business, so they are treated as engineering constraints rather than certifications or blanket guarantees. Final compliance depends on the complete operational environment, policies, controls, and regulatory review.',
  },
  {
    question: 'Can you modernize a legacy insurance core?',
    answer:
      'Yes. We migrate or rebuild legacy policy administration and core systems while preserving policies, claims history, renewals, and required integrations through the transition. The migration approach, data validation, cutover plan, fallback procedures, and reconciliation requirements are defined during discovery.',
  },
  {
    question: 'How do you handle data security?',
    answer:
      'We use encryption in transit and at rest, role-based access, logging, and controlled handling of personally identifiable information and health data where the relevant lines require it. Architectures can be designed with SOC 2 expectations in mind. Security and formal assurance depend on the full implementation and operating environment, so these requirements are treated as engineering controls rather than promises.',
  },
  {
    question: 'How do we start?',
    answer:
      'Start with a free scoping consultation. We map your lines of business, products, workflows, integrations, data, migration needs, and regulatory requirements, translate them into insurance software requirements, and provide an estimate. For organizations evaluating insurance software development services, the consultation helps determine whether a custom build is the right fit.',
  },
]

export const insuranceMainPageConfig: InsuranceSoftwareDevelopmentPageConfig = {
  hero: {
    breadcrumbLabel: 'Insurance Software Development',
    badge: 'Insurance Software Development',
    heading: 'Insurance Software Development Company in United States',
    description:
      'Syntecho is an insurance software development company that builds custom policy administration, claims, underwriting, rating, billing, and portal systems for carriers, MGAs, brokers, TPAs, and insurtech teams. Our custom insurance software development work is structured around each organization\'s lines of business, products, workflows, integrations, regulatory requirements, and long-term ownership needs.',
    bullets: [
      'Policy administration, claims, underwriting, rating, billing, and portal systems',
      'Integrated with policy, claims, billing, CRM, payment, document, and reporting platforms',
      "Designed around applicable state requirements and the insurer's operating model",
    ],
    ctaLabel: 'Talk to Us About Your Build',
    ctaMicrocopy: 'Insurance-domain engineers - Compliance-aware - Free scoping consultation',
    trustStats,
  },
  trustLine:
    'Insurance software only works if it fits your products and stays compliant, so we build for your lines and your regulators first.',
  painPoints: {
    title: 'When Legacy Cores and Standard Platforms Stop Fitting',
    description:
      "Standard insurance platforms can support common policy, claims, billing, and reporting workflows. Problems emerge when products, endorsements, rating logic, integrations, state requirements, or migration needs no longer match the platform's assumptions. Teams then compensate with manual steps, duplicate data entry, and expensive customizations.",
    items: basePainPoints,
    footer:
      "Custom insurance software addresses these gaps with a system built around the insurer's products and workflows, connected to authoritative data sources, designed around applicable regulatory requirements, and structured for long-term ownership.",
  },
  services: {
    title: 'Our Insurance Technology Services',
    description:
      'Beyond insurance software - the ERP, data, AI, CRM, and security services that help carriers, brokers, and insurtech teams modernize operations.',
    items: mainServices(),
  },
  differentiators: {
    title: 'Why Insurance Organizations Choose Syntecho',
    items: mainDifferentiators,
  },
  process: {
    title: 'How We Work',
    steps: mainProcess,
  },
  techStack: baseTechStack,
  caseStudy: {
    title: 'Review Insurance Platforms, Claims Systems, and Operations Delivery Work',
    description:
      'See how Syntecho supports insurance teams with custom platforms for policy administration, claims, underwriting, billing, and compliance-aware operations.',
    href: '/work',
    ctaLabel: 'View Case Studies',
  },
  faq: {
    title: 'Questions About Insurance Software Development',
    items: insuranceMainFaqs,
  },
  finalCta: {
    title: 'Build Insurance Software That Fits Your Lines.',
    description:
      "Tell us where legacy or off-the-shelf software falls short. We'll scope your products, workflows, integrations, data, migration needs, and regulatory requirements, then build an insurance platform designed for reliable operations and long-term ownership.",
    ctaLabel: 'Talk to Us About Your Build',
  },
}

function buildCityPage(config: {
  citySlug: string
  cityName: string
  heading: string
  description: string
  bullets: string[]
  painTitle: string
  painDescription: string
  painItems: InsuranceSoftwareDevelopmentPageConfig['painPoints']['items']
  painFooter: string
  servicesTitle: string
  servicesDescription: string
  differentiators: InsuranceSoftwareDevelopmentPageConfig['differentiators']['items']
  process: InsuranceSoftwareDevelopmentPageConfig['process']['steps']
  techStack: InsuranceSoftwareDevelopmentPageConfig['techStack']
  faq: InsuranceSoftwareDevelopmentPageConfig['faq']['items']
  finalTitle: string
  finalDescription: string
}) {
  return {
    hero: {
      breadcrumbLabel: `Insurance Software Development ${config.cityName}`,
      badge: `Insurance Software Development - ${config.cityName}`,
      heading: config.heading,
      description: config.description,
      bullets: config.bullets,
      ctaLabel: 'Talk to Us About Your Build',
      ctaMicrocopy: 'Insurance-domain engineers - Compliance-aware - Free scoping consultation',
      trustStats,
    },
    trustLine:
      'Insurance software only works if it fits your products and stays compliant, so we build for your lines and your regulators first.',
    painPoints: {
      title: config.painTitle,
      description: config.painDescription,
      items: config.painItems,
      footer: config.painFooter,
    },
    services: {
      title: config.servicesTitle,
      description: config.servicesDescription,
      items: cityServices(config.citySlug),
    },
    differentiators: {
      title: `Why ${config.cityName} Insurance Teams Choose Syntecho`,
      items: config.differentiators,
    },
    process: {
      title: 'How We Work',
      steps: config.process,
    },
    techStack: config.techStack,
    caseStudy: {
      title: `Review Insurance Platforms and Delivery Work for ${config.cityName} Teams`,
      description:
        `See how Syntecho supports ${config.cityName} insurance organizations with custom systems for policy administration, claims, underwriting, billing, and compliance-aware operations.`,
      href: '/work',
      ctaLabel: 'View Case Studies',
    },
    faq: {
      title: `Questions About Insurance Software Development in ${config.cityName}`,
      items: config.faq,
    },
    finalCta: {
      title: config.finalTitle,
      description: config.finalDescription,
      ctaLabel: 'Talk to Us About Your Build',
    },
  } satisfies InsuranceSoftwareDevelopmentPageConfig
}

export const insuranceCityPages = {
  chicago: buildCityPage({
    citySlug: 'chicago',
    cityName: 'Chicago',
    heading: 'Insurance Software Development Company in Chicago',
    description:
      "Syntecho provides insurance software development in Chicago for commercial carriers, mutual insurers, MGAs, brokerages, TPAs, and insurtech teams. Our custom insurance software development in Chicago is structured around each organization's lines of business, commercial products, class codes, multi-state workflows, AMS and core integrations, regulatory obligations, and long-term ownership needs.",
    bullets: [
      'Policy administration, claims, underwriting, rating, billing, and portal systems',
      'Integrated with policy, claims, billing, CRM, payment, document, AMS, and reporting platforms',
      "Designed around applicable Illinois and multi-state requirements and the insurer's operating model",
    ],
    painTitle: 'When Legacy Cores and Standard Platforms Stop Fitting Chicago Insurance Operations',
    painDescription:
      "Standard insurance platforms can support common policy, claims, billing, and reporting workflows. Problems emerge when commercial products, class codes, multi-state programs, brokerage workflows, AMS integrations, or regulatory requirements no longer match the platform's assumptions. Teams then compensate with manual steps, duplicate data entry, and expensive customizations.",
    painItems: [
      {
        title: 'The platform does not fit commercial products or multi-state programs.',
        description:
          'Lines of business, class codes, rating logic, state-specific rules, or approval workflows may not align with the core, turning each product or program change into a lengthy customization effort.',
      },
      {
        title: 'Claims and underwriting rely on manual work.',
        description:
          'FNOL, triage, underwriting review, adjuster handoffs, approvals, documents, and settlement may depend on re-keyed data, email chains, and disconnected tools, increasing cycle time and operational effort.',
      },
      {
        title: 'Core, AMS, and downstream records do not reconcile cleanly.',
        description:
          'Policy administration, claims, billing, CRM, agency management, and partner systems may each hold different versions of customer, producer, policy, premium, or transaction data, leaving reconciliation to manual processes.',
      },
      {
        title: 'Illinois and multi-state requirements are added too late.',
        description:
          'Applicable Illinois DOI requirements, obligations in every state where the organization writes business, NAIC model regulations, audit trails, data retention, reporting, and controlled access can become difficult and costly to retrofit after the platform is already in use.',
      },
    ],
    painFooter:
      "Custom insurance software addresses these gaps with a system built around the organization's commercial lines and distribution workflows, connected to authoritative data sources, designed around applicable state requirements, and structured for long-term ownership.",
    servicesTitle: 'Our Insurance Technology Services in Chicago',
    servicesDescription:
      'Beyond insurance software - the ERP, data, AI, CRM, and security services that help Chicago carriers, brokers, and insurtech teams modernize operations.',
    differentiators: [
      {
        title: 'Insurance-Domain Engineers',
        description:
          'Engineers who understand policy lifecycles, claims, underwriting, rating logic, ACORD data, commercial P&C products, agency workflows, billing, renewals, and the systems that support them.',
      },
      {
        title: 'Illinois and Multi-State Requirements in the Architecture',
        description:
          'Applicable Illinois DOI requirements, obligations in every state where the organization writes business, NAIC model regulations, audit trails, retention rules, reporting needs, and controlled access are incorporated into the design and delivery process.',
      },
      {
        title: 'Integrated Core and Distribution Workflows',
        description:
          'Policy administration, claims, billing, CRM, payments, documents, AMS platforms, producer workflows, and reporting systems are connected through defined interfaces and validated data flows.',
      },
      {
        title: 'Built for Your Lines and Ownership Model',
        description:
          "Commercial products, class codes, multi-state rules, workflows, portals, and operating responsibilities are structured around the insurer's actual business rather than a generic template.",
      },
    ],
    process: [
      {
        number: '01',
        title: 'Discovery & Insurance Scope',
        description:
          'We map lines of business, commercial products, class codes, multi-state workflows, users, rating logic, integrations, data, migration needs, regulatory requirements, and performance targets. Deliverable: a scope document with insurance software requirements.',
      },
      {
        number: '02',
        title: 'Architecture & Data Model',
        description:
          'We design the application architecture, policy and claims data models, rating approach, integration plan, access model, reporting structure, and deployment strategy. Deliverable: technical architecture and data model.',
      },
      {
        number: '03',
        title: 'Build in Sprints',
        description:
          'We build modules in short review cycles with underwriting, claims, operations, producer and brokerage teams, product, technology, and compliance stakeholders involved throughout development. Deliverable: working modules at the end of each sprint.',
      },
      {
        number: '04',
        title: 'Integrate, Migrate & Test',
        description:
          'Policy administration, claims, billing, CRM, payment, agency management, document, and reporting integrations are implemented alongside data migration and validation. Testing uses approved representative policy and claims data. Deliverable: a connected, tested system.',
      },
      {
        number: '05',
        title: 'Launch & Support',
        description:
          'We complete reconciliation, cutover, validation, launch, monitoring, and ongoing support. Deliverable: a live system with monitoring and an agreed SLA.',
      },
    ],
    techStack: chicagoTechStack,
    faq: [
      {
        question:
          "What's the difference between custom insurance software, platform cores such as Guidewire or Duck Creek, and general software development?",
        answer:
          "Custom insurance software is built around an organization's lines of business, products, rating logic, workflows, integrations, and regulatory requirements. Platform cores such as Guidewire or Duck Creek can be appropriate when their operating model fits the insurer's needs, and we can integrate with them when that is the right approach. General software development covers a broader range of products, while insurance software requires domain knowledge in policy lifecycles, claims, underwriting, rating, ACORD data, state filings, and audit requirements.",
      },
      {
        question: 'When does custom insurance software make sense?',
        answer:
          "It makes sense when the platform is shaping the insurer's products instead of supporting them. Typical triggers include commercial products, class codes, or multi-state programs the core cannot model, rating changes that take too long to release, integrations that repeatedly fail, or a legacy mutual or carrier core that is due for replacement. When an off-the-shelf platform still fits, we'll say so, because a custom build should solve a real operational problem rather than replace a working system.",
      },
      {
        question: 'What exactly do you build?',
        answer:
          'We build policy administration systems, claims management platforms, underwriting and rating engines, billing and payment applications, and agent, broker, and producer portals. Engagements can cover a complete core platform or specific modules within an existing insurance technology stack.',
      },
      {
        question: 'What can you integrate with, and which standards do you support?',
        answer:
          'We integrate policy administration, claims, billing, CRM, payment, agency management, document, and reporting systems. We also work with ACORD data, rating-engine APIs, carrier interfaces, and AMS integrations used by brokerages and producer teams. Integration scope, data ownership, field mapping, and validation requirements are defined during discovery.',
      },
      {
        question: 'How do you handle Chicago and multi-state insurance compliance requirements?',
        answer:
          'We design around applicable Illinois Department of Insurance requirements, obligations in every state where the organization writes business, and NAIC model regulations, including audit trails, data retention, reporting, and controlled access. Requirements vary by entity, line of business, and operating model, so they are treated as engineering constraints rather than certifications or blanket guarantees. Final compliance depends on the complete operational environment, policies, controls, and regulatory review.',
      },
      {
        question: 'Can you modernize a legacy insurance core?',
        answer:
          'Yes. We migrate or rebuild legacy policy administration and core systems while preserving policies, claims history, renewals, producer and agency records, and required integrations through the transition. The migration approach, data validation, cutover plan, fallback procedures, and reconciliation requirements are defined during discovery.',
      },
      {
        question: 'How do you handle data security?',
        answer:
          'We use encryption in transit and at rest, role-based access, logging, and controlled handling of personally identifiable information and health data where the relevant lines require it. Architectures can be designed with SOC 2 expectations, state insurance requirements, and auditability in mind. Security and formal assurance depend on the full implementation and operating environment, so these requirements are treated as engineering controls rather than promises.',
      },
      {
        question: 'How do we start?',
        answer:
          'Start with a free scoping consultation. We map your lines of business, products, workflows, integrations, data, migration needs, and regulatory requirements, translate them into insurance software requirements, and provide an estimate. For organizations evaluating an insurance software development company in Chicago, the consultation helps determine whether a custom build is the right fit.',
      },
    ],
    finalTitle: 'Build Insurance Software That Fits Your Chicago Operations.',
    finalDescription:
      "Tell us where legacy or off-the-shelf software falls short. We'll scope your commercial products, multi-state workflows, integrations, data, migration needs, and regulatory requirements, then build an insurance platform designed for reliable operations and long-term ownership.",
  }),
  cleveland: buildCityPage({
    citySlug: 'cleveland',
    cityName: 'Cleveland',
    heading: 'Insurance Software Development Company in Cleveland',
    description:
      "Syntecho provides insurance software development in Cleveland for carriers, mutual insurers, health insurers, MGAs, brokers, TPAs, and insurtech teams. Our custom insurance software development in Cleveland is structured around each organization's lines of business, products, workflows, integrations, regulatory obligations, data, migration needs, and long-term ownership model.",
    bullets: [
      'Policy administration, claims, underwriting, rating, billing, and portal systems',
      'Integrated with policy, claims, billing, CRM, payment, document, and reporting platforms',
      "Designed around applicable Ohio and multi-state requirements and the insurer's operating model",
    ],
    painTitle: 'When Legacy Cores and Standard Platforms Stop Fitting Cleveland Insurance Operations',
    painDescription:
      "Standard insurance platforms can support common policy, claims, billing, and reporting workflows. Problems emerge when products, rating logic, health-plan requirements, producer workflows, integrations, or regulatory obligations no longer match the platform's assumptions. Teams then compensate with manual steps, duplicate data entry, and expensive customizations.",
    painItems: [
      {
        title: 'The platform does not fit your products.',
        description:
          'Lines of business, endorsements, benefit or coverage structures, rating logic, or approval workflows may not align with the core, turning each product change into a lengthy customization effort.',
      },
      {
        title: 'Claims and underwriting rely on manual work.',
        description:
          'FNOL, triage, underwriting review, approvals, documents, adjudication, and settlement may depend on re-keyed data and disconnected tools, increasing cycle time and operational effort.',
      },
      {
        title: 'Core and downstream records do not reconcile cleanly.',
        description:
          'Policy administration, claims, billing, CRM, payments, documents, and partner systems may each hold different versions of customer, member, policy, premium, or transaction data, leaving reconciliation to manual processes.',
      },
      {
        title: 'Ohio and multi-state requirements are added too late.',
        description:
          'Applicable Ohio Department of Insurance requirements, obligations in every state where the organization writes business, NAIC model regulations, audit trails, retention rules, reporting, and controlled access can become difficult and costly to retrofit after the platform is already in use.',
      },
    ],
    painFooter:
      "Custom insurance software addresses these gaps with a system built around the organization's products and workflows, connected to authoritative data sources, designed around applicable regulatory requirements, and structured for long-term ownership.",
    servicesTitle: 'Our Insurance Technology Services in Cleveland',
    servicesDescription:
      'Beyond insurance software - the ERP, data, AI, CRM, and security services that help Cleveland carriers, brokers, and insurtech teams modernize operations.',
    differentiators: [
      {
        title: 'Insurance-Domain Engineers',
        description:
          'Engineers who understand policy lifecycles, claims, underwriting, rating logic, ACORD data, billing, renewals, health-plan data where applicable, and the systems that support them.',
      },
      {
        title: 'Ohio and Multi-State Requirements in the Architecture',
        description:
          'Applicable Ohio DOI requirements, obligations in every state where the organization writes business, NAIC model regulations, audit trails, retention rules, reporting needs, and controlled access are incorporated into the design and delivery process.',
      },
      {
        title: 'Integrated Core Workflows',
        description:
          'Policy administration, claims, billing, CRM, payments, documents, member or producer systems, and reporting platforms are connected through defined interfaces and validated data flows.',
      },
      {
        title: 'Built for Your Lines and Ownership Model',
        description:
          "Products, endorsements, eligibility or coverage rules, workflows, portals, and operating responsibilities are structured around the insurer's actual business rather than a generic template.",
      },
    ],
    process: [
      {
        number: '01',
        title: 'Discovery & Insurance Scope',
        description:
          'We map lines of business, products, users, workflows, rating logic, integrations, data, migration needs, regulatory requirements, and performance targets. Deliverable: a scope document with insurance software requirements.',
      },
      {
        number: '02',
        title: 'Architecture & Data Model',
        description:
          'We design the application architecture, policy, member, and claims data models, rating approach, integration plan, access model, reporting structure, and deployment strategy. Deliverable: technical architecture and data model.',
      },
      {
        number: '03',
        title: 'Build in Sprints',
        description:
          'We build modules in short review cycles with underwriting, claims, operations, product, technology, and compliance stakeholders involved throughout development. Deliverable: working modules at the end of each sprint.',
      },
      {
        number: '04',
        title: 'Integrate, Migrate & Test',
        description:
          'Policy administration, claims, billing, CRM, payment, document, member or producer, and reporting integrations are implemented alongside data migration and validation. Testing uses approved representative policy and claims data. Deliverable: a connected, tested system.',
      },
      {
        number: '05',
        title: 'Launch & Support',
        description:
          'We complete reconciliation, cutover, validation, launch, monitoring, and ongoing support. Deliverable: a live system with monitoring and an agreed SLA.',
      },
    ],
    techStack: clevelandTechStack,
    faq: [
      {
        question:
          "What's the difference between custom insurance software, platform cores such as Guidewire or Duck Creek, and general software development?",
        answer:
          "Custom insurance software is built around an organization's lines of business, products, rating logic, workflows, integrations, and regulatory requirements. Platform cores such as Guidewire or Duck Creek can be appropriate when their operating model fits the insurer's needs, and we can integrate with them when that is the right approach. General software development covers a broader range of products, while insurance software requires domain knowledge in policy lifecycles, claims, underwriting, rating, ACORD data, state filings, and audit requirements.",
      },
      {
        question: 'When does custom insurance software make sense?',
        answer:
          "It makes sense when the platform is shaping the insurer's products instead of supporting them. Typical triggers include products, endorsements, or health-plan structures the core cannot model, rating changes that take too long to release, integrations that repeatedly fail, or a legacy core that is due for replacement. When an off-the-shelf platform still fits, we'll say so, because a custom build should solve a real operational problem rather than replace a working system.",
      },
      {
        question: 'What exactly do you build?',
        answer:
          'We build policy administration systems, claims management platforms, underwriting and rating engines, billing and payment applications, and agent, broker, and member portals. Engagements can cover a complete core platform or specific modules within an existing insurance technology stack.',
      },
      {
        question: 'What can you integrate with, and which standards do you support?',
        answer:
          'We integrate policy administration, claims, billing, CRM, payment, document, member, producer, and reporting systems. We also work with ACORD data, rating engine APIs, carrier interfaces, and other insurance-specific integrations. Integration scope, data ownership, field mapping, and validation requirements are defined during discovery.',
      },
      {
        question: 'How do you handle Cleveland and Ohio insurance compliance requirements?',
        answer:
          'We design around applicable Ohio Department of Insurance requirements, obligations in every state where the organization writes business, and NAIC model regulations, including audit trails, data retention, reporting, and controlled access. Requirements vary by entity, line of business, and operating model, so they are treated as engineering constraints rather than certifications or blanket guarantees. Final compliance depends on the complete operational environment, policies, controls, and regulatory review.',
      },
      {
        question: 'Can you modernize a legacy insurance core?',
        answer:
          'Yes. We migrate or rebuild legacy policy administration and core systems while preserving policies, claims history, renewals, member or producer records, and required integrations through the transition. The migration approach, data validation, cutover plan, fallback procedures, and reconciliation requirements are defined during discovery.',
      },
      {
        question: 'How do you handle data security and health information?',
        answer:
          'We use encryption in transit and at rest, role-based access, logging, and controlled handling of personally identifiable information and protected health information where the relevant lines require it. Architectures can be designed around applicable HIPAA requirements and SOC 2 expectations. Security and formal assurance depend on the full implementation and operating environment, so these requirements are treated as engineering controls rather than promises.',
      },
      {
        question: 'How do we start?',
        answer:
          'Start with a free scoping consultation. We map your lines of business, products, workflows, integrations, data, migration needs, and regulatory requirements, translate them into insurance software requirements, and provide an estimate. For organizations evaluating an insurance software development company in Cleveland, the consultation helps determine whether a custom build is the right fit.',
      },
    ],
    finalTitle: 'Build Insurance Software That Fits Your Cleveland Operations.',
    finalDescription:
      "Tell us where legacy or off-the-shelf software falls short. We'll scope your products, workflows, integrations, data, migration needs, and regulatory requirements, then build an insurance platform designed for reliable operations and long-term ownership.",
  }),
  dallas: buildCityPage({
    citySlug: 'dallas',
    cityName: 'Dallas',
    heading: 'Insurance Software Development Company in Dallas',
    description:
      'As Dallas carriers, MGAs, brokers, and insurtech startups grow, off-the-shelf platforms become the ceiling: rigid products, slow claims, manual workarounds, and workflows the vendor never planned for. Syntecho is an insurance software development company that builds custom insurance software for Dallas businesses. Our insurance software development services cover policy admin, claims, underwriting, and rating: software that fits your lines, connects to your stack, stays compliant, and grows with your book.',
    bullets: [
      'Policy administration, claims, underwriting, and rating',
      'Integrations with PAS, claims, billing, CRM, and payment systems',
      'Compliant and built for your lines of business',
    ],
    painTitle: 'When Legacy and Off-the-Shelf Systems Hold You Back',
    painDescription:
      'Legacy core systems and rigid platforms may cover the basics, but they can slow operations as products, workflows, and regulatory requirements become more complex.',
    painItems: [
      {
        title: 'Off-the-Shelf Software Does Not Fit',
        description:
          'Your products, lines, endorsements, or distribution model may not match a packaged platform, forcing your team to adapt the process to the software.',
      },
      {
        title: 'Claims and Underwriting Stay Manual',
        description:
          'FNOL submissions remain in inboxes, while quotes and referrals wait for manual review that could be handled within the workflow.',
      },
      {
        title: 'Systems Do Not Share Data Reliably',
        description:
          'PAS, claims, billing, CRM, and payment systems operate separately, creating repeated reconciliation work and avoidable handoffs.',
      },
      {
        title: 'Regulatory Work Adds Operational Pressure',
        description:
          'State DOI requirements and NAIC reporting can create more manual work when the platform cannot support changing requirements.',
      },
    ],
    painFooter:
      'Custom insurance software addresses these gaps with workflows built for your lines, integrations connected to your existing stack, and controls based on applicable requirements.',
    servicesTitle: 'Our Insurance Technology Services in Dallas',
    servicesDescription:
      'Beyond insurance software - the ERP, data, AI, CRM, and security services that help Dallas carriers, brokers, and insurtech teams modernize operations.',
    differentiators: [
      {
        title: 'Insurance-Domain Engineers',
        description:
          'People who understand policy lifecycles and claims workflows, not just code. You skip months of explaining how insurance works.',
      },
      {
        title: 'Regulatory Requirements as Design Constraints',
        description:
          'We build with state DOI expectations and NAIC reporting in mind from the first sprint, so compliance is a design constraint rather than a patch.',
      },
      {
        title: 'Connected to Your Existing Stack',
        description:
          'Your new system connects to the PAS, claims, billing, and CRM tools you already run. No swivel-chair work between screens.',
      },
      {
        title: 'Built for Your Lines',
        description:
          'Your products and workflows drive the build. When you add a line or enter a new state, the software adapts instead of blocking you.',
      },
    ],
    process: [
      {
        number: '01',
        title: 'Discovery and Insurance Scope',
        description:
          'We map your lines, products, workflows, integrations, data, and regulatory context. The engagement begins with a free scoping consultation. Deliverable: documented scope and insurance requirements.',
      },
      {
        number: '02',
        title: 'Design and Data Model',
        description:
          'We define the system architecture, data model, rating rules, workflows, controls, and integration map. Deliverable: architecture and a reviewable data model.',
      },
      {
        number: '03',
        title: 'Build in Sprints',
        description:
          'We build with your underwriting, claims, and operations teams involved. Deliverable: working modules at the end of each sprint.',
      },
      {
        number: '04',
        title: 'Integrate and Test',
        description:
          'We connect the required systems and perform testing with representative data and real operating scenarios. Deliverable: an integrated system with documented test results.',
      },
      {
        number: '05',
        title: 'Validate, Launch, and Support',
        description:
          'We complete validation, prepare cutover and fallback procedures, and launch the system. For migration work, the process includes preserving data during migration and checking it before cutover. Ongoing support includes monitoring under the agreed SLA.',
      },
    ],
    techStack: {
      title: 'Technologies and Platforms We Use',
      tabs: [
        { label: 'Backend', items: ['Node.js', 'Java', '.NET', 'Python'] },
        { label: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'portal frameworks'] },
        { label: 'Data', items: ['PostgreSQL', 'insurance data modeling', 'reporting'] },
        { label: 'Insurance Standards', items: ['ACORD', 'rating engines', 'PAS APIs', 'claims APIs'] },
        { label: 'Integrations', items: ['PAS', 'claims', 'billing', 'CRM', 'payments'] },
        {
          label: 'Cloud and Security',
          items: [
            'AWS',
            'Azure',
            'GCP',
            'encryption',
            'role-based access',
            'audit logging',
            'controls informed by applicable SOC 2 requirements',
          ],
        },
      ],
    },
    faq: [
      {
        question: 'What is the difference between custom insurance software and platforms such as Guidewire or Duck Creek?',
        answer:
          'Packaged platforms can be a strong choice when their product model, workflows, and integrations fit the business. Custom insurance software is appropriate when those constraints prevent the platform from supporting your lines, products, distribution model, or operating processes. We will recommend keeping an off-the-shelf solution when it meets the requirements.',
      },
      {
        question: 'When does custom insurance software make sense?',
        answer:
          'It may make sense when products are unusual, integrations are central to operations, a legacy core needs to be replaced, or applicable regulatory requirements have outgrown the current tool. The decision should be based on fit, operating constraints, and the cost of maintaining workarounds.',
      },
      {
        question: 'What kinds of insurance software do you build?',
        answer:
          'Policy administration systems, claims management platforms, underwriting and rating engines, billing systems, and agent or broker portals. A project may include one module or several connected modules.',
      },
      {
        question: 'What integrations and standards do you support?',
        answer:
          'We integrate with PAS, claims, billing, CRM, and payment systems, and we work with ACORD standards and rating engines. If your stack has an API, we can connect to it.',
      },
      {
        question: 'How do you handle insurance compliance requirements?',
        answer:
          'We design with state DOI expectations and NAIC reporting in mind and treat regulatory requirements as design constraints from day one. Compliance responsibility stays with your team; our job is to make sure the software never gets in its way.',
      },
      {
        question: 'Can you modernize a legacy core system?',
        answer:
          'Yes. We migrate or rebuild legacy PAS and core systems in stages, keeping the old system running until the new one is validated, so renewals and claims never stop. The plan includes preserving data during migration and documented cutover and fallback procedures.',
      },
      {
        question: 'How do you secure policyholder data?',
        answer:
          'Encryption in transit and at rest, role-based access, audit logging, and careful handling of PII and PHI. We build with SOC 2 expectations in mind so future audits start from a solid base.',
      },
      {
        question: 'How do we start with your insurance software development services in Dallas?',
        answer:
          'Start with a free scoping consultation. We map your lines, products, workflows, integrations, data, and regulatory needs, then provide an estimate and milestone plan before development begins.',
      },
    ],
    finalTitle: 'Build Insurance Software That Fits Your Lines in Dallas',
    finalDescription:
      'Tell us where legacy or off-the-shelf falls short. We will scope your lines, products, integrations, and compliance needs, then build insurance software that fits your operation and stays yours.',
  }),
  houston: buildCityPage({
    citySlug: 'houston',
    cityName: 'Houston',
    heading: 'Insurance Software Development Company in Houston',
    description:
      "Syntecho provides insurance software development in Houston for commercial carriers, MGAs, brokers, TPAs, and insurtech teams. Our custom insurance software development in Houston is structured around each organization's commercial, energy, marine, or coastal property products, claims and catastrophe response workflows, TPA and core integrations, regulatory obligations, and long-term ownership needs.",
    bullets: [
      'Policy administration, claims, underwriting, rating, billing, and portal systems',
      'Integrated with policy, claims, billing, CRM, payment, document, TPA, and reporting platforms',
      "Designed around applicable Texas and multi-state requirements and the insurer's operating model",
    ],
    painTitle: 'When Legacy Cores and Standard Platforms Stop Fitting Houston Insurance Operations',
    painDescription:
      "Standard insurance platforms can support common policy, claims, billing, and reporting workflows. Problems emerge when commercial, energy, marine, or coastal property products, catastrophe response workflows, TPA integrations, or regulatory requirements no longer match the platform's assumptions. Teams then compensate with manual steps, duplicate data entry, and expensive customizations.",
    painItems: [
      {
        title: 'The platform does not fit complex commercial or coastal products.',
        description:
          'Lines of business, exposure schedules, rating logic, state-specific rules, or approval workflows may not align with the core, turning each product or program change into a lengthy customization effort.',
      },
      {
        title: 'Claims workflows cannot absorb catastrophe-driven volume.',
        description:
          'FNOL, triage, assignment, adjuster handoffs, approvals, documents, and settlement may depend on manual steps that work under normal volume but become bottlenecks during major Gulf Coast events.',
      },
      {
        title: 'Core, TPA, and downstream records do not reconcile cleanly.',
        description:
          'Policy administration, claims, billing, CRM, TPA, and partner systems may each hold different versions of customer, policy, exposure, premium, or transaction data, leaving reconciliation to manual processes.',
      },
      {
        title: 'Texas and storm-related reporting requirements are added too late.',
        description:
          'Applicable TDI requirements, NAIC model regulations, audit trails, data retention, storm-related data calls, reporting, and controlled access can become difficult and costly to retrofit after the platform is already in use.',
      },
    ],
    painFooter:
      "Custom insurance software addresses these gaps with a system built around the organization's lines and claims workflows, connected to authoritative data sources, designed around applicable regulatory and reporting requirements, and structured for long-term ownership.",
    servicesTitle: 'Our Insurance Technology Services in Houston',
    servicesDescription:
      'Beyond insurance software - the ERP, data, AI, CRM, and security services that help Houston carriers, brokers, and insurtech teams modernize operations.',
    differentiators: [
      {
        title: 'Insurance-Domain Engineers',
        description:
          'Engineers who understand policy lifecycles, claims, underwriting, rating logic, ACORD data, commercial and specialty products, TPA workflows, billing, renewals, and the systems that support them.',
      },
      {
        title: 'Texas and Multi-State Requirements in the Architecture',
        description:
          'Applicable Texas Department of Insurance requirements, obligations in every state where the organization writes business, NAIC model regulations, audit trails, retention rules, storm-related reporting needs, and controlled access are incorporated into the design and delivery process.',
      },
      {
        title: 'Integrated Core and Claims Workflows',
        description:
          'Policy administration, claims, billing, CRM, payments, documents, TPA platforms, partner workflows, and reporting systems are connected through defined interfaces and validated data flows.',
      },
      {
        title: 'Built for Your Lines and Ownership Model',
        description:
          "Commercial, energy, marine, and coastal property products, exposure schedules, workflows, portals, and operating responsibilities are structured around the insurer's actual business rather than a generic template.",
      },
    ],
    process: [
      {
        number: '01',
        title: 'Discovery & Insurance Scope',
        description:
          'We map lines of business, commercial, energy, marine, and coastal property products, claims and catastrophe response workflows, users, rating logic, integrations, data, migration needs, regulatory requirements, and performance targets. Deliverable: a scope document with insurance software requirements.',
      },
      {
        number: '02',
        title: 'Architecture & Data Model',
        description:
          'We design the application architecture, policy and claims data models, rating approach, integration plan, access model, reporting structure, and deployment strategy. Deliverable: technical architecture and data model.',
      },
      {
        number: '03',
        title: 'Build in Sprints',
        description:
          'We build modules in short review cycles with underwriting, claims, operations, TPA or partner teams, product, technology, and compliance stakeholders involved throughout development. Deliverable: working modules at the end of each sprint.',
      },
      {
        number: '04',
        title: 'Integrate, Migrate & Test',
        description:
          'Policy administration, claims, billing, CRM, payment, TPA, document, and reporting integrations are implemented alongside data migration and validation. Testing uses approved representative policy and claims data. Deliverable: a connected, tested system.',
      },
      {
        number: '05',
        title: 'Launch & Support',
        description:
          'We complete reconciliation, cutover, validation, launch, monitoring, and ongoing support. Deliverable: a live system with monitoring and an agreed SLA.',
      },
    ],
    techStack: houstonTechStack,
    faq: [
      {
        question:
          "What's the difference between custom insurance software, platform cores such as Guidewire or Duck Creek, and general software development?",
        answer:
          "Custom insurance software is built around an organization's lines of business, products, rating logic, workflows, integrations, and regulatory requirements. Platform cores such as Guidewire or Duck Creek can be appropriate when their operating model fits the insurer's needs, and we can integrate with them when that is the right approach. General software development covers a broader range of products, while insurance software requires domain knowledge in policy lifecycles, claims, underwriting, rating, ACORD data, state filings, and audit requirements.",
      },
      {
        question: 'When does custom insurance software make sense?',
        answer:
          "It makes sense when the platform is shaping the insurer's products instead of supporting them. Typical triggers include commercial, energy, marine, or coastal property products the core cannot model, rating changes that take too long to release, claim surges that manual processes cannot absorb, integrations that repeatedly fail, or a legacy core that is due for replacement. When an off-the-shelf platform still fits, we'll say so, because a custom build should solve a real operational problem rather than replace a working system.",
      },
      {
        question: 'What exactly do you build?',
        answer:
          'We build policy administration systems, claims management platforms, underwriting and rating engines, billing and payment applications, and agent and broker portals. Engagements can cover a complete core platform or specific modules within an existing insurance technology stack.',
      },
      {
        question: 'What can you integrate with, and which standards do you support?',
        answer:
          'We integrate policy administration, claims, billing, CRM, payment, TPA, document, and reporting systems. We also work with ACORD data, rating engine APIs, carrier interfaces, and claims platforms used by external administrators and partners. Integration scope, data ownership, field mapping, and validation requirements are defined during discovery.',
      },
      {
        question: 'How do you handle Houston and Texas insurance compliance requirements?',
        answer:
          'We design around applicable Texas Department of Insurance requirements, obligations in every state where the organization writes business, and NAIC model regulations, including audit trails, data retention, reporting, storm-related data calls, and controlled access. Requirements vary by entity, line of business, and operating model, so they are treated as engineering constraints rather than certifications or blanket guarantees. Final compliance depends on the complete operational environment, policies, controls, and regulatory review.',
      },
      {
        question: 'Can you modernize a legacy insurance core?',
        answer:
          'Yes. We migrate or rebuild legacy policy administration and core systems while preserving policies, claims history, renewals, exposure schedules, required TPA connections, and other integrations through the transition. The migration approach, data validation, cutover plan, fallback procedures, and reconciliation requirements are defined during discovery.',
      },
      {
        question: 'How do you handle data security and operational resilience?',
        answer:
          'We use encryption in transit and at rest, role-based access, logging, and controlled handling of personally identifiable information and health data where the relevant lines require it. Claims systems can also be designed around agreed availability, recovery, and surge capacity requirements. Security and formal assurance depend on the full implementation and operating environment, so these requirements are treated as engineering controls rather than promises.',
      },
      {
        question: 'How do we start?',
        answer:
          'Start with a free scoping consultation. We map your lines of business, products, workflows, integrations, data, migration needs, catastrophe response requirements, and regulatory obligations, translate them into insurance software requirements, and provide an estimate. For organizations evaluating an insurance software development company in Houston, the consultation helps determine whether a custom build is the right fit.',
      },
    ],
    finalTitle: 'Build Insurance Software That Fits Your Houston Operations.',
    finalDescription:
      "Tell us where legacy or off-the-shelf software falls short. We'll scope your commercial, energy, marine, or coastal property products, claims workflows, integrations, data, migration needs, and regulatory requirements, then build an insurance platform designed for reliable operations and long-term ownership.",
  }),
  'new-york': buildCityPage({
    citySlug: 'new-york',
    cityName: 'New York',
    heading: 'Insurance Software Development Company in New York',
    description:
      "Syntecho provides insurance software development in New York for carriers, reinsurers, MGAs, brokers, TPAs, and insurtech teams. Our custom insurance software development in New York is structured around each organization's lines of business, specialty or program products, workflows, integrations, bordereaux and cession requirements, regulatory obligations, and long-term ownership needs.",
    bullets: [
      'Policy administration, claims, underwriting, rating, billing, and portal systems',
      'Integrated with policy, claims, billing, CRM, payment, document, bordereaux, and reporting platforms',
      "Designed around applicable New York requirements and the insurer's operating model",
    ],
    painTitle: 'When Legacy Cores and Standard Platforms Stop Fitting New York Insurance Operations',
    painDescription:
      "Standard insurance platforms can support common policy, claims, billing, and reporting workflows. Problems emerge when specialty products, manuscript endorsements, program structures, bordereaux, cession reporting, integrations, or New York regulatory requirements no longer match the platform's assumptions. Teams then compensate with manual steps, duplicate data entry, and expensive customizations.",
    painItems: [
      {
        title: 'The platform does not fit specialty or program business.',
        description:
          'Lines of business, manuscript endorsements, delegated authority structures, rating logic, or approval workflows may not align with the core, turning each product or program change into a lengthy customization effort.',
      },
      {
        title: 'Claims and underwriting rely on manual work.',
        description:
          'FNOL, triage, underwriting review, broker communication, approvals, documents, and settlement may depend on re-keyed data and disconnected tools, increasing cycle time and operational effort.',
      },
      {
        title: 'Core and program records do not reconcile cleanly.',
        description:
          'Policy administration, claims, billing, CRM, bordereaux, cession reports, and partner systems may each hold different versions of customer, policy, premium, or transaction data, leaving reconciliation to manual processes.',
      },
      {
        title: 'New York regulatory and security requirements are added too late.',
        description:
          'Applicable NYDFS requirements, state insurance obligations, NAIC model regulations, audit trails, data retention, reporting, access controls, and security governance can become difficult and costly to retrofit after the platform is already in use.',
      },
    ],
    painFooter:
      "Custom insurance software addresses these gaps with a system built around the organization's lines and program workflows, connected to authoritative data sources, designed around applicable New York requirements, and structured for long-term ownership.",
    servicesTitle: 'Our Insurance Technology Services in New York',
    servicesDescription:
      'Beyond insurance software - the ERP, data, AI, CRM, and security services that help New York carriers, brokers, and insurtech teams modernize operations.',
    differentiators: [
      {
        title: 'Insurance-Domain Engineers',
        description:
          'Engineers who understand policy lifecycles, claims, underwriting, rating logic, ACORD data, specialty programs, bordereaux, billing, renewals, and the systems that support them.',
      },
      {
        title: 'New York Regulatory Requirements in the Architecture',
        description:
          'Applicable NYDFS requirements, state insurance obligations, NAIC model regulations, audit trails, retention rules, reporting needs, and controlled access are incorporated into the design and delivery process.',
      },
      {
        title: 'Integrated Core and Program Workflows',
        description:
          'Policy administration, claims, billing, CRM, payments, documents, bordereaux, cession reporting, and operational systems are connected through defined interfaces and validated data flows.',
      },
      {
        title: 'Built for Your Lines and Ownership Model',
        description:
          "Products, manuscript endorsements, program rules, workflows, portals, and operating responsibilities are structured around the insurer's actual business rather than a generic template.",
      },
    ],
    process: [
      {
        number: '01',
        title: 'Discovery & Insurance Scope',
        description:
          'We map lines of business, products, specialty and program workflows, users, rating logic, integrations, data, migration needs, regulatory requirements, and performance targets. Deliverable: a scope document with insurance software requirements.',
      },
      {
        number: '02',
        title: 'Architecture & Data Model',
        description:
          'We design the application architecture, policy and claims data models, rating approach, integration plan, access model, reporting structure, and deployment strategy. Deliverable: technical architecture and data model.',
      },
      {
        number: '03',
        title: 'Build in Sprints',
        description:
          'We build modules in short review cycles with underwriting, claims, operations, product, technology, and compliance stakeholders involved throughout development. Deliverable: working modules at the end of each sprint.',
      },
      {
        number: '04',
        title: 'Integrate, Migrate & Test',
        description:
          'Policy administration, claims, billing, CRM, payment, document, bordereaux, cession, and reporting integrations are implemented alongside data migration and validation. Testing uses approved representative policy and claims data. Deliverable: a connected, tested system.',
      },
      {
        number: '05',
        title: 'Launch & Support',
        description:
          'We complete reconciliation, cutover, validation, launch, monitoring, and ongoing support. Deliverable: a live system with monitoring and an agreed SLA.',
      },
    ],
    techStack: newYorkTechStack,
    faq: [
      {
        question:
          "What's the difference between custom insurance software, platform cores such as Guidewire or Duck Creek, and general software development?",
        answer:
          "Custom insurance software is built around an organization's lines of business, products, rating logic, workflows, integrations, and regulatory requirements. Platform cores such as Guidewire or Duck Creek can be appropriate when their operating model fits the insurer's needs, and we can integrate with them when that is the right approach. General software development covers a broader range of products, while insurance software requires domain knowledge in policy lifecycles, claims, underwriting, rating, ACORD data, state filings, and audit requirements.",
      },
      {
        question: 'When does custom insurance software make sense?',
        answer:
          "It makes sense when the platform is shaping the insurer's products instead of supporting them. Typical triggers include specialty lines, manuscript endorsements, or program structures the core cannot model, rating changes that take too long to release, integrations that repeatedly fail, or a legacy core that is due for replacement. When an off-the-shelf platform still fits, we'll say so, because a custom build should solve a real operational problem rather than replace a working system.",
      },
      {
        question: 'What exactly do you build?',
        answer:
          'We build policy administration systems, claims management platforms, underwriting and rating engines, billing and payment applications, and agent and broker portals. Engagements can cover a complete core platform or specific modules within an existing insurance technology stack.',
      },
      {
        question: 'What can you integrate with, and which standards do you support?',
        answer:
          'We integrate policy administration, claims, billing, CRM, payment, document, and reporting systems. We also work with ACORD data, rating-engine APIs, carrier interfaces, bordereaux, and cession reporting where specialty programs and reinsurance require them. Integration scope, data ownership, field mapping, and validation requirements are defined during discovery.',
      },
      {
        question: 'How do you handle New York insurance compliance requirements?',
        answer:
          'We design around applicable New York Department of Financial Services requirements, state insurance obligations, and NAIC model regulations, including audit trails, data retention, reporting, and controlled access. Requirements vary by entity, line of business, and operating model, so they are treated as engineering constraints rather than certifications or blanket guarantees. Final compliance depends on the complete operational environment, policies, controls, and regulatory review.',
      },
      {
        question: 'Can you modernize a legacy insurance core?',
        answer:
          'Yes. We migrate or rebuild legacy policy administration and core systems while preserving policies, claims history, renewals, required bordereaux, and integrations through the transition. The migration approach, data validation, cutover plan, fallback procedures, and reconciliation requirements are defined during discovery.',
      },
      {
        question: 'How do you handle data security?',
        answer:
          'We use encryption in transit and at rest, role-based access, logging, and controlled handling of personally identifiable information and health data where the relevant lines require it. For regulated New York organizations, applicable NYDFS cybersecurity requirements may shape access controls, encryption, logging, incident readiness, and governance. Security and formal assurance depend on the full implementation and operating environment, so these requirements are treated as engineering controls rather than promises.',
      },
      {
        question: 'How do we start?',
        answer:
          'Start with a free scoping consultation. We map your lines of business, products, workflows, integrations, data, migration needs, and regulatory requirements, translate them into insurance software requirements, and provide an estimate. For organizations evaluating an insurance software development company in New York, the consultation helps determine whether a custom build is the right fit.',
      },
    ],
    finalTitle: 'Build Insurance Software That Fits Your New York Business.',
    finalDescription:
      "Tell us where legacy or off-the-shelf software falls short. We'll scope your products, specialty or program workflows, integrations, data, migration needs, and regulatory requirements, then build an insurance platform designed for reliable operations and long-term ownership.",
  }),
} satisfies Record<string, InsuranceSoftwareDevelopmentPageConfig>
