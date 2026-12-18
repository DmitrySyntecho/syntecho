import type { Metadata } from 'next'
import { HardHat, Clock, Users, FileText, AlertCircle, BarChart3, Zap, MapPin } from 'lucide-react'
import { PageHero } from '@/components/redesign/kit/page-hero'
import { Section, FeatureGrid, CheckList, Steps, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'
import { FaqList } from '@/components/redesign/kit/faq'
import { Reveal } from '@/components/redesign/motion'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/industries/construction-trades-software',
  },
  title: 'Software Development for Construction and Trades Businesses | Syntecho',
  description: 'Custom software for construction and trade businesses — field operations, project management, subcontractor portals, estimating systems, and job tracking platforms.',
  keywords: 'software development for construction, construction operations software, field operations software, subcontractor management software, construction project management software, job tracking software, trades business software, contractor software development',
  openGraph: {
    images: ogImage('Software Development for Construction and Trades Businesses | Syntecho', '/industries/construction-trades-software'),
    title: 'Software Development for Construction and Trades Businesses | Syntecho',
    description: 'Field operations software, project management tools, subcontractor portals, and estimating systems for construction and trade businesses.',
    type: 'website',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What software does Syntecho build for construction and trade businesses?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We build field operations platforms, project management systems, subcontractor and vendor portals, estimating and bid management tools, job costing dashboards, scheduling and dispatch systems, and document and drawing management solutions for construction companies, general contractors, specialty contractors, and trades businesses.',
      },
    },
    {
      '@type': 'Question',
      name: 'Why do construction businesses need custom software?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Construction businesses operate across field teams, subcontractors, owners, and office staff — often across multiple active projects simultaneously. Generic project management tools aren\'t built for the job costing, change order tracking, subcontractor coordination, and compliance documentation specific to construction. Custom software matches your trade specialization, contract types, and field workflows rather than forcing you to adapt.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can you build a subcontractor management portal?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We build subcontractor portals where subs can receive work packages, submit bids, access drawings and specifications, log progress, submit change order requests, upload compliance documentation, and process invoices — all in a structured workflow that reduces back-and-forth and keeps records clean for each project.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can you build a field operations app for our crews?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We build mobile-friendly field apps where crews can clock in and out, view daily assignments, submit daily reports, upload photos, log materials and equipment, and flag issues — all synced to your back-office systems in real time. Field tools are designed to be simple enough that crews actually use them, not tools that get abandoned after week one.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can construction software integrate with accounting systems like QuickBooks or Sage?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We build integrations with QuickBooks, Sage, Foundation, and other accounting platforms so job costs, payroll, and invoicing flow between your field systems and accounting without manual re-entry. Integration keeps job costing accurate and reduces the accounting team\'s administrative work.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the typical timeline for a construction software development project?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Construction software projects typically run 10–20 weeks depending on scope. A focused field operations or subcontractor portal may take 10–14 weeks. A comprehensive project management and job costing platform with accounting integration typically takes 16–20 weeks. We scope each project carefully before committing to a timeline.',
      },
    },
  ],
}

const problems = [
  {
    icon: MapPin,
    title: 'Field and Office Are Disconnected',
    description: 'Field crews report progress on paper or via text. Data reaches the office late, inconsistently, and without the structure needed for job costing and reporting.',
  },
  {
    icon: Users,
    title: 'Subcontractor Coordination Is Fragmented',
    description: 'Scope assignments, drawings, RFIs, and change orders go back and forth over email and phone. It\'s impossible to maintain a clean record across a large project.',
  },
  {
    icon: FileText,
    title: 'Job Costing Is Inaccurate or Delayed',
    description: 'Labor, material, and equipment costs trickle in slowly. By the time a job is costed, it\'s too late to adjust the approach on the current project.',
  },
  {
    icon: AlertCircle,
    title: 'Change Orders and Scope Are Hard to Track',
    description: 'Change requests happen informally, approvals are verbal, and the paper trail is thin. Disputes about what was approved and what was charged become common.',
  },
  {
    icon: Clock,
    title: 'Scheduling Is Manual and Reactive',
    description: 'Crew and equipment scheduling happens in spreadsheets or people\'s heads. Conflicts surface late and cause costly delays.',
  },
  {
    icon: BarChart3,
    title: 'Project Profitability Is Hard to See in Real Time',
    description: 'Understanding whether a project is tracking to margin requires manual data assembly. By the time problems are visible, it\'s often too late to course-correct.',
  },
]

