import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { ArrowRight, Check, Brain, Plug, GitBranch, Bot, BarChart3, ShieldCheck } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'
import { ServiceFAQ } from '@/components/service-faq'

type AIServiceData = {
  icon: typeof Brain
  title: string
  subtitle: string
  description: string
  benefits: string[]
  useCases: { title: string; description: string }[]
  technologies: string[]
  process: { step: string; description: string }[]
  faqs: { question: string; answer: string }[]
}

const aiServicesData: Record<string, AIServiceData> = {
  'overview': {
    icon: Brain,
    title: 'AI Overview',
    subtitle: 'Understand where AI creates the most value in your business',
    description: 'We assess your current operations, identify the highest-ROI opportunities for AI, and create a practical implementation roadmap that fits your team and budget.',
    benefits: [
      'AI readiness assessment for your specific business',
      'ROI analysis for each AI opportunity',
      'Prioritized implementation roadmap',
      'Technology and vendor recommendations',
      'Change management planning',
    ],
    useCases: [
      { title: 'Operations Assessment', description: 'We map your workflows and identify where AI can eliminate manual work, reduce errors, and speed up processes.' },
      { title: 'Cost-Benefit Analysis', description: 'Detailed ROI projections for each AI initiative so you invest in what moves the needle most.' },
      { title: 'Technology Selection', description: 'We recommend the right AI models, platforms, and tools for your specific needs and budget.' },
      { title: 'Pilot Planning', description: 'Design a low-risk pilot project that proves value before you commit to a full rollout.' },
    ],
    technologies: ['OpenAI', 'Anthropic', 'Google AI', 'Hugging Face', 'LangChain', 'Vector DBs', 'AWS Bedrock'],
    process: [
      { step: 'Discovery Workshop', description: 'We spend a day with your team mapping workflows, pain points, and data sources.' },
      { step: 'Opportunity Analysis', description: 'We score each AI opportunity on impact, feasibility, and risk.' },
      { step: 'Roadmap Delivery', description: 'You get a detailed plan with timelines, costs, and expected ROI for each initiative.' },
      { step: 'Pilot Execution', description: 'We build and deploy the highest-priority AI solution as a proof of concept.' },
      { step: 'Scale Planning', description: 'Based on pilot results, we plan the broader AI rollout across your organization.' },
    ],
    faqs: [
      { question: 'Do we need a data science team?', answer: 'No. We handle the AI implementation end-to-end. Your team just needs to understand their own workflows and pain points.' },
      { question: 'How long does the assessment take?', answer: 'The full assessment including workshop, analysis, and roadmap delivery takes 2-3 weeks.' },
      { question: 'What if AI is not the right solution?', answer: 'We will tell you honestly. Sometimes traditional automation or better integration is the right answer, and we will recommend that instead.' },
      { question: 'What does a pilot typically cost?', answer: 'Pilots range from $5K-$25K depending on complexity, and are designed to prove value within 4-6 weeks.' },
    ],
  },
  'integration': {
    icon: Plug,
    title: 'AI Integration',
    subtitle: 'Embed AI models into your existing tools and workflows',
    description: 'We connect LLMs, vision models, and custom AI into the systems you already use. No rip-and-replace -- we add intelligence to your current stack.',
    benefits: [
      'LLM integration with your existing tools',
      'Document processing and extraction',
      'Intelligent classification and tagging',
      'Semantic search and embeddings',
      'Custom fine-tuned models when needed',
    ],
    useCases: [
      { title: 'Document Processing', description: 'Extract data from contracts, invoices, and forms automatically using AI vision and language models.' },
      { title: 'Content Generation', description: 'Generate product descriptions, email drafts, and reports from structured data.' },
      { title: 'Semantic Search', description: 'Build search systems that understand intent, not just keywords, across your knowledge base.' },
      { title: 'Classification', description: 'Auto-categorize support tickets, leads, or documents using AI classifiers trained on your data.' },
    ],
    technologies: ['OpenAI API', 'Anthropic Claude', 'Pinecone', 'Weaviate', 'LangChain', 'Vercel AI SDK', 'AWS Bedrock'],
    process: [
      { step: 'Integration Assessment', description: 'Identify which systems benefit most from AI and what data is available.' },
      { step: 'Model Selection', description: 'Choose the right AI models based on accuracy, cost, and latency requirements.' },
      { step: 'API Development', description: 'Build the integration layer between your systems and AI models.' },
      { step: 'Testing & Validation', description: 'Test AI outputs against real data to ensure accuracy meets your standards.' },
      { step: 'Deployment & Monitoring', description: 'Deploy to production with usage monitoring, cost tracking, and quality metrics.' },
    ],
    faqs: [
      { question: 'Will our data be sent to third-party AI providers?', answer: 'It depends on the solution. We can use cloud AI APIs, self-hosted models, or a hybrid approach based on your data sensitivity requirements.' },
      { question: 'How accurate are AI integrations?', answer: 'Accuracy varies by use case. We target 90%+ accuracy and always build in human review for critical decisions.' },
      { question: 'Can you fine-tune models on our data?', answer: 'Yes, when off-the-shelf models are not accurate enough, we can fine-tune models on your specific data and use cases.' },
      { question: 'What about AI costs at scale?', answer: 'We optimize for cost from day one using caching, batching, model selection, and smart routing to keep API costs manageable.' },
    ],
  },
  'workflows': {
    icon: GitBranch,
    title: 'AI Workflow Automation',
    subtitle: 'Multi-step processes with AI-powered decision making',
    description: 'We build automated workflows that use AI to make decisions, route data, and execute actions across your business systems -- all without manual intervention.',
    benefits: [
      'AI-powered decision engines',
      'Multi-step process automation',
      'Intelligent document routing',
      'Automated data extraction and entry',
      'Exception handling and escalation',
    ],
    useCases: [
      { title: 'Intelligent Triage', description: 'AI reads incoming emails, tickets, or forms and routes them to the right team with the right priority.' },
      { title: 'Document Workflows', description: 'Extract data from documents, validate it, and push it into your systems automatically.' },
      { title: 'Approval Automation', description: 'AI pre-reviews requests and auto-approves routine items while escalating exceptions.' },
      { title: 'Multi-System Orchestration', description: 'Coordinate actions across CRM, billing, and ops based on AI-driven logic.' },
    ],
    technologies: ['LangChain', 'Temporal', 'AWS Step Functions', 'n8n', 'OpenAI', 'Anthropic', 'Custom Agents'],
    process: [
      { step: 'Workflow Mapping', description: 'Document the current process, decision points, and exception paths.' },
      { step: 'AI Logic Design', description: 'Design the AI decision layer with clear inputs, outputs, and confidence thresholds.' },
      { step: 'Automation Build', description: 'Implement the workflow with proper error handling, retries, and audit logging.' },
      { step: 'Human-in-the-Loop Testing', description: 'Run in shadow mode where AI makes suggestions but humans approve.' },
      { step: 'Full Automation', description: 'Transition to full automation with monitoring and exception escalation.' },
    ],
    faqs: [
      { question: 'What happens when the AI makes a mistake?', answer: 'We build confidence thresholds into every decision. Low-confidence decisions are automatically escalated to humans for review.' },
      { question: 'Can we start with partial automation?', answer: 'Yes, most clients start with AI-assisted mode where the AI suggests actions and humans approve, then gradually move to full automation.' },
      { question: 'How do you handle edge cases?', answer: 'We design explicit exception paths for known edge cases and build catch-all escalation for unknown situations.' },
      { question: 'What if our processes change?', answer: 'AI workflows are designed to be configurable. We can update decision logic, routing rules, and thresholds without rebuilding.' },
    ],
  },
  'ai-agents': {
    icon: Bot,
    title: 'AI Agents for Operations',
    subtitle: 'Autonomous agents that handle real business tasks',
    description: 'We deploy AI agents that independently handle scheduling, data entry, customer inquiries, and operational tasks -- freeing your team to focus on high-value work.',
    benefits: [
      'Autonomous task execution',
      'Natural language interaction',
      'Multi-tool coordination',
      'Learning and improvement over time',
      'Human escalation when needed',
    ],
    useCases: [
      { title: 'Customer Service Agent', description: 'AI agent that handles common inquiries, looks up account info, and resolves issues without human intervention.' },
      { title: 'Scheduling Agent', description: 'Handles appointment booking, rescheduling, and reminders across calendars and systems.' },
      { title: 'Data Entry Agent', description: 'Extracts data from emails, forms, and documents and enters it into your CRM and databases.' },
      { title: 'Operations Agent', description: 'Monitors systems, generates reports, and takes corrective actions based on predefined rules.' },
    ],
    technologies: ['OpenAI Agents', 'LangGraph', 'Anthropic Tool Use', 'Custom Agent Framework', 'Vercel AI SDK'],
    process: [
      { step: 'Agent Design', description: 'Define the agent\'s scope, tools, knowledge base, and escalation rules.' },
      { step: 'Tool Integration', description: 'Connect the agent to your existing systems via APIs.' },
      { step: 'Knowledge Base Setup', description: 'Load the agent with your documentation, policies, and historical data.' },
      { step: 'Supervised Testing', description: 'Run the agent in supervised mode, reviewing every action before execution.' },
      { step: 'Autonomous Deployment', description: 'Gradually increase autonomy with monitoring and performance tracking.' },
    ],
    faqs: [
      { question: 'How is an AI agent different from a chatbot?', answer: 'Agents can take actions -- book appointments, update records, send emails -- while chatbots only provide information. Our agents are tool-using systems that actually do work.' },
      { question: 'Can agents access our internal systems?', answer: 'Yes, we connect agents to your CRM, calendars, databases, and other tools via secure API integrations.' },
      { question: 'What if an agent does something wrong?', answer: 'We implement guardrails, approval gates for high-risk actions, and comprehensive audit logging. You can always review and reverse agent actions.' },
      { question: 'How do agents improve over time?', answer: 'We build feedback loops where agent performance is tracked and the system learns from corrections and edge cases.' },
    ],
  },
  'reporting-insights': {
    icon: BarChart3,
    title: 'AI Reporting & Insights',
    subtitle: 'Surface patterns and predictions humans miss',
    description: 'AI-powered dashboards that go beyond charts. Natural language queries, anomaly detection, predictive analytics, and automated reporting that tells you what matters.',
    benefits: [
      'Natural language data queries',
      'Anomaly detection and alerts',
      'Predictive analytics and forecasting',
      'Automated report generation',
      'Cross-system data aggregation',
    ],
    useCases: [
      { title: 'Executive Dashboards', description: 'AI-curated dashboards that highlight what changed, what\'s trending, and what needs attention.' },
      { title: 'Anomaly Detection', description: 'Automatically flag unusual patterns in revenue, churn, support volume, or operational metrics.' },
      { title: 'Predictive Forecasting', description: 'AI models that predict revenue, demand, churn risk, and resource needs.' },
      { title: 'Natural Language Reports', description: 'Ask questions in plain English and get instant answers from your business data.' },
    ],
    technologies: ['OpenAI', 'Python', 'Pandas', 'Recharts', 'D3.js', 'PostgreSQL', 'BigQuery', 'Custom ML'],
    process: [
      { step: 'Data Audit', description: 'Inventory all data sources and assess quality, freshness, and accessibility.' },
      { step: 'KPI Definition', description: 'Define the metrics that matter most and how they should be calculated.' },
      { step: 'Dashboard Build', description: 'Build AI-powered dashboards with automated insights and anomaly detection.' },
      { step: 'AI Layer', description: 'Add natural language queries, predictive models, and automated reporting.' },
      { step: 'Training & Adoption', description: 'Train your team to use AI insights effectively and iterate based on feedback.' },
    ],
    faqs: [
      { question: 'Can it connect to all our data sources?', answer: 'Yes, we build connectors for databases, APIs, spreadsheets, CRMs, and any system with accessible data.' },
      { question: 'How accurate are the predictions?', answer: 'Accuracy depends on data quality and volume. We validate models against historical data and provide confidence intervals with all predictions.' },
      { question: 'Can non-technical people use it?', answer: 'Absolutely. The natural language interface lets anyone ask questions in plain English and get visual answers instantly.' },
      { question: 'Does it replace our existing BI tools?', answer: 'It can complement or replace them. We often add an AI layer on top of existing tools like Looker, Tableau, or custom dashboards.' },
    ],
  },
  'security-governance': {
    icon: ShieldCheck,
    title: 'AI Security & Governance',
    subtitle: 'Responsible AI with built-in compliance',
    description: 'We ensure your AI deployments are secure, compliant, and responsible. Data privacy, access control, prompt safety, bias monitoring, and regulatory compliance.',
    benefits: [
      'Data privacy and encryption',
      'Role-based AI access control',
      'Prompt injection protection',
      'Bias monitoring and mitigation',
      'Regulatory compliance (HIPAA, SOC 2, GDPR)',
    ],
    useCases: [
      { title: 'AI Access Control', description: 'Define who can use AI features, what data they can access, and what actions they can take.' },
      { title: 'Data Privacy', description: 'Ensure sensitive data is never sent to AI providers without proper anonymization and consent.' },
      { title: 'Prompt Safety', description: 'Protect against prompt injection, jailbreaking, and other adversarial attacks on your AI systems.' },
      { title: 'Compliance Auditing', description: 'Maintain audit trails of all AI decisions and actions for regulatory compliance.' },
    ],
    technologies: ['AWS KMS', 'HashiCorp Vault', 'Custom Guardrails', 'LLM Safety Tools', 'Audit Logging'],
    process: [
      { step: 'Risk Assessment', description: 'Identify data sensitivity, regulatory requirements, and threat vectors.' },
      { step: 'Policy Design', description: 'Create AI governance policies for data handling, access, and decision-making.' },
      { step: 'Technical Controls', description: 'Implement encryption, access control, prompt safety, and monitoring.' },
      { step: 'Testing & Red Team', description: 'Test AI systems for vulnerabilities, bias, and edge cases.' },
      { step: 'Ongoing Monitoring', description: 'Continuous monitoring of AI behavior, data flows, and compliance posture.' },
    ],
    faqs: [
      { question: 'Is AI HIPAA compliant?', answer: 'It can be. We implement the necessary technical controls, BAAs, and data handling procedures to make AI deployments HIPAA compliant.' },
      { question: 'Can you prevent AI from leaking sensitive data?', answer: 'Yes, we implement data masking, PII detection, and output filtering to prevent sensitive data from appearing in AI responses.' },
      { question: 'How do you handle AI bias?', answer: 'We monitor AI outputs for bias patterns and implement mitigation strategies including diverse training data, output filtering, and human review.' },
      { question: 'What about SOC 2 compliance?', answer: 'We help you extend your SOC 2 controls to cover AI systems, including access management, logging, and change control.' },
    ],
  },
}

