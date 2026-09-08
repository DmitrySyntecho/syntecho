import { BarChart3, Brain, Building2, Lightbulb, Package, Workflow } from 'lucide-react';
import type { AIAgentDevelopmentPageConfig } from '@/components/ai-agent-development/ai-agent-development-page';

const guaranteeLine = 'AI engineers · Guardrails built in · Free scoping';

const commonTrustStats = [
  {
    value: '50+ AI Agents Delivered',
    valueClassName: 'text-xl md:text-2xl',
  },
  {
    value: 'Tool-Using — Your APIs, Data, and Systems',
    valueClassName: 'text-base md:text-lg',
  },
  {
    value: 'Grounded — RAG · Your Data · Function Calling',
    valueClassName: 'text-base md:text-lg',
  },
  {
    value: 'With Guardrails — Permissions · Human-in-the-Loop · SOC 2-Aware',
    valueClassName: 'text-base md:text-lg',
  },
];

const commonPainTitle = 'Where AI Agents Break in Production';

const commonPainDescription =
  'Building an agent that works once in a demo is the easy part. Getting it to reason reliably, use tools correctly, stay within permission boundaries, and behave safely across real cases is where most agent projects stall. That is what AI agent development is for.';

const commonPainFooter =
  'Done right, AI agent development closes these gaps. We scope agents to real tasks, evaluate them on real cases, add guardrails, and keep them under human oversight wherever the stakes are high.';

const commonTechStack = {
  title: 'Tech Stack',
  tabs: [
    {
      label: 'AI / LLM',
      items: ['OpenAI', 'Anthropic Claude', 'open models', 'RAG', 'embeddings', 'vector databases'],
    },
    {
      label: 'Agents / Orchestration',
      items: ['agent frameworks', 'tool and function calling', 'planning', 'multi-agent orchestration'],
    },
    {
      label: 'Integrations',
      items: ['REST APIs', 'webhooks', 'iPaaS', 'your CRM', 'ERP', 'support', 'and data tools'],
    },
    {
      label: 'Data / RAG',
      items: ['embeddings', 'vector stores', 'retrieval', 'memory', 'document parsing'],
    },
    {
      label: 'Backend',
      items: ['Python', 'Node.js', 'queues', 'APIs', 'background workers'],
    },
    {
      label: 'Cloud / Security',
      items: ['AWS', 'Azure', 'GCP', 'logging', 'access control', 'data privacy', 'SOC 2-aware practices'],
    },
  ],
};

const commonQuestion1 = 'What is AI agent development, and how is it different from AI automation and AI integration?';
const commonAnswer1 =
  'AI agent development means building the agent itself: a system that reasons, uses tools, and completes multi-step tasks within defined limits. AI automation automates a business process, and AI integration adds an AI feature to your product. We cover all three separately, and they often complement each other.';

const commonQuestion2 = 'What kinds of agents do you build?';
const commonAnswer2 =
  'Custom single-purpose agents, multi-agent systems, tool-using agents that work with your APIs and systems, and RAG or knowledge agents grounded in your data, all with evaluation and guardrails.';

const commonQuestion3 = 'How reliable are agents, and are they safe to let act?';
const commonAnswer3 =
  'Agents are non-deterministic, so we evaluate them on real cases and add guardrails, permissions, logging, and a human in the loop for actions that matter. We do not promise a headline reliability percentage or full autonomy.';

const commonQuestion4 = 'How do you handle cost, latency, and our data?';
const commonAnswer4 =
  'Multi-step runs can get expensive and slow, so we design for production with the right model choices, call control, caching, and monitoring, and we are clear about the trade-offs. Data handling depends on the selected model provider and architecture; we design SOC 2-aware controls and do not use your data for model training unless you approve it and the provider terms allow it. Formal certification and overall compliance remain your responsibility.';

const commonQuestion6 = 'How long does it take to build an agent?';
const commonAnswer6 =
  'The timeline depends on scope, tools, data readiness, and how much evaluation the agent needs. We usually start with one agent, move it toward production use, and then expand.';

const commonQuestion7 = 'Can you take a stalled agent prototype to production?';
const commonAnswer7 =
  'Yes. We refine the tool design, evaluate the agent, add guardrails, control cost and latency, and add action monitoring so it can move toward production use.';

const commonFinalDescription =
  'Tell us the task you want an agent to handle. We will scope an agent with the right tools and guardrails, evaluated before it acts, with a human in the loop where it matters.';

const mainServices = [
  {
    title: 'AI Software Development',
    description: 'Custom AI models, features, and products behind your agents.',
    href: '/ai-software-development',
    icon: Brain,
  },
  {
    title: 'AI Automation',
    description: 'Automate workflows and processes with agent-driven systems.',
    href: '/ai-automation',
    icon: Workflow,
  },
  {
    title: 'AI Integration',
    description: 'Connect AI agents into your existing tools and systems.',
    href: '/ai-integration',
    icon: Brain,
  },
  {
    title: 'AI Consulting',
    description: 'Strategy and roadmap for putting AI agents to work.',
    href: '/ai-consulting',
    icon: Lightbulb,
  },
  {
    title: 'Enterprise Software Development',
    description: 'Large-scale systems and integrations agents operate within.',
    href: '/enterprise-software-development',
    icon: Building2,
  },
  {
    title: 'Data Analytics',
    description: 'The data foundation agents learn from and act on.',
    href: '/data-analytics',
    icon: BarChart3,
  },
];

