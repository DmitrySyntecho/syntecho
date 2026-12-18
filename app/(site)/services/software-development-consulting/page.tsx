import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowUpRight } from 'lucide-react'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { Section, FeatureGrid, Split, CheckList, Steps, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'
import { FaqList } from '@/components/redesign/kit/faq'
import { Reveal } from '@/components/redesign/motion'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/services/software-development-consulting',
  },
  title: 'Software Development Consulting Services | Syntecho',
  description: 'Syntecho provides software development consulting services for businesses that need technical direction, project planning, system evaluation, architecture guidance, and practical execution strategy.',
  keywords: 'software development consulting, software development consultant, software development consulting services, software development consultants, custom software consulting, software consulting services, software development consulting company, application development consulting, software strategy consulting',
  openGraph: {
    images: ogImage('Software Development Consulting | Syntecho', '/services/software-development-consulting'),
    title: 'Software Development Consulting | Syntecho',
    description: 'Strategic guidance for software, ERP, integrations, and automation decisions',
    type: 'website',
  },
}

const commonSituations = [
  {
    title: 'You Know You Need a Better System—But Not the Right Solution',
    description: 'Many businesses recognize they need custom software, integrations, or automation, but aren\'t sure what the best path is. We help you evaluate options and choose the approach that fits your situation.',
  },
  {
    title: 'You\'re About to Start a Project and Want to Reduce Risk',
    description: 'Before committing budget and timeline to a software project, you want an expert to review scope, architecture, vendor choice, or implementation strategy.',
  },
  {
    title: 'A Vendor Gave You a Proposal—But You Need an Expert Review',
    description: 'You\'ve received quotes or proposals from vendors or consultants. You want an objective review to ensure scope is right, pricing is fair, and approach is sound.',
  },
  {
    title: 'Your Software Project Is Too Vague or Too Complex',
    description: 'Your project definition is unclear or the scope keeps changing. You need help translating business needs into a clear, actionable development plan.',
  },
  {
    title: 'You\'re Deciding Between ERP, Integrations, and Custom Software',
    description: 'You\'re evaluating whether to implement an ERP like Odoo, build integrations between systems, or develop custom software. You need guidance on trade-offs.',
  },
  {
    title: 'Internal Teams Need Outside Technical and Operational Perspective',
    description: 'Your team knows your business well but needs outside expertise on system architecture, platform selection, or implementation strategy.',
  },
]

const consultingTypes = [
  {
    title: 'Software Project Planning & Scoping',
    description: 'Help businesses define clear project scope, requirements, timeline, and investment before development begins. We translate vague business needs into concrete technical specifications.',
  },
  {
    title: 'ERP Evaluation & Roadmap Planning',
    description: 'Businesses considering ERP systems (Odoo, NetSuite, SAP) get guidance on fit, implementation strategy, customization needs, and multi-phase rollout planning.',
  },
  {
    title: 'Odoo Consulting & Implementation Strategy',
    description: 'Strategic consulting on Odoo fit, configuration vs. customization, module selection, integration approach, and phased implementation planning.',
  },
  {
    title: 'Integration & Workflow Consulting',
    description: 'Help businesses plan how systems should connect: data flows, real-time syncing, workflow automation, and the best integration approach (APIs, middleware, custom).',
  },
  {
    title: 'Custom Portal & Dashboard Consulting',
    description: 'Planning customer-facing, vendor, or internal portals: user experience, data requirements, system integrations, and implementation approach.',
  },
  {
    title: 'AI Automation Strategy & Opportunity Assessment',
    description: 'Identify high-impact processes for AI automation, assess realistic benefits, evaluate implementation complexity, and plan automation roadmap.',
  },
  {
    title: 'Vendor & Development Partner Review',
    description: 'Get an expert review of vendor proposals, RFPs, or development partner recommendations. Assess scope, pricing, approach, and risk.',
  },
  {
    title: 'Technical Direction for Growing Businesses',
    description: 'Growing companies get guidance on system architecture, technology choices, and technical decisions that set the foundation for scalability.',
  },
]