const solutions = [
  {
    title: 'Field Operations and Mobile Crew Apps',
    description: 'Mobile-friendly tools for field crews — clock-in/out, daily reports, photo capture, material logging, equipment tracking, and issue flagging synced to back-office in real time.',
    icon: MapPin,
  },
  {
    title: 'Project Management Systems',
    description: 'Custom project management platforms tracking milestones, schedules, budgets, change orders, and team assignments across all active projects.',
    icon: HardHat,
  },
  {
    title: 'Subcontractor and Vendor Portals',
    description: 'Portals where subcontractors access work packages, submit bids, log progress, upload compliance documents, submit change order requests, and process invoices.',
    icon: Users,
  },
  {
    title: 'Estimating and Bid Management Tools',
    description: 'Custom estimating platforms that assemble bids from labor, material, and equipment databases and track bid status through award or loss.',
    icon: FileText,
  },
  {
    title: 'Job Costing and Profitability Dashboards',
    description: 'Real-time dashboards showing actual vs. budgeted costs by job, trade, and cost category — so project managers can see profitability while there\'s still time to act.',
    icon: BarChart3,
  },
  {
    title: 'Scheduling and Dispatch Systems',
    description: 'Visual scheduling tools for crews and equipment across multiple projects with conflict detection and automatic notification of changes.',
    icon: Clock,
  },
  {
    title: 'Change Order and RFI Tracking',
    description: 'Structured workflows for submitting, reviewing, approving, and documenting change orders and RFIs — with complete audit trails for each project.',
    icon: AlertCircle,
  },
  {
    title: 'Accounting System Integrations',
    description: 'Integrations with QuickBooks, Sage, Foundation, and other accounting platforms so job costs and invoicing flow automatically between field and finance.',
    icon: Zap,
  },
]

const relatedServices = [
  { title: 'Custom Software Development Services', href: '/services/custom-software-development-services' },
  { title: 'Portal Development Services', href: '/services/portal-development-services' },
  { title: 'Custom Application Development', href: '/services/custom-application-development' },
  { title: 'API Integration Services', href: '/services/api-integration-services' },
  { title: 'Business Systems Engineering' },
  { title: 'AI Automation Services', href: '/services/ai-automation-services' },
]

const faqs = [
  {
    question: 'What software does Syntecho build for construction and trade businesses?',
    answer: 'We build field operations platforms, project management systems, subcontractor and vendor portals, estimating and bid management tools, job costing dashboards, scheduling and dispatch systems, and document and drawing management solutions for construction companies, general contractors, specialty contractors, and trades businesses.',
  },
  {
    question: 'Why do construction businesses need custom software?',
    answer: 'Construction businesses operate across field teams, subcontractors, owners, and office staff — often across multiple active projects simultaneously. Generic project management tools aren\'t built for the job costing, change order tracking, subcontractor coordination, and compliance documentation specific to construction. Custom software matches your trade specialization, contract types, and field workflows rather than forcing you to adapt.',
  },
  {
    question: 'Can you build a subcontractor management portal?',
    answer: 'Yes. We build subcontractor portals where subs can receive work packages, submit bids, access drawings and specifications, log progress, submit change order requests, upload compliance documentation, and process invoices — all in a structured workflow that reduces back-and-forth and keeps records clean for each project.',
  },
  {
    question: 'Can you build a field operations app for our crews?',
    answer: 'Yes. We build mobile-friendly field apps where crews can clock in and out, view daily assignments, submit daily reports, upload photos, log materials and equipment, and flag issues — all synced to your back-office systems in real time. Field tools are designed to be simple enough that crews actually use them, not tools that get abandoned after week one.',
  },
  {
    question: 'Can construction software integrate with accounting systems like QuickBooks or Sage?',
    answer: 'Yes. We build integrations with QuickBooks, Sage, Foundation, and other accounting platforms so job costs, payroll, and invoicing flow between your field systems and accounting without manual re-entry. Integration keeps job costing accurate and reduces the accounting team\'s administrative work.',
  },
  {
    question: 'What is the typical timeline for a construction software development project?',
    answer: 'Construction software projects typically run 10–20 weeks depending on scope. A focused field operations or subcontractor portal may take 10–14 weeks. A comprehensive project management and job costing platform with accounting integration typically takes 16–20 weeks. We scope each project carefully before committing to a timeline.',
  },
]

