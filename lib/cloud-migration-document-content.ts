import {
  Briefcase,
  Building2,
  Database,
  Layers3,
  Shield,
  Users,
} from 'lucide-react'
import type { CloudMigrationPageConfig } from '@/components/cloud-migration/cloud-migration-page'

const trustStats = [
  { value: '50+ Cloud Migrations Delivered', valueClassName: 'text-xl md:text-2xl' },
  { value: 'AWS · Azure · GCP', valueClassName: 'text-base md:text-lg' },
  { value: 'Cutover Planning: Migration Waves & Validation', valueClassName: 'text-base md:text-lg' },
  { value: 'Certified Cloud Engineers', valueClassName: 'text-base md:text-lg' },
]

const smallBusinessTrustStats = [
  { value: '50+ Cloud Migrations Delivered', valueClassName: 'text-xl md:text-2xl' },
  { value: 'AWS · Azure · GCP', valueClassName: 'text-base md:text-lg' },
  { value: 'Cutover Planning: Migration Waves & Validation', valueClassName: 'text-base md:text-lg' },
  { value: 'Right-Sized: For Small Business', valueClassName: 'text-base md:text-lg' },
]

const painItems = [
  { title: 'Downtime during cutover.', description: 'A rushed move can cause service disruption during cutover.' },
  { title: 'Unexpected cloud costs.', description: 'Lift-and-shift without right-sizing can increase costs after go-live.' },
  { title: 'Workloads that require a different path.', description: 'Some applications benefit from replatforming or refactoring rather than a direct copy.' },
  { title: 'Vendor lock-in and limited exit options.', description: 'Poor planning can create unnecessary dependence on a specific architecture or provider.' },
]

const differentiators = [
  { title: 'Assessment-First', description: 'We plan the path per workload before moving anything.' },
  { title: 'Planned Cutover', description: 'Migration waves and validation designed to limit disruption.' },
  { title: 'Cost Planning', description: 'Right-sizing and optimization to improve cloud cost predictability.' },
  { title: 'Portability & Exit Planning', description: 'Portable architecture and documented exit considerations.' },
]

const smallBusinessDifferentiators = [
  { title: 'Assessment-First', description: 'We plan the path per workload before moving anything.' },
  { title: 'Planned Cutover', description: 'Migration waves and validation designed to limit disruption.' },
  { title: 'Right-Sized Cost Planning', description: 'Resources and services sized to the actual needs of a small business.' },
  { title: 'Portability & Exit Planning', description: 'Portable architecture and documented exit considerations.' },
]

const processSteps = [
  { number: '01', title: 'Assessment', description: 'We audit workloads, dependencies, and costs. Deliverable: migration plan and cloud path per workload.' },
  { number: '02', title: 'Architecture & Landing Zone', description: 'We design the target cloud, security, and networking. Deliverable: landing zone and architecture.' },
  { number: '03', title: 'Migrate in Waves', description: 'We move workloads in planned waves. Deliverable: migrated workloads with disruption managed through sequencing and validation.' },
  { number: '04', title: 'Cutover & Validate', description: 'We complete cutover and validation. Deliverable: verified systems ready for production use.' },
  { number: '05', title: 'Optimize & Support', description: 'We right-size resources, tune cost and performance, and provide support. Deliverable: optimized cloud environment and support under the agreed SLA.' },
]

const techStack = {
  title: 'Technologies and Platforms We Use',
  tabs: [
    { label: 'Clouds', items: ['AWS', 'Azure', 'GCP'] },
    { label: 'Compute / Containers', items: ['EC2 / VMs', 'ECS / EKS', 'AKS', 'GKE', 'Kubernetes'] },
    { label: 'IaC / Automation', items: ['Terraform', 'CloudFormation', 'Ansible'] },
    { label: 'Data / Databases', items: ['RDS', 'Aurora', 'Cloud SQL', 'migration services (DMS)'] },
    { label: 'Networking / Security', items: ['VPC', 'IAM', 'landing zones', 'encryption'] },
    { label: 'CI/CD / Ops', items: ['GitHub Actions', 'GitLab CI', 'monitoring', 'observability'] },
  ],
}

const CITY_GUARANTEE_SENIOR = 'Senior cloud engineers  ·  Planned cutover  ·  Free migration assessment'

const CITY_CLOUD_BULLETS = [
  'Migrate to AWS, Azure, or GCP with cutover planning designed to minimize downtime',
  'Rehost, replatform, or refactor based on each workload',
  'Cost planning and right-sizing to improve predictability',
]

