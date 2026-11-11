import { Briefcase, Building2, Cloud, Database, Globe, HeartPulse, Layers3, Shield, Smartphone } from 'lucide-react';
import type { ITOutsourcingPageConfig } from '@/components/it-outsourcing/it-outsourcing-page';

const commonTechStack = {
  title: 'Technologies and Platforms We Use',
  tabs: [
    { label: 'Frontend', items: ['React', 'Next.js', 'Vue', 'TypeScript'] },
    { label: 'Backend', items: ['Node.js', 'Python', 'Java', 'Go', '.NET'] },
    { label: 'Mobile', items: ['React Native', 'Swift', 'Kotlin', 'Flutter'] },
    { label: 'Data / APIs', items: ['PostgreSQL', 'MongoDB', 'REST', 'GraphQL'] },
    { label: 'Cloud / DevOps', items: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'CI/CD'] },
    { label: 'Collaboration', items: ['Jira', 'Slack', 'GitHub', 'GitLab', 'your tools'] },
  ],
};

const healthcareTechStack = {
  title: 'Technologies and Platforms We Use',
  tabs: [
    { label: 'Frontend', items: ['React', 'Next.js', 'Vue', 'TypeScript'] },
    { label: 'Backend', items: ['Node.js', 'Python', 'Java', 'Go', '.NET'] },
    { label: 'Mobile', items: ['React Native', 'Swift', 'Kotlin', 'Flutter'] },
    { label: 'Data / APIs / Standards', items: ['PostgreSQL', 'MongoDB', 'REST', 'GraphQL', 'FHIR', 'HL7'] },
    { label: 'Cloud / DevOps', items: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'CI/CD'] },
    { label: 'Collaboration', items: ['Jira', 'Slack', 'GitHub', 'GitLab', 'your tools'] },
  ],
};

const commonPainPoints = [
  {
    title: 'Hiring can be slow and costly.',
    description: 'Building an in-house team can take months and delay growth.',
  },
  {
    title: 'Capacity and skill gaps.',
    description: 'You may need specialized skills or additional capacity for a limited period.',
  },
  {
    title: 'Concerns about control.',
    description: 'Some outsourcing models provide limited visibility into what is being built.',
  },
  {
    title: 'Hidden costs and vendor lock-in.',
    description: 'Vague scopes and rigid contracts can increase costs beyond the quoted rate.',
  },
];

const commonDifferentiators = [
  {
    title: 'Flexible Engagement',
    description: 'A dedicated team, staff augmentation, or project-based delivery based on your needs.',
  },
  { title: 'Senior Talent', description: 'Experienced engineers matched to the work.' },
  { title: 'Full Visibility', description: 'Your tools, your standups, your board, real progress you can see.' },
  { title: 'Transparent & Yours', description: 'Clear pricing, defined ownership, and code and IP handover.' },
];

const smallBusinessDifferentiators = [
  { title: 'Right-Sized', description: 'Right-sized support without unnecessary enterprise overhead.' },
  { title: 'Senior Talent', description: 'Experienced engineers matched to the work.' },
  { title: 'Full Visibility', description: 'Your tools, your standups, your board, real progress you can see.' },
  { title: 'Clear Pricing', description: 'Predictable costs, defined terms, and clear ownership.' },
];

const healthcareDifferentiators = [
  {
    title: 'Flexible Engagement',
    description: 'A dedicated team, staff augmentation, or project-based delivery based on your needs.',
  },
  { title: 'Healthcare-Aware', description: 'Engineers who understand EHR, integration, and compliance.' },
  { title: 'Full Visibility', description: 'Your tools, your standups, your board, real progress you can see.' },
  { title: 'HIPAA-Conscious', description: 'PHI under a BAA, access controls, and audit trails.' },
];

const commonProcess = [
  {
    number: '01',
    title: 'Scoping & Model Fit',
    description: 'We scope the work and recommend the engagement model. Deliverable: plan, model, and estimate.',
  },
  {
    number: '02',
    title: 'Team Match & Onboarding',
    description: 'We match senior talent and integrate with your tools. Deliverable: team and working agreement.',
  },
  {
    number: '03',
    title: 'Deliver in Sprints',
    description: 'We work in sprints with standups and demos. Deliverable: working output every sprint.',
  },
  {
    number: '04',
    title: 'QA & Review',
    description: 'Testing and review to your standards. Deliverable: production-ready output.',
  },
  {
    number: '05',
    title: 'Run, Support & Handover',
    description:
      'We provide support, iteration, and full handover. Deliverable: ongoing delivery, IP handover, and support under the agreed SLA.',
  },
];

const healthcareProcess = [
  {
    number: '01',
    title: 'Scoping, PHI & Model Fit',
    description:
      'We scope the work and PHI/BAA requirements, then recommend the engagement model. Deliverable: plan, model, and required BAA terms.',
  },
  commonProcess[1],
  commonProcess[2],
  commonProcess[3],
  commonProcess[4],
];

const mainTrustStats = [
  { value: '50+ Projects Delivered', valueClassName: 'text-xl md:text-2xl' },
  { value: 'Your IP: Full Ownership & Control', valueClassName: 'text-base md:text-lg' },
  { value: 'Flexible Engagement Models', valueClassName: 'text-base md:text-lg' },
  { value: '4.9 Client Rating', valueClassName: 'text-base md:text-lg' },
];

const cityTrustStats = [
  { value: '50+ Projects Delivered', valueClassName: 'text-lg md:text-xl' },
  { value: 'Capacity-First  IT Teams Without In-House Hiring', valueClassName: 'text-base md:text-lg' },
  { value: 'Full-Range  Managed · Dedicated Teams · Staff Aug · Support', valueClassName: 'text-base md:text-lg' },
];

const cityTechStackTabs = [
  { label: 'Managed IT / Ops', items: ['Monitoring', 'infrastructure management', 'ITSM', 'help desk'] },
  { label: 'Software / Backend', items: ['Node.js', 'Python', 'Java', '.NET', 'Go'] },
  { label: 'Frontend / Mobile', items: ['React', 'Angular', 'Vue', 'React Native', 'TypeScript'] },
  { label: 'Cloud / DevOps', items: ['AWS', 'Azure', 'GCP', 'Kubernetes', 'Docker', 'CI/CD'] },
  { label: 'Support / Help Desk', items: ['Datadog', 'Grafana', 'ITSM platforms', 'SSO with Okta or Auth0'] },
  { label: 'Security', items: ['Role-based access', 'encryption', 'audit logging'] },
] satisfies ITOutsourcingPageConfig['techStack']['tabs']

const healthcareTrustStats = [
  { value: '50+ Projects Delivered', valueClassName: 'text-xl md:text-2xl' },
  { value: 'HIPAA-Conscious: PHI under BAA', valueClassName: 'text-base md:text-lg' },
  { value: 'EHR · Integration · IT Work', valueClassName: 'text-base md:text-lg' },
  { value: '4.9 Client Rating', valueClassName: 'text-base md:text-lg' },
];

const smallBusinessTrustStats = [
  { value: '50+ Projects Delivered', valueClassName: 'text-xl md:text-2xl' },
  { value: 'Right-Sized Support for Small Teams', valueClassName: 'text-base md:text-lg' },
  { value: 'Clear Pricing & Ownership', valueClassName: 'text-base md:text-lg' },
  { value: '4.9 Client Rating', valueClassName: 'text-base md:text-lg' },
];

function mainServices() {
  return [
    {
      title: 'Offshore Software Development',
      description: 'Remote software teams and delivery capacity for scalable development.',
      href: '/offshore-software-development',
      icon: Globe,
    },
    {
      title: 'Web Development',
      description: 'Web applications, portals, and platforms built by experienced engineering teams.',
      href: '/web-development',
      icon: Globe,
    },
    {
      title: 'Mobile App Development',
      description: 'Native and cross-platform apps delivered by dedicated software teams.',
      href: '/mobile-app-development',
      icon: Smartphone,
    },
    {
      title: 'SaaS & Product Engineering',
      description: 'Product teams for MVPs, multi-tenant platforms, and long-term SaaS growth.',
      href: '/saas-development',
      icon: Layers3,
    },
    {
      title: 'Enterprise Software Development',
      description: 'Large-scale systems, integrations, and modernization for complex organizations.',
      href: '/enterprise-software-development',
      icon: Building2,
    },
    {
      title: 'IT Consulting',
      description: 'Architecture, delivery planning, and technical guidance for software projects.',
      href: '/it-consulting',
      icon: Briefcase,
    },
  ];
}

function cityServices(citySlug: string, cityName: string) {
  return [
    {
      title: 'Offshore Software Development',
      description: 'Remote software teams and delivery capacity for scalable development.',
      href: `/offshore-software-development/${citySlug}`,
      icon: Globe,
    },
    {
      title: 'Web Development',
      description: 'Web applications, portals, and platforms built by experienced engineering teams.',
      href: `/web-development/${citySlug}`,
      icon: Globe,
    },
    {
      title: 'Mobile App Development',
      description: 'Native and cross-platform apps delivered by dedicated software teams.',
      href: `/mobile-app-development/${citySlug}`,
      icon: Smartphone,
    },
    {
      title: 'SaaS & Product Engineering',
      description: 'Product teams for MVPs, multi-tenant platforms, and long-term SaaS growth.',
      href: `/saas-development/${citySlug}`,
      icon: Layers3,
    },
    {
      title: 'Enterprise Software Development',
      description: 'Large-scale systems, integrations, and modernization for complex organizations.',
      href: `/enterprise-software-development/${citySlug}`,
      icon: Building2,
    },
    {
      title: 'IT Consulting',
      description: `Architecture, delivery planning, and technical guidance for software projects serving ${cityName.toLowerCase()} teams.`,
      href: `/it-consulting/${citySlug}`,
      icon: Briefcase,
    },
  ];
}