const chicagoServices = [
  {
    title: 'AI Software Development',
    description: 'Custom AI models, features, and products behind your agents.',
    href: '/ai-software-development/chicago',
    icon: Brain,
  },
  {
    title: 'AI Automation',
    description: 'Automate workflows and processes with agent-driven systems.',
    href: '/ai-automation/chicago',
    icon: Workflow,
  },
  {
    title: 'AI Integration',
    description: 'Connect AI agents into your existing tools and systems.',
    href: '/ai-integration/chicago',
    icon: Brain,
  },
  {
    title: 'Data Analytics',
    description: 'The data foundation agents learn from and act on.',
    href: '/data-analytics/chicago',
    icon: BarChart3,
  },
  {
    title: 'Enterprise Software Development',
    description: 'Large-scale systems and integrations agents operate within.',
    href: '/enterprise-software-development/chicago',
    icon: Building2,
  },
  {
    title: 'SaaS & Product Engineering',
    description: 'Multi-tenant products with AI agents built into the core.',
    href: '/saas-development/chicago',
    icon: Package,
  },
];

const clevelandServices = [
  {
    title: 'AI Software Development',
    description: 'Custom AI models, features, and products behind your agents.',
    href: '/ai-software-development/cleveland',
    icon: Brain,
  },
  {
    title: 'AI Automation',
    description: 'Automate workflows and processes with agent-driven systems.',
    href: '/ai-automation/cleveland',
    icon: Workflow,
  },
  {
    title: 'AI Integration',
    description: 'Connect AI agents into your existing tools and systems.',
    href: '/ai-integration/cleveland',
    icon: Brain,
  },
  {
    title: 'Data Analytics',
    description: 'The data foundation agents learn from and act on.',
    href: '/data-analytics/cleveland',
    icon: BarChart3,
  },
  {
    title: 'Enterprise Software Development',
    description: 'Large-scale systems and integrations agents operate within.',
    href: '/enterprise-software-development/cleveland',
    icon: Building2,
  },
  {
    title: 'SaaS & Product Engineering',
    description: 'Multi-tenant products with AI agents built into the core.',
    href: '/saas-development/cleveland',
    icon: Package,
  },
];

const dallasServices = [
  {
    title: 'AI Software Development',
    description: 'Custom AI models, features, and products behind your agents.',
    href: '/ai-software-development/dallas',
    icon: Brain,
  },
  {
    title: 'AI Automation',
    description: 'Automate workflows and processes with agent-driven systems.',
    href: '/ai-automation/dallas',
    icon: Workflow,
  },
  {
    title: 'AI Integration',
    description: 'Connect AI agents into your existing tools and systems.',
    href: '/ai-integration/dallas',
    icon: Brain,
  },
  {
    title: 'Data Analytics',
    description: 'The data foundation agents learn from and act on.',
    href: '/data-analytics/dallas',
    icon: BarChart3,
  },
  {
    title: 'Enterprise Software Development',
    description: 'Large-scale systems and integrations agents operate within.',
    href: '/enterprise-software-development/dallas',
    icon: Building2,
  },
  {
    title: 'SaaS & Product Engineering',
    description: 'Multi-tenant products with AI agents built into the core.',
    href: '/saas-development/dallas',
    icon: Package,
  },
];

const houstonServices = [
  {
    title: 'AI Software Development',
    description: 'Custom AI models, features, and products behind your agents.',
    href: '/ai-software-development/houston',
    icon: Brain,
  },
  {
    title: 'AI Automation',
    description: 'Automate workflows and processes with agent-driven systems.',
    href: '/ai-automation/houston',
    icon: Workflow,
  },
  {
    title: 'AI Integration',
    description: 'Connect AI agents into your existing tools and systems.',
    href: '/ai-integration/houston',
    icon: Brain,
  },
  {
    title: 'Data Analytics',
    description: 'The data foundation agents learn from and act on.',
    href: '/data-analytics/houston',
    icon: BarChart3,
  },
  {
    title: 'Enterprise Software Development',
    description: 'Large-scale systems and integrations agents operate within.',
    href: '/enterprise-software-development/houston',
    icon: Building2,
  },
  {
    title: 'SaaS & Product Engineering',
    description: 'Multi-tenant products with AI agents built into the core.',
    href: '/saas-development/houston',
    icon: Package,
  },
];

const newYorkServices = [
  {
    title: 'AI Software Development',
    description: 'Custom AI models, features, and products behind your agents.',
    href: '/ai-software-development/new-york',
    icon: Brain,
  },
  {
    title: 'AI Automation',
    description: 'Automate workflows and processes with agent-driven systems.',
    href: '/ai-automation/new-york',
    icon: Workflow,
  },
  {
    title: 'AI Integration',
    description: 'Connect AI agents into your existing tools and systems.',
    href: '/ai-integration/new-york',
    icon: Brain,
  },
  {
    title: 'Data Analytics',
    description: 'The data foundation agents learn from and act on.',
    href: '/data-analytics/new-york',
    icon: BarChart3,
  },
  {
    title: 'Enterprise Software Development',
    description: 'Large-scale systems and integrations agents operate within.',
    href: '/enterprise-software-development/new-york',
    icon: Building2,
  },
  {
    title: 'SaaS & Product Engineering',
    description: 'Multi-tenant products with AI agents built into the core.',
    href: '/saas-development/new-york',
    icon: Package,
  },
];

