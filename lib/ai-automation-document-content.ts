import {
  BarChart3,
  Briefcase,
  Bot,
  Brain,
  Building2,
  Package,
  Plug,
} from 'lucide-react'
import type { AIAutomationPageConfig } from '@/components/ai-automation/ai-automation-page'

const guaranteeLine = 'AI engineers · Integration-ready · Free scoping'

const commonTrustStats = [
  {
    value: '50+ AI Automations Delivered',
    valueClassName: 'text-xl md:text-2xl',
  },
  {
    value: 'Built Around — Your Processes and Your Tools',
    valueClassName: 'text-base md:text-lg',
  },
  {
    value: 'Connected — APIs · Webhooks · iPaaS · Your Stack',
    valueClassName: 'text-base md:text-lg',
  },
  {
    value: 'With Oversight — Human-in-the-Loop · SOC 2-Aware',
    valueClassName: 'text-base md:text-lg',
  },
]

const commonProcess = [
  {
    number: '01',
    title: 'Discovery & Opportunity Map',
    description:
      'Processes, systems, data, repetitive tasks, and applicable requirements audit. The engagement begins with a free scoping call. Deliverable: prioritized automation map plus feasibility notes.',
  },
  {
    number: '02',
    title: 'Design & Guardrails',
    description:
      'Automation logic, model approach, data flows, review steps, and human-in-the-loop points. Deliverable: solution design plus prototype.',
  },
  {
    number: '03',
    title: 'Build & Evaluate',
    description:
      'Automation built and evaluated against real examples, without promising a headline accuracy percentage. Deliverable: working automation plus accuracy review.',
  },
  {
    number: '04',
    title: 'Integrate & Test',
    description:
      'Systems connected through APIs, webhooks, or iPaaS, tested end-to-end with representative data and real operating scenarios. Deliverable: tested integration plus oversight rules.',
  },
  {
    number: '05',
    title: 'Deploy & Monitor',
    description:
      'Final validation, production deployment, monitoring, user onboarding, and ongoing improvement. Deliverable: monitoring under the agreed SLA plus roadmap.',
  },
]

const dallasProcess = [
  commonProcess[0],
  {
    number: '02',
    title: 'Design & Guardrails',
    description:
      'Automation logic, model approach, data flows, review steps, rollout logic, and human-in-the-loop points. Deliverable: solution design plus prototype.',
  },
  commonProcess[2],
  commonProcess[3],
  commonProcess[4],
]

const commonTechStack = {
  title: 'Technologies and Platforms We Use for AI Automation',
  tabs: [
    {
      label: 'AI / LLM',
      items: ['OpenAI', 'Anthropic Claude', 'open models', 'RAG', 'embeddings', 'vector databases'],
    },
    {
      label: 'Automation / Orchestration',
      items: ['workflow orchestration', 'n8n/Make/Zapier-class', 'queues', 'schedulers'],
    },
    {
      label: 'Integrations',
      items: ['REST APIs', 'webhooks', 'iPaaS', 'your CRM/ERP/support/data tools'],
    },
    {
      label: 'Data',
      items: ['pipelines', 'embeddings', 'vector stores', 'document parsing', 'ETL'],
    },
    {
      label: 'Backend',
      items: ['Python', 'Node.js', 'queues', 'APIs', 'background workers'],
    },
    {
      label: 'Cloud / Security',
      items: ['AWS/Azure/GCP', 'logging', 'access control', 'data privacy', 'SOC 2-aware practices'],
    },
  ],
}

const commonServices = [
  {
    title: 'AI Agent Development',
    description: 'Build agentic systems that execute, coordinate, and improve automated workflows.',
    href: '/ai-agent-development',
    icon: Bot,
  },
  {
    title: 'AI Integration',
    description: 'Connect AI automation into your tools, apps, platforms, and operational systems.',
    href: '/ai-integration',
    icon: Plug,
  },
  {
    title: 'AI Software Development',
    description: 'Custom AI models, features, and products behind intelligent automation.',
    href: '/ai-software-development',
    icon: Brain,
  },
  {
    title: 'Enterprise Software Development',
    description: 'Large-scale systems and integrations that automation depends on.',
    href: '/enterprise-software-development',
    icon: Building2,
  },
  {
    title: 'AI Consulting',
    description: 'Strategy and roadmap for practical, high-impact automation use cases.',
    href: '/ai-consulting',
    icon: Briefcase,
  },
  {
    title: 'Data Analytics',
    description: 'The data foundation for triggers, decisions, monitoring, and workflow optimization.',
    href: '/data-analytics',
    icon: BarChart3,
  },
]