const CITY_CLOUD_TRUST_LINE =
  'A cloud migration delivers value when availability, security, and cloud costs remain controlled, so we plan for all three before moving workloads.'

const CITY_CLOUD_PAIN_ITEMS = [
  { title: 'Downtime during cutover.', description: 'A rushed move can disrupt systems during a critical operating window.' },
  painItems[1],
  painItems[2],
  painItems[3],
]

function cityServices(citySlug: string) {
  return [
    { title: 'Enterprise Software Development', description: 'Modernize large-scale systems and integrations for cloud-ready operations.', href: `/enterprise-software-development/${citySlug}`, icon: Building2 },
    { title: 'Data Analytics', description: 'Build cloud data platforms, dashboards, and decision-ready reporting.', href: `/data-analytics/${citySlug}`, icon: Database },
    { title: 'IT Security Services', description: 'Protect cloud applications, infrastructure, identities, and data.', href: `/it-security-services/${citySlug}`, icon: Shield },
    { title: 'SaaS & Product Engineering', description: 'Build scalable multi-tenant products on reliable cloud infrastructure.', href: `/saas-development/${citySlug}`, icon: Layers3 },
    { title: 'IT Consulting', description: 'Plan cloud architecture, migration roadmaps, and modernization strategy.', href: `/it-consulting/${citySlug}`, icon: Briefcase },
    { title: 'IT Outsourcing', description: 'Dedicated engineering teams to migrate, maintain, and optimize cloud systems.', href: `/it-outsourcing/${citySlug}`, icon: Users },
  ]
}

const mainServices = [
  { title: 'Enterprise Software Development', description: 'Modernize large-scale systems and integrations for cloud-ready operations.', href: '/enterprise-software-development', icon: Building2 },
  { title: 'Data Analytics', description: 'Build cloud data platforms, dashboards, and decision-ready reporting.', href: '/data-analytics', icon: Database },
  { title: 'IT Security Services', description: 'Protect cloud applications, infrastructure, identities, and data.', href: '/it-security-services', icon: Shield },
  { title: 'SaaS & Product Engineering', description: 'Build scalable multi-tenant products on reliable cloud infrastructure.', href: '/saas-development', icon: Layers3 },
  { title: 'IT Consulting', description: 'Plan cloud architecture, migration roadmaps, and modernization strategy.', href: '/it-consulting', icon: Briefcase },
  { title: 'IT Outsourcing', description: 'Dedicated engineering teams to migrate, maintain, and optimize cloud systems.', href: '/it-outsourcing', icon: Users },
]

const smallBusinessServices = [
  { title: 'IT Support', description: 'Ongoing technical support to keep cloud systems, tools, and teams running.', href: '/it-support/small-business', icon: Briefcase },
  { title: 'Data Analytics', description: 'Turn cloud-hosted business data into clear dashboards and reporting.', href: '/data-analytics/small-business', icon: Database },
  { title: 'Odoo Integration', description: 'Connect CRM, inventory, accounting, and operations on one affordable platform.', href: '/odoo-integration/small-business', icon: Building2 },
  { title: 'IT Outsourcing', description: 'Dedicated engineers to migrate, maintain, and optimize your cloud systems.', href: '/it-outsourcing/small-business', icon: Users },
  { title: 'Web Development', description: 'Build or improve web platforms on scalable, lower-maintenance cloud infrastructure.', href: '/web-development/small-business', icon: Building2 },
  { title: 'AI Consulting', description: 'Practical ways to automate workflows and put cloud data to work.', href: '/ai-consulting/small-business', icon: Briefcase },
]