function documentCityServices(citySlug: string, cityName: string) {
  return [
    {
      title: 'Offshore Software Development',
      description: 'Build dedicated remote development teams for scalable, cost-effective product delivery and long-term technical support.',
      href: `/offshore-software-development/${citySlug}`,
      icon: Globe,
    },
    {
      title: 'IT Services',
      description: 'Support infrastructure, applications, integrations, monitoring, maintenance, and everyday technology operations.',
      href: `/it-services/${citySlug}`,
      icon: Briefcase,
    },
    {
      title: 'IT Consulting',
      description: 'Define technology priorities, architecture, resource requirements, and a practical implementation roadmap.',
      href: `/it-consulting/${citySlug}`,
      icon: Briefcase,
    },
    {
      title: 'Enterprise Software Development',
      description: 'Design and build organization-wide systems that connect workflows, applications, departments, and operational data.',
      href: `/enterprise-software-development/${citySlug}`,
      icon: Building2,
    },
    {
      title: 'Cloud Migration',
      description: 'Move applications, infrastructure, and business data to secure and scalable cloud environments.',
      href: `/cloud-migration/${citySlug}`,
      icon: Cloud,
    },
    {
      title: 'IT Security Services',
      description: 'Protect outsourced operations, business systems, infrastructure, and sensitive organizational data.',
      href: `/it-security-services/${citySlug}`,
      icon: Shield,
    },
  ];
}

function smallBusinessServices() {
  return [
    {
      title: 'IT Support',
      description: 'Ongoing technical support to keep day-to-day systems and teams running.',
      href: '/it-support/small-business',
      icon: Briefcase,
    },
    {
      title: 'Cloud Migration',
      description: 'Move systems to the cloud and reduce infrastructure cost and maintenance.',
      href: '/cloud-migration/small-business',
      icon: Cloud,
    },
    {
      title: 'Data Analytics',
      description: 'Turn business, sales, and operations data into clear reporting.',
      href: '/data-analytics/small-business',
      icon: Database,
    },
    {
      title: 'Odoo Integration',
      description: 'Connect CRM, inventory, accounting, and operations on one affordable platform.',
      href: '/odoo-integration/small-business',
      icon: Building2,
    },
    {
      title: 'Web Development',
      description: 'Build or improve web platforms that support growth and customer acquisition.',
      href: '/web-development/small-business',
      icon: Globe,
    },
    {
      title: 'AI Consulting',
      description: 'Practical, low-risk ways to automate repetitive work and improve operations.',
      href: '/ai-consulting/small-business',
      icon: Briefcase,
    },
  ];
}

function healthcareServices() {
  return [
    {
      title: 'Healthcare Software Development',
      description: 'Custom clinical, patient, and operational platforms for healthcare organizations.',
      href: '/healthcare-software-development',
      icon: HeartPulse,
    },
    {
      title: 'IT Consulting',
      description: 'Compliance-aware technology strategy, architecture, and delivery advisory.',
      href: '/it-consulting/healthcare-software',
      icon: Briefcase,
    },
    {
      title: 'Data Analytics',
      description: 'Clinical, operational, and population health reporting.',
      href: '/data-analytics/healthcare-software',
      icon: Database,
    },
    {
      title: 'Web Development',
      description: 'Patient portals, provider dashboards, and care-team platforms.',
      href: '/web-development/healthcare-software',
      icon: Globe,
    },
    {
      title: 'Mobile App Development',
      description: 'Patient, provider, and care-team apps built for healthcare workflows.',
      href: '/mobile-app-development/healthcare-software',
      icon: Smartphone,
    },
    {
      title: 'ERP for Healthcare',
      description: 'Unify clinical operations, finance, and supply on one system.',
      href: '/erp/healthcare-software',
      icon: Building2,
    },
  ];
}

export const itOutsourcingMainFaqs = [
  {
    question: 'What is IT outsourcing, versus managed IT, offshore, consulting, or staff augmentation?',
    answer:
      'IT outsourcing means delegating IT and software work to an external team through a dedicated team, staff augmentation, or project-based engagement while you retain control. The model is location-neutral and may be onshore, nearshore, or offshore. Managed IT refers to one partner running IT on an ongoing basis, offshore describes where the team is located, consulting focuses on advice rather than delivery, and staff augmentation is one outsourcing model rather than a separate category.',
  },
  {
    question: 'Which engagement models do you offer?',
    answer:
      'We offer three models: a dedicated team focused on your product, staff augmentation in which senior engineers join your existing team, and project-based delivery of a scoped build from start to finish. We recommend the model that fits the work during scoping, and it can change as your needs evolve.',
  },
  {
    question: 'What can we outsource?',
    answer:
      'Software development, QA, DevOps and cloud, and support and maintenance. You can outsource a whole function or a slice of one, for a defined period or ongoing. We scope exactly what you want to hand off and what stays in-house so the boundary is clear.',
  },
  {
    question: 'Do you offer onshore, offshore, or nearshore?',
    answer:
      'We support onshore, nearshore, and offshore delivery. Outsourcing is location-neutral, so we match the location to your budget, overlap needs, and operating preferences. For offshore delivery specifically, we have a dedicated offshore practice with senior engineers and real timezone overlap; location is one choice within the broader outsourcing model.',
  },
  {
    question: 'How do we keep control and visibility?',
    answer:
      'We work in your existing tools, including Slack, Jira, and your repositories, with daily standups and a visible delivery board. Because control and visibility are common outsourcing concerns, progress remains transparent throughout delivery rather than appearing only near the deadline.',
  },
  {
    question: 'Who owns the code and IP?',
    answer:
      'Under the agreed contract, you own the code, software, and IP, and we hand over the repositories and documentation. Pricing, ownership, and handover terms are defined from the start so responsibilities are clear and the project is not dependent on our systems.',
  },
  {
    question: 'How much does it cost, and how much will we save?',
    answer:
      'Costs depend on scope, engagement model, and team size, so we define the work before quoting rather than promising a fixed savings percentage. Outsourcing can offer a cost advantage over building the same team in-house, but the value depends on quality and avoiding rework. That is why we prioritize senior talent and delivery standards rather than the lowest possible rate.',
  },
  {
    question: 'How do we start?',
    answer:
      'Start with a free scoping consultation. Tell us what you need done and how you want to work. We will recommend the engagement model, match senior talent, and propose a plan before you commit. We respond within one business day.',
  },
];

function cityFaqs(cityName: string) {
  return [
    {
      question: 'What is IT outsourcing, versus managed IT, offshore, consulting, or staff augmentation?',
      answer:
        'IT outsourcing means delegating IT and software work to an external team through a dedicated team, staff augmentation, or project-based engagement while you retain control. The model is location-neutral and may be onshore, nearshore, or offshore. Managed IT refers to one partner running IT on an ongoing basis, offshore describes where the team is located, consulting focuses on advice rather than delivery, and staff augmentation is one outsourcing model rather than a separate category.',
    },
    {
      question: 'Which engagement models do you offer?',
      answer: `We offer three models: a dedicated team focused on your product, staff augmentation in which senior engineers join your existing ${cityName} team, and project-based delivery of a scoped build from start to finish. We recommend the model that fits the work during scoping, and it can change as your needs evolve.`,
    },
    {
      question: 'What can we outsource?',
      answer:
        'Software development, QA, DevOps and cloud, and support and maintenance. You can outsource a whole function or a slice of one, for a defined period or ongoing. We scope exactly what you want to hand off and what stays in-house so the boundary is clear.',
    },
    {
      question: 'Do you offer onshore, offshore, or nearshore?',
      answer:
        'We support onshore, nearshore, and offshore delivery. Because outsourcing is location-neutral, the location can be matched to your budget, overlap requirements, and operating preferences. For offshore delivery specifically, we have a dedicated practice with senior engineers and real timezone overlap; location is one choice within the broader outsourcing model.',
    },
    {
      question: 'How do we keep control and visibility?',
      answer:
        'We work in your existing tools, including Slack, Jira, and your repositories, with daily standups and a visible delivery board. Because control and visibility are common outsourcing concerns, progress remains transparent throughout delivery rather than appearing only near the deadline.',
    },
    {
      question: 'Who owns the code and IP?',
      answer:
        'Under the agreed contract, you own the code, software, and IP, and we hand over the repositories and documentation. Pricing, ownership, and handover terms are defined from the start so responsibilities are clear and the project is not dependent on our systems.',
    },
    {
      question: 'How much does it cost, and how much will we save?',
      answer:
        'Costs depend on scope, engagement model, and team size, so we define the work before quoting rather than promising a fixed savings percentage. Outsourcing can offer a cost advantage over building the same team in-house, but the value depends on quality and avoiding rework. That is why we prioritize senior talent and delivery standards rather than the lowest possible rate.',
    },
    {
      question: 'How do we start?',
      answer:
        'Start with a free scoping consultation. Tell us what you need done and how you want to work. We will recommend the engagement model, match senior talent, and propose a plan before you commit. We respond within one business day.',
    },
  ];
}