function cityServices(citySlug: string) {
  return [
    {
      title: 'AI Software Development',
      description: 'Custom AI features and products behind intelligent automation.',
      href: `/ai-software-development/${citySlug}`,
      icon: Brain,
    },
    {
      title: 'AI Agent Development',
      description: 'Build agentic systems that execute and coordinate automated work.',
      href: `/ai-agent-development/${citySlug}`,
      icon: Bot,
    },
    {
      title: 'AI Integration',
      description: 'Connect AI automation into tools, apps, and operational systems.',
      href: `/ai-integration/${citySlug}`,
      icon: Plug,
    },
    {
      title: 'Data Analytics',
      description: 'The data foundation for triggers, decisions, and workflow optimization.',
      href: `/data-analytics/${citySlug}`,
      icon: BarChart3,
    },
    {
      title: 'Enterprise Software Development',
      description: 'Large-scale systems and integrations that automation depends on.',
      href: `/enterprise-software-development/${citySlug}`,
      icon: Building2,
    },
    {
      title: 'SaaS & Product Engineering',
      description: 'Multi-tenant products with AI automation built into the core.',
      href: `/saas-development/${citySlug}`,
      icon: Package,
    },
  ]
}

function buildPage(config: {
  breadcrumbLabel: string
  badge: string
  heading: string
  description: string
  bullets: string[]
  trustLine: string
  painDescription: string
  painItems: AIAutomationPageConfig['painPoints']['items']
  painFooter: string
  servicesTitle: string
  servicesDescription: string
  servicesItems: AIAutomationPageConfig['services']['items']
  differentiatorsTitle: string
  differentiators: AIAutomationPageConfig['differentiators']['items']
  processSteps?: AIAutomationPageConfig['process']['steps']
  faq: AIAutomationPageConfig['faq']['items']
  finalTitle: string
  finalDescription: string
}) {
  return {
    hero: {
      breadcrumbLabel: config.breadcrumbLabel,
      badge: config.badge,
      heading: config.heading,
      description: config.description,
      bullets: config.bullets,
      ctaLabel: 'Talk to Us About Automating Your Work',
      ctaMicrocopy: guaranteeLine,
      trustStats: commonTrustStats,
    },
    trustLine: config.trustLine,
    painPoints: {
      title: 'Where Manual Work Quietly Costs You',
      description: config.painDescription,
      items: config.painItems,
      footer: config.painFooter,
    },
    services: {
      title: config.servicesTitle,
      description: config.servicesDescription,
      items: config.servicesItems,
    },
    differentiators: {
      title: config.differentiatorsTitle,
      items: config.differentiators,
    },
    process: {
      title: 'How We Build It',
      steps: config.processSteps ?? commonProcess,
    },
    techStack: commonTechStack,
    faq: {
      title: 'Frequently Asked Questions',
      items: config.faq,
    },
    finalCta: {
      title: config.finalTitle,
      description: config.finalDescription,
      ctaLabel: 'Talk to Us About Automating Your Work',
    },
  } satisfies AIAutomationPageConfig
}