export const cloudMigrationMainFaqs = [
  {
    question: 'What does a cloud migration involve?',
    answer:
      'A cloud migration typically includes workload and dependency assessment, selecting the appropriate path for each workload, migration in planned waves, cutover, validation, and post-migration optimization. Assessment and planning are part of implementation rather than standalone advice. Some cloud migration consulting companies stop at recommendations; our scope continues through migration, cutover, validation, and optimization.',
  },
  {
    question: 'AWS, Azure, or GCP?',
    answer:
      'We support AWS, Azure, and GCP. The target cloud is selected based on your workloads, existing tools, technical requirements, and business goals rather than a default platform. When a target has not been selected, the assessment includes evaluating the available options.',
  },
  {
    question: 'How do you limit downtime during migration?',
    answer:
      'We map dependencies first, migrate in planned waves rather than all at once, and schedule cutover for a lower-impact window with validation and a rollback path. The objective is to limit disruption through sequencing, testing, and cutover planning rather than guarantee zero downtime.',
  },
  {
    question: 'Rehost, replatform, or refactor, which do we need?',
    answer:
      'The appropriate approach depends on the workload, and many migrations use a mix. Some applications can be rehosted as-is, while others benefit from replatforming or refactoring to operate effectively in the cloud. The assessment defines the path per workload rather than applying one approach to everything.',
  },
  {
    question: 'How do you control cloud cost?',
    answer:
      'We use right-sizing before and after go-live rather than moving oversized workloads without adjustment. Resources, pricing models, and cloud services are selected based on actual requirements, then reviewed during post-migration optimization. This improves cost visibility without promising a fixed savings percentage.',
  },
  {
    question: 'How is data protected during migration?',
    answer:
      'Data and database migration follows a defined plan with access controls, transfer checks, validation, and source-to-target comparison before cutover. The required controls depend on the data, systems, and regulatory context, and validation criteria are agreed during planning.',
  },
  {
    question: 'How do you address vendor lock-in?',
    answer:
      'We consider portability and exit planning during architecture design. Some cloud-specific services may be appropriate, so those dependencies are documented and evaluated against their benefits. Where practical, we use portable patterns and maintain clear handover documentation.',
  },
  {
    question: 'How do we start?',
    answer:
      'Start with a free migration assessment. Tell us about your workloads and target cloud. Senior cloud engineers will review dependencies, architecture, and cost considerations, then propose a migration path for each workload before you commit. We respond within one business day.',
  },
]

function cityFaqs() {
  return [
    {
      question: 'What does a cloud migration involve?',
      answer:
        'A cloud migration typically includes workload and dependency assessment, selecting the appropriate path for each workload, migration in planned waves, cutover, validation, and post-migration optimization. Assessment and planning are part of implementation rather than standalone advice, and our scope continues through migration, cutover, validation, and optimization.',
    },
    cloudMigrationMainFaqs[1],
    cloudMigrationMainFaqs[2],
    cloudMigrationMainFaqs[3],
    cloudMigrationMainFaqs[4],
    cloudMigrationMainFaqs[5],
    cloudMigrationMainFaqs[6],
    cloudMigrationMainFaqs[7],
  ]
}

export const cloudMigrationSmallBusinessFaqs = [
  {
    question: 'What does a cloud migration involve?',
    answer:
      'A cloud migration typically includes workload and dependency assessment, selecting the appropriate path for each workload, migration in planned waves, cutover, validation, and post-migration optimization. For a small business, the scope is right-sized to the systems, budget, and operating needs rather than modeled on an enterprise program.',
  },
  {
    question: 'AWS, Azure, or GCP?',
    answer:
      'We support AWS, Azure, and GCP. The target cloud is selected based on your workloads, existing tools, technical requirements, budget, and operating needs rather than a default platform. When a target has not been selected, the assessment includes evaluating the available options.',
  },
  cloudMigrationMainFaqs[2],
  {
    question: 'Rehost, replatform, or refactor, which do we need?',
    answer:
      'The appropriate approach depends on the workload, and many small-business migrations use a mix. Some applications can be rehosted as-is, while others benefit from replatforming or refactoring. The assessment defines the path per workload so the solution is not over-engineered.',
  },
  {
    question: 'How do you control cloud cost?',
    answer:
      'We use right-sizing before and after go-live rather than moving oversized workloads without adjustment. Resources and cloud services are selected based on actual requirements, then reviewed during post-migration optimization. This improves cost visibility for a small business without promising a fixed savings percentage.',
  },
  {
    question: 'Do we need an in-house cloud team?',
    answer:
      'Not necessarily. Senior cloud engineers can plan and run the migration, then provide a working environment with documentation and handover. Ongoing support and optimization can be included, or the environment can be transferred to an internal or external IT resource.',
  },
  cloudMigrationMainFaqs[6],
  {
    question: 'How do we start?',
    answer:
      'Start with a free migration assessment. Tell us about your workloads and target cloud. Senior cloud engineers will review dependencies, architecture, and cost considerations, then propose a right-sized migration plan before you commit. We respond within one business day.',
  },
]