const benefits = [
  'Clarity on project scope, timeline, and investment before committing resources',
  'Better business and technology alignment—decisions tied to operational goals',
  'Reduced project risk through expert planning and vendor/partner review',
  'Smarter build vs. buy decisions and system selection',
  'Implementation planning that works in your business context',
  'Confidence in technical and operational decisions',
]

const consultingApproach = [
  {
    step: 'Understand Your Business Goals',
    description: 'We start by understanding what you\'re trying to solve: operational challenges, growth constraints, system gaps, or strategic initiatives. We listen to both leadership and operations teams.',
  },
  {
    step: 'Map Current Workflows and Constraints',
    description: 'We diagram how your business currently works: systems, processes, manual work, data flows. This reveals where the real bottlenecks and opportunities are.',
  },
  {
    step: 'Identify the Real Decision Points',
    description: 'Rather than jumping to solutions, we help you articulate the core decisions: build vs. buy, ERP vs. integrations, platform choice, integration approach, scope priorities.',
  },
  {
    step: 'Translate Complexity into a Practical Plan',
    description: 'We synthesize insights into a clear roadmap: what to do first, why, realistic timeline, investment range, and implementation phases.',
  },
  {
    step: 'Build a Foundation for Implementation',
    description: 'Whether we implement or hand off to another partner, the consulting creates a clear blueprint that reduces execution risk and keeps teams aligned.',
  },
]

const whoItFor = [
  'Businesses replacing manual processes with custom software or integrations',
  'Growing companies with disconnected systems causing operational friction',
  'Operations-heavy businesses evaluating Odoo, ERP, or system consolidation',
  'Leadership teams reviewing software proposals from vendors or consultants',
  'Companies planning major portals, integrations, or internal tools',
  'Businesses trying to recover or clarify a software project that\'s off track',
]

const faqs = [
  {
    question: 'What is software development consulting?',
    answer: 'Software development consulting provides strategic guidance and expert evaluation before, during, or after software projects. It helps businesses make smarter decisions about scope, platform, architecture, vendor choice, and implementation approach—reducing risk and improving outcomes.',
  },
  {
    question: 'When should a company hire a software development consultant?',
    answer: 'Companies benefit from consulting when they\'re making a major system or software decision (ERP, custom software, integrations, automation), need an expert to review a vendor proposal, are planning a complex project and want to reduce risk, or have a project that\'s unclear or off track.',
  },
  {
    question: 'Can software development consulting help before development starts?',
    answer: 'Yes—that\'s often when consulting is most valuable. We help businesses clarify scope, evaluate platform options, assess vendors, and build a solid plan before committing to development. This front-end clarity saves time and money.',
  },
  {
    question: 'Do you help evaluate Odoo, custom software, and integrations?',
    answer: 'Yes. We help businesses think through the trade-offs: when to use Odoo vs. custom software, when integrations make sense vs. a new system, and how to structure phased implementations that balance cost and risk.',
  },
  {
    question: 'Can you review another vendor\'s software proposal?',
    answer: 'Yes. We provide objective reviews of vendor proposals, RFPs, development partner recommendations, or project quotes. We assess scope clarity, technical approach, pricing reasonableness, and implementation risk.',
  },
  {
    question: 'What happens after the consulting phase?',
    answer: 'That\'s up to you. Some clients use consulting to make internal decisions. Others hire us to implement. Some hand off to another partner with a clear blueprint. The consulting creates a strong foundation for whatever execution path you choose.',
  },
]

