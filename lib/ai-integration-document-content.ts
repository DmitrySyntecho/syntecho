import {
  BarChart3,
  Bot,
  Brain,
  Building2,
  Lightbulb,
  Package,
  Workflow,
} from 'lucide-react'
import type { AIIntegrationPageConfig } from '@/components/ai-integration/ai-integration-page'

const guaranteeLine = 'AI engineers · Eval before launch · Free scoping'

const commonTrustStats = [
  {
    value: '50+ AI Integrations Delivered',
    valueClassName: 'text-xl md:text-2xl',
  },
  {
    value: 'Built Into — Your Product and Your Data',
    valueClassName: 'text-base md:text-lg',
  },
  {
    value: 'Connected — Model APIs · RAG · Your Data · Your Stack',
    valueClassName: 'text-base md:text-lg',
  },
  {
    value: 'Evaluated — Tested on Real Cases · SOC 2-Aware',
    valueClassName: 'text-base md:text-lg',
  },
]

const commonTechStack = {
  title: 'Tech Stack',
  tabs: [
    {
      label: 'AI / LLM',
      items: ['OpenAI', 'Anthropic Claude', 'open models', 'RAG', 'embeddings', 'vector databases'],
    },
    {
      label: 'Model Integration',
      items: ['model APIs', 'SDKs', 'webhooks', 'streaming', 'function calling', 'orchestration'],
    },
    {
      label: 'Integrations',
      items: ['REST APIs', 'webhooks', 'iPaaS', 'your CRM', 'ERP', 'support', 'and data tools'],
    },
    {
      label: 'Data / RAG',
      items: ['embeddings', 'vector stores', 'retrieval', 'chunking', 'document parsing'],
    },
    {
      label: 'Backend',
      items: ['Python', 'Node.js', 'APIs', 'streaming', 'background workers', 'caching'],
    },
    {
      label: 'Cloud / Security',
      items: ['AWS', 'Azure', 'GCP', 'logging', 'access control', 'data privacy', 'SOC 2-aware practices'],
    },
  ],
}

const commonPainTitle = 'Where AI Features Stall Before Launch'

const commonPainDescription =
  'Most teams can stand up an AI demo quickly. Making it work reliably on real data, inside cost and latency limits, and trusted enough to ship is where the work often stalls. That gap is what AI integration is for.'

const commonPainFooter =
  'Done right, AI integration closes that gap. It works on your data, keeps cost and latency in check, gets evaluated before launch, and keeps a person in the loop wherever the stakes are high.'

const commonFaqItems = {
  whatAre: {
    question: 'What are AI integration services, and how are they different from AI automation?',
    answer:
      'AI integration means building AI and LLM capabilities into your product and systems: features, RAG over your data, model implementation, and API-based connections. AI automation, which we cover separately, automates business processes. They are different jobs that often complement each other.',
  },
  whatCan: {
    question: 'What can you integrate?',
    answer:
      'LLM and GenAI features in your product, RAG over your own data, model implementation and deployment, and AI connected by API into the systems and stack you already run.',
  },
  costLatency: {
    question: 'How do you handle cost, latency, and vendor lock-in?',
    answer:
      'We design for production: caching, choosing the right model for each task, and controlling how often you call it. Where practical, we can abstract the provider, and we are clear about the trade-offs rather than pretending they do not exist.',
  },
  data: {
    question: 'How accurate is it, and what happens to our data?',
    answer:
      'Accuracy depends on the task, so we evaluate outputs on real cases before launch instead of promising a headline accuracy percentage. Data handling depends on the selected model provider and architecture; we design SOC 2-aware controls and do not use your data for model training unless you approve it and the provider terms allow it. Formal certification and overall compliance remain your responsibility.',
  },
  timeline: {
    question: 'How long does an AI integration take?',
    answer:
      'The timeline depends on scope, data readiness, and how deep the integration goes. We usually start with one feature, move it toward production use, and then expand.',
  },
  prototype: {
    question: 'Can you take a stalled AI prototype to production?',
    answer:
      'Yes. We connect it to real data, evaluate it, control cost and latency, add monitoring, and move it toward production use.',
  },
}