export const itOutsourcingSmallBusinessFaqs = [
  {
    question: 'What is IT outsourcing, versus managed IT, offshore, consulting, or staff augmentation?',
    answer:
      'IT outsourcing means delegating IT and software work to an external team through a dedicated team, staff augmentation, or project-based engagement while you retain control. The model is location-neutral and may be onshore, nearshore, or offshore. Managed IT refers to one partner running IT on an ongoing basis, offshore describes where the team is located, consulting focuses on advice rather than delivery, and staff augmentation is one outsourcing model rather than a separate category.',
  },
  {
    question: 'Which engagement models do you offer?',
    answer:
      'We offer three models: a dedicated team, staff augmentation in which senior engineers join your team, and project-based delivery of a scoped build from start to finish. For a small business, the engagement is often lighter, combining outsourced support with software help as needed, and it can change as the business grows.',
  },
  {
    question: 'What can we outsource?',
    answer:
      'IT support, software development, QA, DevOps and cloud, and support and maintenance. A small business usually starts with day-to-day support plus occasional software help, and can add more when it makes sense. We scope exactly what you want to hand off so the boundary is clear.',
  },
  {
    question: 'Do you offer onshore, offshore, or nearshore?',
    answer:
      'We support onshore, nearshore, and offshore delivery. Because outsourcing is location-neutral, the location can be matched to your budget, overlap requirements, and operating preferences. For offshore delivery specifically, we have a dedicated practice; location is one choice within the broader outsourcing model.',
  },
  {
    question: 'How do we keep control and visibility?',
    answer:
      'We work in your existing tools, including Slack, email, and your delivery board, so progress remains visible. Because control and cost visibility are common concerns for small business owners, you can see what is being worked on and how the engagement is tracking.',
  },
  {
    question: 'Who owns the code and IP?',
    answer:
      'Under the agreed contract, you own the code, software, and IP, and we hand over the relevant repositories and documentation. Pricing, ownership, and handover terms are defined from the start so responsibilities are clear and the engagement is not dependent on our systems.',
  },
  {
    question: 'How much does it cost for a small business?',
    answer:
      'Costs depend on how much support you need and the engagement model, so we right-size the scope and provide a clear quote rather than promising a fixed savings percentage. For a small business, the goal is predictable cost and reliable support, not simply the lowest hourly rate.',
  },
  {
    question: 'How do we start?',
    answer:
      'Start with a free scoping consultation. Tell us what you need done and how you want to work. We will recommend a right-sized engagement, match senior talent, and provide clear pricing before you commit. We respond within one business day.',
  },
];

export const itOutsourcingHealthcareFaqs = [
  {
    question: 'What is healthcare IT outsourcing, versus building healthcare software, analytics, or managed IT?',
    answer:
      'Healthcare IT outsourcing means delegating healthcare software, integration, and IT work to an external team through a dedicated team, staff augmentation, or project-based engagement while you retain control. The model is location-neutral and HIPAA-conscious. Building an EHR, telehealth platform, patient portal, or other healthcare product is healthcare software development; analytics on healthcare data is a separate service; and one partner running IT on an ongoing basis is managed IT. This page focuses on outsourcing the work through the engagement model and location that fit.',
  },
  {
    question: 'Which engagement models do you offer?',
    answer:
      'We offer three models: a dedicated team focused on your product, staff augmentation in which senior engineers join your existing team, and project-based delivery of a scoped build or integration from start to finish. We recommend the model that fits the work during scoping, and it can change as your needs evolve.',
  },
  {
    question: 'What can we outsource?',
    answer:
      'Healthcare software development, EHR and systems integration, QA, DevOps and cloud, and IT support and maintenance. You can outsource a whole function or a slice of one, for a defined period or ongoing. We scope exactly what you want to hand off and what stays in-house so the boundary is clear.',
  },
  {
    question: 'Do you offer onshore, offshore, or nearshore?',
    answer:
      'We support onshore, nearshore, and offshore delivery. Because outsourcing is location-neutral, the location can be matched to your budget, overlap requirements, operating preferences, and PHI handling needs. For offshore delivery specifically, we have a dedicated practice; location is one choice within the broader outsourcing model.',
  },
  {
    question: 'How do we keep control and visibility?',
    answer:
      'We work in your existing tools, including Slack, Jira, and your repositories, with daily standups and a visible delivery board. Because control and visibility are common outsourcing concerns, progress remains transparent throughout delivery rather than appearing only near the deadline.',
  },
  {
    question: 'Do you handle PHI and HIPAA?',
    answer:
      'When an engagement involves PHI, handling requirements are defined under a Business Associate Agreement, with appropriate access controls and audit trails included in the scope. We describe the approach as HIPAA-conscious rather than claiming certification, and confirm the specific requirements for your organization before PHI is accessed. We build and support software; we do not make medical or clinical decisions.',
  },
  {
    question: 'What factors affect the cost of healthcare IT outsourcing?',
    answer:
      'Costs depend on scope, engagement model, team size, and PHI handling requirements, so we define the work before quoting rather than promising a fixed savings percentage. Outsourcing can offer a cost advantage over building the same team in-house, but the value depends on quality, avoiding rework, and applying the required PHI controls. That is why we prioritize senior, healthcare-aware talent rather than the lowest possible rate.',
  },
  {
    question: 'How do we start?',
    answer:
      'Start with a free scoping consultation. Tell us what you need done and how you want to work. We will recommend the engagement model, define PHI and BAA requirements, match senior talent, and propose a plan before you commit. We respond within one business day.',
  },
];

export const itOutsourcingMainPageConfig: ITOutsourcingPageConfig = {
  hero: {
    breadcrumbLabel: 'IT Outsourcing',
    badge: 'IT Outsourcing',
    heading: 'IT Outsourcing Company in United States',
    description:
      'Hiring in-house can be slow and costly, while outsourcing can raise concerns about control and consistency. Syntecho is an IT outsourcing company that helps you outsource software and IT work through the engagement model that fits, with senior talent and full visibility.',
    bullets: [
      'Flexible models: dedicated team, staff augmentation, or project-based',
      'Outsource development, QA, DevOps, or support',
      'Senior talent, your tools, your control and IP',
    ],
    ctaLabel: 'Talk to Us About Outsourcing',
    ctaMicrocopy: 'Senior talent  ·  Flexible engagement  ·  Free scoping consultation',
    trustStats: mainTrustStats,
  },
  trustLine:
    'Outsourcing is most effective when quality remains consistent and you retain control, so we build for visibility rather than a simple handoff.',
  painPoints: {
    title: 'Why Teams Outsource IT (and What They Worry About)',
    description:
      'In-house teams have real constraints, but companies often hesitate to outsource because of concerns about control, quality, and hidden costs.',
    items: commonPainPoints,
    footer:
      'The right outsourcing model addresses both sides through flexible engagement, senior talent, transparent pricing, and full visibility.',
  },
  services: {
    title: 'Our Software Delivery Services',
    description:
      'Beyond outsourcing — the offshore teams, engineering, consulting, and product services that help you scale delivery.',
    items: mainServices(),
  },
  differentiators: {
    title: 'Why Companies Choose Our IT Outsourcing',
    items: commonDifferentiators,
  },
  process: {
    title: 'How We Work',
    steps: commonProcess,
  },
  techStack: commonTechStack,
  caseStudy: {
    title: 'Review Outsourced Delivery and Dedicated Team Work',
    description:
      'See how Syntecho supports software delivery with senior talent, visible execution, and long-term code ownership.',
    href: '/work',
    ctaLabel: 'View Case Studies',
  },
  faq: {
    title: 'Questions About IT Outsourcing',
    items: itOutsourcingMainFaqs,
  },
  finalCta: {
    title: 'Outsource Your IT with Greater Visibility and Control.',
    description:
      'Tell us what you need done and how you want to work. We will recommend the engagement model, match senior talent, and keep you in control with your code and IP.',
    ctaLabel: 'Talk to Us About Outsourcing',
  },
};