export const aiAutomationMainPageConfig = buildPage({
  breadcrumbLabel: 'Ai Automation Services in United States',
  badge: 'AI Automation Agency',
  heading: 'Ai Automation Services in United States',
  description:
    'Every team has repetitive, rules-based work that slows operations down: data entry, document processing, routing, and follow-ups. As an artificial intelligence automation agency, Syntecho builds AI automations that connect to your systems, reduce manual work, and keep a human in the loop where accuracy and business risk matter.',
  bullets: [
    'Workflow and process automation across the tools you already use',
    'AI agents, LLM integrations, and intelligent document processing',
    'Built with oversight: human-in-the-loop where accuracy and business risk matter',
  ],
  trustLine:
    'Many AI projects stall between a demo and daily use. We build AI automations that are connected to your systems, evaluated on real examples, and designed with oversight from the start.',
  painDescription:
    'Most teams have work that someone does the same way every day: reading documents, entering data, routing requests, or drafting similar replies. It rarely gets prioritized, so it quietly consumes hours. Here is where AI automation can create a clear business case.',
  painItems: [
    {
      title: 'Repetitive, rules-based work consumes hours.',
      description:
        'Data entry, copy-paste between tools, and routing decisions repeat all day and do not get faster on their own.',
    },
    {
      title: 'Documents slow operations down.',
      description:
        'Invoices, forms, and emails are read and re-keyed by hand, which makes processing slower and more error-prone.',
    },
    {
      title: 'Your tools may not exchange data.',
      description:
        'Work gets copied between apps by hand when there is no automation connecting them.',
    },
    {
      title: 'AI pilots can stall before production.',
      description:
        'A promising demo may fail to reach daily use because it was never connected to real systems or given the oversight required for trust.',
    },
  ],
  painFooter:
    'AI automation addresses this drag by targeting repetitive work first, connecting to your systems, and keeping a human in the loop where the stakes are high.',
  servicesTitle: 'Our AI Engineering Services',
  servicesDescription:
    'Beyond automation — the agents, integrations, software, data, and enterprise systems that make AI workflows scalable.',
  servicesItems: commonServices,
  differentiatorsTitle: 'Why Build AI Automation With Syntecho',
  differentiators: [
    {
      title: 'AI Engineers',
      description:
        'Teams fluent in LLMs, RAG, and automation orchestration, so discovery starts from what is feasible rather than from hype.',
    },
    {
      title: 'Integration-Ready',
      description:
        'APIs, webhooks, and iPaaS connect automations to the systems you already run from the start.',
    },
    {
      title: 'Oversight by Design',
      description:
        'Human-in-the-loop flows, review steps, and logging, so automations stay accountable instead of becoming black boxes.',
    },
    {
      title: 'Built for Daily Use',
      description:
        'Scoped to real processes and designed for production use, not left as a disconnected demo.',
    },
  ],
  faq: [
    {
      question: 'What does an AI automation agency actually do?',
      answer:
        'We build working AI automations for your processes: workflow automation, AI agents, document processing, and chatbots, connected to your systems, with a human in the loop where it matters. It is not AI for its own sake, and it is not a plan to replace your team.',
    },
    {
      question: 'What can you automate with AI?',
      answer:
        'Document processing, data entry, routing, drafting routine responses, data extraction, chatbots, and multi-step workflows between your tools. If a task is repetitive and rules-based, it is usually a candidate.',
    },
    {
      question: 'Will AI replace our team?',
      answer:
        'No. We automate repetitive tasks and keep a human in the loop on decisions that matter, so your team spends its time on work that requires judgment rather than manual steps.',
    },
    {
      question: 'How accurate and reliable is it, and what about our data?',
      answer:
        'Accuracy depends on the task, so we evaluate outputs on real examples and add review steps rather than promise a headline percentage. Data handling depends on the selected model provider and architecture; we design SOC 2-aware controls and do not use your data for model training unless you approve it and the provider terms allow it. Formal certification and overall compliance remain your responsibility.',
    },
    {
      question: 'Do we need a lot of data or an in-house ML team?',
      answer:
        'No. We work with your existing data and systems and handle the AI side ourselves, so you do not need to hire an ML team to get started.',
    },
    {
      question: 'How long does an AI automation take to build?',
      answer:
        'The timeline depends on scope and integrations. We often start with a single AI automation service that targets one painful task, move it toward production use, and then expand from there.',
    },
    {
      question: 'Can you take a stalled AI pilot to production?',
      answer:
        'Yes. We connect it to your real systems, add oversight and monitoring, and move it into daily use, which is where many pilots stall.',
    },
    {
      question: 'How do we start?',
      answer:
        'Start with a free scoping call. We map your best automation opportunities, then send a plan and estimate before development begins.',
    },
  ],
  finalTitle: "Automate the Work That's Slowing You Down",
  finalDescription:
    "Tell us which repetitive work is consuming your team's time. We will scope an AI automation that targets it first, connects to your tools, and keeps a human in the loop where it matters.",
})

