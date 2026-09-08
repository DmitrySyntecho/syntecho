import {
  BarChart3,
  Bot,
  Brain,
  Building2,
  Cloud,
  Lightbulb,
  Users,
} from 'lucide-react'
import type { AIConsultingPageConfig } from '@/components/ai-consulting/ai-consulting-page'

const caseStudy = {
  title: 'See How AI Strategy Turns Into Delivery',
  description:
    'Explore Syntecho case studies to see how readiness assessment, roadmap work, pilots, and production implementation come together in real AI engagements.',
  href: '/work',
  ctaLabel: 'View Case Studies',
} satisfies NonNullable<AIConsultingPageConfig['caseStudy']>

function buildPage(config: AIConsultingPageConfig): AIConsultingPageConfig {
  return config
}

export const aiConsultingMainPageConfig = buildPage({
  hero: {
    breadcrumbLabel: 'AI Consulting',
    badge: 'AI Consulting Services for Business',
    heading: 'AI Consulting Services for Business',
    description:
      'The hard part is no longer whether to use AI. It is deciding which initiatives deserve to move first, and which of them your data and your team can actually support this year. Syntecho is an AI consultancy that turns that question into a prioritized roadmap, covering readiness assessment, use-case selection, model choices, pilot design, and the governance around them.',
    bullets: [
      'AI strategy, readiness assessment, and a prioritized use-case roadmap',
      'Model and vendor selection, build versus buy, and pilot design with clear success criteria',
      'Responsible-AI and governance, scoped around the use cases that earn their place first',
    ],
    ctaLabel: 'Talk to Us About Your AI Strategy',
    ctaMicrocopy: 'AI consultants · Model-agnostic · Free scoping',
    trustStats: [
      { value: '50+ · AI Consulting Engagements Delivered', valueClassName: 'text-xl md:text-2xl' },
      { value: 'Value-First · Use Cases Scoped to Pay Off', valueClassName: 'text-base md:text-lg' },
      { value: 'Full Lifecycle · Strategy · Roadmap · Pilot · Oversight', valueClassName: 'text-base md:text-lg' },
      { value: 'Model-Agnostic · OpenAI · Anthropic · Azure · Open Models', valueClassName: 'text-base md:text-lg' },
    ],
  },
  trustLine:
    'As an artificial intelligence consulting firm, we scope the use cases that fit your data and your team, and we will tell you which ones to stop.',
  painPoints: {
    title: 'Why AI Projects Stall',
    description:
      'Most companies reach for tools before they have a plan, which works right up until the demo is over. Then the pilot has nowhere to go, nobody can say what it was worth, and the next budget conversation is harder than the last one. Here is where that gap shows up.',
    items: [
      {
        title: 'AI without a strategy.',
        description:
          'Licenses get bought before use cases are chosen, so effort scatters across a dozen experiments and none of them accumulates into anything.',
      },
      {
        title: 'No honest read on readiness.',
        description:
          'Data quality, process ownership, and team capability decide what is possible this year. Skipping that assessment is how organizations end up scaling on foundations that will not hold.',
      },
      {
        title: 'Pilots that never ship.',
        description:
          'A proof of concept shows the idea works and then parks, because nobody defined the production path, the owner, or the criteria for a go/no-go decision.',
      },
      {
        title: 'Use cases not tied to value.',
        description:
          'AI gets funded on the strength of the technology rather than a case for what it returns, so the work continues long after it stopped being the best use of the budget.',
      },
    ],
    footer:
      'Proper AI consulting closes the gap. A readiness-based strategy, a roadmap ordered by value, and governance turn ambition into use cases your team can actually ship, starting where the case is clearest.',
  },
  services: {
    title: 'Our AI Engineering Services',
    description:
      'Beyond AI consulting — the software, agents, automation, integration, and data services that turn AI strategy into working systems.',
    items: [
      {
        title: 'AI Software Development',
        description: 'Turn your AI roadmap into custom models, features, and intelligent products.',
        href: '/ai-software-development',
        icon: Brain,
      },
      {
        title: 'AI Agent Development',
        description: 'Build agents that reason, act, and connect across your business workflows.',
        href: '/ai-agent-development',
        icon: Bot,
      },
      {
        title: 'AI Automation',
        description: 'Apply AI to repetitive processes, internal workflows, and operational tasks.',
        href: '/ai-automation',
        icon: Lightbulb,
      },
      {
        title: 'AI Integration',
        description: 'Connect AI into your existing tools, applications, data systems, and platforms.',
        href: '/ai-integration',
        icon: Cloud,
      },
      {
        title: 'Data Analytics',
        description: 'Prepare the data foundation for reliable AI use cases, reporting, and decision intelligence.',
        href: '/data-analytics',
        icon: BarChart3,
      },
      {
        title: 'Enterprise Software Development',
        description: 'Modernize the systems and integrations AI will operate within.',
        href: '/enterprise-software-development',
        icon: Building2,
      },
    ],
  },
  differentiators: {
    title: 'Why Work With Syntecho',
    items: [
      {
        title: 'AI Consultants Who Have Shipped.',
        description:
          'Strategy, readiness, prioritization, and delivery oversight come from one team, and the people advising you have built systems that went into production. Advice that has never survived contact with a deployment tends to show.',
      },
      {
        title: 'Value-Focused.',
        description:
          'Use cases are tied to decisions and outcomes that someone owns, rather than to a capability that sounds interesting.',
      },
      {
        title: 'Scoped for Value, With a Stop Rule.',
        description:
          'We rank use cases by a case you can defend, in hours saved and decisions improved, and every pilot gets success criteria and a production path before it starts. If it misses, our recommendation is to stop rather than to park it.',
      },
      {
        title: 'Model-Agnostic.',
        description:
          'We are not reselling anyone’s stack, so the recommendation is the model and vendor that suit your data, your privacy requirements, your latency, and your budget.',
      },
    ],
  },
  process: {
    title: 'How We Work',
    steps: [
      {
        title: 'Step 1: Discovery & AI Readiness',
        description:
          'goals, data, team, and current processes assessed for what AI can realistically do here. Deliverable: readiness assessment plus AI roadmap.',
      },
      {
        title: 'Step 2: Prioritize & Plan',
        description:
          'candidate use cases scored on value, data readiness, and feasibility, with model and build-versus-buy choices attached. Deliverable: prioritized roadmap plus business case.',
      },
      {
        title: 'Step 3: Pilot',
        description:
          'prove the priority use case against criteria agreed before the work starts, with the production path defined at the same time. Deliverable: validated pilot plus a go/no-go decision.',
      },
      {
        title: 'Step 4: Implement & Oversee',
        description:
          'lead or oversee the build with your team or ours. Deliverable: implementation plan plus oversight.',
      },
      {
        title: 'Step 5: Govern & Scale',
        description:
          'responsible-AI governance, enablement, and the next slice of the roadmap. Deliverable: governance plus roadmap.',
      },
    ],
  },
  techStack: {
    title: 'Tech Stack',
    tabs: [
      { label: 'Foundation Models / LLMs', items: ['OpenAI', 'Anthropic', 'Google', 'open models (advisory)'] },
      { label: 'ML / Data Science', items: ['Python', 'scikit-learn', 'PyTorch', 'MLflow (advisory)'] },
      { label: 'Cloud AI Platforms', items: ['Azure AI', 'AWS Bedrock', 'Google Vertex AI'] },
      { label: 'RAG / Orchestration', items: ['Vector databases', 'LangChain-class tooling', 'retrieval (advisory)'] },
      { label: 'MLOps / Deployment', items: ['Model serving', 'monitoring', 'evaluation (advisory)'] },
      { label: 'Responsible AI / Governance', items: ['Risk frameworks', 'privacy and PII handling', 'evaluation', 'SOC 2-aware practices'] },
    ],
  },
  caseStudy,
  faq: {
    title: 'FAQ',
    items: [
      {
        question: 'What does AI consulting include, and how is it different from building AI or data analytics?',
        answer:
          'AI consulting is advisory: readiness assessment, use-case discovery and prioritization, strategy and roadmap, model and vendor selection, pilot design, governance, and oversight of delivery. Building the thing is separate work, whether that is process automation, embedding AI in a product, or agent development. Data and analytics consulting is different again, since it makes decisions from data you already hold. We determine what to do and how, and the build runs through our delivery teams or yours.',
      },
      {
        question: 'What does an AI consulting engagement cover?',
        answer:
          'Our AI consultant services cover strategy and roadmap, readiness across data, team, and process, use-case discovery and prioritization, model, vendor, and build-versus-buy selection, pilot design, responsible AI and governance, and enablement so the work continues after we step back.',
      },
      {
        question: 'Do you only advise, or can you build too?',
        answer:
          'The core of this work is advisory, and it stays that way so the recommendation is honest. We lead or oversee implementation, handing the build to our delivery teams or working alongside yours. The point of keeping advice separate from the build is that a recommendation should survive the answer being no.',
      },
      {
        question: 'Do you guarantee specific results or ROI from AI?',
        answer:
          'No. Outcomes depend on your data, the use case, and whether people adopt what gets built, and AI is not a solution to problems that are really about process or ownership. We scope, advise, and show our reasoning without invented percentages. Governance and privacy are designed in as SOC 2-aware practice rather than sold as compliance, and we do not claim official model or cloud partner status on your behalf.',
      },
      {
        question: 'How do we know an AI use case will pay off?',
        answer:
          'We start where the case is easiest to defend: hours currently spent, the cost of getting a decision wrong, and what changes when the answer is better. Readiness matters as much as value, since a strong use case with unusable data is not a strong use case. You get the assessment and the prioritization before anything is built, and a pilot before anything is scaled.',
      },
      {
        question: 'Which models and vendors do you recommend?',
        answer:
          'It depends on the use case, the data, and your constraints around privacy, latency, and cost. We work across OpenAI, Anthropic, Google, and open models, and across Azure, AWS, and Vertex. It is worth knowing when you compare options: many artificial intelligence consulting firms recommend the stack they resell or the platform they built. We do not have one, which is the only reason model-agnostic means anything.',
      },
      {
        question: 'How long does an AI consulting engagement take?',
        answer:
          'It runs in phases. Readiness and roadmap come first, then pilots on the priority use cases. Length depends on scope, the state of your data, and how ready the team is, which is exactly what the assessment establishes.',
      },
      {
        question: 'Can you help if our AI pilot stalled?',
        answer:
          'Often that is where we start. We look at why it did not reach production, which is usually scope, data, ownership, or the absence of a decision point rather than the model. Then we re-scope by value and readiness and take the priority use case through to production, or recommend stopping it if the case no longer holds.',
      },
    ],
  },
  finalCta: {
    title: 'Turn AI Ambition Into a Plan',
    description:
      'Tell us where you are with AI: exploring, holding a pilot that stalled, or scaling what already works. We will scope a roadmap starting with the use cases that earn their place first.',
  },
})