function cityConfig(citySlug: string, cityName: string): ITOutsourcingPageConfig {
  return {
    hero: {
      breadcrumbLabel: `IT Outsourcing in ${cityName}`,
      badge: `IT Outsourcing · ${cityName}`,
      heading: `IT Outsourcing Company in ${cityName}`,
      description: `${cityName} teams may need additional IT and engineering capacity without a lengthy hiring cycle, while outsourcing can raise concerns about control and consistency. Syntecho is an IT outsourcing company serving ${cityName} teams, helping you outsource software and IT work through the engagement model that fits, with senior talent and full visibility.`,
      bullets: [
        'Flexible models: dedicated team, staff augmentation, or project-based',
        'Outsource development, QA, DevOps, or support',
        'Senior talent, your tools, your control and IP',
      ],
      ctaLabel: 'Talk to Us About Outsourcing',
      ctaMicrocopy: 'Senior talent  ·  Flexible engagement  ·  Free scoping consultation',
      trustStats: mainTrustStats,
    },
    trustLine:
      'Outsourcing is most effective when quality remains consistent and you retain control, so we build for visibility rather than a simple handoff.',
    painPoints: {
      title: 'Why Teams Outsource IT (and What They Worry About)',
      description:
        'In-house teams have real constraints, but companies often hesitate to outsource because of concerns about control, quality, and hidden costs.',
      items: commonPainPoints,
      footer:
        'The right outsourcing model addresses both sides through flexible engagement, senior talent, transparent pricing, and full visibility.',
    },
    services: {
      title: `Our Software Delivery Services in ${cityName}`,
      description: `Beyond outsourcing — the offshore teams, engineering, consulting, and product services that help ${cityName} companies scale delivery.`,
      items: cityServices(citySlug, cityName),
    },
    differentiators: {
      title: `Why ${cityName} Companies Choose Our IT Outsourcing`,
      items: commonDifferentiators,
    },
    process: {
      title: 'How We Work',
      steps: commonProcess,
    },
    techStack: commonTechStack,
    caseStudy: {
      title: `Review Outsourced Delivery Work for ${cityName} Teams`,
      description:
        'See how Syntecho supports software delivery with senior talent, visible execution, and long-term code ownership.',
      href: '/work',
      ctaLabel: 'View Case Studies',
    },
    faq: {
      title: `Questions About IT Outsourcing in ${cityName}`,
      items: cityFaqs(cityName),
    },
    finalCta: {
      title: `Outsource Your IT in ${cityName} with Greater Visibility and Control.`,
      description:
        'Tell us what you need done and how you want to work. We will recommend the engagement model, match senior talent, and keep you in control with your code and IP.',
      ctaLabel: 'Talk to Us About Outsourcing',
    },
  };
}

function documentCityConfig(config: {
  citySlug: string
  cityName: string
  heroHeading: string
  heroDescription: string
  heroBullets: string[]
  trustStat4?: string
  trustSummary: string
  trustLine: string
  painDescription: string
  painItems: ITOutsourcingPageConfig['painPoints']['items']
  painFooter: string
  differentiatorsTitle: string
  differentiators: ITOutsourcingPageConfig['differentiators']['items']
  processDescription: string
  processSteps: ITOutsourcingPageConfig['process']['steps']
  techDescription: string
  faqItems: ITOutsourcingPageConfig['faq']['items']
  finalTitle: string
  finalDescription: string
}) : ITOutsourcingPageConfig {
  return {
    hero: {
      breadcrumbLabel: `IT Outsourcing in ${config.cityName}`,
      badge: `IT Outsourcing · ${config.cityName}`,
      heading: config.heroHeading,
      description: config.heroDescription,
      bullets: config.heroBullets,
      ctaLabel: 'Talk to Us About Outsourcing Your IT',
      ctaMicrocopy: 'Outsourced IT',
      trustStats: [
        ...cityTrustStats,
        {
          value: config.trustStat4 ?? 'Team Integration  Works in Your Tools and Processes',
          valueClassName: 'text-base md:text-lg',
        },
      ],
      trustSummary: config.trustSummary,
    },
    trustLine: config.trustLine,
    painPoints: {
      title: 'Why In-House IT Holds You Back',
      description: config.painDescription,
      items: config.painItems,
      footer: config.painFooter,
    },
    services: {
      title: `Outsourced Technology & Software Services in ${config.cityName}`,
      description:
        `Beyond IT outsourcing — the offshore development, managed services, consulting, enterprise, cloud, and security capabilities that help ${config.cityName} businesses extend their technology teams.`,
      items: documentCityServices(config.citySlug, config.cityName),
    },
    differentiators: {
      title: config.differentiatorsTitle,
      items: config.differentiators,
    },
    process: {
      title: 'How We Work',
      description: config.processDescription,
      steps: config.processSteps,
    },
    techStack: {
      title: 'Tools and Platforms We Work With',
      description: config.techDescription,
      tabs: cityTechStackTabs,
    },
    caseStudy: {
      title: 'Review Outsourced Delivery Across Operations, Engineering, and Support',
      description:
        'See how Syntecho helps companies extend internal teams with managed operations, dedicated engineers, and delivery models built around ownership, visibility, and continuity.',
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
      ctaLabel: 'Talk to Us About Outsourcing Your IT',
    },
  };
}