export async function generateStaticParams() {
  return Object.keys(aiServicesData).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const service = aiServicesData[slug]
  if (!service) return {}
  return {
    title: `${service.title} - AI Automation - Syntecho`,
    description: service.description,
  }
}

export default async function AIServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = aiServicesData[slug]
  if (!service) notFound()

  const Icon = service.icon

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-20 lg:pt-44 lg:pb-28">
        <div className="pointer-events-none absolute inset-0">
          <div className="grid-pattern absolute inset-0" />
          <div className="absolute top-20 left-1/3 h-[500px] w-[500px] rounded-full bg-accent/15 blur-[160px]" />
          <div className="vignette absolute inset-0" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6">
          <FadeIn>
            <Link href="/services/ai-automation-services" className="mb-6 inline-flex items-center gap-1.5 text-sm text-foreground/50 transition-colors hover:text-accent">
              <ArrowRight className="h-3.5 w-3.5 rotate-180" /> Back to AI Automation
            </Link>
            <div className="flex items-start gap-5">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-accent/10 ring-1 ring-accent/20">
                <Icon className="h-8 w-8 text-accent" />
              </div>
              <div>
                <h1 className="text-3xl font-bold leading-tight tracking-tight text-foreground md:text-4xl lg:text-5xl text-balance">
                  {service.title}
                </h1>
                <p className="mt-2 text-lg text-accent">{service.subtitle}</p>
                <p className="mt-4 max-w-2xl leading-relaxed text-foreground/60">{service.description}</p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <FadeIn>
              <div>
                <span className="text-sm font-medium uppercase tracking-[0.2em] text-accent">Benefits</span>
                <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">What you get</h2>
              </div>
            </FadeIn>
            <FadeIn delay={100}>
              <ul className="space-y-4">
                {service.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                    <span className="text-foreground/90">{b}</span>
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-accent">Use Cases</span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">Common applications</h2>
          </FadeIn>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {service.useCases.map((uc, i) => (
              <FadeIn key={uc.title} delay={i * 80}>
                <div className="card-glow rounded-2xl border border-border/50 bg-card p-6">
                  <h3 className="text-lg font-semibold text-foreground">{uc.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/60">{uc.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-accent">Technologies</span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">Tools we work with</h2>
          </FadeIn>
          <FadeIn delay={100}>
            <div className="mt-8 flex flex-wrap gap-3">
              {service.technologies.map((t) => (
                <span key={t} className="rounded-xl border border-border/50 bg-card px-4 py-2 text-sm font-medium text-foreground/80 transition-colors hover:border-accent/30 hover:text-accent">
                  {t}
                </span>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Process */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-accent">Our Process</span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">How we deliver</h2>
          </FadeIn>
          <div className="mt-12 space-y-6">
            {service.process.map((s, i) => (
              <FadeIn key={s.step} delay={i * 80}>
                <div className="card-glow flex items-start gap-6 rounded-2xl border border-border/50 bg-card p-6">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-sm font-bold text-accent">
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">{s.step}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-foreground/60">{s.description}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-6">
          <FadeIn>
            <div className="text-center">
              <span className="text-sm font-medium uppercase tracking-[0.2em] text-accent">FAQs</span>
              <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">Frequently asked questions</h2>
            </div>
          </FadeIn>
          <FadeIn delay={100}>
            <ServiceFAQ faqs={service.faqs} />
          </FadeIn>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent" />
        </div>
        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground md:text-4xl text-balance">
              Ready to explore {service.title.toLowerCase()}?
            </h2>
            <p className="mx-auto mt-4 max-w-xl leading-relaxed text-foreground/60">
              Let&apos;s discuss how AI can improve your operations. We&apos;ll start with a free assessment.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/contact" className="group inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90">
                Book a Call <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link href="/tools/ai-readiness-assessment" className="inline-flex items-center gap-2 rounded-xl border border-primary/50 px-7 py-3.5 text-sm font-semibold text-primary transition-all hover:bg-primary/10">
                Get a Free Assessment
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