export const aiAutomationCityPages = {
  chicago: buildPage({
    breadcrumbLabel: 'AI Automation Chicago',
    badge: 'AI Automation Agency in Chicago',
    heading: 'AI Automation Agency in Chicago',
    description:
      'Chicago operations teams often deal with repetitive, rules-based work that slows the business down: order entry, document processing, and moving data between systems. As an artificial intelligence automation agency, Syntecho builds AI automations that connect to the systems you already run, reduce manual work, and keep a human in the loop where accuracy and business risk matter.',
    bullets: [
      'Workflow and process automation across the tools you already use',
      'AI agents, LLM integrations, and intelligent document processing',
      'Built for real operations: connected to your ERP, WMS, and the tools your team runs',
    ],
    trustLine:
      'Chicago operations often depend on orders, documents, and data moving between ERP, WMS, and other systems. We build AI automations that connect to that stack, are evaluated on real examples, and are designed with oversight from the start.',
    painDescription:
      'Most operations teams have work that someone does the same way every day: reading documents, entering data, routing requests, or drafting similar replies. It rarely gets prioritized, so it quietly consumes hours. Here is where AI automation can create a clear business case.',
    painItems: [
      {
        title: 'Repetitive, rules-based work consumes hours.',
        description:
          'Data entry, copy-paste between tools, and routing decisions repeat all day and do not get faster on their own.',
      },
      {
        title: 'Documents slow operations down.',
        description:
          'Invoices, forms, order documents, and emails are read and re-keyed by hand, which makes processing slower and more error-prone.',
      },
      {
        title: 'Your tools may not exchange data.',
        description:
          'Work gets copied between apps by hand when there is no automation connecting them.',
      },
      {
        title: 'AI pilots can stall before reaching operations.',
        description:
          'A demo may look promising, then stop before daily use because it was never connected to the ERP, WMS, or systems operations actually run on.',
      },
    ],
    painFooter:
      'AI automation addresses this drag by targeting repetitive work first, connecting to your systems, and keeping a human in the loop where the stakes are high.',
    servicesTitle: 'Our AI Engineering Services in Chicago',
    servicesDescription:
      'Beyond automation — the agents, integrations, software, data, and enterprise systems that make AI workflows scalable for Chicago companies.',
    servicesItems: cityServices('chicago'),
    differentiatorsTitle: 'Why Build AI Automation With Syntecho',
    differentiators: [
      {
        title: 'AI Engineers',
        description:
          'Teams fluent in LLMs, RAG, and automation orchestration, so discovery starts from what is feasible rather than from hype.',
      },
      {
        title: 'Integration-Ready',
        description:
          'APIs, webhooks, and iPaaS connect automations to the systems you already run from the start.',
      },
      {
        title: 'Operations-Connected',
        description:
          'Automations wired into your ERP, WMS, and operations tools, with human-in-the-loop flows where they matter instead of black-box automation.',
      },
      {
        title: 'Built for Daily Use',
        description:
          'Scoped to real processes and designed for production use, not left as a disconnected demo.',
      },
    ],
    faq: [
      {
        question: 'What does an AI automation agency actually do?',
        answer:
          'We build working AI automations for your processes: workflow automation, AI agents, document processing, and chatbots, connected to your systems, with a human in the loop where it matters. It is not AI for its own sake, and it is not a plan to replace your team.',
      },
      {
        question: 'What can you automate with AI?',
        answer:
          'Document processing, data entry, routing, drafting routine responses, data extraction, chatbots, and multi-step workflows between your tools. If a task is repetitive and rules-based, it is usually a candidate.',
      },
      {
        question: 'Will AI replace our team?',
        answer:
          'No. We automate repetitive tasks and keep a human in the loop on decisions that matter, so your team spends its time on work that requires judgment rather than manual steps.',
      },
      {
        question: 'How accurate and reliable is it, and what about our data?',
        answer:
          'Accuracy depends on the task, so we evaluate outputs on real examples and add review steps rather than promise a headline percentage. Data handling depends on the selected model provider and architecture; we design SOC 2-aware controls and do not use your data for model training unless you approve it and the provider terms allow it. Formal certification and overall compliance remain your responsibility.',
      },
      {
        question: 'Do you work with Chicago manufacturers, distributors, and logistics firms?',
        answer:
          'Yes. Much of that work is automating orders, documents, and data moving between systems, integrated with your ERP, WMS, and operations tools. You do not need an in-house ML team; we handle the AI side.',
      },
      {
        question: 'How long does an AI automation take to build?',
        answer:
          'The timeline depends on scope and integrations. We often start with a single AI automation service that targets one painful task, move it toward production use, and then expand from there.',
      },
      {
        question: 'Can you take a stalled AI pilot to production?',
        answer:
          'Yes. We connect it to your real systems, add oversight and monitoring, and move it into daily use, which is where many pilots stall.',
      },
      {
        question: 'How do we start?',
        answer:
          'Start with a free scoping call. We map your best automation opportunities, then send a plan and estimate before development begins.',
      },
    ],
    finalTitle: "Automate the Work That's Slowing You Down in Chicago",
    finalDescription:
      "Tell us which repetitive work is consuming your team's time. We will scope an AI automation that targets it first, connects to your tools, and keeps a human in the loop where it matters.",
  }),
  'new-york': buildPage({
    breadcrumbLabel: 'AI Automation New York',
    badge: 'AI Automation Services in New York',
    heading: 'AI Automation Services in New York',
    description:
      'New York teams handle repetitive, rules-based work under real data and privacy expectations: data entry, document processing, routing, and follow-ups. As an artificial intelligence automation agency, Syntecho builds AI automations that connect to your systems, reduce manual work, and keep a human in the loop where accuracy and business risk matter.',
    bullets: [
      'Workflow and process automation across the tools you already use',
      'AI agents, LLM integrations, and intelligent document processing',
      'Built for New York data expectations: privacy, access control, and oversight designed in',
    ],
    trustLine:
      'New York teams often process high volumes under strict data expectations. We build AI automations that connect to your systems, are evaluated on real examples, and are designed with privacy and oversight from the start.',
    painDescription:
      'Most teams have work that someone does the same way every day: reading documents, entering data, routing requests, or drafting similar replies. It rarely gets prioritized, so it quietly consumes hours. Here is where AI automation can create a clear business case.',
    painItems: [
      {
        title: 'Repetitive, rules-based work consumes hours.',
        description:
          'Data entry, copy-paste between tools, and routing decisions repeat all day and do not get faster on their own.',
      },
      {
        title: 'Documents slow operations down.',
        description:
          'Invoices, forms, and emails are read and re-keyed by hand, which makes processing slower and more error-prone.',
      },
      {
        title: 'Your tools may not exchange data.',
        description:
          'Work gets copied between apps by hand when there is no automation connecting them.',
      },
      {
        title: 'AI pilots can stall on data and trust.',
        description:
          'In New York, a demo may stop before daily use because privacy, access, and oversight questions were never answered.',
      },
    ],
    painFooter:
      'AI automation addresses this drag by targeting repetitive work first, connecting to your systems, and keeping a human in the loop where the stakes are high.',
    servicesTitle: 'Our AI Engineering Services in New York',
    servicesDescription:
      'Beyond automation — the agents, integrations, software, data, and enterprise systems that make AI workflows scalable for New York companies.',
    servicesItems: cityServices('new-york'),
    differentiatorsTitle: 'Why Build AI Automation With Syntecho',
    differentiators: [
      {
        title: 'AI Engineers',
        description:
          'Teams fluent in LLMs, RAG, and automation orchestration, so discovery starts from what is feasible rather than from hype.',
      },
      {
        title: 'Integration-Ready',
        description:
          'APIs, webhooks, and iPaaS connect automations to the systems you already run from the start.',
      },
      {
        title: 'Privacy & Oversight',
        description:
          'Human-in-the-loop flows, access control, and logging designed for New York data expectations instead of black-box automation.',
      },
      {
        title: 'Built for Daily Use',
        description:
          'Scoped to real processes and designed for production use, not left as a disconnected demo.',
      },
    ],
    faq: [
      {
        question: 'What does an AI automation agency actually do?',
        answer:
          'We build working AI automations for your processes: workflow automation, AI agents, document processing, and chatbots, connected to your systems, with a human in the loop where it matters. It is not AI for its own sake, and it is not a plan to replace your team.',
      },
      {
        question: 'What can you automate with AI?',
        answer:
          'Document processing, data entry, routing, drafting routine responses, data extraction, chatbots, and multi-step workflows between your tools. If a task is repetitive and rules-based, it is usually a candidate.',
      },
      {
        question: 'Will AI replace our team?',
        answer:
          'No. We automate repetitive tasks and keep a human in the loop on decisions that matter, so your team spends its time on work that requires judgment rather than manual steps.',
      },
      {
        question: 'How accurate and reliable is it, and what about our data?',
        answer:
          'Accuracy depends on the task, so we evaluate outputs on real examples and add review steps rather than promise a headline percentage. Data handling depends on the selected model provider and architecture; we design SOC 2-aware controls and do not use your data for model training unless you approve it and the provider terms allow it. Formal certification and overall compliance remain your responsibility.',
      },
      {
        question: 'Do you work with New York companies, and how do you handle our data?',
        answer:
          'Yes. We work with mid-market and enterprise teams across finance, professional services, media, and e-commerce. We set privacy, access control, and review requirements during scoping, then design the automation around those requirements. You do not need an in-house ML team to get started.',
      },
      {
        question: 'How long does an AI automation take to build?',
        answer:
          'The timeline depends on scope and integrations. We often start with a single AI automation service that targets one painful task, move it toward production use, and then expand from there.',
      },
      {
        question: 'Can you take a stalled AI pilot to production?',
        answer:
          'Yes. We connect it to your real systems, add oversight and monitoring, and move it into daily use, which is where many pilots stall.',
      },
      {
        question: 'How do we start?',
        answer:
          'Start with a free scoping call. We map your best automation opportunities, then send a plan and estimate before development begins.',
      },
    ],
    finalTitle: "Automate the Work That's Slowing You Down in New York",
    finalDescription:
      "Tell us which repetitive work is consuming your team's time. We will scope an AI automation that targets it first, connects to your tools, and keeps a human in the loop where it matters.",
  }),
  houston: buildPage({
    breadcrumbLabel: 'AI Automation Houston',
    badge: 'AI Automation Agency in Houston',
    heading: 'AI Automation Agency in Houston',
    description:
      'Houston operations teams often handle repetitive, rules-based work between the field and the office: field reports, equipment logs, work orders, and routine follow-ups. As an artificial intelligence automation agency, Syntecho builds AI automations that connect to the systems you already run, reduce manual work, and keep a human in the loop where accuracy and business risk matter.',
    bullets: [
      'Workflow and process automation across the tools you already use',
      'AI agents, LLM integrations, and intelligent document processing',
      'Built for asset-heavy operations: field data capture, work orders, and back-office workflows',
    ],
    trustLine:
      'Houston operations often depend on field reports, equipment logs, and work orders moving from the field into back-office systems. We build AI automations that connect to that stack, are evaluated on real examples, and are designed with oversight from the start.',
    painDescription:
      'Most operations teams have work that someone does the same way every day: reading field reports, entering equipment data, routing work orders, or drafting routine follow-ups. It rarely gets prioritized, so it quietly consumes hours. Here is where AI automation can create a clear business case.',
    painItems: [
      {
        title: 'Repetitive, rules-based work consumes hours.',
        description:
          'Data entry, copy-paste between tools, and routing decisions repeat all day and do not get faster on their own.',
      },
      {
        title: 'Documents slow operations down.',
        description:
          'Field reports, equipment logs, forms, and emails are read and re-keyed by hand, which makes processing slower and more error-prone.',
      },
      {
        title: 'Your tools may not exchange data.',
        description:
          'Work gets copied between apps by hand when there is no automation connecting them.',
      },
      {
        title: 'AI pilots can stall before reaching operations.',
        description:
          'A demo may look promising, then stop before daily use because it was never connected to the field, asset, or back-office systems operations actually run on.',
      },
    ],
    painFooter:
      'AI automation addresses this drag by targeting repetitive work first, connecting to your systems, and keeping a human in the loop where the stakes are high.',
    servicesTitle: 'Our AI Engineering Services in Houston',
    servicesDescription:
      'Beyond automation — the agents, integrations, software, data, and enterprise systems that make AI workflows scalable for Houston companies.',
    servicesItems: cityServices('houston'),
    differentiatorsTitle: 'Why Build AI Automation With Syntecho',
    differentiators: [
      {
        title: 'AI Engineers',
        description:
          'Teams fluent in LLMs, RAG, and automation orchestration, so discovery starts from what is feasible rather than from hype.',
      },
      {
        title: 'Integration-Ready',
        description:
          'APIs, webhooks, and iPaaS connect automations to the systems you already run from the start.',
      },
      {
        title: 'Field-to-Office Connected',
        description:
          'Automations wired into the systems your field and back-office teams run, with human-in-the-loop flows where they matter instead of black-box automation.',
      },
      {
        title: 'Built for Daily Use',
        description:
          'Scoped to real processes and designed for production use, not left as a disconnected demo.',
      },
    ],
    faq: [
      {
        question: 'What does an AI automation agency actually do?',
        answer:
          'We build working AI automations for your processes: workflow automation, AI agents, document processing, and chatbots, connected to your systems, with a human in the loop where it matters. It is not AI for its own sake, and it is not a plan to replace your team.',
      },
      {
        question: 'What can you automate with AI?',
        answer:
          'Document processing, data entry, routing, drafting routine responses, data extraction, chatbots, and multi-step workflows between your tools. If a task is repetitive and rules-based, it is usually a candidate.',
      },
      {
        question: 'Will AI replace our team?',
        answer:
          'No. We automate repetitive tasks and keep a human in the loop on decisions that matter, so your team spends its time on work that requires judgment rather than manual steps.',
      },
      {
        question: 'How accurate and reliable is it, and what about our data?',
        answer:
          'Accuracy depends on the task, so we evaluate outputs on real examples and add review steps rather than promise a headline percentage. Data handling depends on the selected model provider and architecture; we design SOC 2-aware controls and do not use your data for model training unless you approve it and the provider terms allow it. Formal certification and overall compliance remain your responsibility.',
      },
      {
        question: 'Do you work with Houston energy and industrial operators?',
        answer:
          'Yes. Much of that work is turning field data, reports, equipment logs, and work orders into structured records and moving them into back-office systems, with a human in the loop. Energy and industrial are the operating context, not a slogan, and you do not need an in-house ML team to get started.',
      },
      {
        question: 'How long does an AI automation take to build?',
        answer:
          'The timeline depends on scope and integrations. We often start with a single AI automation service that targets one painful task, move it toward production use, and then expand from there.',
      },
      {
        question: 'Can you take a stalled AI pilot to production?',
        answer:
          'Yes. We connect it to your real systems, add oversight and monitoring, and move it into daily use, which is where many pilots stall.',
      },
      {
        question: 'How do we start?',
        answer:
          'Start with a free scoping call. We map your best automation opportunities, then send a plan and estimate before development begins.',
      },
    ],
    finalTitle: "Automate the Work That's Slowing You Down in Houston",
    finalDescription:
      "Tell us which repetitive work is consuming your team's time. We will scope an AI automation that targets it first, connects to your tools, and keeps a human in the loop where it matters.",
  }),
  cleveland: buildPage({
    breadcrumbLabel: 'AI Automation Cleveland',
    badge: 'AI Automation Agency in Cleveland',
    heading: 'AI Automation Agency in Cleveland',
    description:
      'Cleveland teams often run lean, which makes repetitive work harder to ignore: data entry, document processing, routing, and routine follow-ups. As an artificial intelligence automation agency, Syntecho builds AI automations that start with the highest-value manual task first, connect to the systems you already use, and keep a human in the loop where accuracy and business risk matter.',
    bullets: [
      'Workflow and process automation across the tools you already use',
      'AI agents, LLM integrations, and intelligent document processing',
      'Scoped around payback: start with the task that costs your team the most hours',
    ],
    trustLine:
      'Cleveland teams often run lean, so one repetitive task can put real pressure on the week. We build AI automations that connect to your systems, are evaluated on real examples, and are designed with oversight from the start.',
    painDescription:
      'Most lean teams have work that someone does the same way every day: reading documents, entering data, routing requests, or drafting routine replies. It rarely gets prioritized, so it quietly consumes hours. Here is where AI automation can create a clear business case.',
    painItems: [
      {
        title: 'Repetitive, rules-based work consumes hours.',
        description:
          'Data entry, copy-paste between tools, and routing decisions repeat all day and do not get faster on their own.',
      },
      {
        title: 'Documents slow operations down.',
        description:
          'Invoices, forms, and emails are read and re-keyed by hand, which makes processing slower and more error-prone.',
      },
      {
        title: 'Your tools may not exchange data.',
        description:
          'Work gets copied between apps by hand when there is no automation connecting them.',
      },
      {
        title: 'AI projects can become too large too soon.',
        description:
          'A pilot turns into an oversized program and stalls, when one well-chosen automation may be the better first step.',
      },
    ],
    painFooter:
      'AI automation addresses this drag by targeting repetitive work first, connecting to your systems, and keeping a human in the loop where the stakes are high.',
    servicesTitle: 'Our AI Engineering Services in Cleveland',
    servicesDescription:
      'Beyond automation — the agents, integrations, software, data, and enterprise systems that make AI workflows scalable for Cleveland companies.',
    servicesItems: cityServices('cleveland'),
    differentiatorsTitle: 'Why Build AI Automation With Syntecho',
    differentiators: [
      {
        title: 'AI Engineers',
        description:
          'Teams fluent in LLMs, RAG, and automation orchestration, so discovery starts from what is feasible rather than from hype.',
      },
      {
        title: 'Integration-Ready',
        description:
          'APIs, webhooks, and iPaaS connect automations to the systems you already run from the start.',
      },
      {
        title: 'Scoped Around Payback',
        description:
          'Tasks are ranked by the hours they cost, then the highest-value automation is built first with human-in-the-loop flows where they matter instead of black-box automation.',
      },
      {
        title: 'Built for Daily Use',
        description:
          'Scoped to real processes and designed for production use, not left as a disconnected demo.',
      },
    ],
    faq: [
      {
        question: 'What does an AI automation agency actually do?',
        answer:
          'We build working AI automations for your processes: workflow automation, AI agents, document processing, and chatbots, connected to your systems, with a human in the loop where it matters. It is not AI for its own sake, and it is not a plan to replace your team.',
      },
      {
        question: 'What can you automate with AI?',
        answer:
          'Document processing, data entry, routing, drafting routine responses, data extraction, chatbots, and multi-step workflows between your tools. If a task is repetitive and rules-based, it is usually a candidate.',
      },
      {
        question: 'Will AI replace our team?',
        answer:
          'No. We automate repetitive tasks and keep a human in the loop on decisions that matter, so your team spends its time on work that requires judgment rather than manual steps.',
      },
      {
        question: 'How accurate and reliable is it, and what about our data?',
        answer:
          'Accuracy depends on the task, so we evaluate outputs on real examples and add review steps rather than promise a headline percentage. Data handling depends on the selected model provider and architecture; we design SOC 2-aware controls and do not use your data for model training unless you approve it and the provider terms allow it. Formal certification and overall compliance remain your responsibility.',
      },
      {
        question: 'How do we know an AI automation will pay off?',
        answer:
          'We scope it around payback. We rank tasks by the hours they cost, build the highest-value one first, and move it toward production use so the numbers come from your operation rather than a promised percentage. You do not need a big budget or an in-house ML team to start.',
      },
      {
        question: 'How long does an AI automation take to build?',
        answer:
          'The timeline depends on scope and integrations. We often start with a single AI automation service that targets one painful task, move it toward production use, and then expand from there.',
      },
      {
        question: 'Can you take a stalled AI pilot to production?',
        answer:
          'Yes. We connect it to your real systems, add oversight and monitoring, and move it into daily use, which is where many pilots stall.',
      },
      {
        question: 'How do we start?',
        answer:
          'Start with a free scoping call. We map your best automation opportunities, then send a plan and estimate before development begins.',
      },
    ],
    finalTitle: "Automate the Work That's Slowing You Down in Cleveland",
    finalDescription:
      "Tell us which repetitive work is consuming your team's time. We will scope an AI automation that targets it first, connects to your tools, and keeps a human in the loop where it matters.",
  }),
  dallas: buildPage({
    breadcrumbLabel: 'AI Automation Dallas',
    badge: 'AI Automation Agency in Dallas',
    heading: 'AI Automation Agency in Dallas',
    description:
      'Dallas companies often scale across locations and departments before their processes fully standardize: different spreadsheets, different handoffs, and different data flows. As an artificial intelligence automation agency, Syntecho builds AI automations that standardize and connect that work across sites, with a human in the loop where accuracy and business risk matter.',
    bullets: [
      'Workflow and process automation across the tools you already use',
      'AI agents, LLM integrations, and intelligent document processing',
      'Built to scale across locations: standardized workflows and coordination across sites and departments',
    ],
    trustLine:
      'Dallas companies often grow across locations and departments faster than their processes standardize. We build AI automations that connect to your systems, are evaluated on real examples, and are designed with oversight from the start.',
    painDescription:
      'Most operations teams have work that someone does the same way every day: reading documents, entering data, routing requests, or drafting routine replies. It rarely gets prioritized, so it quietly consumes hours. Here is where AI automation can create a clear business case.',
    painItems: [
      {
        title: 'Repetitive, rules-based work consumes hours.',
        description:
          'Data entry, copy-paste between tools, and routing decisions repeat all day and do not get faster on their own.',
      },
      {
        title: 'Documents slow operations down.',
        description:
          'Invoices, forms, order documents, and emails are read and re-keyed by hand, which makes processing slower and more error-prone.',
      },
      {
        title: 'Your tools may not exchange data.',
        description:
          'Work gets copied between apps by hand when there is no automation connecting them.',
      },
      {
        title: 'AI may work at one site without scaling across all of them.',
        description:
          'A pilot can succeed in one location but stall because it was not built to standardize and roll out across every site and department.',
      },
    ],
    painFooter:
      'AI automation addresses this drag by targeting repetitive work first, connecting to your systems, and keeping a human in the loop where the stakes are high.',
    servicesTitle: 'Our AI Engineering Services in Dallas',
    servicesDescription:
      'Beyond automation — the agents, integrations, software, data, and enterprise systems that make AI workflows scalable for Dallas companies.',
    servicesItems: cityServices('dallas'),
    differentiatorsTitle: 'Why Build AI Automation With Syntecho',
    differentiators: [
      {
        title: 'AI Engineers',
        description:
          'Teams fluent in LLMs, RAG, and automation orchestration, so discovery starts from what is feasible rather than from hype.',
      },
      {
        title: 'Integration-Ready',
        description:
          'APIs, webhooks, and iPaaS connect automations to the systems you already run from the start.',
      },
      {
        title: 'Built to Standardize Across Sites',
        description:
          'One automation rolled out consistently across locations and departments, with human-in-the-loop flows where they matter instead of black-box automation.',
      },
      {
        title: 'Built for Daily Use',
        description:
          'Scoped to real processes and designed for production use, not left as a disconnected demo.',
      },
    ],
    processSteps: dallasProcess,
    faq: [
      {
        question: 'What does an AI automation agency actually do?',
        answer:
          'We build working AI automations for your processes: workflow automation, AI agents, document processing, and chatbots, connected to your systems, with a human in the loop where it matters. It is not AI for its own sake, and it is not a plan to replace your team.',
      },
      {
        question: 'What can you automate with AI?',
        answer:
          'Document processing, data entry, routing, drafting routine responses, data extraction, chatbots, and multi-step workflows between your tools. If a task is repetitive and rules-based, it is usually a candidate.',
      },
      {
        question: 'Will AI replace our team?',
        answer:
          'No. We automate repetitive tasks and keep a human in the loop on decisions that matter, so your team spends its time on work that requires judgment rather than manual steps.',
      },
      {
        question: 'How accurate and reliable is it, and what about our data?',
        answer:
          'Accuracy depends on the task, so we evaluate outputs on real examples and add review steps rather than promise a headline percentage. Data handling depends on the selected model provider and architecture; we design SOC 2-aware controls and do not use your data for model training unless you approve it and the provider terms allow it. Formal certification and overall compliance remain your responsibility.',
      },
      {
        question: 'Can you roll out one automation across multiple locations?',
        answer:
          'Yes. We build the automation once, standardize it, and roll it out across your sites and departments, connected to the systems each location runs, with a human in the loop. You do not need an in-house ML team to get started.',
      },
      {
        question: 'How long does an AI automation take to build?',
        answer:
          'The timeline depends on scope and integrations. We often start with a single AI automation service that targets one painful task, move it toward production use, and then expand from there.',
      },
      {
        question: 'Can you take a stalled AI pilot to production?',
        answer:
          'Yes. We connect it to your real systems, add oversight and monitoring, and move it into daily use, which is where many pilots stall.',
      },
      {
        question: 'How do we start?',
        answer:
          'Start with a free scoping call. We map your best automation opportunities, then send a plan and estimate before development begins.',
      },
    ],
    finalTitle: "Automate the Work That's Slowing You Down in Dallas",
    finalDescription:
      "Tell us which repetitive work is consuming your team's time. We will scope an AI automation that targets it first, connects to your tools, and keeps a human in the loop where it matters.",
  }),
}

export const aiAutomationMainFaqs = aiAutomationMainPageConfig.faq.items
