import {
  BarChart3,
  Bot,
  Briefcase,
  Building2,
  Cloud,
  Database,
  Workflow,
} from 'lucide-react'
import type { CustomCRMDevelopmentPageConfig } from '@/components/custom-crm-development/custom-crm-development-page'

const caseStudy = {
  title: 'See How Custom CRM Projects Work in Practice',
  description:
    'Explore Syntecho case studies to see how custom CRM development, integration, migration, and ongoing product support come together in real delivery work.',
  href: '/work',
  ctaLabel: 'View Case Studies',
} satisfies NonNullable<CustomCRMDevelopmentPageConfig['caseStudy']>

function buildPage(config: CustomCRMDevelopmentPageConfig): CustomCRMDevelopmentPageConfig {
  return config
}

export const customCrmDevelopmentPageConfig = buildPage({
  hero: {
    breadcrumbLabel: 'Custom CRM Development',
    badge: 'Custom CRM Software Development Services',
    heading: 'Custom CRM Software Development Services',
    description:
      'Most businesses should use an off-the-shelf CRM, and we will tell you if you are one of them. The exception is when your process genuinely does not fit the template, and the team ends up working around the system instead of in it. As a custom CRM development company, Syntecho builds for that case: your pipeline, your data model, your integrations, with the software adapting to the business rather than the reverse.',
    bullets: [
      'A CRM built around your sales and service process, not a template',
      'Integrations with email, telephony, ERP, and your website',
      'From design and data migration to launch and ongoing support',
    ],
    ctaLabel: 'Talk to Us About Your Custom CRM',
    ctaMicrocopy: 'Built around your process · Integrations · Migration & support',
    trustStats: [
      { value: '50+ · Custom CRM Projects Delivered', valueClassName: 'text-xl md:text-2xl' },
      { value: 'Built Around You · Pipeline, Data, Integrations', valueClassName: 'text-base md:text-lg' },
      { value: 'Full-Cycle · Design, Build, Migrate, Support', valueClassName: 'text-base md:text-lg' },
      { value: 'Ownership · Set in the Contract', valueClassName: 'text-base md:text-lg' },
    ],
  },
  trustLine:
    'Syntecho is a custom CRM software development company. We build around your process, connect the tools you already use, and stay involved after launch because a CRM has to keep fitting as the business changes.',
  painPoints: {
    title: 'Where Off-the-Shelf CRM Falls Short',
    description:
      'Off-the-shelf CRM works well until your process stops matching the template. Then the team bends the workflow to the tool, pays for features nobody opens, and quietly keeps the real numbers somewhere else. Here is where the gap shows.',
    items: [
      {
        title: 'Process mismatch.',
        description:
          'Your pipeline has stages the template does not, so people either mislabel deals to make them fit or stop updating the CRM at all.',
      },
      {
        title: 'Paying for what you do not use.',
        description:
          'Seat pricing covers a broad feature set aimed at a wide audience, and the one thing your team needs is usually not in it.',
      },
      {
        title: 'Customization hits a ceiling.',
        description:
          'Configuration goes a certain distance and then stops, and the integration that matters most turns out not to be supported.',
      },
      {
        title: 'The spreadsheet beside the CRM.',
        description:
          'Key data lives in a file somebody maintains by hand, which means the CRM is not the record and nobody has the full picture.',
      },
    ],
    footer: '',
  },
  services: {
    title: 'Our CRM & Business Software Services',
    description:
      'Beyond custom CRM development — the ERP, data, AI, integration, and product services that help teams connect customer workflows with operations.',
    items: [
      {
        title: 'ERP Software Development',
        description: 'Connect CRM with finance, inventory, orders, billing, and operational workflows.',
        href: '/erp-software-development',
        icon: Building2,
      },
      {
        title: 'Data Analytics',
        description: 'Turn sales, customer, pipeline, revenue, and support data into dashboards and reporting.',
        href: '/data-analytics',
        icon: BarChart3,
      },
      {
        title: 'AI Software Development',
        description: 'Automate lead scoring, customer support, sales workflows, forecasting, and follow-ups.',
        href: '/ai-software-development',
        icon: Bot,
      },
      {
        title: 'Odoo Integration',
        description: 'Connect CRM, accounting, inventory, sales, and operations on one business platform.',
        href: '/odoo-integration',
        icon: Database,
      },
      {
        title: 'SaaS & Product Engineering',
        description: 'Build scalable customer-facing or internal products around CRM workflows.',
        href: '/saas-development',
        icon: Workflow,
      },
      {
        title: 'IT Consulting',
        description: 'CRM architecture, implementation planning, integration strategy, and technology advisory.',
        href: '/it-consulting',
        icon: Briefcase,
      },
    ],
  },
  differentiators: {
    title: 'Why Work With Syntecho',
    items: [
      {
        title: 'Experienced Custom CRM Developers.',
        description:
          'Our custom CRM developers start from your process rather than a template, which is the only reason to build rather than buy in the first place.',
      },
      {
        title: 'You See It While It Is Built.',
        description:
          'The usual objection to a custom build is that you cannot judge the system until it exists. We ship working increments in sprints and demo them, so decisions can be corrected while changes are still practical.',
      },
      {
        title: 'Built to Be Maintained.',
        description:
          'A custom CRM is not finished at launch: libraries move, APIs change, and the business does too. Clean architecture, documentation, and a support arrangement are part of the work rather than an afterthought, because an unmaintained system is the most expensive version of this.',
      },
      {
        title: 'Ownership Terms Set in the Contract.',
        description:
          'Ownership, source-code access, licensing, and handover terms are defined in the contract, so the commercial agreement is the source of truth rather than a generic website promise.',
      },
    ],
  },
  process: {
    title: 'How We Work',
    steps: [
      {
        number: '01',
        title: 'Discovery & Requirements',
        description:
          'your sales and service process, the integrations you cannot do without, your data, and what the system has to achieve. This is also where we tell you if an existing product would serve you better. Deliverable: scope plus requirements.',
      },
      {
        number: '02',
        title: 'Design & Architecture',
        description:
          'data model, interface, and system architecture designed around your process. Deliverable: architecture plus designs.',
      },
      {
        number: '03',
        title: 'Build in Sprints',
        description:
          'the CRM built in increments with regular demos, so you are reacting to something working rather than to a document. Deliverable: working increments each sprint.',
      },
      {
        number: '04',
        title: 'Integrate & Migrate',
        description:
          'connect email, telephony, ERP, and your website, then migrate contacts, deals, and history from your old CRM or spreadsheets, reconciled before anyone relies on it. Deliverable: integrated CRM plus migrated data.',
      },
      {
        number: '05',
        title: 'Launch & Support',
        description:
          'phased launch, training, and continued development. Deliverable: live CRM plus roadmap.',
      },
    ],
  },
  techStack: {
    title: 'Tech Stack',
    tabs: [
      { label: 'Backend', items: ['Python', 'Node.js', 'or .NET', 'REST and GraphQL APIs', 'PostgreSQL'] },
      { label: 'Frontend', items: ['React and TypeScript', 'responsive interfaces', 'dashboards'] },
      { label: 'Integrations', items: ['Email', 'telephony and CTI', 'ERP', 'website', 'payments', 'webhooks and queues'] },
      { label: 'Data & Migration', items: ['ETL and data migration', 'field mapping', 'deduplication from a CRM or spreadsheets'] },
      { label: 'Reporting', items: ['Pipeline dashboards', 'sales and service analytics'] },
      { label: 'Cloud / Security', items: ['AWS', 'Azure', 'GCP', 'encryption', 'access controls', 'audit logging'] },
    ],
  },
  caseStudy,
  faq: {
    title: 'FAQ',
    items: [
      {
        question: 'What is custom CRM development, and how is it different from using an off-the-shelf CRM?',
        answer:
          'Custom CRM development means we build the software around your process: architecture, code, integrations, migration, and support. An off-the-shelf CRM is a finished product you configure to fit, and for most businesses that is the right answer. Custom becomes worth considering when the process is genuinely unusual, when the integrations you need are not supported, or when configuration has already hit a ceiling and the team is working around the system rather than in it.',
      },
      {
        question: 'Do you build from scratch or on a framework?',
        answer:
          'Whichever suits the problem. A build from scratch on Python, Node, or .NET with React and PostgreSQL, or an existing framework where that reduces unnecessary custom work. The architecture follows your process and budget rather than a preference of ours.',
      },
      {
        question: 'How long does it take and what does it cost?',
        answer:
          'Both depend on scope, integrations, and the state of your data, and both are estimated after discovery rather than advertised. We work iteratively, starting with a usable core and extending it, so you can review usable pieces before everything is finished. One thing worth planning for: a custom system needs ongoing maintenance and an owner on your side who can prioritize requests. Budgeting for the build and not for the year after it is the most common way these projects disappoint.',
      },
      {
        question: 'Can you integrate the CRM with our email, phone system, ERP, and website?',
        answer:
          'Yes, and integrations are usually the reason a custom build is on the table at all. Email, telephony, ERP, website, payments, and webhooks, connected through official APIs and scoped against what each system actually exposes.',
      },
      {
        question: 'Do you set up or resell off-the-shelf CRM products?',
        answer:
          'No. We build custom CRM software and we do not resell or implement finished CRM products. That also means we have no reason to talk you into a build: if discovery shows an existing product fits your process, we will say so, and you will have spent a conversation rather than a budget finding out.',
      },
      {
        question: 'Can you migrate from our current CRM or spreadsheets?',
        answer:
          'Yes. Contacts, deals, and history migrated with deduplication and field mapping, then reconciled against what you had before anyone relies on the new system. How much history to bring across is worth deciding early, since it usually drives the size of that work.',
      },
      {
        question: 'Do we own the CRM and the code?',
        answer:
          'Ownership and source-code access are set in the contract. In many custom builds, client ownership or broad source-code rights can be part of the agreement, but the specific ownership, licensing, and handover terms are contractual. Read the agreement rather than this page as the commitment.',
      },
      {
        question: 'How do we start?',
        answer:
          'Discovery on your process, then requirements and architecture, then sprints with demos. The first conversation is about whether building is the right call, not about what to build.',
      },
    ],
  },
  finalCta: {
    title: 'Build a CRM That Fits Your Business',
    description:
      'Tell us where your CRM gets in the way: a process it cannot represent, an integration it does not support, or the spreadsheet everyone actually uses. We will scope it, and tell you if buying would serve you better.',
    ctaLabel: 'Talk to Us About Your Custom CRM',
  },
})

export const customCrmDevelopmentFaqs = customCrmDevelopmentPageConfig.faq.items