export const itOutsourcingCityPages: Record<string, ITOutsourcingPageConfig> = {
  orlando: documentCityConfig({
    citySlug: 'orlando',
    cityName: 'Orlando',
    heroHeading: 'Outsourced IT Services in Orlando',
    heroDescription:
      'Hiring IT people one at a time is slow, and a single resignation can leave whole systems without an owner. Syntecho is an Orlando IT outsourcing company that takes on the IT work you do not want to staff in-house, from running daily operations to adding engineers to a product team.',
    heroBullets: [
      'Managed operations and support for the systems your business uses',
      'Dedicated development teams or individual engineers who join your team',
      'One contract covering both areas, scoped to the work you hand over',
    ],
    trustSummary:
      'You decide which IT functions to keep and which to hand over. We staff the rest and report on it in plain terms.',
    trustLine:
      'Service levels and ownership terms are defined in the contract before any work moves to us.',
    painDescription:
      'Picture a 120-person company with a two-person IT team. The admin who built the network gives notice, and the passwords and backup routines live mostly in his head. In the same month, the product team needs two front-end engineers for a launch, and the first job posting draws few qualified applicants. Neither problem justifies a full IT department. Both need people now.',
    painItems: [
      {
        title: 'Hiring is slow and costly.',
        description: 'Each opening can take months to fill, and the work waits until the role is filled.',
      },
      {
        title: 'Your team is stretched thin.',
        description: 'A small team handles help desk tickets and project work at the same time, so planned work keeps slipping.',
      },
      {
        title: 'Hard to scale up or down.',
        description: 'Headcount stays fixed while the workload rises and falls with launches and seasons.',
      },
      {
        title: 'No backup when someone is out.',
        description: 'When one person leaves or gets sick, knowledge leaves with them and no one can step in.',
      },
    ],
    painFooter:
      'Outsourcing lets you match IT capacity to the work you actually have while keeping decisions inside your company.',
    differentiatorsTitle: 'Why Outsource With Syntecho',
    differentiators: [
      {
        title: 'An IT Outsourcing Company in Orlando',
        description:
          'Daily operations and engineering capacity are covered under one agreement, so you do not need to coordinate separate vendors to keep one business running.',
      },
      {
        title: 'Capacity on Demand',
        description: 'Add engineers for a launch and scale back after it, with notice periods agreed up front.',
      },
      {
        title: 'Works as Your Team',
        description: 'Our team joins your communication channels and standups. You know who is working on what.',
      },
      {
        title: 'Close to Your Business',
        description:
          'Our team works within the agreed collaboration schedule, with on-site visits arranged when a handover or rollout needs them.',
      },
    ],
    processDescription:
      'Each stage ends with a deliverable you can review before the next one begins.',
    processSteps: [
      {
        number: '01',
        title: 'Discovery & Scope',
        description: 'We review your systems, team gaps, and which work should move first. Deliverable: scope and engagement model.',
      },
      {
        number: '02',
        title: 'Plan & Team',
        description: 'We define roles, responsibilities, and service levels in writing. Deliverable: service plan, team, and SLA.',
      },
      {
        number: '03',
        title: 'Onboard & Transition',
        description: 'We transfer knowledge from your staff or previous vendor and document it as we go. Deliverable: onboarded team and runbook.',
      },
      {
        number: '04',
        title: 'Run & Deliver',
        description: 'We run daily operations and delivery under the agreed terms, with regular reporting. Deliverable: ongoing delivery and reports.',
      },
      {
        number: '05',
        title: 'Review & Scale',
        description: 'We periodically review results and workload and adjust capacity up or down. Deliverable: review and right-sized team.',
      },
    ],
    techDescription:
      'Outsourced IT often needs to work with the existing stack. Our teams work inside it rather than replacing it.',
    faqItems: [
      {
        question: 'What is IT outsourcing, and how is it different from IT consulting, IT support, or software development?',
        answer: 'IT outsourcing means handing IT functions or team capacity to an outside provider: managed operations, dedicated teams, staff augmentation, or support. IT consulting is advice on what to do, IT support focuses on help desk and daily fixes, and software development delivers one product built to spec.',
      },
      {
        question: 'What can you outsource for us?',
        answer: 'An entire IT function or a defined part of it: managed operations, help desk, cloud and infrastructure management, a dedicated development team, or individual engineers added to your staff.',
      },
      {
        question: 'What engagement models do you offer?',
        answer: 'Managed services means we run a function against agreed service levels. A dedicated team works only on your product. With staff augmentation, engineers join your team and follow your process. These models can also be combined.',
      },
      {
        question: 'Do you guarantee cost savings or SLAs?',
        answer: 'We do not promise a savings percentage because it depends on what you spend today and what you hand over. Service levels are set in the contract once the scope is clear, and we report against them.',
      },
      {
        question: 'Who owns the code, systems, and data?',
        answer: 'Ownership of the code, systems, and data involved in the engagement is defined in your contract. Data handling and security for outsourced operations are set out in the agreement, including a DPA or BAA where required.',
      },
      {
        question: 'Do you work with local companies?',
        answer: 'Yes. We work with SMBs and mid-market companies across Central Florida in healthcare, SaaS and tech, and professional services. On-site visits can be arranged when the work calls for them.',
      },
      {
        question: 'Can you take over from our current IT team or vendor?',
        answer: 'Yes. We plan the transition with your staff or previous provider and document systems and access as we take over in stages, so responsibilities remain clear throughout the transition.',
      },
      {
        question: 'How do we start?',
        answer: 'We start with a short discovery call about the work you want to outsource. From there, we propose an engagement model with service levels and an onboarding plan.',
      },
    ],
    finalTitle: 'Outsource Your IT in Orlando',
    finalDescription:
      'Tell us where you are in the process, whether your team is stretched or a key person has just given notice. We will suggest an engagement model that fits the work.',
  }),
  tampa: documentCityConfig({
    citySlug: 'tampa',
    cityName: 'Tampa',
    heroHeading: 'Outsourced IT Services in Tampa',
    heroDescription:
      'Outsourcing only helps when the people doing the work are reachable when you need them. Syntecho is a Tampa IT outsourcing company that runs IT operations and provides engineering capacity under clearly defined engagement terms.',
    heroBullets: [
      'Managed operations and help desk handled by an accountable team',
      'Dedicated development teams or engineers who join your existing team',
      'Takeovers from an existing vendor, with continuity planned into the handover',
    ],
    trustSummary:
      'Our outsourced IT services in Tampa cover the work you would otherwise hire for, from daily operations to product engineering.',
    trustLine:
      'Response times and data handling are agreed in writing, and you get regular reports on both.',
    painDescription:
      'Picture an insurance services firm with a customer portal maintained by a vendor whose working day ends as theirs begins. Questions sent at 10 a.m. get answers the next morning, and a two-day fix takes a week. Inside the firm, one person handles help desk and the cloud account between other duties. Hiring a full engineering team would take most of a year. Leadership wants the portal work and the operations in reach without building that team from scratch.',
    painItems: [
      {
        title: 'Hiring is slow and costly.',
        description: 'Senior engineers are hard to find locally, and each search pulls managers away from their own work.',
      },
      {
        title: 'Your team is stretched thin.',
        description: 'One or two people cover help desk and infrastructure, so projects wait behind tickets.',
      },
      {
        title: 'Hard to scale up or down.',
        description: 'A fixed team cannot absorb a product push and then shrink when it is over.',
      },
      {
        title: 'Slow response from your current vendor.',
        description: 'A vendor that answers a day later turns small issues into week-long ones.',
      },
    ],
    painFooter:
      'The goal is to match IT capacity to when and how your business needs it, with the handover planned rather than rushed.',
    differentiatorsTitle: 'Why Outsource With Syntecho',
    differentiators: [
      {
        title: 'An IT Outsourcing Company in Tampa',
        description:
          'Operations and engineering are covered under one agreement, so a deployment issue and a help desk ticket reach the same accountable team.',
      },
      {
        title: 'Capacity on Demand',
        description: 'Scale a team up for a release and down afterward, with notice periods defined in the contract.',
      },
      {
        title: 'Works as Your Team',
        description: 'Our engineers use your repositories and your ticketing system, and they report to the person you choose.',
      },
      {
        title: 'Reachable When It Matters',
        description: 'Working hours and response expectations are defined in the engagement, and on-site visits can be arranged for handovers or rollouts.',
      },
    ],
    processDescription:
      'Our IT outsourcing process in Tampa follows five stages, and you approve each one before the next begins.',
    processSteps: [
      {
        number: '01',
        title: 'Discovery & Scope',
        description: 'We review current systems and team gaps, including vendor contracts that end soon. Deliverable: scope and engagement model.',
      },
      {
        number: '02',
        title: 'Plan & Team',
        description: 'We define who owns each task and the expected response times. Deliverable: service plan, team, and SLA.',
      },
      {
        number: '03',
        title: 'Onboard & Transition',
        description: 'We transfer knowledge from your staff or outgoing vendor and verify access and documentation. Deliverable: onboarded team and runbook.',
      },
      {
        number: '04',
        title: 'Run & Deliver',
        description: 'We run operations and delivery under the agreed terms, with regular reporting. Deliverable: ongoing delivery and reports.',
      },
      {
        number: '05',
        title: 'Review & Scale',
        description: 'We review workload and results, then adjust capacity to match. Deliverable: review and right-sized team.',
      },
    ],
    techDescription:
      'Our teams adapt to the stack you already use. Replacing tools is a separate decision based on the needs of the engagement.',
    faqItems: [
      {
        question: 'What is IT outsourcing, and how is it different from IT consulting, IT support, or software development?',
        answer: 'IT outsourcing is a delivery model: an outside team takes on IT functions or adds capacity to yours. IT consulting tells you what to do, IT support covers help desk and daily fixes, and software development builds one product to a defined scope.',
      },
      {
        question: 'What can you outsource for us?',
        answer: 'Managed operations, help desk, cloud and infrastructure management, a dedicated development team, or individual engineers. You can hand over one function or several.',
      },
      {
        question: 'What engagement models do you offer?',
        answer: 'With managed services, we run a function against agreed service levels. A dedicated team works only on your product under our management. With staff augmentation, our engineers join your team and follow your lead.',
      },
      {
        question: 'Do you guarantee cost savings or SLAs?',
        answer: 'We do not advertise savings percentages because results depend on your current setup and the scope you hand over. Service levels are agreed in the contract after discovery, and we report against them.',
      },
      {
        question: 'Who owns the code, systems, and data?',
        answer: 'Ownership of the code, systems, and data involved in the engagement is defined in your contract. Security and data handling for outsourced work are defined in the agreement, with a DPA or BAA where required.',
      },
      {
        question: 'Do you work with local companies?',
        answer: 'Yes. We work with SMB and mid-market companies across Tampa Bay in financial services and insurance, healthcare, SaaS and tech, and professional services. On-site visits can be arranged when needed.',
      },
      {
        question: 'Can you take over from our current IT team or vendor?',
        answer: 'Yes. We map access and documentation with the outgoing team first, then take over in stages so responsibilities remain clear throughout the handover.',
      },
      {
        question: 'How do we start?',
        answer: 'We start with a short discovery call about the work you want to hand over. From there, we propose an engagement model with service levels and an onboarding plan.',
      },
    ],
    finalTitle: 'Outsource Your IT in Tampa',
    finalDescription:
      'Tell us what is slowing you down, whether it is a stretched team or a vendor you have outgrown. We will scope IT outsourcing for your company in Tampa around the work that needs coverage.',
  }),
  raleigh: documentCityConfig({
    citySlug: 'raleigh',
    cityName: 'Raleigh',
    heroHeading: 'Outsourced IT Services in Raleigh',
    heroDescription:
      'After a funding round, the plan may call for more engineers than the current hiring process can add in time. Syntecho is a Raleigh IT outsourcing company that adds engineering capacity and takes over IT operations, so your core team can stay focused on the product.',
    heroBullets: [
      'Engineers who join your sprints without adding a long hiring cycle',
      'Cloud and IT operations handled so founders can stay focused on the product',
      'Capacity that can scale with your roadmap and adjust after a product push',
    ],
    trustSummary:
      'With outsourced IT in Raleigh, you can add capacity for the work in front of you while keeping permanent hires focused on the roles that define your company.',
    trustLine:
      'Notice periods and ownership terms are defined in the contract before the engagement begins.',
    painDescription:
      "Picture a 25-person startup building a platform for lab data. It closed a Series A and promised investors a release in two quarters. Four engineers write the product, and the co-founder who serves as CTO still handles the cloud account and every access request. The hiring plan says six more engineers. After two months of interviews against much larger employers, one offer has been accepted.",
    painItems: [
      {
        title: 'Hiring is slow and costly.',
        description: 'Strong engineers have many options, and each search can take time the roadmap does not have.',
      },
      {
        title: 'Your team is stretched thin.',
        description: 'Product engineers lose hours to infrastructure and access requests instead of shipping features.',
      },
      {
        title: 'Hard to scale up or down.',
        description: 'A permanent team sized for launch is too large for the quieter months that follow.',
      },
      {
        title: 'No backup when someone is out.',
        description: "Much of the system lives in one founder's head, and no one else can step in if they are away.",
      },
    ],
    painFooter:
      'Outsourcing IT in Raleigh lets you split the work: permanent hires for the core and outside capacity for work that would otherwise slow them down.',
    differentiatorsTitle: 'Why Outsource With Syntecho',
    differentiators: [
      {
        title: 'An IT Outsourcing Company in Raleigh',
        description:
          'Engineering capacity and IT operations come from one partner, so the people writing your code and the people running your cloud can work together.',
      },
      {
        title: 'Capacity on Demand',
        description: 'Add engineers ahead of a release and adjust capacity afterward, on terms agreed before anyone starts.',
      },
      {
        title: 'Works as Your Team',
        description: 'Our engineers follow your code review rules and sprint rhythm, and they answer to your engineering lead.',
      },
      {
        title: 'Close to Your Team',
        description: 'Working hours and collaboration expectations are defined in the engagement, and in-person sessions can be arranged for planning or onboarding.',
      },
    ],
    processDescription:
      'Our IT outsourcing process in Raleigh follows five stages, each ending with a deliverable you approve.',
    processSteps: [
      {
        number: '01',
        title: 'Discovery & Scope',
        description: 'We review your roadmap and the team gaps that matter most this quarter. Deliverable: scope and engagement model.',
      },
      {
        number: '02',
        title: 'Plan & Team',
        description: 'We define service levels and the people assigned to your work. Deliverable: service plan, team, and SLA.',
      },
      {
        number: '03',
        title: 'Onboard & Transition',
        description: 'We handle access handover and shadowing so the new team can learn your systems. Deliverable: onboarded team and runbook.',
      },
      {
        number: '04',
        title: 'Run & Deliver',
        description: 'We handle delivery and operations under the agreed terms, with regular reporting. Deliverable: ongoing delivery and reports.',
      },
      {
        number: '05',
        title: 'Review & Scale',
        description: 'We review what shipped and what comes next, then adjust the team to fit. Deliverable: review and right-sized team.',
      },
    ],
    techDescription:
      'Our outsourced IT services in Raleigh fit into the tools your team already uses, from repositories to ticketing.',
    faqItems: [
      {
        question: 'What is IT outsourcing, and how is it different from IT consulting, IT support, or software development?',
        answer: 'IT outsourcing is a delivery model in which an outside team runs IT functions or adds capacity to your team. IT consulting focuses on advice and planning, IT support covers help desk and fixes, and software development builds a specific product to scope.',
      },
      {
        question: 'What can you outsource for us?',
        answer: 'Engineering capacity through a dedicated team or individual engineers, plus managed operations such as help desk and cloud management. Some clients start with one and add others later.',
      },
      {
        question: 'What engagement models do you offer?',
        answer: 'With managed services, we run a function against agreed service levels. A dedicated team works on your product under the agreed engagement model. With staff augmentation, engineers join your team under your direction. We recommend a model after discovery.',
      },
      {
        question: 'Do you guarantee cost savings or SLAs?',
        answer: 'We do not promise savings percentages because the outcome depends on your setup and scope. Service levels are written into the contract once responsibilities are agreed, and we report against them.',
      },
      {
        question: 'Who owns the code, systems, and data?',
        answer: 'Ownership of the code, systems, and data involved in the engagement is defined in your contract. Data handling and security for the work we take on are set out in the agreement, including a DPA or BAA where required.',
      },
      {
        question: 'Do you work with local companies?',
        answer: 'Yes. We work with startups and mid-market companies across the Research Triangle in life sciences, SaaS and tech, healthcare, and professional services. In-person meetings can be arranged.',
      },
      {
        question: 'Can you take over from our current IT team or vendor?',
        answer: 'Yes. We start by documenting systems and access with whoever runs them today, then take over in stages so responsibilities remain clear throughout the transition.',
      },
      {
        question: 'How do we start?',
        answer: 'We start with your roadmap and the gaps you are trying to fill. After a short discovery call, we propose an engagement model with service levels and an onboarding plan.',
      },
    ],
    finalTitle: 'Outsource Your IT in Raleigh',
    finalDescription:
      'Tell us what the next two quarters require and where the team needs additional capacity. We will suggest an engagement model that fits the gap.',
  }),
  nashville: documentCityConfig({
    citySlug: 'nashville',
    cityName: 'Nashville',
    heroHeading: 'Outsourced IT Services in Nashville',
    heroDescription:
      'Every new location you open needs working devices and a clear support path from day one. Syntecho handles that work for growing multi-site companies, so each opening can follow the same playbook instead of pulling your small IT team away from everything else.',
    heroBullets: [
      'New locations set up from a repeatable checklist rather than rebuilt from memory each time',
      'Help desk and managed operations for multiple sites under one agreement',
      'Engineers for internal systems when the business outgrows its software',
    ],
    trustSummary:
      'As a Nashville IT outsourcing company, we take on the IT work that grows with each new site, while your leadership keeps control of priorities and budget.',
    trustLine:
      'Where patient or client data is involved, data handling is defined in the contract, including a BAA where required.',
    painDescription:
      'Picture a healthcare services company with nine clinics and three more opening this year. Its IT team is two people. Each opening takes them away from other work to order laptops and set up accounts. Meanwhile, tickets from the existing clinics pile up, and the scheduling system the company built years ago needs changes no one has time to make. Hiring a third admin would help for a while, but it would not keep pace with the expansion plan.',
    painItems: [
      {
        title: 'Hiring is slow and costly.',
        description: 'Each new IT role can take months to fill, and growth plans do not wait for the hire.',
      },
      {
        title: 'Your team is stretched thin.',
        description: 'The people setting up new sites are the same people answering tickets from existing ones.',
      },
      {
        title: 'Hard to scale up or down.',
        description: 'Openings cluster in some quarters and stop in others, but payroll stays the same all year.',
      },
      {
        title: 'No repeatable process.',
        description: 'Setup steps live in a few people\'s heads, so sites can end up configured differently.',
      },
    ],
    painFooter:
      'IT outsourcing for your company in Nashville turns each opening into a structured project with defined responsibility and frees your own staff for the work only they can do.',
    differentiatorsTitle: 'Why Outsource With Syntecho',
    differentiators: [
      {
        title: 'An IT Outsourcing Company in Nashville',
        description:
          'Site rollouts and daily support come from one partner, so account setup and scheduling access can be coordinated during a new clinic rollout.',
      },
      {
        title: 'Capacity on Demand',
        description: 'Capacity can increase during an opening wave and adjust afterward, with terms agreed before the work begins.',
      },
      {
        title: 'Works as Your Team',
        description: 'Our staff use your ticketing system and report to the manager you name, so the work stays visible to your team.',
      },
      {
        title: 'Nearby When Needed',
        description: 'Working hours and collaboration expectations are defined in the engagement, and on-site visits can be arranged for openings or larger changes.',
      },
    ],
    processDescription:
      'Our IT outsourcing process in Nashville follows five stages, each ending with a deliverable you review before the next step.',
    processSteps: [
      {
        number: '01',
        title: 'Discovery & Scope',
        description: 'We review your current sites and the openings on your calendar. Deliverable: scope and engagement model.',
      },
      {
        number: '02',
        title: 'Plan & Team',
        description: 'We define responsibilities and response times in writing and create a site setup checklist. Deliverable: service plan, team, and SLA.',
      },
      {
        number: '03',
        title: 'Onboard & Transition',
        description: 'We transfer knowledge from your staff and document each location. Deliverable: onboarded team and runbook.',
      },
      {
        number: '04',
        title: 'Run & Deliver',
        description: 'We handle support and rollouts under the agreed terms, with regular reporting. Deliverable: ongoing delivery and reports.',
      },
      {
        number: '05',
        title: 'Review & Scale',
        description: 'We review ticket volume and upcoming openings, then adjust capacity. Deliverable: review and right-sized team.',
      },
    ],
    techDescription:
      'We work inside the systems you already use and suggest changes only when they would make support easier across sites.',
    faqItems: [
      {
        question: 'What is IT outsourcing, and how is it different from IT consulting, IT support, or software development?',
        answer: 'IT outsourcing is a delivery model in which an outside team runs IT functions or adds capacity to your team. IT consulting focuses on planning and advice, IT support covers help desk and day-to-day fixes, and software development delivers a specific product to a defined scope.',
      },
      {
        question: 'What can you outsource for us?',
        answer: 'Managed operations and help desk for all your sites, cloud and infrastructure management, new-location setup, and engineering capacity through a dedicated team or individual engineers.',
      },
      {
        question: 'What engagement models do you offer?',
        answer: 'With managed services, we run a function against agreed service levels. A dedicated team works on your systems under the agreed engagement model. With staff augmentation, our engineers work under your managers. These models can also be combined.',
      },
      {
        question: 'Do you guarantee cost savings or SLAs?',
        answer: 'We do not quote savings percentages because they depend on your current costs and what you hand over. Service levels are agreed in the contract after discovery, and our reports track performance against them.',
      },
      {
        question: 'Who owns the code, systems, and data?',
        answer: 'Ownership of the code, systems, and data involved in the engagement is defined in your contract. Data handling for outsourced operations is defined in the agreement, including a BAA or DPA where required.',
      },
      {
        question: 'Do you work with local companies?',
        answer: 'Yes. We work with SMB and mid-market companies across Middle Tennessee in healthcare, music and media, logistics, and professional services. On-site visits can be arranged for openings or major changes.',
      },
      {
        question: 'Can you take over from our current IT team or vendor?',
        answer: 'Yes. We document each site and system with the current team first, then take over in stages so responsibilities remain clear throughout the handover.',
      },
      {
        question: 'How do we start?',
        answer: 'We start with your site list and the openings you have planned. After a short discovery call, we propose an engagement model with service levels and an onboarding plan.',
      },
    ],
    finalTitle: 'Outsource Your IT in Nashville',
    finalDescription:
      'Tell us how many sites you run and what is planned next. We will scope outsourced IT services in Nashville around your rollout schedule and support needs.',
  }),
  'west-palm-beach': documentCityConfig({
    citySlug: 'west-palm-beach',
    cityName: 'West Palm Beach',
    heroHeading: 'Outsourced IT Services in West Palm Beach',
    heroDescription:
      'Hiring and retaining IT staff is slow, and in a small firm IT often falls to whoever has a spare hour. Syntecho is a West Palm Beach IT outsourcing company that takes on that work, from daily operations to development, so you can add capacity without building an in-house department.',
    heroBullets: [
      'Outsourced IT in West Palm Beach: managed operations and help desk',
      'Dedicated development teams and staff augmentation when a project needs them',
      'A local partner with a downtown office, so you can expand IT capacity without hiring in-house',
    ],
    trustStat4: 'Local Presence  Downtown Office',
    trustSummary:
      'Managed operations and development capacity under one agreement that spells out who does what.',
    trustLine:
      'Service levels and data handling are written into the contract before any work changes hands.',
    painDescription:
      'Picture a 35-person wealth advisory firm with no IT staff. The office manager resets passwords between other tasks, and a part-time contractor comes in when something breaks. The client portal was built by a freelancer who stopped answering emails last spring. The firm is hiring, and clients now expect the portal to work on their phones. One full-time IT hire would cover the laptops, but it would not cover the software.',
    painItems: [
      {
        title: 'Hiring is slow and costly.',
        description: 'One generalist rarely covers both infrastructure and code, so filling the gap in-house takes two searches.',
      },
      {
        title: 'Your team is stretched thin.',
        description: 'IT work lands on people hired for something else, and both jobs slip.',
      },
      {
        title: 'Hard to scale up or down.',
        description: 'A small firm needs a lot of IT help for a few weeks a year and little the rest of the time.',
      },
      {
        title: 'No coverage when someone leaves.',
        description: 'When the contractor or freelancer moves on, no one else knows how the systems fit together.',
      },
    ],
    painFooter:
      'Outsourcing IT in West Palm Beach lets you hand defined work to an accountable team, with the terms in writing.',
    differentiatorsTitle: 'Why Outsource With Syntecho',
    differentiators: [
      {
        title: 'An IT Outsourcing Company in West Palm Beach',
        description:
          'Operations and development sit with one partner, so the teams handling support and the portal can work from the same context.',
      },
      {
        title: 'Capacity on Demand',
        description: 'Start with operations and help desk, then add developers when a project calls for them without adding an in-house hiring cycle.',
      },
      {
        title: 'Works as Your Team',
        description: 'You work with named people who know your firm and its systems rather than a different technician on every call.',
      },
      {
        title: 'A Local Partner',
        description: 'Our office is downtown, and in-person visits can be arranged for onboarding or larger changes.',
      },
    ],
    processDescription:
      'Five stages take you from the first conversation to an active engagement, and each one ends with a deliverable you approve.',
    processSteps: [
      {
        number: '01',
        title: 'Discovery & Scope',
        description: 'We review what you run today and who handles it now. Deliverable: scope and engagement model.',
      },
      {
        number: '02',
        title: 'Plan & Team',
        description: 'We define responsibilities and response times in writing. Deliverable: service plan, team, and SLA.',
      },
      {
        number: '03',
        title: 'Onboard & Transition',
        description: 'We collect access details and code from the people who hold them and document the information in one place. Deliverable: onboarded team and runbook.',
      },
      {
        number: '04',
        title: 'Run & Deliver',
        description: 'We handle operations and development under the agreed terms, with regular reports. Deliverable: ongoing delivery and reporting.',
      },
      {
        number: '05',
        title: 'Review & Scale',
        description: 'We periodically review requests and projects and adjust capacity to match. Deliverable: review and right-sized team.',
      },
    ],
    techDescription:
      'We start with the tools you already pay for and change them only when there is a clear reason.',
    faqItems: [
      {
        question: 'What is IT outsourcing, and how is it different from IT consulting, IT support, or software development?',
        answer: 'IT outsourcing is a delivery model in which you hand IT functions or team capacity to an outside provider. IT consulting focuses on advice and planning, IT support covers help desk and day-to-day fixes, and software development builds a product to a defined scope.',
      },
      {
        question: 'What can you outsource for us?',
        answer: 'Managed IT and operations, help desk, cloud and infrastructure management, a dedicated development team, or individual engineers. You can hand over a whole function or one piece of it.',
      },
      {
        question: 'What engagement models do you offer?',
        answer: 'With managed services, we run a function against agreed service levels. A dedicated team works on your systems under the agreed engagement model. With staff augmentation, our engineers join your team under your direction. We suggest a model after discovery.',
      },
      {
        question: 'Do you guarantee cost savings or SLAs?',
        answer: 'We do not promise a savings percentage because it depends on what you spend now and what you hand over. Service levels are set in the contract once scope is agreed, and we report against them.',
      },
      {
        question: 'Who owns the code, systems, and data?',
        answer: 'Ownership of the code, systems, and data involved in the engagement is defined in your contract. Data handling and security for outsourced work are defined in the agreement, with a DPA or BAA where required.',
      },
      {
        question: 'Do you work with West Palm Beach companies?',
        answer: 'Yes. Our office is downtown, and we work with SMBs and mid-market companies across South Florida in financial services, healthcare, real estate, and professional services. In-person visits can be arranged.',
      },
      {
        question: 'Can you take over our existing IT, team, or vendor?',
        answer: 'Yes, including from a freelancer or part-time contractor. We collect access and documentation first, then take over in stages so responsibilities remain clear throughout the transition.',
      },
      {
        question: 'How do we start?',
        answer: 'We start with a short discovery call about what IT outsourcing for your company in West Palm Beach needs to cover. From there, we propose an engagement model with service levels and an onboarding plan.',
      },
    ],
    finalTitle: 'Outsource Your IT in West Palm Beach',
    finalDescription:
      'Tell us how things work today, whether your team is stretched or IT has no clear owner. We will scope an engagement model that fits your firm.',
  }),
  chicago: cityConfig('chicago', 'Chicago'),
  cleveland: cityConfig('cleveland', 'Cleveland'),
  dallas: {
    hero: {
      breadcrumbLabel: 'IT Outsourcing in Dallas',
      badge: 'IT Outsourcing · Dallas',
      heading: 'IT Outsourcing Company in Dallas',
      description:
        'Dallas teams may need additional IT and engineering capacity as they scale, while outsourcing can raise concerns about control and consistency. Syntecho is an IT outsourcing company serving Dallas teams, helping you outsource software and IT work through the engagement model that fits, with senior talent and full visibility.',
      bullets: [
        'Flexible models: dedicated team, staff augmentation, or project-based',
        'Outsource development, QA, DevOps, or support',
        'Senior talent, your tools, your control and IP',
      ],
      ctaLabel: 'Talk to Us About Outsourcing',
      ctaMicrocopy: 'Senior talent  ·  Flexible engagement  ·  Free scoping consultation',
      trustStats: [
        { value: '50+ Projects Delivered', valueClassName: 'text-xl md:text-2xl' },
        { value: 'Your IP: Full Ownership & Control', valueClassName: 'text-base md:text-lg' },
      ],
    },
    trustLine:
      'Outsourcing is most effective when quality remains consistent and you retain control, so we build for visibility rather than a simple handoff.',
    painPoints: {
      title: 'Why Teams Outsource IT (and What They Worry About)',
      description:
        'In-house teams have real constraints, but companies often hesitate to outsource because of concerns about control, quality, and hidden costs.',
      items: commonPainPoints,
      footer:
        'The right outsourcing model addresses both sides through flexible engagement, senior talent, transparent pricing, and full visibility.',
    },
    services: {
      title: 'Our Software Delivery Services in Dallas',
      description:
        'Beyond outsourcing — the offshore teams, engineering, consulting, and product services that help Dallas companies scale delivery.',
      items: cityServices('dallas', 'Dallas'),
    },
    differentiators: {
      title: 'Why Dallas Companies Choose Our IT Outsourcing',
      items: commonDifferentiators,
    },
    process: {
      title: 'How We Work',
      steps: commonProcess,
    },
    techStack: commonTechStack,
    caseStudy: {
      title: 'Review Outsourced Delivery Work for Dallas Teams',
      description:
        'See how Syntecho supports software delivery with senior talent, visible execution, and long-term code ownership.',
      href: '/work',
      ctaLabel: 'View Case Studies',
    },
    faq: {
      title: 'Questions About IT Outsourcing in Dallas',
      items: [
        {
          question: 'What is IT outsourcing, versus managed IT, offshore, consulting, or staff augmentation?',
          answer:
            'IT outsourcing means delegating IT and software work to an external team through a dedicated team, staff augmentation, or project-based engagement while you retain control. The model is location-neutral and may be onshore, nearshore, or offshore. Managed IT refers to one partner running IT on an ongoing basis (/it-company); offshore describes where the team is located (/offshore-software-development); consulting focuses on advice rather than delivery (/it-consulting); and staff augmentation is one outsourcing model rather than a separate category.',
        },
        {
          question: 'Which engagement models do you offer?',
          answer:
            'We offer three models: a dedicated team focused on your product, staff augmentation in which senior engineers join your existing Dallas team, and project-based delivery of a scoped build from start to finish. We recommend the model that fits the work during scoping, and it can change as your needs evolve.',
        },
        {
          question: 'What can we outsource?',
          answer:
            'Software development (web, mobile, custom), QA, DevOps and cloud, and support and maintenance. You can outsource a whole function or a slice of one, for a defined period or ongoing. We scope exactly what you want to hand off and what stays in-house so the boundary is clear.',
        },
        {
          question: 'Do you offer onshore, offshore, or nearshore?',
          answer:
            'We support onshore, nearshore, and offshore delivery. Because outsourcing is location-neutral, the location can be matched to your budget, overlap requirements, and operating preferences. For offshore delivery specifically, we have a dedicated practice with senior engineers and real timezone overlap; location is one choice within the broader outsourcing model.',
        },
        {
          question: 'How do we keep control and visibility?',
          answer:
            'We work in your existing tools, including Slack, Jira, and your repositories, with daily standups and a visible delivery board. Because control and visibility are common outsourcing concerns, progress remains transparent throughout delivery rather than appearing only near the deadline.',
        },
        {
          question: 'Who owns the code and IP?',
          answer:
            'Under the agreed contract, you own the code, software, and IP, and we hand over the repositories and documentation. Pricing, ownership, and handover terms are defined from the start so responsibilities are clear and the project is not dependent on our systems.',
        },
        {
          question: 'Can IT outsourcing provide a cost advantage, and how much does it cost?',
          answer:
            'Costs depend on scope, engagement model, and team size, so we define the work before quoting rather than promising a fixed savings percentage. Outsourcing can offer a cost advantage over building the same team in-house and can support faster capacity growth than local hiring, but the value depends on quality and avoiding rework. That is why we prioritize senior talent and delivery standards rather than the lowest possible rate.',
        },
        {
          question: 'How do we start?',
          answer:
            'Start with a free scoping consultation. Tell us what you need done and how you want to work. We’ll recommend the engagement model, match senior talent, and propose a plan before you commit. We respond within one business day.',
        },
      ],
    },
    finalCta: {
      title: 'Outsource Your IT in Dallas with Greater Visibility and Control.',
      description:
        'Tell us what you need done and how you want to work. We’ll recommend the engagement model, match senior talent, and keep you in control with your code and IP.',
      ctaLabel: 'Talk to Us About Outsourcing',
    },
  },
  houston: cityConfig('houston', 'Houston'),
  'new-york': cityConfig('new-york', 'New York'),
};