export default function SoftwareDevelopmentConsultingPage() {
  return (
    <main>
      <HeroWithAnimation
        title="Software Development Consulting Services for Better Technical Decisions"
        description="We help businesses plan, evaluate, and structure software initiatives with clearer scope, stronger system thinking, and practical execution guidance."
        bullets={[
          'Technology assessments and architectural recommendations',
          'Build-vs-buy analysis and vendor evaluation support',
          'Code quality audits and technical debt remediation',
          'Agile coaching and software delivery process improvement',
        ]}
        primaryCTA={{ text: 'Get a Free Consultation', href: '/contact' }}
        animationType="code"
      />

      <Split tone="white" title="Software Development Consulting That Helps You Make Smarter Decisions" scene="software-consulting">
        <p>
          Many businesses know they need better systems, automation, reporting, integrations, or custom software, but aren't always sure what the right next step is. They understand there's a problem, but the solution path is unclear.
        </p>
        <p>
          The biggest risk is often starting with the wrong scope, wrong platform, wrong vendor, or wrong assumptions. Once you're committed to a path—budget spent, team assigned, timelines set—it's expensive and demoralizing to pivot.
        </p>
        <p>
          That's where consulting changes the equation. Expert guidance upfront clarifies decisions, reduces risk, and puts you on the right path before major investment.
        </p>
      </Split>

      <Section tone="paper" title="What Our Software Development Consulting Services Can Help With">
        <CheckList items={['Project discovery and scope definition', 'Build vs. buy vs. customize decisions', 'ERP and systems strategy', 'Architecture and technical planning', 'Vendor and development partner evaluation', 'Recovery for stalled or unclear software projects']} />
      </Section>

      <Section tone="white" title="Common Situations Where Software Development Consulting Helps">
        <FeatureGrid items={commonSituations.map((situation) => ({ title: situation.title, description: situation.description }))} />
      </Section>

      <Section tone="paper" title="Benefits of Software Development Consulting">
        <CheckList items={benefits} />
      </Section>

      <Section tone="white" title="Types of Consulting Engagements We Support">
        <FeatureGrid cols={4} items={consultingTypes.map((type) => ({ title: type.title, description: type.description }))} />
      </Section>

      <Section id="approach" tone="dark" title="Our Approach to Software Development Consulting">
        <Steps items={consultingApproach.map((item) => ({ title: item.step, description: item.description }))} />
      </Section>

      <Section
        tone="white"
        title="Who This Service Is For"
        lead="This service is best for businesses that need experienced guidance before making a major software, systems, automation, or ERP decision. It's for leadership teams, operators, and technical decision-makers."
      >
        <CheckList items={whoItFor} />
      </Section>

      <section className="rd rd-paper py-24 md:py-28">
        <div className="rd-container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal from="left" className="flex flex-col gap-5 lg:sticky lg:top-32 lg:self-start">
            <span className="rd-kicker">
              <span className="rd-shard" aria-hidden="true" />
              FAQ
            </span>
            <h2 className="rd-h2">Frequently Asked Questions</h2>
          </Reveal>
          <FaqList schema={false} items={faqs.map((faq) => ({ q: faq.question, a: faq.answer }))} />
        </div>
      </section>

      <Section tone="white" title="Related Services">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[
            { title: 'Custom Software Development Services', href: '/services/custom-software-development-services' },
            { title: 'Odoo Integration Services', href: '/services/odoo-integration-services' },
            { title: 'API Integration Services', href: '/services/api-integration-services' },
            { title: 'AI Automation Services', href: '/services/ai-automation-services' },
            { title: 'Portal Development Services', href: '/services/portal-development-services' },
            { title: 'Custom Application Development', href: '/services/custom-application-development' },
          ].map((service) => (
            <Link key={service.href} href={service.href} className="rd-card rd-card-light group flex items-center justify-between gap-4 p-5">
              <span className="text-[16px] font-medium transition-colors duration-500 group-hover:text-[color:var(--rd-accent)]">{service.title}</span>
              <ArrowUpRight className="h-5 w-5 flex-none" style={{ color: 'var(--rd-text-3)' }} />
            </Link>
          ))}
        </div>
      </Section>

      <CtaBand
        title="Need Clearer Direction Before You Commit to a Software Project?"
        text="Schedule a strategy call to evaluate your systems, plan your software initiative, and define the right technical path before execution begins."
        action={<CtaLink href="/qualify?type=software-consulting">Book a Strategy Call</CtaLink>}
        secondary={{ label: 'Get Expert Project Guidance', href: 'mailto:hello@syntecho.io' }}
      />
    </main>
  )
}