export const cloudMigrationMainPageConfig: CloudMigrationPageConfig = {
  hero: {
    breadcrumbLabel: 'Cloud Migration',
    badge: 'Cloud Migration',
    heading: 'Cloud Migration Services Company in United States',
    description:
      'A rushed lift-and-shift can create downtime, unexpected costs, and workload compatibility issues. Syntecho is a cloud migration company that begins with assessment, then selects the appropriate path for each workload moving to AWS, Azure, or GCP.',
    bullets: [
      'Migrate to AWS, Azure, or GCP with cutover planning designed to minimize downtime',
      'Rehost, replatform, or refactor based on each workload',
      'Cost planning and right-sizing to improve predictability',
    ],
    ctaLabel: 'Talk to Our Cloud Team',
    ctaMicrocopy: 'Senior cloud engineers  ·  Planned cutover  ·  Free migration assessment',
    trustStats,
  },
  trustLine:
    'A cloud migration delivers value when availability and cloud costs remain controlled, so we plan for both before moving workloads.',
  painPoints: {
    title: 'Why Cloud Migrations Can Go Wrong',
    description:
      'Migration challenges often begin when workloads are moved before dependencies, architecture, and target-state requirements are fully assessed.',
    items: painItems,
    footer:
      'These risks can be reduced by assessing first, planning the path per workload, protecting availability, and right-sizing before cutover.',
  },
  services: {
    title: 'Our Cloud & Platform Services',
    description:
      'Beyond migration — the software, data, security, and consulting services that help cloud platforms deliver business value.',
    items: mainServices,
  },
  differentiators: {
    title: 'Why Companies Choose Our Cloud Migration',
    items: differentiators,
  },
  process: {
    title: 'How We Migrate',
    steps: processSteps,
  },
  techStack,
  caseStudy: {
    title: 'Review Cloud Migration and Platform Modernization Work',
    description:
      'See how Syntecho supports cloud migrations with assessment-first planning, managed cutover, and post-launch optimization.',
    href: '/work',
    ctaLabel: 'View Case Studies',
  },
  faq: {
    title: 'Questions About Cloud Migration',
    items: cloudMigrationMainFaqs,
  },
  finalCta: {
    title: 'Migrate to the Cloud with a Planned Cutover.',
    description:
      'Tell us about your workloads and target cloud. We will assess first, plan the path per workload, manage cutover disruption, and improve cloud cost predictability.',
    ctaLabel: 'Talk to Our Cloud Team',
  },
}

function buildCityPage(config: {
  citySlug: string
  cityName: string
  description: string
  trustLine: string
  painItems: CloudMigrationPageConfig['painPoints']['items']
  servicesDescription: string
  differentiatorsTitle: string
  differentiators: CloudMigrationPageConfig['differentiators']['items']
  finalTitle: string
  finalDescription: string
}) {
  return {
    hero: {
      breadcrumbLabel: `Cloud Migration in ${config.cityName}`,
      badge: `Cloud Migration · ${config.cityName}`,
      heading: `Cloud Migration Services Company in ${config.cityName}`,
      description: config.description,
      bullets: CITY_CLOUD_BULLETS,
      ctaLabel: 'Talk to Our Cloud Team',
      ctaMicrocopy: CITY_GUARANTEE_SENIOR,
      trustStats,
    },
    trustLine: config.trustLine,
    painPoints: {
      title: 'Why Cloud Migrations Can Go Wrong',
      description:
        'Migration challenges often begin when workloads are moved before dependencies, architecture, and target-state requirements are fully assessed.',
      items: config.painItems,
      footer:
        'These risks can be reduced by assessing first, planning the path per workload, protecting availability, and right-sizing before cutover.',
    },
    services: {
      title: `Our Cloud & Platform Services in ${config.cityName}`,
      description: config.servicesDescription,
      items: cityServices(config.citySlug),
    },
    differentiators: {
      title: config.differentiatorsTitle,
      items: config.differentiators,
    },
    process: {
      title: 'How We Migrate',
      steps: processSteps,
    },
    techStack,
    caseStudy: {
      title: `Review Cloud Migration Work for ${config.cityName} Teams`,
      description:
        'See how Syntecho supports cloud migrations with assessment-first planning, managed cutover, and post-launch optimization.',
      href: '/work',
      ctaLabel: 'View Case Studies',
    },
    faq: {
      title: `Questions About Cloud Migration in ${config.cityName}`,
      items: cityFaqs(),
    },
    finalCta: {
      title: config.finalTitle,
      description: config.finalDescription,
      ctaLabel: 'Talk to Our Cloud Team',
    },
  } satisfies CloudMigrationPageConfig
}