const mainServices = [
  {
    title: 'AI Software Development',
    description: 'Custom AI models, features, and products to integrate into your stack.',
    href: '/ai-software-development',
    icon: Brain,
  },
  {
    title: 'AI Agent Development',
    description: 'Agentic systems that use your tools, data, and workflows.',
    href: '/ai-agent-development',
    icon: Bot,
  },
  {
    title: 'AI Automation',
    description: 'Automated workflows powered by integrated AI capabilities.',
    href: '/ai-automation',
    icon: Workflow,
  },
  {
    title: 'AI Consulting',
    description: 'Strategy and roadmap for AI adoption across systems and teams.',
    href: '/ai-consulting',
    icon: Lightbulb,
  },
  {
    title: 'Enterprise Software Development',
    description: 'Large-scale systems and integrations for AI-enabled operations.',
    href: '/enterprise-software-development',
    icon: Building2,
  },
  {
    title: 'Data Analytics',
    description: 'The data pipelines, dashboards, and reporting that integrated AI depends on.',
    href: '/data-analytics',
    icon: BarChart3,
  },
]

function cityServices(citySlug: string) {
  return [
    {
      title: 'AI Software Development',
      description: 'Custom AI models, features, and products to integrate into your stack.',
      href: `/ai-software-development/${citySlug}`,
      icon: Brain,
    },
    {
      title: 'AI Agent Development',
      description: 'Agentic systems that use your tools, data, and workflows.',
      href: `/ai-agent-development/${citySlug}`,
      icon: Bot,
    },
    {
      title: 'AI Automation',
      description: 'Automated workflows powered by integrated AI capabilities.',
      href: `/ai-automation/${citySlug}`,
      icon: Workflow,
    },
    {
      title: 'Data Analytics',
      description: 'The data pipelines, dashboards, and reporting that integrated AI depends on.',
      href: `/data-analytics/${citySlug}`,
      icon: BarChart3,
    },
    {
      title: 'Enterprise Software Development',
      description: 'Large-scale systems and integrations for AI-enabled operations.',
      href: `/enterprise-software-development/${citySlug}`,
      icon: Building2,
    },
    {
      title: 'SaaS & Product Engineering',
      description: 'Multi-tenant products with integrated AI capabilities.',
      href: `/saas-development/${citySlug}`,
      icon: Package,
    },
  ]
}

function buildPage(config: {
  breadcrumbLabel: string
  heading: string
  description: string
  bullets: string[]
  trustLine: string
  painItems: AIIntegrationPageConfig['painPoints']['items']
  servicesTitle: string
  servicesDescription: string
  servicesItems: AIIntegrationPageConfig['services']['items']
  differentiators: AIIntegrationPageConfig['differentiators']['items']
  processSteps: AIIntegrationPageConfig['process']['steps']
  faqItems: AIIntegrationPageConfig['faq']['items']
  finalTitle: string
  finalDescription: string
}) {
  return {
    hero: {
      breadcrumbLabel: config.breadcrumbLabel,
      badge: config.heading,
      heading: config.heading,
      description: config.description,
      bullets: config.bullets,
      ctaLabel: 'Talk to Us About Adding AI',
      ctaMicrocopy: guaranteeLine,
      trustStats: commonTrustStats,
    },
    trustLine: config.trustLine,
    painPoints: {
      title: commonPainTitle,
      description: commonPainDescription,
      items: config.painItems,
      footer: commonPainFooter,
    },
    services: {
      title: config.servicesTitle,
      description: config.servicesDescription,
      items: config.servicesItems,
    },
    differentiators: {
      title: 'Why Build AI Integration With Syntecho',
      items: config.differentiators,
    },
    process: {
      title: 'How We Work',
      steps: config.processSteps,
    },
    techStack: commonTechStack,
    faq: {
      title: 'FAQ',
      items: config.faqItems,
    },
    finalCta: {
      title: config.finalTitle,
      description: config.finalDescription,
      ctaLabel: 'Talk to Us About Adding AI',
    },
  } satisfies AIIntegrationPageConfig
}