export default function ConstructionTradesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <PageHero
        kicker="Construction and Trades"
        title="Software Development for Construction and Trades Businesses"
        description="We build custom field operations software, project management platforms, subcontractor portals, and job costing tools for general contractors, specialty contractors, and trades businesses."
        cta={{ label: 'Book a Strategy Call', href: '/qualify?type=home-qualification' }}
        secondary={{ label: 'Explore Our Services', href: '/services' }}
        bullets={[
          'Field operations and mobile apps',
          'Project and job management',
          'Subcontractor portals',
          'Job costing dashboards',
          'Scheduling and dispatch systems',
        ]}
      />

      <Section tone="white" kicker="The Challenge" title="Operational Challenges Construction and Trades Businesses Face" lead="Construction and trades businesses manage complex operations across field teams, subcontractors, suppliers, and owners — often simultaneously across multiple projects. Software development for construction and trades must bridge the field-to-office gap and give project managers the real-time visibility they need to keep projects profitable.">
        <FeatureGrid items={problems.map((p) => ({ title: p.title, description: p.description }))} />
      </Section>

      <Section tone="paper" kicker="What We Build" title="Construction Software Solutions We Develop" lead="We build the operational tools that connect field teams with office operations, give project managers real-time job visibility, and automate the workflows that currently depend on people manually moving information between systems.">
        <FeatureGrid cols={2} items={solutions.map((sv) => ({ title: sv.title, description: sv.description }))} />
      </Section>

      <Section tone="white" kicker="Who We Work With" title="Construction and Trade Businesses We Support">
        <FeatureGrid
          items={[
            { name: 'General Contractors', detail: 'Project management platforms, subcontractor portals, RFI and change order tracking, job costing dashboards' },
            { name: 'Specialty Contractors', detail: 'Trade-specific field tools, installation tracking, compliance documentation, material management' },
            { name: 'Residential Builders', detail: 'Buyer portals, selection management, construction progress tracking, punch list workflows' },
            { name: 'Mechanical, Electrical, and Plumbing Contractors', detail: 'Service dispatch, equipment tracking, permit management, field service apps' },
            { name: 'Commercial Construction Firms', detail: 'Multi-project dashboards, owner reporting portals, bid management, subcontractor coordination platforms' },
            { name: 'Property Maintenance and Service Companies', detail: 'Work order management, technician dispatch, customer portals, preventive maintenance scheduling' },
          ].map((item) => ({ title: item.name, description: item.detail }))}
        />
      </Section>

      <Section tone="dark" kicker="Our Process" title="How We Build Software for Construction and Trades">
        <Steps
          items={[
            { title: 'Walk the workflow end-to-end', description: 'We start by understanding how your projects run from bid to closeout — how field crews report, how subcontractors are managed, how costs are tracked, and how information moves from field to office. Software designed without this context misses the real problems.' },
            { title: 'Design for field usability first', description: 'Field tools only work if crews use them. We design field-facing software to be simple, fast on mobile, and forgiving of the conditions on a jobsite — not just feature-complete.' },
            { title: 'Connect field and office in real time', description: 'The highest-value change for most construction businesses is getting accurate field data into office systems faster. We architect systems around this connection rather than treating field and office as separate tools.' },
            { title: 'Integrate with accounting and payroll', description: 'Job costing only works when field data flows to accounting automatically. We build integrations with your accounting system so costs are current without manual entry.' },
            { title: 'Build around your trade and contract type', description: 'A residential homebuilder has different software needs than a commercial MEP contractor. We build around your specific trade, contract structure, and project types.' },
          ]}
        />
      </Section>

      <Section tone="white" kicker="Business Impact" title="What Better Operations Software Delivers for Construction">
        <CheckList
          items={[
            'Real-time job cost visibility so profitability issues surface while there\'s time to act',
            'Less office administrative work through automated field-to-back-office data flow',
            'Cleaner subcontractor records and fewer disputes over scope and change orders',
            'Better project manager visibility across multiple simultaneous projects',
            'Faster billing cycles through automated time and material capture',
            'Reduced rework from clearer communication of daily assignments and expectations',
          ]}
        />
      </Section>

      <Section
        tone="paper"
        title="Ready to Connect Your Field and Office Operations?"
        lead={<>Let's walk through how your projects currently run and identify where software would make the biggest difference.</>}
        aside={<CtaLink href="/qualify?type=home-qualification">Book a Strategy Call</CtaLink>}
      />

      <section className="rd rd-white py-24 md:py-28">
        <div className="rd-container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal from="left" className="flex flex-col gap-5 lg:sticky lg:top-32 lg:self-start">
            <span className="rd-kicker">
              <span className="rd-shard" aria-hidden="true" />
              Questions?
            </span>
            <h2 className="rd-h2">Frequently Asked Questions</h2>
          </Reveal>
          <FaqList schema={false} items={faqs.map((f) => ({ q: f.question, a: f.answer }))} />
        </div>
      </section>

      <Section tone="paper" kicker="Related Services" title="Services We Use to Build Construction Software">
        <FeatureGrid
          items={relatedServices.map((service) => ({ title: service.title, description: 'Learn more about this service', href: service.href }))}
        />
      </Section>

      <CtaBand
        title={<>Let's Build Operations Software That Works on the Jobsite and in the Office</>}
        text={<>Field-to-office disconnects, slow job costing, and manual subcontractor coordination slow construction businesses down. Let's define the right software for your operation.</>}
        action={<CtaLink href="/qualify?type=home-qualification">Book a Strategy Call</CtaLink>}
        secondary={{ label: 'View All Industries', href: '/industries' }}
      />
    </>
  )
}