export const cloudMigrationCityPages: Record<string, CloudMigrationPageConfig> = {
  chicago: buildCityPage({
    citySlug: 'chicago',
    cityName: 'Chicago',
    description:
      'A rushed lift-and-shift can create downtime, unexpected costs, and workload compatibility issues. Syntecho supports cloud migrations for Chicago companies through an assessment-first approach, then selects the appropriate path for each workload moving to AWS, Azure, or GCP.',
    trustLine: CITY_CLOUD_TRUST_LINE,
    painItems: CITY_CLOUD_PAIN_ITEMS,
    servicesDescription:
      'Beyond migration — the software, data, security, and consulting services that help Chicago companies modernize cloud platforms.',
    differentiatorsTitle: 'Why Chicago Companies Choose Our Cloud Migration',
    differentiators,
    finalTitle: 'Migrate to the Cloud in Chicago with a Planned Cutover.',
    finalDescription:
      'Tell us about your workloads and target cloud. We will assess first, plan the path per workload, manage cutover disruption, and improve cloud cost predictability.',
  }),
  cleveland: buildCityPage({
    citySlug: 'cleveland',
    cityName: 'Cleveland',
    description:
      'A rushed lift-and-shift can create downtime, unexpected costs, and workload compatibility issues. Syntecho supports cloud migrations for Cleveland companies through an assessment-first approach, then selects the appropriate path for each workload moving to AWS, Azure, or GCP.',
    trustLine: CITY_CLOUD_TRUST_LINE,
    painItems: CITY_CLOUD_PAIN_ITEMS,
    servicesDescription:
      'Beyond migration — the software, data, security, and consulting services that help Cleveland companies modernize cloud platforms.',
    differentiatorsTitle: 'Why Cleveland Companies Choose Our Cloud Migration',
    differentiators,
    finalTitle: 'Migrate to the Cloud in Cleveland with a Planned Cutover.',
    finalDescription:
      'Tell us about your workloads and target cloud. We will assess first, plan the path per workload, manage cutover disruption, and improve cloud cost predictability.',
  }),
  dallas: buildCityPage({
    citySlug: 'dallas',
    cityName: 'Dallas',
    description:
      'Dallas teams may need cloud infrastructure that can support continued growth without unnecessary disruption, unexpected costs, or workload compatibility issues. Syntecho supports cloud migrations for Dallas companies through an assessment-first approach, then selects the appropriate path for each workload moving to AWS, Azure, or GCP.',
    trustLine: CITY_CLOUD_TRUST_LINE,
    painItems: [
      { title: 'Downtime during cutover.', description: 'A rushed move can disrupt systems during a critical stage of growth.' },
      { title: 'Unexpected cloud costs.', description: 'Lift-and-shift without right-sizing can increase costs after go-live.' },
      { title: 'Workloads that require a different path.', description: 'Some applications benefit from replatforming or refactoring rather than a direct copy, particularly when future scalability matters.' },
      painItems[3],
    ],
    servicesDescription:
      'Beyond migration — the software, data, security, and consulting services that help Dallas companies modernize cloud platforms.',
    differentiatorsTitle: 'Why Dallas Companies Choose Our Cloud Migration',
    differentiators: [
      { title: 'Assessment-First', description: 'We plan the path per workload before moving anything.' },
      { title: 'Planned Cutover', description: 'Migration waves and validation designed to limit disruption.' },
      { title: 'Cost Planning', description: 'Right-sizing and optimization to improve cloud cost predictability as capacity grows.' },
      { title: 'Portability & Exit Planning', description: 'Portable architecture and documented exit considerations.' },
    ],
    finalTitle: 'Migrate to the Cloud in Dallas with a Planned Cutover.',
    finalDescription:
      'Tell us about your workloads and target cloud. We’ll assess first, plan the path per workload, manage cutover disruption, and improve cloud cost predictability.',
  }),
  houston: buildCityPage({
    citySlug: 'houston',
    cityName: 'Houston',
    description:
      'A rushed lift-and-shift can create downtime, unexpected costs, and workload compatibility issues. Syntecho supports cloud migrations for Houston companies through an assessment-first approach, then selects the appropriate path for each workload moving to AWS, Azure, or GCP.',
    trustLine: CITY_CLOUD_TRUST_LINE,
    painItems: CITY_CLOUD_PAIN_ITEMS,
    servicesDescription:
      'Beyond migration — the software, data, security, and consulting services that help Houston companies modernize cloud platforms.',
    differentiatorsTitle: 'Why Houston Companies Choose Our Cloud Migration',
    differentiators,
    finalTitle: 'Migrate to the Cloud in Houston with a Planned Cutover.',
    finalDescription:
      'Tell us about your workloads and target cloud. We will assess first, plan the path per workload, manage cutover disruption, and improve cloud cost predictability.',
  }),
  'new-york': buildCityPage({
    citySlug: 'new-york',
    cityName: 'New York',
    description:
      'A rushed lift-and-shift can create downtime, unexpected costs, and workload compatibility issues. Syntecho supports cloud migrations for New York companies through an assessment-first approach, then selects the appropriate path for each workload moving to AWS, Azure, or GCP.',
    trustLine: CITY_CLOUD_TRUST_LINE,
    painItems: CITY_CLOUD_PAIN_ITEMS,
    servicesDescription:
      'Beyond migration — the software, data, security, and consulting services that help New York companies modernize cloud platforms.',
    differentiatorsTitle: 'Why New York Companies Choose Our Cloud Migration',
    differentiators,
    finalTitle: 'Migrate to the Cloud in New York with a Planned Cutover.',
    finalDescription:
      'Tell us about your workloads and target cloud. We will assess first, plan the path per workload, manage cutover disruption, and improve cloud cost predictability.',
  }),
}