export const itOutsourcingSmallBusinessPageConfig: ITOutsourcingPageConfig = {
  hero: {
    breadcrumbLabel: 'IT Outsourcing · Small Business',
    badge: 'IT Outsourcing · Small Business',
    heading: 'Small Business IT Outsourcing Services in the USA',
    description:
      'Many small businesses do not need a full in-house IT team, while outsourcing can raise concerns about control and unexpected costs. Syntecho provides IT outsourcing for small business through right-sized IT support and software help, senior talent, and clear pricing.',
    bullets: [
      'Right-sized: outsourced IT support plus software help when you need it',
      'No in-house IT team required',
      'Clear pricing, defined terms, and no unexpected charges',
    ],
    ctaLabel: 'Talk to Us About Outsourcing',
    ctaMicrocopy: 'Senior talent  ·  Flexible engagement  ·  Free scoping consultation',
    trustStats: smallBusinessTrustStats,
  },
  trustLine:
    'Outsourcing is most effective when quality remains consistent and you retain control, so we build for visibility rather than a simple handoff.',
  painPoints: {
    title: 'Why Small Businesses Outsource IT (and What They Worry About)',
    description:
      'A small business may not need a full IT team, but owners often hesitate to outsource because of concerns about control, reliability, and unexpected costs.',
    items: [
      {
        title: 'A full IT team may be more than you need.',
        description: 'You need reliable support without unnecessary permanent headcount.',
      },
      {
        title: 'IT responsibilities are unclear.',
        description: 'Support requests and small software fixes can accumulate without clear ownership.',
      },
      {
        title: 'Concerns about control.',
        description: 'Some outsourcing models provide limited visibility into what is being built.',
      },
      {
        title: 'Hidden costs and vendor lock-in.',
        description: 'Vague scopes and rigid contracts can increase costs beyond the quoted rate.',
      },
    ],
    footer:
      'The right outsourcing model addresses both sides through flexible engagement, senior talent, transparent pricing, and full visibility.',
  },
  services: {
    title: 'Software Delivery Services for Small Businesses',
    description:
      'Beyond outsourcing — the support, cloud, data, and practical automation services that help small businesses scale without overhiring.',
    items: smallBusinessServices(),
  },
  differentiators: {
    title: 'Why Small Businesses Choose Our IT Outsourcing',
    items: smallBusinessDifferentiators,
  },
  process: {
    title: 'How We Work',
    steps: commonProcess,
  },
  techStack: commonTechStack,
  caseStudy: {
    title: 'Review Small Business Delivery and Support Work',
    description:
      'See how Syntecho supports small businesses with right-sized engineering, visible execution, and predictable ownership.',
    href: '/work',
    ctaLabel: 'View Case Studies',
  },
  faq: {
    title: 'Questions About IT Outsourcing for Small Business',
    items: itOutsourcingSmallBusinessFaqs,
  },
  finalCta: {
    title: 'Outsource Your Small Business IT with Right-Sized Support.',
    description:
      'Tell us what you need done and how you want to work. We will recommend the engagement model, match senior talent, and maintain clear ownership of your code and IP.',
    ctaLabel: 'Talk to Us About Outsourcing',
  },
};