function buildPage(config: {
  breadcrumbLabel: string;
  heading: string;
  description: string;
  bullets: string[];
  trustLine: string;
  painItems: AIAgentDevelopmentPageConfig['painPoints']['items'];
  servicesTitle: string;
  servicesDescription: string;
  servicesItems: AIAgentDevelopmentPageConfig['services']['items'];
  differentiators: AIAgentDevelopmentPageConfig['differentiators']['items'];
  processSteps: AIAgentDevelopmentPageConfig['process']['steps'];
  faqItems: AIAgentDevelopmentPageConfig['faq']['items'];
  finalTitle: string;
  finalDescription: string;
}) {
  return {
    hero: {
      breadcrumbLabel: config.breadcrumbLabel,
      badge: config.heading,
      heading: config.heading,
      description: config.description,
      bullets: config.bullets,
      ctaLabel: 'Talk to Us About Building an Agent',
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
      title: 'Why Build AI Agents With Syntecho',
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
      ctaLabel: 'Talk to Us About Building an Agent',
    },
  } satisfies AIAgentDevelopmentPageConfig;
}

export const aiAgentDevelopmentMainPageConfig = buildPage({
  breadcrumbLabel: 'AI Agent Development Services',
  heading: 'Ai Agent Development Services in United States',
  description:
    'An AI agent that reasons through a task and uses your tools step by step can be powerful, but only when it is reliable, bounded, and safe to let act. Syntecho is an AI agent development company that builds agents scoped to real tasks, with tool design, guardrails, evaluation, and human oversight where business risk matters.',
  bullets: [
    'Custom AI agents and multi-agent systems scoped to real tasks',
    'Tool and API use, RAG grounding, orchestration, and guardrails',
    'Built with control: permissions, evaluation, and human-in-the-loop oversight for actions',
  ],
  trustLine:
    'AI agent development services for teams building custom agents, multi-agent systems, RAG-grounded agents, and tool-using agents. Syntecho helps take agent prototypes toward production with clear task scope, tool integration, evaluation, guardrails, and monitoring handled before real actions are allowed. Most agents demo well but struggle in production, where reliability, tool use, permissions, and safe actions matter. We build agents that are evaluated, guardrailed, and monitored before they act for real.',
  painItems: [
    {
      title:
        'The agent is unreliable across cases. It works on the happy path and makes wrong calls elsewhere because it was never evaluated on real scenarios.',
      description: '',
    },
    {
      title:
        'It may use tools incorrectly. Without careful tool design and guardrails, an agent can call the wrong action or pass bad inputs, and those mistakes can have consequences.',
      description: '',
    },
    {
      title:
        'It may act without the right limits. An agent that can take actions needs permissions and oversight, or a single wrong step can reach something it should not.',
      description: '',
    },
    {
      title:
        'Cost and latency can spiral. Multi-step agent runs may involve many model and tool calls, so without the right design they can become slow or expensive at real volume.',
      description: '',
    },
  ],
  servicesTitle: 'Our AI Engineering Services',
  servicesDescription: 'Beyond agents — the automation, integration, and intelligence that power them.',
  servicesItems: mainServices,
  differentiators: [
    {
      title: 'Agent Engineers',
      description:
        'teams fluent in LLMs, tool use, orchestration, and agent frameworks, so scoping starts from what is feasible rather than from hype.',
    },
    {
      title: 'Tool-Ready',
      description: 'agents wired to your APIs, data, and systems with careful tool design from the start.',
    },
    {
      title: 'Guardrails by Design',
      description:
        'permissions, review steps, and logging so agents act within limits instead of behaving like black boxes.',
    },
    {
      title: 'Evaluated Before Launch',
      description:
        'tested on real scenarios before an agent is allowed to act in production, not left as a disconnected demo.',
    },
  ],
  processSteps: [
    {
      number: '01',
      title: 'Discovery & Agent Scope',
      description:
        'tasks, systems, data, tools, permissions, autonomy limits, oversight needs, and applicable requirements audit. The engagement begins with a free scoping call. Deliverable: agent scope plus feasibility notes.',
    },
    {
      number: '02',
      title: 'Design & Guardrails',
      description:
        'agent behavior, tools, data and RAG approach, permissions, review steps, and human-in-the-loop points. Deliverable: agent design plus prototype.',
    },
    {
      number: '03',
      title: 'Build & Evaluate',
      description:
        'agent built and evaluated on real scenarios, without promising a headline reliability percentage or full autonomy. Deliverable: working agent plus evaluation results.',
    },
    {
      number: '04',
      title: 'Integrate & Harden',
      description:
        'tools and systems connected, with guardrails, fallback behavior, monitoring, failure modes, cost, and latency tested. Deliverable: production-ready agent.',
    },
    {
      number: '05',
      title: 'Deploy & Monitor',
      description:
        'final validation, production launch, action monitoring, quality monitoring, user onboarding, and ongoing improvement. Deliverable: monitoring under the agreed SLA plus roadmap.',
    },
  ],
  faqItems: [
    { question: commonQuestion1, answer: commonAnswer1 },
    { question: commonQuestion2, answer: commonAnswer2 },
    { question: commonQuestion3, answer: commonAnswer3 },
    { question: commonQuestion4, answer: commonAnswer4 },
    {
      question: 'Do we need an in-house ML or AI team?',
      answer:
        'No. We build and deploy the agent, work with your data and stack, document the operating model, and hand over a solution your team can maintain.',
    },
    { question: commonQuestion6, answer: commonAnswer6 },
    { question: commonQuestion7, answer: commonAnswer7 },
    {
      question: 'How do we start?',
      answer:
        'Start with a free scoping call. We review the task, tools, data, integrations, autonomy limits, oversight needs, and constraints, then send a plan and estimate before development begins.',
    },
  ],
  finalTitle: 'Build an AI Agent That Can Move Toward Production',
  finalDescription: commonFinalDescription,
});