export const cloudMigrationSmallBusinessPageConfig: CloudMigrationPageConfig = {
  hero: {
    breadcrumbLabel: 'Cloud Migration · Small Business',
    badge: 'Cloud Migration · Small Business',
    heading: 'Small Business Cloud Migration Company in the USA',
    description:
      'A small business may not need an enterprise-scale cloud program, but the migration still requires planning to avoid disruption, unexpected costs, and workload issues. Syntecho provides cloud migration for small business through a right-sized, assessment-first approach, then selects the appropriate path for each workload moving to AWS, Azure, or GCP.',
    bullets: [
      'Right-sized migration to AWS, Azure, or GCP',
      'Rehost, replatform, or refactor based on each workload',
      'No dedicated in-house cloud team required, with clear cost planning',
    ],
    ctaLabel: 'Talk to Our Cloud Team',
    ctaMicrocopy: 'Senior cloud engineers  ·  Planned cutover  ·  Free migration assessment',
    trustStats: smallBusinessTrustStats,
  },
  trustLine:
    'A cloud migration delivers value when availability, security, and cloud costs remain controlled, so we plan for all three before moving workloads.',
  painPoints: {
    title: 'Why Cloud Migrations Can Go Wrong',
    description:
      'Migration challenges often begin when workloads are moved before dependencies, architecture, and target-state requirements are fully assessed.',
    items: [
      { title: 'Downtime during cutover.', description: 'A rushed move can disrupt systems during a critical operating window.' },
      { title: 'Unexpected cloud costs.', description: 'Without right-sizing, cloud costs can increase after go-live and become difficult for a small business to manage.' },
      painItems[2],
      painItems[3],
    ],
    footer:
      'These risks can be reduced by assessing first, planning the path per workload, protecting availability, and right-sizing before cutover.',
  },
  services: {
    title: 'Cloud & Platform Services for Small Businesses',
    description:
      'Beyond migration — the support, data, integration, and practical automation services that help small businesses modernize without extra overhead.',
    items: smallBusinessServices,
  },
  differentiators: {
    title: 'Why Small Businesses Choose Our Cloud Migration',
    items: smallBusinessDifferentiators,
  },
  process: {
    title: 'How We Migrate',
    steps: processSteps,
  },
  techStack,
  caseStudy: {
    title: 'Review Small Business Cloud Migration Work',
    description:
      'See how Syntecho supports right-sized cloud migrations with assessment-first planning, managed cutover, and ongoing optimization.',
    href: '/work',
    ctaLabel: 'View Case Studies',
  },
  faq: {
    title: 'Questions About Cloud Migration for Small Business',
    items: cloudMigrationSmallBusinessFaqs,
  },
  finalCta: {
    title: 'Move Your Small Business to the Cloud with a Right-Sized Plan.',
    description:
      'Tell us about your workloads and target cloud. We will assess first, plan the path per workload, manage cutover disruption, and improve cloud cost predictability.',
    ctaLabel: 'Talk to Our Cloud Team',
  },
}