export const itOutsourcingHealthcarePageConfig: ITOutsourcingPageConfig = {
  hero: {
    breadcrumbLabel: 'IT Outsourcing · Healthcare',
    badge: 'IT Outsourcing · Healthcare',
    heading: 'IT Outsourcing Services for Healthcare Software in the USA',
    description:
      'Healthcare IT can be difficult to staff, and work involving PHI requires careful controls. Syntecho provides IT outsourcing for healthcare through flexible engagement models for healthcare software, integration, and IT work, with senior talent, full visibility, and a HIPAA-conscious approach.',
    bullets: [
      'Flexible models: dedicated team, staff augmentation, or project-based',
      'Healthcare software, EHR and systems integration, and IT support',
      'HIPAA-conscious, PHI handled under a BAA',
    ],
    ctaLabel: 'Talk to Us About Outsourcing',
    ctaMicrocopy: 'Senior talent  ·  HIPAA-conscious  ·  Free scoping consultation',
    trustStats: healthcareTrustStats,
  },
  trustLine:
    'Outsourcing is most effective when quality remains consistent and you retain control, so we build for visibility rather than a simple handoff.',
  painPoints: {
    title: 'Why Healthcare Teams Outsource IT (and What They Worry About)',
    description:
      'Healthcare IT talent can be difficult and costly to hire, while teams often hesitate to outsource because of concerns about PHI, compliance responsibilities, and control.',
    items: [
      {
        title: 'Hiring can be slow and costly.',
        description: 'Building an in-house team can take months and delay delivery.',
      },
      {
        title: 'Capacity and skill gaps.',
        description: 'You may need specialized skills or additional capacity for a limited period.',
      },
      {
        title: 'PHI and compliance requirements.',
        description:
          'Vendors without healthcare experience may lack appropriate processes for protected health information and HIPAA-related requirements.',
      },
      {
        title: 'Hidden costs and vendor lock-in.',
        description: 'Vague scopes and rigid contracts can increase costs beyond the quoted rate.',
      },
    ],
    footer:
      'These challenges can be addressed through flexible engagement, senior healthcare-aware talent, defined PHI handling under a BAA, transparent pricing, and full visibility.',
  },
  services: {
    title: 'Software Delivery Services for Healthcare',
    description:
      'Beyond outsourcing — the healthcare software, data, web, and compliance-aware services that help care organizations scale delivery.',
    items: healthcareServices(),
  },
  differentiators: {
    title: 'Why Healthcare Teams Choose Our IT Outsourcing',
    items: healthcareDifferentiators,
  },
  process: {
    title: 'How We Work',
    steps: healthcareProcess,
  },
  techStack: healthcareTechStack,
  caseStudy: {
    title: 'Review Healthcare Delivery and Integration Work',
    description:
      'See how Syntecho supports healthcare delivery with senior talent, PHI-conscious processes, and visible execution.',
    href: '/work',
    ctaLabel: 'View Case Studies',
  },
  faq: {
    title: 'Questions About Healthcare IT Outsourcing',
    items: itOutsourcingHealthcareFaqs,
  },
  finalCta: {
    title: 'Outsource Healthcare IT with Clear Compliance Responsibilities.',
    description:
      'Tell us what you need done and how you want to work. We will recommend the engagement model, define PHI handling requirements, match senior talent, and maintain clear ownership of your code and IP.',
    ctaLabel: 'Talk to Us About Outsourcing',
  },
};