export const aiIntegrationMainPageConfig = buildPage({
  breadcrumbLabel: 'AI Integration Services',
  heading: 'AI Integration Services',
  description:
    'Adding AI to a real product is more than an API call. The feature has to work on your data, stay within cost and latency limits, and earn trust before it ships. Syntecho provides artificial intelligence integration services that build AI into the product and systems you already run, evaluated on real cases, with oversight where it matters.',
  bullets: [
    'LLM and GenAI integration into your product, apps, and systems',
    'RAG over your data, in-product AI features, and model implementation',
    'Evaluated before launch: tested on real cases with oversight where it matters',
  ],
  trustLine:
    'AI integration services for teams adding AI to their products: LLM features, RAG, model implementation, and AI API integration. Syntecho helps take AI from prototype to production on your data, with evaluation, guardrails, and production constraints handled before launch. Most AI features stall between prototype and production. We integrate AI that works on your data, fits the product architecture, and is evaluated before launch.',
  painItems: [
    {
      title:
        'A demo is not a product. It works on sample data and breaks on real use because it was never wired into your systems or tested on real cases.',
      description: '',
    },
    {
      title:
        'The model may not see your data. Without RAG or a real integration, an LLM answers from generic knowledge instead of your product, documentation, and internal content.',
      description: '',
    },
    {
      title:
        'Cost and latency can surprise teams in production. API calls that felt fine in a demo can become slow or expensive at real volume when the design did not plan for it.',
      description: '',
    },
    {
      title:
        'No one trusts an unevaluated feature. Without testing on real cases and a person in the loop where risk is high, a team cannot ship AI to customers with confidence.',
      description: '',
    },
  ],
  servicesTitle: 'Our AI Engineering Services',
  servicesDescription:
    'Beyond integration — the software, agents, automation, consulting, and data services that put AI to work across your systems.',
  servicesItems: mainServices,
  differentiators: [
    {
      title: 'AI Engineers',
      description:
        'teams fluent in LLMs, RAG, and model integration, so scoping starts from what is feasible rather than from hype.',
    },
    {
      title: 'Integration-Ready',
      description: 'model APIs, your data sources, and your existing stack connected from the start.',
    },
    {
      title: 'Evaluated Before Launch',
      description:
        'tested on real cases with clear review criteria, so you ship AI you can trust rather than a black box.',
    },
    {
      title: 'Built for Production',
      description:
        'cost, latency, reliability, and failure modes designed for real use, not just for a prototype.',
    },
  ],
  processSteps: [
    {
      number: '01',
      title: 'Discovery & Feasibility',
      description:
        'product goals, systems, data sources, user flows, cost constraints, latency expectations, and applicable requirements audit. The engagement begins with a free scoping call. Deliverable: use-case map plus feasibility notes.',
    },
    {
      number: '02',
      title: 'Design & Approach',
      description:
        'model choice, data and RAG approach, integration points, guardrails, and review points. Deliverable: solution design plus prototype.',
    },
    {
      number: '03',
      title: 'Build & Evaluate',
      description:
        'integration built and evaluated against real cases, without promising a headline accuracy percentage. Deliverable: working feature plus evaluation results.',
    },
    {
      number: '04',
      title: 'Integrate & Harden',
      description:
        'product and systems connected, with cost, latency, fallback behavior, monitoring, and failure modes tested. Deliverable: production-ready integration.',
    },
    {
      number: '05',
      title: 'Ship & Monitor',
      description:
        'final validation, production launch, monitoring, user onboarding, and ongoing improvement. Deliverable: monitoring under the agreed SLA plus roadmap.',
    },
  ],
  faqItems: [
    commonFaqItems.whatAre,
    commonFaqItems.whatCan,
    {
      question: 'How do you handle cost, latency, and vendor lock-in?',
      answer:
        "We design for production: caching, choosing the right model for each task, and controlling how often you call it. Where it's practical we abstract the provider, and we're upfront about the trade-offs rather than pretending they don't exist.",
    },
    commonFaqItems.data,
    {
      question: 'Do we need an in-house ML or AI team?',
      answer:
        'No. We handle the integration and implementation, work with your data and stack, and hand over a solution your team can operate and maintain.',
    },
    {
      question: 'How long does an AI integration take?',
      answer:
        'The timeline depends on scope, data readiness, and how deep the integration goes. We usually start with one feature, move it toward production use, and then expand.',
    },
    {
      question: 'Can you take a stalled AI prototype to production?',
      answer:
        'Yes. We connect it to your real data, evaluate it, control cost and latency, and add monitoring so it can hold up in production.',
    },
    {
      question: 'How do we start?',
      answer:
        'Start with a free scoping call. We review the feature, product context, data, integrations, and constraints, then send a plan and estimate before development begins.',
    },
  ],
  finalTitle: 'Add AI to Your Product, the Right Way',
  finalDescription:
    'Tell us the AI feature you want in your product. We will scope an integration that works on your data, controls cost and latency, and gets evaluated before it ships.',
})

export const aiIntegrationMainFaqs = aiIntegrationMainPageConfig.faq.items