export const aiAgentDevelopmentMainFaqs = aiAgentDevelopmentMainPageConfig.faq.items;

export const aiAgentDevelopmentCityPages = {
  chicago: buildPage({
    breadcrumbLabel: 'AI Agent Development Services in Chicago',
    heading: 'Ai Agent Development Services in Chicago',
    description:
      'For a Chicago team, an AI agent that reasons through a task and uses operational tools to act can be powerful, but only when it is reliable, bounded, and safe to let act inside your systems. Syntecho is an AI agent development company in Chicago that builds agents scoped to real tasks, with tool design, guardrails, evaluation, and human oversight where business risk matters.',
    bullets: [
      'Custom AI agents and multi-agent systems scoped to real tasks',
      'Tool and API use, RAG grounding, orchestration, and guardrails',
      'Built into your operations: agents that use ERP systems, internal apps, and operational tools',
    ],
    trustLine:
      'AI agent development services for Chicago teams building custom agents, multi-agent systems, RAG-grounded agents, and tool-using agents. Syntecho helps take agent prototypes toward production with clear task scope, tool integration, evaluation, guardrails, permissions, and monitoring handled before real actions are allowed. Chicago companies often run on ERP systems, internal apps, logistics tools, warehouse systems, and other operational software. We build agents that can work inside those systems with evaluation, guardrails, and monitoring before they act for real.',
    painItems: [
      {
        title:
          'The agent is unreliable across cases. It works on the happy path and makes wrong calls elsewhere because it was never evaluated on real scenarios.',
        description: '',
      },
      {
        title:
          'It may use tools incorrectly. Without careful tool design and guardrails, an agent can call the wrong action or pass bad inputs, and those mistakes can have consequences.',
        description: '',
      },
      {
        title:
          'It may act without the right limits. An agent wired into operational systems needs permissions, access control, and oversight, or a single wrong step can reach a system it should not touch.',
        description: '',
      },
      {
        title:
          'Cost and latency can spiral. Multi-step agent runs may involve many model and tool calls, so without the right design they can become slow or expensive at real volume.',
        description: '',
      },
    ],
    servicesTitle: 'Our AI Engineering Services in Chicago',
    servicesDescription: 'Beyond agents — the automation, integration, and intelligence that power them.',
    servicesItems: chicagoServices,
    differentiators: [
      {
        title: 'Agent Engineers',
        description:
          'teams fluent in LLMs, tool use, orchestration, and agent frameworks, so scoping starts from what is feasible rather than from hype.',
      },
      {
        title: 'Tool-Ready',
        description: 'agents wired to your APIs, data, and systems with careful tool design from the start.',
      },
      {
        title: 'Guardrails & Systems Access',
        description:
          'permissions, review steps, and logging for agents wired into operational systems instead of black-box behavior.',
      },
      {
        title: 'Evaluated Before Launch',
        description:
          'tested on real scenarios before an agent is allowed to act in production, not left as a disconnected demo.',
      },
    ],
    processSteps: [
      {
        number: '01',
        title: 'Discovery & Agent Scope',
        description:
          'tasks, systems, data, tools, permissions, autonomy limits, oversight needs, operational-system context, and applicable requirements audit. The engagement begins with a free scoping call. Deliverable: agent scope plus feasibility notes.',
      },
      {
        number: '02',
        title: 'Design & Guardrails',
        description:
          'agent behavior, tools, data and RAG approach, permissions, review steps, and human-in-the-loop points. Deliverable: agent design plus prototype.',
      },
      {
        number: '03',
        title: 'Build & Evaluate',
        description:
          'agent built and evaluated on real scenarios, without promising a headline reliability percentage or full autonomy. Deliverable: working agent plus evaluation results.',
      },
      {
        number: '04',
        title: 'Integrate & Harden',
        description:
          'tools and systems connected, with guardrails, fallback behavior, monitoring, failure modes, cost, and latency tested. Deliverable: production-ready agent.',
      },
      {
        number: '05',
        title: 'Deploy & Monitor',
        description:
          'final validation, production launch, action monitoring, quality monitoring, user onboarding, and ongoing improvement. Deliverable: monitoring under the agreed SLA plus roadmap.',
      },
    ],
    faqItems: [
      { question: commonQuestion1, answer: commonAnswer1 },
      { question: commonQuestion2, answer: commonAnswer2 },
      { question: commonQuestion3, answer: commonAnswer3 },
      { question: commonQuestion4, answer: commonAnswer4 },
      {
        question: 'Do you work with Chicago manufacturers, distributors, and B2B teams?',
        answer:
          'Yes. We build agents that wire into ERP systems, internal apps, logistics tools, warehouse systems, and other operational software, with permissions and oversight. Data handling depends on the selected provider and architecture; we design privacy and access controls and keep formal compliance sign-off with your team. You do not need your own ML team to get started.',
      },
      { question: commonQuestion6, answer: commonAnswer6 },
      { question: commonQuestion7, answer: commonAnswer7 },
      {
        question: 'How do we start?',
        answer:
          'Start with a free scoping call. We review the task, tools, data, integrations, autonomy limits, oversight needs, operational-system context, and constraints, then send a plan and estimate before development begins.',
      },
    ],
    finalTitle: 'Build an AI Agent That Can Move Toward Production in Chicago',
    finalDescription: commonFinalDescription,
  }),
  cleveland: buildPage({
    breadcrumbLabel: 'AI Agent Development Services in Cleveland',
    heading: 'Ai Agent Development Services in Cleveland',
    description:
      'For a lean Cleveland team, an AI agent has to earn its place. It needs to handle a real task reliably, stay within safe limits, and justify the cost to run. Syntecho is an AI agent development company in Cleveland that builds agents scoped to the highest-return task first, with tool design, guardrails, evaluation, and human oversight where business risk matters.',
    bullets: [
      'Custom AI agents and multi-agent systems scoped to real tasks',
      'Tool and API use, RAG grounding, orchestration, and guardrails',
      'Scoped around payback: agents built for the highest-return task first',
    ],
    trustLine:
      'AI agent development services for Cleveland teams building custom agents, multi-agent systems, RAG-grounded agents, and tool-using agents. Syntecho helps take agent prototypes toward production with clear task scope, payback logic, tool integration, evaluation, guardrails, permissions, and monitoring handled before real actions are allowed. Lean Cleveland teams have to make an agent earn its cost. We build agents around practical scope, evaluate them on real cases, and add guardrails, permissions, and monitoring before they act for real.',
    painItems: [
      {
        title:
          'The agent is unreliable across cases. It works on the happy path and makes wrong calls elsewhere because it was never evaluated on real scenarios.',
        description: '',
      },
      {
        title:
          'It may use tools incorrectly. Without careful tool design and guardrails, an agent can call the wrong action or pass bad inputs, and those mistakes can have consequences.',
        description: '',
      },
      {
        title:
          'It may act without the right limits. An agent that takes actions needs permissions, access control, and oversight, or a single wrong step can reach a system it should not touch.',
        description: '',
      },
      {
        title:
          'Cost can outweigh value. Multi-step agent runs may involve many model and tool calls, so without practical scope and cost control, the agent can become too expensive for the value it creates.',
        description: '',
      },
    ],
    servicesTitle: 'Our AI Engineering Services in Cleveland',
    servicesDescription: 'Beyond agents — the automation, integration, and intelligence that power them.',
    servicesItems: clevelandServices,
    differentiators: [
      {
        title: 'Agent Engineers',
        description:
          'teams fluent in LLMs, tool use, orchestration, and agent frameworks, so scoping starts from what is feasible rather than from hype.',
      },
      {
        title: 'Tool-Ready',
        description: 'agents wired to your APIs, data, and systems with careful tool design from the start.',
      },
      {
        title: 'Scoped for Payback',
        description:
          'agents built where the return is clearest first, with guardrails, permissions, and review steps instead of black-box behavior.',
      },
      {
        title: 'Evaluated Before Launch',
        description:
          'tested on real scenarios before an agent is allowed to act in production, not left as a disconnected demo.',
      },
    ],
    processSteps: [
      {
        number: '01',
        title: 'Discovery & Agent Scope',
        description:
          'tasks, systems, data, tools, permissions, autonomy limits, oversight needs, payback logic, cost constraints, and applicable requirements audit. The engagement begins with a free scoping call. Deliverable: agent scope plus feasibility notes.',
      },
      {
        number: '02',
        title: 'Design & Guardrails',
        description:
          'agent behavior, tools, data and RAG approach, permissions, review steps, and human-in-the-loop points. Deliverable: agent design plus prototype.',
      },
      {
        number: '03',
        title: 'Build & Evaluate',
        description:
          'agent built and evaluated on real scenarios, without promising a headline reliability percentage or full autonomy. Deliverable: working agent plus evaluation results.',
      },
      {
        number: '04',
        title: 'Integrate & Harden',
        description:
          'tools and systems connected, with guardrails, fallback behavior, monitoring, failure modes, cost, and latency tested. Deliverable: production-ready agent.',
      },
      {
        number: '05',
        title: 'Deploy & Monitor',
        description:
          'final validation, production launch, action monitoring, quality monitoring, user onboarding, and ongoing improvement. Deliverable: monitoring under the agreed SLA plus roadmap.',
      },
    ],
    faqItems: [
      { question: commonQuestion1, answer: commonAnswer1 },
      { question: commonQuestion2, answer: commonAnswer2 },
      { question: commonQuestion3, answer: commonAnswer3 },
      { question: commonQuestion4, answer: commonAnswer4 },
      {
        question: 'How do we know an agent will pay off?',
        answer:
          'We start with the task that has the clearest return and keep cost and latency under control, so the investment is easier to judge. We do not promise a savings percentage up front; we scope for payback, evaluate on real cases, and you do not need your own ML team to get started.',
      },
      { question: commonQuestion6, answer: commonAnswer6 },
      { question: commonQuestion7, answer: commonAnswer7 },
      {
        question: 'How do we start?',
        answer:
          'Start with a free scoping call. We review the task, tools, data, integrations, autonomy limits, oversight needs, payback logic, cost constraints, and limitations, then send a plan and estimate before development begins.',
      },
    ],
    finalTitle: 'Build an AI Agent That Can Move Toward Production in Cleveland',
    finalDescription: commonFinalDescription,
  }),
  dallas: buildPage({
    breadcrumbLabel: 'AI Agent Development Services in Dallas',
    heading: 'Ai Agent Development Services in Dallas',
    description:
      'For a growing Dallas company, an AI agent has to work consistently across products, systems, and workflows instead of becoming a one-off build for every app. Syntecho is an AI agent development company in Dallas that builds agents scoped to real tasks, with reusable design, tool integration, guardrails, evaluation, and human oversight where business risk matters.',
    bullets: [
      'Custom AI agents and multi-agent systems scoped to real tasks',
      'Tool and API use, RAG grounding, orchestration, and guardrails',
      'Built to scale: agents that work consistently across products, systems, and workflows',
    ],
    trustLine:
      'AI agent development services for Dallas teams building custom agents, multi-agent systems, RAG-grounded agents, and tool-using agents. Syntecho helps take agent prototypes toward production with reusable architecture, clear task scope, tool integration, evaluation, guardrails, permissions, and monitoring handled before real actions are allowed. Dallas companies often grow across more products, systems, teams, and workflows over time. We build agents with a consistent approach that can scale across that portfolio, with evaluation, guardrails, and monitoring before they act for real.',
    painItems: [
      {
        title:
          'The agent is unreliable across cases. It works on the happy path and makes wrong calls elsewhere because it was never evaluated on real scenarios.',
        description: '',
      },
      {
        title:
          'It may use tools incorrectly. Without careful tool design and guardrails, an agent can call the wrong action or pass bad inputs, and those mistakes can have consequences.',
        description: '',
      },
      {
        title:
          'It may act without the right limits. An agent that takes actions needs permissions, access control, and oversight, or a single wrong step can reach a system it should not touch.',
        description: '',
      },
      {
        title:
          'Each system may get its own one-off agent. Without a consistent approach, every product can build agent behavior differently, so the work is harder to reuse and harder to scale.',
        description: '',
      },
    ],
    servicesTitle: 'Our AI Engineering Services in Dallas',
    servicesDescription: 'Beyond agents — the automation, integration, and intelligence that power them.',
    servicesItems: dallasServices,
    differentiators: [
      {
        title: 'Agent Engineers',
        description:
          'teams fluent in LLMs, tool use, orchestration, and agent frameworks, so scoping starts from what is feasible rather than from hype.',
      },
      {
        title: 'Tool-Ready',
        description: 'agents wired to your APIs, data, and systems with careful tool design from the start.',
      },
      {
        title: 'Built to Scale',
        description:
          'a consistent agent approach designed to work across products, systems, and workflows, with guardrails, permissions, and review steps instead of black-box behavior.',
      },
      {
        title: 'Evaluated Before Launch',
        description:
          'tested on real scenarios before an agent is allowed to act in production, not left as a disconnected demo.',
      },
    ],
    processSteps: [
      {
        number: '01',
        title: 'Discovery & Agent Scope',
        description:
          'tasks, systems, data, tools, permissions, autonomy limits, oversight needs, product and system portfolio context, reuse goals, and applicable requirements audit. The engagement begins with a free scoping call. Deliverable: agent scope plus feasibility notes.',
      },
      {
        number: '02',
        title: 'Design & Guardrails',
        description:
          'agent behavior, tools, data and RAG approach, permissions, review steps, reusable patterns, and human-in-the-loop points. Deliverable: agent design plus prototype.',
      },
      {
        number: '03',
        title: 'Build & Evaluate',
        description:
          'agent built and evaluated on real scenarios, without promising a headline reliability percentage or full autonomy. Deliverable: working agent plus evaluation results.',
      },
      {
        number: '04',
        title: 'Integrate & Harden',
        description:
          'tools and systems connected, with guardrails, fallback behavior, monitoring, failure modes, cost, and latency tested. Deliverable: production-ready agent.',
      },
      {
        number: '05',
        title: 'Deploy & Monitor',
        description:
          'final validation, production launch, action monitoring, quality monitoring, user onboarding, and ongoing improvement. Deliverable: monitoring under the agreed SLA plus roadmap.',
      },
    ],
    faqItems: [
      { question: commonQuestion1, answer: commonAnswer1 },
      { question: commonQuestion2, answer: commonAnswer2 },
      { question: commonQuestion3, answer: commonAnswer3 },
      { question: commonQuestion4, answer: commonAnswer4 },
      {
        question: 'Can you build agents consistently across our products and systems?',
        answer:
          'Yes. We design agents with reusable patterns, tool contracts, permissions, and evaluation criteria so the approach can extend across a product and systems portfolio without rebuilding the same agent logic from scratch each time. Data handling depends on the selected provider and architecture; we design privacy and access controls and keep formal compliance sign-off with your team. You do not need your own ML team to get started.',
      },
      { question: commonQuestion6, answer: commonAnswer6 },
      { question: commonQuestion7, answer: commonAnswer7 },
      {
        question: 'How do we start?',
        answer:
          'Start with a free scoping call. We review the task, tools, data, integrations, autonomy limits, oversight needs, product and system portfolio context, reuse goals, and constraints, then send a plan and estimate before development begins.',
      },
    ],
    finalTitle: 'Build an AI Agent That Can Move Toward Production in Dallas',
    finalDescription: commonFinalDescription,
  }),
  houston: buildPage({
    breadcrumbLabel: 'AI Agent Development Services in Houston',
    heading: 'Ai Agent Development Services in Houston',
    description:
      'For a Houston team, an AI agent that reasons through a task and uses operational or field tools to act can be powerful, but only when it is reliable, bounded, and safe to let act inside your systems. Syntecho is an AI agent development company in Houston that builds agents scoped to real tasks, with tool design, guardrails, evaluation, and human oversight where business risk matters.',
    bullets: [
      'Custom AI agents and multi-agent systems scoped to real tasks',
      'Tool and API use, RAG grounding, orchestration, and guardrails',
      'Built into your operations: agents that use asset, field, industrial, and back-office systems',
    ],
    trustLine:
      'AI agent development services for Houston teams building custom agents, multi-agent systems, RAG-grounded agents, and tool-using agents. Syntecho helps take agent prototypes toward production with clear task scope, tool integration, evaluation, guardrails, permissions, and monitoring handled before real actions are allowed. Houston companies often run asset-heavy operations, field systems, industrial applications, and back-office software. We build agents that can work inside those systems with evaluation, guardrails, and monitoring before they act for real.',
    painItems: [
      {
        title:
          'The agent is unreliable across cases. It works on the happy path and makes wrong calls elsewhere because it was never evaluated on real scenarios.',
        description: '',
      },
      {
        title:
          'It may use tools incorrectly. Without careful tool design and guardrails, an agent can call the wrong action or pass bad inputs, and those mistakes can have consequences.',
        description: '',
      },
      {
        title:
          'It may act without the right limits. An agent wired into asset and field systems needs permissions, access control, and oversight, or a single wrong step can reach a system it should not touch.',
        description: '',
      },
      {
        title:
          'Cost and latency can spiral. Multi-step agent runs may involve many model and tool calls, so without the right design they can become slow or expensive at real volume.',
        description: '',
      },
    ],
    servicesTitle: 'Our AI Engineering Services in Houston',
    servicesDescription: 'Beyond agents — the automation, integration, and intelligence that power them.',
    servicesItems: houstonServices,
    differentiators: [
      {
        title: 'Agent Engineers',
        description:
          'teams fluent in LLMs, tool use, orchestration, and agent frameworks, so scoping starts from what is feasible rather than from hype.',
      },
      {
        title: 'Tool-Ready',
        description: 'agents wired to your APIs, data, and systems with careful tool design from the start.',
      },
      {
        title: 'Guardrails & Systems Access',
        description:
          'permissions, review steps, and logging for agents wired into asset, field, industrial, and back-office systems instead of black-box behavior.',
      },
      {
        title: 'Evaluated Before Launch',
        description:
          'tested on real scenarios before an agent is allowed to act in production, not left as a disconnected demo.',
      },
    ],
    processSteps: [
      {
        number: '01',
        title: 'Discovery & Agent Scope',
        description:
          'tasks, systems, data, tools, permissions, autonomy limits, oversight needs, asset and field-system context, and applicable requirements audit. The engagement begins with a free scoping call. Deliverable: agent scope plus feasibility notes.',
      },
      {
        number: '02',
        title: 'Design & Guardrails',
        description:
          'agent behavior, tools, data and RAG approach, permissions, review steps, and human-in-the-loop points. Deliverable: agent design plus prototype.',
      },
      {
        number: '03',
        title: 'Build & Evaluate',
        description:
          'agent built and evaluated on real scenarios, without promising a headline reliability percentage or full autonomy. Deliverable: working agent plus evaluation results.',
      },
      {
        number: '04',
        title: 'Integrate & Harden',
        description:
          'tools and systems connected, with guardrails, fallback behavior, monitoring, failure modes, cost, and latency tested. Deliverable: production-ready agent.',
      },
      {
        number: '05',
        title: 'Deploy & Monitor',
        description:
          'final validation, production launch, action monitoring, quality monitoring, user onboarding, and ongoing improvement. Deliverable: monitoring under the agreed SLA plus roadmap.',
      },
    ],
    faqItems: [
      { question: commonQuestion1, answer: commonAnswer1 },
      { question: commonQuestion2, answer: commonAnswer2 },
      { question: commonQuestion3, answer: commonAnswer3 },
      { question: commonQuestion4, answer: commonAnswer4 },
      {
        question: 'Do you work with Houston energy and industrial companies?',
        answer:
          'Yes. We build agents that act inside asset systems, field applications, industrial tools, back-office systems, and operational software, with energy and industrial work as the context we design for. Data handling depends on the selected provider and architecture; we design privacy and access controls and keep formal compliance sign-off with your team. You do not need your own ML team to get started.',
      },
      { question: commonQuestion6, answer: commonAnswer6 },
      { question: commonQuestion7, answer: commonAnswer7 },
      {
        question: 'How do we start?',
        answer:
          'Start with a free scoping call. We review the task, tools, data, integrations, autonomy limits, oversight needs, asset and field-system context, and constraints, then send a plan and estimate before development begins.',
      },
    ],
    finalTitle: 'Build an AI Agent That Can Move Toward Production in Houston',
    finalDescription: commonFinalDescription,
  }),
  'new-york': buildPage({
    breadcrumbLabel: 'AI Agent Development Services in New York',
    heading: 'Ai Agent Development Services in New York',
    description:
      'For a New York team, an AI agent that reasons through a task and uses your tools to act on real data can be powerful, but only when it is reliable, bounded, and safe to let act. Syntecho is an AI agent development company in New York that builds agents scoped to real tasks, with tool design, guardrails, evaluation, and human oversight where business risk matters.',
    bullets: [
      'Custom AI agents and multi-agent systems scoped to real tasks',
      'Tool and API use, RAG grounding, orchestration, and guardrails',
      'Built for strict data expectations: permissions, access control, and human-in-the-loop oversight',
    ],
    trustLine:
      'AI agent development services for New York teams building custom agents, multi-agent systems, RAG-grounded agents, and tool-using agents. Syntecho helps take agent prototypes toward production with clear task scope, tool integration, evaluation, guardrails, permissions, and monitoring handled before real actions are allowed. New York teams often hold agents to strict data, access, and audit expectations. We build agents that are evaluated, guardrailed, and monitored before they act for real.',
    painItems: [
      {
        title:
          'The agent is unreliable across cases. It works on the happy path and makes wrong calls elsewhere because it was never evaluated on real scenarios.',
        description: '',
      },
      {
        title:
          'It may use tools incorrectly. Without careful tool design and guardrails, an agent can call the wrong action or pass bad inputs, and those mistakes can have consequences.',
        description: '',
      },
      {
        title:
          'It may act without the right limits. An agent that takes actions on real data needs permissions, access control, and oversight, or a single wrong step can reach something it should not.',
        description: '',
      },
      {
        title:
          'Cost and latency can spiral. Multi-step agent runs may involve many model and tool calls, so without the right design they can become slow or expensive at real volume.',
        description: '',
      },
    ],
    servicesTitle: 'Our AI Engineering Services in New York',
    servicesDescription: 'Beyond agents — the automation, integration, and intelligence that power them.',
    servicesItems: newYorkServices,
    differentiators: [
      {
        title: 'Agent Engineers',
        description:
          'teams fluent in LLMs, tool use, orchestration, and agent frameworks, so scoping starts from what is feasible rather than from hype.',
      },
      {
        title: 'Tool-Ready',
        description: 'agents wired to your APIs, data, and systems with careful tool design from the start.',
      },
      {
        title: 'Guardrails & Access Control',
        description:
          'permissions, review steps, and logging aligned with New York data expectations instead of black-box behavior.',
      },
      {
        title: 'Evaluated Before Launch',
        description:
          'tested on real scenarios before an agent is allowed to act in production, not left as a disconnected demo.',
      },
    ],
    processSteps: [
      {
        number: '01',
        title: 'Discovery & Agent Scope',
        description:
          'tasks, systems, data, tools, permissions, autonomy limits, oversight needs, New York data expectations, and applicable requirements audit. The engagement begins with a free scoping call. Deliverable: agent scope plus feasibility notes.',
      },
      {
        number: '02',
        title: 'Design & Guardrails',
        description:
          'agent behavior, tools, data and RAG approach, permissions, review steps, and human-in-the-loop points. Deliverable: agent design plus prototype.',
      },
      {
        number: '03',
        title: 'Build & Evaluate',
        description:
          'agent built and evaluated on real scenarios, without promising a headline reliability percentage or full autonomy. Deliverable: working agent plus evaluation results.',
      },
      {
        number: '04',
        title: 'Integrate & Harden',
        description:
          'tools and systems connected, with guardrails, fallback behavior, monitoring, failure modes, cost, and latency tested. Deliverable: production-ready agent.',
      },
      {
        number: '05',
        title: 'Deploy & Monitor',
        description:
          'final validation, production launch, action monitoring, quality monitoring, user onboarding, and ongoing improvement. Deliverable: monitoring under the agreed SLA plus roadmap.',
      },
    ],
    faqItems: [
      { question: commonQuestion1, answer: commonAnswer1 },
      { question: commonQuestion2, answer: commonAnswer2 },
      { question: commonQuestion3, answer: commonAnswer3 },
      { question: commonQuestion4, answer: commonAnswer4 },
      {
        question: 'Do you work with New York companies, and how do you handle our data?',
        answer:
          'Yes. We work with SaaS, tech, fintech, media, and operations teams building agents that act with permissions, access control, and review points. Data handling depends on the selected provider and architecture; we design privacy and access controls and keep formal compliance sign-off with your team. You do not need your own ML team to get started.',
      },
      { question: commonQuestion6, answer: commonAnswer6 },
      { question: commonQuestion7, answer: commonAnswer7 },
      {
        question: 'How do we start?',
        answer:
          'Start with a free scoping call. We review the task, tools, data, integrations, autonomy limits, oversight needs, data expectations, and constraints, then send a plan and estimate before development begins.',
      },
    ],
    finalTitle: 'Build an AI Agent That Can Move Toward Production in New York',
    finalDescription: commonFinalDescription,
  }),
};