export const aiConsultingMainFaqs = aiConsultingMainPageConfig.faq.items

export const aiConsultingSmallBusinessPageConfig = buildPage({
  hero: {
    breadcrumbLabel: 'AI Consulting',
    badge: 'Small Business AI Consulting Company in the USA',
    heading: 'Small Business AI Consulting Company in the USA',
    description:
      'Everyone says you should be using AI. Nobody says which part of it applies to a business your size, what it costs, or what to try first, so most owners either spend too much or quietly do nothing. Syntecho gives you the short version: where AI would actually save you time, which ready-made tools to try, and one small pilot to see whether it works before you commit to anything.',
    bullets: [
      'A practical shortlist of AI use cases that fit a small business',
      'Tool selection: ready-made and no-code AI before anyone builds anything custom',
      'A low-risk pilot and simple guardrails, scoped to a small budget',
    ],
    ctaLabel: 'Talk to Us About AI for Your Business',
    ctaMicrocopy: 'AI for small business · Practical · Free scoping',
    trustStats: [
      { value: '50+ · Small Businesses Advised', valueClassName: 'text-xl md:text-2xl' },
      { value: 'Right-Sized · Practical AI, Not Enterprise Overhead', valueClassName: 'text-base md:text-lg' },
      { value: 'Quick Wins · Low-Risk Pilots First', valueClassName: 'text-base md:text-lg' },
      { value: 'Tool-Agnostic · Off-the-Shelf and No-Code First', valueClassName: 'text-base md:text-lg' },
    ],
  },
  trustLine:
    'We tell you which AI fits your budget and your team, and which parts to skip. Sometimes the answer is that a task is not worth automating yet, and you should hear that from us rather than find out later.',
  painPoints: {
    title: 'Why AI Feels Out of Reach for Small Businesses',
    description:
      'Most of the advice out there was written for companies with a data team and a project budget. It reads fine until you try to apply it on a Tuesday afternoon with nobody free to run anything. Here is where the gap shows up.',
    items: [
      {
        title: 'Plenty of noise, no starting point.',
        description:
          'Everything is described as transformative, which tells you nothing about which two tasks in your business are worth handing to a tool.',
      },
      {
        title: 'Nobody to evaluate anything.',
        description:
          'With no technical person on staff, comparing tools means an evening of tabs and marketing pages, so it stays on the list and nothing changes.',
      },
      {
        title: 'Easy to overspend.',
        description:
          'The pitch is often a custom build or a platform subscription when a ready-made tool could have covered the same job with a smaller commitment.',
      },
      {
        title: 'Every tool looks the same.',
        description:
          'Dozens of products describe themselves identically, and the differences that matter for your business are not the ones on the pricing page.',
      },
    ],
    footer:
      'Practical advice closes the gap: a short list of where AI would genuinely help, a couple of tools worth trying, and one small pilot that tells you whether to continue.',
  },
  services: {
    title: 'AI Consulting Services for Small Businesses',
    description:
      'Beyond AI consulting — the data, cloud, integration, support, and delivery services that help small businesses adopt AI safely and practically.',
    items: [
      {
        title: 'Data Analytics',
        description: 'Turn business data into dashboards, insights, and AI-ready reporting.',
        href: '/data-analytics/small-business',
        icon: BarChart3,
      },
      {
        title: 'Odoo Integration',
        description: 'Connect CRM, inventory, accounting, and operations data for practical automation.',
        href: '/odoo-integration/small-business',
        icon: Users,
      },
      {
        title: 'Cloud Migration',
        description: 'Move systems and data to scalable cloud infrastructure that supports AI workflows.',
        href: '/cloud-migration/small-business',
        icon: Cloud,
      },
      {
        title: 'IT Consulting',
        description: 'Technology strategy, AI readiness, and implementation planning for small teams.',
        href: '/it-consulting/small-business',
        icon: Lightbulb,
      },
      {
        title: 'IT Outsourcing',
        description: 'Dedicated engineers to implement, maintain, and improve AI-enabled workflows.',
        href: '/it-outsourcing/small-business',
        icon: Building2,
      },
      {
        title: 'IT Support',
        description: 'Ongoing support to keep tools, systems, users, and automations running smoothly.',
        href: '/it-support/small-business',
        icon: Users,
      },
    ],
  },
  differentiators: {
    title: 'Why Work With Syntecho',
    items: [
      {
        title: 'Right-Sized for Small Business.',
        description:
          'A short list and a small pilot, not a large program. If something does not make sense at your size, we say so rather than selling it.',
      },
      {
        title: 'Value-Focused.',
        description:
          'We look at where your time actually goes, then pick the tasks where a tool would give some of it back. AI usually works best when it supports your team, not when it is treated as a replacement for people.',
      },
      {
        title: 'Budget-Aware, With the Ceiling Named.',
        description:
          'Ready-made and no-code tools come first, because they usually cover the job for a smaller commitment than a custom build. They do have limits, and we will tell you when you have reached one rather than letting you find out later.',
      },
      {
        title: 'Plain Language.',
        description:
          'Advice you can act on without a technical person on staff, and without needing anything explained twice.',
      },
    ],
  },
  process: {
    title: 'How We Work',
    steps: [
      {
        title: 'Step 1: Discovery & Quick Assessment',
        description:
          'Your business, the tools you already pay for, and where the hours go. Deliverable: a plain-language list of where AI could help.',
      },
      {
        title: 'Step 2: Shortlist & Plan',
        description:
          'The few use cases worth doing first, ranked by effort and payoff. Deliverable: a prioritized shortlist.',
      },
      {
        title: 'Step 3: Pick Tools & Pilot',
        description:
          'ready-made or no-code tools and one small trial with success criteria agreed beforehand. Deliverable: a working pilot plus a go/no-go decision.',
      },
      {
        title: 'Step 4: Roll Out & Guardrails',
        description:
          'Put what worked into everyday use with simple rules around it. Deliverable: rollout plus basic guardrails.',
      },
      {
        title: 'Step 5: Train & Support',
        description:
          'Train the people who will use it and decide what to look at next. Deliverable: enablement plus a short roadmap.',
      },
    ],
  },
  techStack: {
    title: 'Tech Stack',
    tabs: [
      { label: 'Ready-Made AI Tools', items: ['Assistant-type tools', 'the AI features already built into software you use (advisory)'] },
      { label: 'No-Code / Low-Code AI', items: ['No-code builders', 'workflow automation (advisory)'] },
      { label: 'Customer & Marketing AI', items: ['Support', 'content', 'marketing tools (advisory)'] },
      { label: 'Operations & Documents', items: ['Document handling', 'scheduling', 'back-office tools (advisory)'] },
      { label: 'Integration', items: ['Connecting AI to the tools you already run (advisory)'] },
      { label: 'Responsible-AI Basics', items: ['Privacy', 'checking the output', 'safe-use guidelines'] },
    ],
  },
  caseStudy,
  faq: {
    title: 'FAQ',
    items: [
      {
        question: 'What does AI consulting for a small business include, and how is it different from building AI?',
        answer:
          'It is advice rather than construction: a plain-language look at where AI would help, a shortlist of use cases, tool selection, and a small pilot. Building something custom is separate work, whether that is automating a process, putting AI inside a product, or developing agents. Analytics work, meaning getting better decisions out of data you already hold, is different again. We tell you what to do and which tools to use, and if something does need building, that goes to a delivery team.',
      },
      {
        question: 'What does an engagement look like for a small business?',
        answer:
          'A short assessment of where your time goes, a shortlist of the few use cases worth doing, a recommendation on ready-made or no-code tools, one low-risk pilot, simple rules for safe use, and training for whoever will actually use it. No program, no platform commitment.',
      },
      {
        question: 'Do we need a data team or a big budget?',
        answer:
          'No. Ready-made and no-code tools cover most first use cases, and a pilot can be small enough to abandon without regret. One thing does matter: the information the tool needs has to exist somewhere usable rather than only in someone\'s head or on paper. Where it does not, we say so before you spend anything.',
      },
      {
        question: 'Do you guarantee specific results?',
        answer:
          'No. Outcomes depend on the use case and on whether people actually use the tool, and AI does not fix a problem that is really about process or staffing. We advise and scope without invented percentages. Privacy and safe-use practice are designed in rather than sold as compliance, and we do not claim official partner status with any model or cloud provider on your behalf.',
      },
      {
        question: 'Which AI tools are worth it for a small business?',
        answer:
          'It depends on the task, and the honest starting point is a ready-made tool for one specific job with a payoff you can see, in hours or in errors avoided. Two caveats worth hearing early. Ready-made tools have a ceiling, and businesses do outgrow them, so we will tell you when you have hit one instead of leaving you to discover it. And a tool that nobody uses after the initial rollout has cost you money, which is why training is part of the work rather than an extra.',
      },
      {
        question: 'Is AI even worth it for a small business?',
        answer:
          'For some tasks yes, for others no, and you should get a straight answer either way. It tends to make sense for repetitive work: answering the same questions, summarizing inquiries, drafting routine replies, finding things in your own documents. It tends not to make sense where the work is already fast, where judgment matters more than speed, or where the volume is too low for anyone to build the habit. We will say which side your task falls on.',
      },
      {
        question: 'How long does it take?',
        answer:
          'It runs in short phases. The assessment and shortlist come first, then one small pilot on the priority use case. Length depends on the task and on how quickly your team can try things, and anyone promising you a date before seeing your business is guessing.',
      },
      {
        question: 'How do we get started?',
        answer:
          'A short conversation, then the assessment. You end up with a plain-language list of where AI would help, which tools to try, and which single pilot to start with, whether or not you continue with us.',
      },
    ],
  },
  finalCta: {
    title: 'Start With AI That Fits Your Business',
    description:
      'Tell us where you are: curious about AI, unsure which tools fit, or ready to try one thing properly. We will come back with a short list and a first pilot worth running.',
  },
})

export const aiConsultingSmallBusinessFaqs = aiConsultingSmallBusinessPageConfig.faq.items