export const aiIntegrationCityPages = {
  chicago: buildPage({
    breadcrumbLabel: 'AI Integration Services in Chicago',
    heading: 'AI Integration Services in Chicago',
    description:
      'Adding AI to the software you already run is more than an API call. The feature has to work with your systems, real data, cost limits, and latency expectations before it ships. Syntecho provides artificial intelligence integration services in Chicago that build AI into products, ERP environments, internal apps, and customer portals, evaluated on real cases with oversight where it matters.',
    bullets: [
      'LLM and GenAI integration into your product, apps, and systems',
      'RAG over your data, in-product AI features, and model implementation',
      'Built into operational software: ERP, internal apps, and customer portals',
    ],
    trustLine:
      'AI integration services for Chicago teams adding AI to operational software: LLM features, RAG, model implementation, and AI API integration. Syntecho helps take AI from prototype to production inside the systems your team already runs, with evaluation, guardrails, and production constraints handled before launch. Chicago companies often run on ERP systems, internal apps, customer portals, and operational software. We integrate AI that works on your data, fits those systems, and is evaluated before launch.',
    painItems: [
      {
        title:
          'A demo is not a product. It works on sample data and breaks on real use because it was never wired into your systems or tested on real cases.',
        description: '',
      },
      {
        title:
          'The model may not see your data. Without RAG or a real integration, an LLM answers from generic knowledge instead of your product, documentation, and internal content.',
        description: '',
      },
      {
        title:
          'Cost and latency can surprise teams in production. API calls that felt fine in a demo can become slow or expensive at real volume when the design did not plan for it.',
        description: '',
      },
      {
        title:
          'The feature may never connect to the systems you run. A demo built in isolation can stall because it was never integrated with your ERP, internal apps, or customer portals.',
        description: '',
      },
    ],
    servicesTitle: 'Our AI Engineering Services in Chicago',
    servicesDescription:
      'Beyond integration — the software, agents, automation, data, and enterprise systems that put AI to work across Chicago companies’ systems.',
    servicesItems: cityServices('chicago'),
    differentiators: [
      {
        title: 'AI Engineers',
        description:
          'teams fluent in LLMs, RAG, and model integration, so scoping starts from what is feasible rather than from hype.',
      },
      {
        title: 'Integration-Ready',
        description: 'model APIs, your data sources, and your existing stack connected from the start.',
      },
      {
        title: 'Systems-Connected',
        description:
          'integrated with ERP systems, internal apps, customer portals, and operational data, evaluated on real cases rather than treated as a black box.',
      },
      {
        title: 'Built for Production',
        description:
          'cost, latency, reliability, and failure modes designed for real use, not just for a prototype.',
      },
    ],
    processSteps: [
      {
        number: '01',
        title: 'Discovery & Feasibility',
        description:
          'product goals, systems, data sources, user flows, cost constraints, latency expectations, operational-system context, and applicable requirements audit. The engagement begins with a free scoping call. Deliverable: use-case map plus feasibility notes.',
      },
      {
        number: '02',
        title: 'Design & Approach',
        description:
          'model choice, data and RAG approach, integration points, guardrails, and review points. Deliverable: solution design plus prototype.',
      },
      {
        number: '03',
        title: 'Build & Evaluate',
        description:
          'integration built and evaluated against real cases, without promising a headline accuracy percentage. Deliverable: working feature plus evaluation results.',
      },
      {
        number: '04',
        title: 'Integrate & Harden',
        description:
          'product and systems connected, with cost, latency, fallback behavior, monitoring, and failure modes tested. Deliverable: production-ready integration.',
      },
      {
        number: '05',
        title: 'Ship & Monitor',
        description:
          'final validation, production launch, monitoring, user onboarding, and ongoing improvement. Deliverable: monitoring under the agreed SLA plus roadmap.',
      },
    ],
    faqItems: [
      commonFaqItems.whatAre,
      commonFaqItems.whatCan,
      commonFaqItems.costLatency,
      commonFaqItems.data,
      {
        question: 'Do you work with Chicago manufacturers, distributors, and B2B software teams?',
        answer:
          'Yes. We build AI into ERP systems, internal apps, customer portals, and operational software. Data handling depends on the selected provider and architecture; we design privacy and access controls and keep formal compliance sign-off with your team. You do not need your own ML team to get started.',
      },
      commonFaqItems.timeline,
      commonFaqItems.prototype,
      {
        question: 'How do we start?',
        answer:
          'Start with a free scoping call. We review the feature, product context, data, integrations, operational-system context, and constraints, then send a plan and estimate before development begins.',
      },
    ],
    finalTitle: 'Add AI to the Software You Run in Chicago',
    finalDescription:
      'Tell us the AI feature you want in the software you run. We will scope an integration that connects to your systems, works on your data, and gets evaluated before it ships.',
  }),
  'new-york': buildPage({
    breadcrumbLabel: 'AI Integration Services in New York',
    heading: 'AI Integration Services in New York',
    description:
      'Adding AI to a product is more than an API call. The feature has to work on real data, meet the privacy expectations your users and stakeholders expect, and earn trust before it ships. Syntecho provides artificial intelligence integration services in New York that build AI into the products and systems you already run, evaluated on real cases, with oversight where it matters.',
    bullets: [
      'LLM and GenAI integration into your product, apps, and systems',
      'RAG over your data, in-product AI features, and model implementation',
      'Privacy, access control, and evaluation built in before anything ships',
    ],
    trustLine:
      'AI integration services for New York teams adding AI to their products: LLM features, RAG, model implementation, and AI API integration. Syntecho helps take AI from prototype to production on your data, with privacy controls, evaluation, guardrails, and production constraints handled before launch. New York products carry real data and privacy expectations. We integrate AI that works on your own data, fits the product architecture, and is evaluated before launch.',
    painItems: [
      {
        title:
          'A demo is not a product. It works on sample data and breaks on real use because it was never wired into your systems or tested on real cases.',
        description: '',
      },
      {
        title:
          'The model may not see your data. Without RAG or a real integration, an LLM answers from generic knowledge instead of your product, documentation, and internal content.',
        description: '',
      },
      {
        title:
          'Cost and latency can surprise teams in production. API calls that felt fine in a demo can become slow or expensive at real volume when the design did not plan for it.',
        description: '',
      },
      {
        title:
          'Data expectations can block launch. Shipping AI to New York users without privacy controls, access rules, and evaluation can stall at review rather than at the demo.',
        description: '',
      },
    ],
    servicesTitle: 'Our AI Engineering Services in New York',
    servicesDescription:
      'Beyond integration — the software, agents, automation, data, and enterprise systems that put AI to work across New York companies’ systems.',
    servicesItems: cityServices('new-york'),
    differentiators: [
      {
        title: 'AI Engineers',
        description:
          'teams fluent in LLMs, RAG, and model integration, so scoping starts from what is feasible rather than from hype.',
      },
      {
        title: 'Integration-Ready',
        description: 'model APIs, your data sources, and your existing stack connected from the start.',
      },
      {
        title: 'Privacy & Evaluation',
        description:
          'privacy controls, access rules, and testing on real cases that hold up to New York data expectations rather than a black-box feature.',
      },
      {
        title: 'Built for Production',
        description:
          'cost, latency, reliability, and failure modes designed for real use, not just for a prototype.',
      },
    ],
    processSteps: [
      {
        number: '01',
        title: 'Discovery & Feasibility',
        description:
          'product goals, systems, data sources, user flows, cost constraints, latency expectations, privacy/access expectations, and applicable requirements audit. The engagement begins with a free scoping call. Deliverable: use-case map plus feasibility notes.',
      },
      {
        number: '02',
        title: 'Design & Approach',
        description:
          'model choice, data and RAG approach, integration points, guardrails, access controls, and review points. Deliverable: solution design plus prototype.',
      },
      {
        number: '03',
        title: 'Build & Evaluate',
        description:
          'integration built and evaluated against real cases, without promising a headline accuracy percentage. Deliverable: working feature plus evaluation results.',
      },
      {
        number: '04',
        title: 'Integrate & Harden',
        description:
          'product and systems connected, with cost, latency, fallback behavior, monitoring, access rules, and failure modes tested. Deliverable: production-ready integration.',
      },
      {
        number: '05',
        title: 'Ship & Monitor',
        description:
          'final validation, production launch, monitoring, user onboarding, and ongoing improvement. Deliverable: monitoring under the agreed SLA plus roadmap.',
      },
    ],
    faqItems: [
      commonFaqItems.whatAre,
      commonFaqItems.whatCan,
      commonFaqItems.costLatency,
      commonFaqItems.data,
      {
        question: 'Do you work with New York companies, and how do you handle our data?',
        answer:
          'Yes. We work with New York SaaS, tech, fintech, media, and product teams adding AI to an existing product. Data handling depends on the selected provider and architecture; we design privacy and access controls and keep formal compliance sign-off with your team.',
      },
      commonFaqItems.timeline,
      commonFaqItems.prototype,
      {
        question: 'How do we start?',
        answer:
          'Start with a free scoping call. We review the feature, product context, data, integrations, privacy expectations, and constraints, then send a plan and estimate before development begins.',
      },
    ],
    finalTitle: 'Add AI to Your Product the Right Way in New York',
    finalDescription:
      'Tell us the AI feature you want in your product. We will scope an integration that works on your data, meets privacy expectations, and gets evaluated before it ships.',
  }),
  houston: buildPage({
    breadcrumbLabel: 'AI Integration Services in Houston',
    heading: 'AI Integration Services in Houston',
    description:
      'Adding AI to energy and industrial systems is more than an API call. The feature has to work with operational data, field systems, cost limits, and latency expectations before it ships. Syntecho provides artificial intelligence integration services in Houston that build AI into asset, field, industrial, and back-office systems, evaluated on real cases with oversight where it matters.',
    bullets: [
      'LLM and GenAI integration into your product, apps, and systems',
      'RAG over your data, in-product AI features, and model implementation',
      'Built into operational systems: asset, field, industrial, and back-office applications',
    ],
    trustLine:
      'AI integration services for Houston teams adding AI to operational systems: LLM features, RAG, model implementation, and AI API integration. Syntecho helps take AI from prototype to production inside the asset, field, industrial, and back-office systems your team already runs, with evaluation, guardrails, and production constraints handled before launch. Houston companies often run on asset-heavy operations, field systems, industrial applications, and back-office software. We integrate AI that works on your data, fits those systems, and is evaluated before launch.',
    painItems: [
      {
        title:
          'A demo is not a product. It works on sample data and breaks on real use because it was never wired into your systems or tested on real cases.',
        description: '',
      },
      {
        title:
          'The model may not see your data. Without RAG or a real integration, an LLM answers from generic knowledge instead of your product, documentation, and internal content.',
        description: '',
      },
      {
        title:
          'Cost and latency can surprise teams in production. API calls that felt fine in a demo can become slow or expensive at real volume when the design did not plan for it.',
        description: '',
      },
      {
        title:
          'The feature may never connect to your operational systems. A demo built in isolation can stall because it was never integrated with your asset, field, industrial, or back-office systems.',
        description: '',
      },
    ],
    servicesTitle: 'Our AI Engineering Services in Houston',
    servicesDescription:
      'Beyond integration — the software, agents, automation, data, and enterprise systems that put AI to work across Houston companies’ systems.',
    servicesItems: cityServices('houston'),
    differentiators: [
      {
        title: 'AI Engineers',
        description:
          'teams fluent in LLMs, RAG, and model integration, so scoping starts from what is feasible rather than from hype.',
      },
      {
        title: 'Integration-Ready',
        description: 'model APIs, your data sources, and your existing stack connected from the start.',
      },
      {
        title: 'Systems-Connected',
        description:
          'integrated with asset systems, field applications, industrial tools, back-office systems, and operational data, evaluated on real cases rather than treated as a black box.',
      },
      {
        title: 'Built for Production',
        description:
          'cost, latency, reliability, and failure modes designed for real use, not just for a prototype.',
      },
    ],
    processSteps: [
      {
        number: '01',
        title: 'Discovery & Feasibility',
        description:
          'product goals, systems, data sources, user flows, cost constraints, latency expectations, operational-system context, and applicable requirements audit. The engagement begins with a free scoping call. Deliverable: use-case map plus feasibility notes.',
      },
      {
        number: '02',
        title: 'Design & Approach',
        description:
          'model choice, data and RAG approach, integration points, guardrails, and review points. Deliverable: solution design plus prototype.',
      },
      {
        number: '03',
        title: 'Build & Evaluate',
        description:
          'integration built and evaluated against real cases, without promising a headline accuracy percentage. Deliverable: working feature plus evaluation results.',
      },
      {
        number: '04',
        title: 'Integrate & Harden',
        description:
          'product and systems connected, with cost, latency, fallback behavior, monitoring, and failure modes tested. Deliverable: production-ready integration.',
      },
      {
        number: '05',
        title: 'Ship & Monitor',
        description:
          'final validation, production launch, monitoring, user onboarding, and ongoing improvement. Deliverable: monitoring under the agreed SLA plus roadmap.',
      },
    ],
    faqItems: [
      commonFaqItems.whatAre,
      commonFaqItems.whatCan,
      commonFaqItems.costLatency,
      commonFaqItems.data,
      {
        question: 'Do you work with Houston energy and industrial companies?',
        answer:
          'Yes. We build AI into asset systems, field applications, industrial tools, back-office systems, and operational software. Data handling depends on the selected provider and architecture; we design privacy and access controls and keep formal compliance sign-off with your team. You do not need your own ML team to get started.',
      },
      commonFaqItems.timeline,
      commonFaqItems.prototype,
      {
        question: 'How do we start?',
        answer:
          'Start with a free scoping call. We review the feature, product context, data, integrations, operational-system context, and constraints, then send a plan and estimate before development begins.',
      },
    ],
    finalTitle: 'Add AI to Your Operational Systems in Houston',
    finalDescription:
      'Tell us the AI feature you want in your operational systems. We will scope an integration that connects to your asset and field data and gets evaluated before it ships.',
  }),
  cleveland: buildPage({
    breadcrumbLabel: 'AI Integration Services in Cleveland',
    heading: 'AI Integration Services in Cleveland',
    description:
      'For a lean Cleveland team, an AI feature only earns its place when the scope is practical, the cost stays controlled, and the work creates value beyond a demo. Syntecho provides artificial intelligence integration services in Cleveland that put AI where the return is clearest first, evaluated on real cases with oversight where it matters.',
    bullets: [
      'LLM and GenAI integration into your product, apps, and systems',
      'RAG over your data, in-product AI features, and model implementation',
      'Scoped around payback: integrate AI where the return is clearest first',
    ],
    trustLine:
      'AI integration services for lean Cleveland teams adding AI to their products and systems: LLM features, RAG, model implementation, and AI API integration. Syntecho helps take AI from prototype to production with practical scope, evaluation, guardrails, and cost constraints handled before launch. Lean teams have to make an AI feature justify its cost. We integrate AI that works on your data, moves toward production use, and is evaluated before launch without inventing savings or ROI figures.',
    painItems: [
      {
        title:
          'A demo is not a product. It works on sample data and breaks on real use because it was never wired into your systems or tested on real cases.',
        description: '',
      },
      {
        title:
          'The model may not see your data. Without RAG or a real integration, an LLM answers from generic knowledge instead of your product, documentation, and internal content.',
        description: '',
      },
      {
        title:
          'Cost and latency can surprise teams in production. API calls that felt fine in a demo can become slow or expensive at real volume when the design did not plan for it.',
        description: '',
      },
      {
        title:
          'The feature may cost more than it returns. Without practical scoping, an AI integration can add API and maintenance cost without enough real operating value.',
        description: '',
      },
    ],
    servicesTitle: 'Our AI Engineering Services in Cleveland',
    servicesDescription:
      'Beyond integration — the software, agents, automation, data, and enterprise systems that put AI to work across Cleveland companies’ systems.',
    servicesItems: cityServices('cleveland'),
    differentiators: [
      {
        title: 'AI Engineers',
        description:
          'teams fluent in LLMs, RAG, and model integration, so scoping starts from what is feasible rather than from hype.',
      },
      {
        title: 'Integration-Ready',
        description: 'model APIs, your data sources, and your existing stack connected from the start.',
      },
      {
        title: 'Scoped for Payback',
        description:
          'AI integrated where the return is clearest first, evaluated on real cases rather than treated as a black box.',
      },
      {
        title: 'Built for Production',
        description:
          'cost, latency, reliability, and failure modes designed for real use, not just for a prototype.',
      },
    ],
    processSteps: [
      {
        number: '01',
        title: 'Discovery & Feasibility',
        description:
          'product goals, systems, data sources, user flows, cost constraints, latency expectations, payback assumptions, and applicable requirements audit. The engagement begins with a free scoping call. Deliverable: use-case map plus feasibility notes.',
      },
      {
        number: '02',
        title: 'Design & Approach',
        description:
          'model choice, data and RAG approach, integration points, guardrails, and review points. Deliverable: solution design plus prototype.',
      },
      {
        number: '03',
        title: 'Build & Evaluate',
        description:
          'integration built and evaluated against real cases, without promising a headline accuracy percentage. Deliverable: working feature plus evaluation results.',
      },
      {
        number: '04',
        title: 'Integrate & Harden',
        description:
          'product and systems connected, with cost, latency, fallback behavior, monitoring, and failure modes tested. Deliverable: production-ready integration.',
      },
      {
        number: '05',
        title: 'Ship & Monitor',
        description:
          'final validation, production launch, monitoring, user onboarding, and ongoing improvement. Deliverable: monitoring under the agreed SLA plus roadmap.',
      },
    ],
    faqItems: [
      commonFaqItems.whatAre,
      commonFaqItems.whatCan,
      commonFaqItems.costLatency,
      commonFaqItems.data,
      {
        question: 'How do we know an AI feature will pay off?',
        answer:
          'We start with the feature that has the clearest return and keep cost and latency under control, so the investment is easier to judge. We do not promise a savings percentage up front; we scope for payback, evaluate on real cases, and you do not need your own ML team to get started.',
      },
      commonFaqItems.timeline,
      commonFaqItems.prototype,
      {
        question: 'How do we start?',
        answer:
          'Start with a free scoping call. We review the feature, product context, data, integrations, payback assumptions, and constraints, then send a plan and estimate before development begins.',
      },
    ],
    finalTitle: 'Add AI That Pays Off in Cleveland',
    finalDescription:
      'Tell us the AI feature you are considering. We will scope an integration around payback: the clearest return first, evaluated before it ships, with cost kept in check.',
  }),
  dallas: buildPage({
    breadcrumbLabel: 'AI Integration Services in Dallas',
    heading: 'AI Integration Services in Dallas',
    description:
      'Adding AI across a growing set of products and systems is more than an API call. The integration has to work consistently as you scale, not as a one-off rebuild for every app. Syntecho provides artificial intelligence integration services in Dallas that build AI into products and systems with reusable patterns, evaluation on real cases, and oversight where it matters.',
    bullets: [
      'LLM and GenAI integration into your product, apps, and systems',
      'RAG over your data, in-product AI features, and model implementation',
      'Built to scale: a reusable AI integration approach across products and systems',
    ],
    trustLine:
      'AI integration services for Dallas teams adding AI across products and systems: LLM features, RAG, model implementation, and AI API integration. Syntecho helps take AI from prototype to production with reusable integration patterns, evaluation, guardrails, and production constraints handled before launch. Dallas companies often grow across products, departments, and systems before their AI approach is standardized. We integrate AI that works on your data, fits your stack, and is evaluated before launch.',
    painItems: [
      {
        title:
          'A demo is not a product. It works on sample data and breaks on real use because it was never wired into your systems or tested on real cases.',
        description: '',
      },
      {
        title:
          'The model may not see your data. Without RAG or a real integration, an LLM answers from generic knowledge instead of your product, documentation, and internal content.',
        description: '',
      },
      {
        title:
          'Cost and latency can surprise teams in production. API calls that felt fine in a demo can become slow or expensive at real volume when the design did not plan for it.',
        description: '',
      },
      {
        title:
          'Each system may get its own one-off AI feature. Without a consistent approach, every product integrates AI differently, so little is reusable and the architecture becomes harder to scale.',
        description: '',
      },
    ],
    servicesTitle: 'Our AI Engineering Services in Dallas',
    servicesDescription:
      'Beyond integration — the software, agents, automation, data, and enterprise systems that put AI to work across Dallas companies’ systems.',
    servicesItems: cityServices('dallas'),
    differentiators: [
      {
        title: 'AI Engineers',
        description:
          'teams fluent in LLMs, RAG, and model integration, so scoping starts from what is feasible rather than from hype.',
      },
      {
        title: 'Integration-Ready',
        description: 'model APIs, your data sources, and your existing stack connected from the start.',
      },
      {
        title: 'Built to Scale',
        description:
          'reusable integration patterns across products and systems, evaluated on real cases rather than treated as a black box.',
      },
      {
        title: 'Built for Production',
        description:
          'cost, latency, reliability, and failure modes designed for real use, not just for a prototype.',
      },
    ],
    processSteps: [
      {
        number: '01',
        title: 'Discovery & Feasibility',
        description:
          'product goals, systems, data sources, user flows, cost constraints, latency expectations, scaling requirements, and applicable requirements audit. The engagement begins with a free scoping call. Deliverable: use-case map plus feasibility notes.',
      },
      {
        number: '02',
        title: 'Design & Approach',
        description:
          'model choice, data and RAG approach, integration points, reusable patterns, guardrails, and review points. Deliverable: solution design plus prototype.',
      },
      {
        number: '03',
        title: 'Build & Evaluate',
        description:
          'integration built and evaluated against real cases, without promising a headline accuracy percentage. Deliverable: working feature plus evaluation results.',
      },
      {
        number: '04',
        title: 'Integrate & Harden',
        description:
          'product and systems connected, with cost, latency, fallback behavior, monitoring, and failure modes tested. Deliverable: production-ready integration.',
      },
      {
        number: '05',
        title: 'Ship & Monitor',
        description:
          'final validation, production launch, monitoring, user onboarding, and ongoing improvement. Deliverable: monitoring under the agreed SLA plus roadmap.',
      },
    ],
    faqItems: [
      commonFaqItems.whatAre,
      commonFaqItems.whatCan,
      commonFaqItems.costLatency,
      commonFaqItems.data,
      {
        question: 'Can you integrate AI consistently across multiple products and systems?',
        answer:
          'Yes. We build a consistent approach that can be reused across the portfolio, so a new product is more likely to require configuration rather than a rebuild. Data handling depends on the selected provider and architecture; we design privacy and access controls and keep formal compliance sign-off with your team. You do not need your own ML team to get started.',
      },
      commonFaqItems.timeline,
      commonFaqItems.prototype,
      {
        question: 'How do we start?',
        answer:
          'Start with a free scoping call. We review the feature, product context, data, integrations, scaling requirements, and constraints, then send a plan and estimate before development begins.',
      },
    ],
    finalTitle: 'Add AI That Scales Across Your Products in Dallas',
    finalDescription:
      'Tell us the AI you want across your products. We will scope an integration that works consistently as you scale, connects to your systems, and gets evaluated before it ships.',
  }),
}
