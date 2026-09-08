import { Briefcase, Building2, Cloud, Database, Globe, HeartPulse, Layers3, Smartphone } from 'lucide-react';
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

export const itOutsourcingCityPages: Record<string, ITOutsourcingPageConfig> = {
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
