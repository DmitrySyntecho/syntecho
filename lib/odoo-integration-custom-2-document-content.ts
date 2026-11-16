import {
  BarChart3,
  Brain,
  Briefcase,
  Building2,
  Cloud,
  Database,
  ShieldCheck,
  Users,
} from 'lucide-react'
import type { OdooIntegrationPageConfig } from '@/components/odoo-integration/odoo-integration-page'

const caseStudy = {
  title: 'See How Odoo Integrations Work in Practice',
  description:
    'Explore Syntecho case studies to see how Odoo integrations, synchronization, migration, and operational handoffs come together in real delivery work.',
  href: '/work',
  ctaLabel: 'View Case Studies',
} satisfies NonNullable<OdooIntegrationPageConfig['caseStudy']>

function buildPage(config: OdooIntegrationPageConfig): OdooIntegrationPageConfig {
  return config
}

export const odooIntegrationSapPageConfig = buildPage({
  hero: {
    breadcrumbLabel: 'Odoo Integration',
    badge: 'Odoo SAP Integration Development in USA',
    heading: 'Odoo SAP Integration Development in USA',
    description:
      'A two-tier setup only works if the two tiers agree. When they are not connected, a subsidiary running on Odoo re-keys orders and postings into corporate SAP, material and partner records diverge quietly, and month-end becomes a reconciliation exercise. Syntecho provides Odoo integration services for SAP: a connector built around your landscape, using the interfaces your SAP version actually supports.',
    bullets: [
      'Sync of master data, sales and purchase orders, deliveries, and postings between Odoo and SAP',
      'Odoo integration with SAP through OData, BAPI, RFC, or IDoc, chosen per object rather than by preference',
      'From setup and data migration through to ongoing support and monitoring',
    ],
    ctaLabel: 'Talk to Us About Your Odoo SAP Integration',
    ctaMicrocopy: 'Custom SAP-Odoo connector · Two-tier ERP sync · Migration & support',
    trustStats: [
      { value: '50+ Odoo SAP Integrations Delivered', valueClassName: 'text-xl md:text-2xl' },
      { value: 'Synced · Master Data, Orders, Deliveries, Postings', valueClassName: 'text-base md:text-lg' },
      { value: 'SAP-Connected · Odoo Subsidiary Tied to Corporate SAP', valueClassName: 'text-base md:text-lg' },
      { value: 'Migration-Ready · Setup to Go-Live and Support', valueClassName: 'text-base md:text-lg' },
    ],
  },
  trustLine:
    "Syntecho is an Odoo development company that builds your SAP integration. We write to SAP through its own interfaces rather than into its tables, because that preserves SAP's business logic, validations, and upgrade path.",
  painPoints: {
    title: 'Where Odoo and SAP Drift Apart',
    description:
      'Each system does its job at its own tier. The problems live between them, and in a group structure they compound quietly until someone has to explain a variance. Here is where the gap shows.',
    items: [
      {
        title: 'Transactions do not flow upward.',
        description:
          'Orders and postings created in the subsidiary get re-entered into corporate by hand, so consolidated reporting is always a few days behind the operation it describes.',
      },
      {
        title: 'Master data diverges.',
        description:
          'Materials, customers, and vendors are maintained in both systems under different numbering, so the same item appears twice and nobody is certain which record is authoritative.',
      },
      {
        title: 'Integrations bypass the rules.',
        description:
          "A connector that writes straight into SAP tables skips the validations and authorizations the corporate system relies on, and the damage surfaces at the next upgrade rather than on the day it is done.",
      },
      {
        title: 'No agreed ownership.',
        description:
          'When neither tier formally owns an object, both maintain it, and reconciliation becomes a standing role rather than an occasional task.',
      },
    ],
    footer: '',
  },
  businessServices: {
    title: 'Our Odoo & SAP Integration Services',
    description:
      'Beyond Odoo SAP integration — the ERP, data, cloud, enterprise, and consulting services that help complex business systems stay connected.',
    items: [
      { title: 'Odoo Integration', description: 'Connect Odoo with CRM, inventory, accounting, sales, and operational workflows.', href: '/odoo-integration', icon: Database },
      { title: 'ERP Software Development', description: 'Custom ERP workflows and integrations for finance, inventory, procurement, orders, and operations.', href: '/erp-software-development', icon: Building2 },
      { title: 'Enterprise Software Development', description: 'Large-scale systems and integrations that connect ERP with core business operations.', href: '/enterprise-software-development', icon: Briefcase },
      { title: 'Data Analytics', description: 'Finance, inventory, procurement, sales, and operations reporting across connected systems.', href: '/data-analytics', icon: BarChart3 },
      { title: 'Cloud Migration', description: 'Scalable cloud infrastructure for ERP platforms, integrations, and business data.', href: '/cloud-migration', icon: Cloud },
      { title: 'IT Consulting', description: 'ERP architecture, integration planning, migration roadmap, and delivery advisory.', href: '/it-consulting', icon: ShieldCheck },
    ],
  },
  differentiators: {
    title: 'Why Build Your Connector With Syntecho',
    items: [
      { title: 'Odoo Practitioners.', description: 'As an Odoo ERP development company that builds SAP integrations, we start from your landscape: which release you run, whether it is cloud or on-premises, and what your team already has in place for connectivity.' },
      { title: 'Through Supported Interfaces.', description: 'We use the interfaces SAP publishes for the purpose. Writing into tables directly may look faster in a demo, but it bypasses the validations, business logic, and authorizations the corporate system depends on, which is why it is not upgrade-safe.' },
      { title: 'Sync Designed to Be Debuggable.', description: 'Stable references so records are matched rather than recreated, explicit rules for which tier wins a conflict, queued processing with retries, and logs that answer what happened to one specific document. We do not promise that nothing will ever go wrong. We build so that when it does, it is visible and fixable.' },
      { title: 'Built for Two-Tier.', description: 'Your corporate model, your subsidiary operations, and the reporting the group actually needs. The connector adapts to your setup rather than asking either tier to change how it works.' },
    ],
  },
  process: {
    title: 'How We Work',
    steps: [
      { title: 'Step 1: Discovery & Sync Scope', description: 'your Odoo setup, your SAP landscape and release, whether it runs in the cloud or on-premises, which objects matter, and what your team already has for connectivity and middleware. Deliverable: scope plus a field-mapping plan.' },
      { title: 'Step 2: Design & Mapping', description: 'the decisions that determine whether this works: which tier owns each object, how numbering reconciles between the two, which interface suits each data type since master data and transactional postings have different requirements, how the chart of accounts and tax codes correspond, and what happens to a document amended after it has already crossed. Deliverable: architecture plus mapping, agreed with your SAP team.' },
      { title: 'Step 3: Build the Connector', description: 'custom connector and modules built in sprints against a sandbox and a non-production SAP client. Deliverable: working sync increments each sprint.' },
      { title: 'Step 4: Sync & Migrate', description: 'connect the systems, migrate and reconcile master data, then run the chain end to end and test the awkward cases deliberately: amendments, cancellations, partial deliveries, currency and tax edge cases, and failure handling when one side is unavailable. Deliverable: tested sync plus validated migration.' },
      { title: 'Step 5: Go-Live & Support', description: 'phased go-live by entity, scheduled around period close, then monitoring and support, including a plan for what an SAP upgrade means for the interfaces. Deliverable: support plan plus roadmap.' },
    ],
  },
  techStack: {
    title: 'Tech Stack',
    tabs: [
      { label: 'Odoo Back Office', items: ['Odoo modules', 'Python', 'XML-RPC and JSON-RPC', 'Webhooks', 'PostgreSQL'] },
      { label: 'SAP Interfaces', items: ['OData', 'BAPI', 'RFC', 'IDoc', 'SAP Integration Suite and PI-PO', 'Cloud Connector for on-premises'] },
      { label: 'Sync & Connectors', items: ['Master data, order, delivery, and posting sync', 'Middleware and queues', 'Retries', 'Event-driven distribution'] },
      { label: 'Data & Migration', items: ['ETL and data migration', 'Field mapping', 'Reconciliation', 'Deduplication'] },
      { label: 'Reporting', items: ['Odoo dashboards', 'Cross-system operational and financial analytics'] },
      { label: 'Cloud / Security', items: ['AWS', 'Azure', 'GCP', 'Odoo.sh', 'Encryption', 'Audit logging', 'SOC 2-aware practices'] },
    ],
  },
  caseStudy,
  faq: {
    title: 'FAQ',
    items: [
      { question: 'What does Odoo SAP integration include, and how is it different from general Odoo work or an SAP implementation?', answer: 'This is the connector between the two systems: sync of master data, orders, deliveries, invoices, inventory movements, and postings, plus any Odoo modules needed to fit your operating model. Broader Odoo consulting and implementation is separate work and lives on our main Odoo page. We are not SAP implementers: we do not roll out or configure SAP, and we do not migrate you off it.' },
      { question: 'What gets synced between the two systems?', answer: 'Master data covering materials, products, customers, and vendors, then sales and purchase orders, deliveries, invoices, inventory movements, and general ledger postings. Each object can move one way or both, and the direction is a decision rather than a default, because an object with two owners is the most common cause of divergence.' },
      { question: 'Which interfaces do you use, and is direct database access an option?', answer: 'We use the interfaces SAP publishes: OData and REST services on newer releases, business function calls and document-based messaging where the landscape calls for them, and middleware where your organization already runs it. Reading through released views can be appropriate in specific cases. Writing directly into tables is not: it bypasses business logic, validation, and authorization checks, and it is not upgrade-safe. If a proposal you are comparing includes direct writes, ask what happens at the next release.' },
      { question: 'Is the sync real-time, and is it reliable?', answer: 'It can be event-driven or scheduled, and in practice different objects want different answers, since master data favors completeness while transactional documents are time-sensitive. On reliability, be skeptical of anyone promising perfection: throughput depends on interface limits on both sides, your volumes, and your landscape. We design for recoverability, meaning stable references, explicit conflict rules, queued processing with retries, and logs detailed enough to trace one document across both systems.' },
      { question: 'Which SAP releases do you work with, and can you handle several entities?', answer: 'S/4HANA, SAP ERP, and Business One, cloud or on-premises. Several subsidiaries or plants running on Odoo can connect to one corporate instance, each with its own mapping. Worth knowing early: authorizations, transport, and connectivity for on-premises systems sit with your SAP team or partner, and we work alongside them rather than around them.' },
      { question: 'Can you migrate our existing data and setup?', answer: 'Yes. Master data, open orders, and balances migrated and reconciled, with deduplication and mapping between the two numbering schemes. Reconciling those schemes is usually the largest single task, and it is worth scoping before anything else.' },
      { question: 'Will you replace Odoo or SAP?', answer: 'No. SAP stays your corporate system and Odoo stays where the subsidiary or plant operates. We build the connection between them. If what you need is broader Odoo work rather than an integration, our main Odoo page is the better starting point.' },
      { question: 'How do we start?', answer: 'Discovery, then a field-mapping and migration plan. You end up with a scope, the ownership and interface decisions written down, and a prioritized plan for which objects to connect first.' },
    ],
  },
  finalCta: {
    title: 'Connect Odoo and SAP',
    description: 'Tell us where it breaks: transactions not reaching corporate, master data maintained twice, or an existing interface nobody wants to touch before an upgrade. We will scope an integration around your landscape and work alongside your SAP team.',
  },
})

export const odooIntegrationSapFaqs = odooIntegrationSapPageConfig.faq.items

export const odooIntegrationGooglePageConfig = buildPage({
  hero: {
    breadcrumbLabel: 'Odoo Integration',
    badge: 'Odoo Google Workspace Integration in USA',
    heading: 'Odoo Google Workspace Integration in USA',
    description:
      'Odoo ships with a basic connection to Google, and for a single user with one calendar it is often enough. The work starts where that stops: consent screens and redirect URIs that have to be exactly right, contacts and files that native sync leaves alone, and an authorization flow that breaks quietly when something changes. Syntecho provides Odoo integration services for Google, set up properly and kept working.',
    bullets: [
      'Sync of calendar, contacts, mail, and files between Odoo and Google Workspace',
      'Odoo integration with Google including sign-in, mapped to how your team actually works',
      'From setup and configuration through to ongoing support and monitoring',
    ],
    ctaLabel: 'Talk to Us About Your Odoo Google Integration',
    ctaMicrocopy: 'Custom Odoo connector · Workspace sync · Setup & support',
    trustStats: [
      { value: '50+ · Odoo Google Integrations Delivered', valueClassName: 'text-xl md:text-2xl' },
      { value: 'Synced · Calendar, Contacts, Mail, Files', valueClassName: 'text-base md:text-lg' },
      { value: 'Google-Connected · Odoo Tied to Your Workspace', valueClassName: 'text-base md:text-lg' },
      { value: 'Setup-Ready · Configuration to Go-Live and Support', valueClassName: 'text-base md:text-lg' },
    ],
  },
  trustLine:
    'Syntecho is an Odoo development company that builds your Google integration. Most of the value is not the first connection; it is having someone responsible for keeping the connection working after the next platform change.',
  painPoints: {
    title: 'Where Odoo and Google Drift Apart',
    description:
      'Both systems work perfectly well on their own, which is why nobody prioritizes connecting them properly until the small annoyances add up. Here is where the gap shows.',
    items: [
      { title: 'Calendars are kept twice.', description: 'Meetings get entered in one place and copied to the other, so somebody double-books a person who looked free in whichever calendar was checked.' },
      { title: 'Contacts disagree.', description: 'The same person exists in both systems with different details, and because neither list is authoritative, people keep their own.' },
      { title: 'Correspondence stays in the inbox.', description: 'Client threads sit in mail with no link to the record they belong to, so context lives with whoever happened to be on the thread.' },
      { title: 'The connection breaks and nobody owns it.', description: 'A basic setup works until an authorization token expires, a scope changes, or an upgrade moves something, and then it fails silently and is noticed a week later.' },
    ],
    footer: '',
  },
  businessServices: {
    title: 'Our Odoo & Google Integration Services',
    description:
      'Beyond Odoo Google integration — the ERP, data, cloud, automation, and workflow services that help business tools stay connected.',
    items: [
      { title: 'Odoo Integration', description: 'Connect Odoo with CRM, inventory, accounting, sales, and operational workflows.', href: '/odoo-integration', icon: Database },
      { title: 'ERP Software Development', description: 'Custom ERP workflows and integrations for finance, inventory, orders, and operations.', href: '/erp-software-development', icon: Building2 },
      { title: 'Data Analytics', description: 'Sales, finance, inventory, customer, and operations reporting across connected systems.', href: '/data-analytics', icon: BarChart3 },
      { title: 'Cloud Migration', description: 'Scalable cloud infrastructure for ERP, integrations, business data, and connected workflows.', href: '/cloud-migration', icon: Cloud },
      { title: 'AI Software Development', description: 'Automation for reporting, document workflows, support, forecasting, and operations.', href: '/ai-software-development', icon: Brain },
      { title: 'IT Consulting', description: 'Integration planning, workflow architecture, and technology strategy for connected business systems.', href: '/it-consulting', icon: ShieldCheck },
    ],
  },
  differentiators: {
    title: 'Why Build Your Integration With Syntecho',
    items: [
      { title: 'Odoo Practitioners.', description: 'As an Odoo ERP development company that builds Google integrations, we start from your Odoo version and hosting and from whether you run a managed domain or individual accounts, because the setup differs.' },
      { title: 'Configuration Details Made Visible.', description: 'Consent screen status, verification, authorized domains, redirect paths, and scopes are where these projects lose time. These details get checked before rollout instead of being found by trial and error.' },
      { title: 'Sync Designed to Be Debuggable.', description: 'Stable references so records are matched rather than duplicated, explicit rules for which side wins a conflict, queued processing with retries, and logs that answer what happened to one specific event or contact. We do not promise nothing will ever go wrong. We build so that when it does, it is visible and fixable.' },
      { title: 'Owned After Launch.', description: 'Platform APIs change, tokens expire, and upgrades move things. A connection with an owner gets fixed; a script somebody wrote once gets discovered broken.' },
    ],
  },
  process: {
    title: 'How We Work',
    steps: [
      { title: 'Step 1: Discovery & Sync Scope', description: 'your Odoo version and hosting, whether you run a managed domain or individual accounts, which services matter, how many users and shared calendars are involved, and what genuinely needs to sync. Deliverable: scope plus a field-mapping plan.' },
      { title: 'Step 2: Design & Mapping', description: 'the decisions that determine whether this works: which system owns a contact, how existing duplicates are matched rather than multiplied, which calendars sync for which users, how attendees and invitations are handled so nobody is emailed twice, and which authorization model fits your setup. Deliverable: architecture plus mapping.' },
      { title: 'Step 3: Build & Configure', description: 'connector and modules built in sprints, with the authorization side configured and verified rather than left in a testing state that fails for real users. Deliverable: working increments each sprint.' },
      { title: 'Step 4: Sync & Reconcile', description: 'connect the systems, reconcile existing calendars and contacts, and test the awkward cases deliberately: recurring events, timezone changes, cancellations, shared calendars, and what happens when a token expires. Deliverable: tested sync plus validated setup.' },
      { title: 'Step 5: Go-Live & Support', description: 'phased rollout by team, monitoring, and support, including keeping the integration current when platform requirements change. Deliverable: support plan plus roadmap.' },
    ],
  },
  techStack: {
    title: 'Tech Stack',
    tabs: [
      { label: 'Odoo Back Office', items: ['Odoo modules', 'Python', 'XML-RPC and JSON-RPC', 'PostgreSQL'] },
      { label: 'Google Workspace', items: ['Workspace APIs for Calendar, Gmail, Drive, Sheets, People, and Maps', 'OAuth 2.0', 'Push notifications'] },
      { label: 'Sync & Connectors', items: ['Calendar, contact, mail, and file sync', 'Push notifications and queues', 'Retries'] },
      { label: 'Data & Migration', items: ['ETL and data migration', 'Field mapping', 'Reconciliation', 'Deduplication'] },
      { label: 'Reporting', items: ['Odoo dashboards', 'Scheduled spreadsheet exports', 'Analytics'] },
      { label: 'Cloud / Security', items: ['AWS', 'Azure', 'GCP', 'Odoo.sh', 'Encryption', 'Audit logging', 'SOC 2-aware practices'] },
    ],
  },
  caseStudy,
  faq: {
    title: 'FAQ',
    items: [
      { question: 'What does Odoo Google integration include, and how is it different from general Odoo work or managing our Workspace?', answer: 'This is the connection between the two: calendar, contacts, mail, and files synced with Odoo, sign-in, and any modules needed to fit your process. Broader Odoo consulting and implementation is separate work and lives on our main Odoo page. We are also not a Workspace reseller or administrator: we do not sell licenses and we do not run your domain. Worth saying plainly, since the documentation ranks above every service page on this topic: Odoo does include a native connection, and if one person needs one calendar synced, use it. We get called when it needs to cover a team, reach contacts and files, or stop breaking.' },
      { question: 'What gets synced between the two?', answer: 'Calendar events, contacts, mail, files, and scheduled spreadsheet exports, with sign-in available on top. Sync can be push-driven or scheduled, and each object can move one way or both, mapped to your calendars, your contact fields, and the Odoo records they belong to.' },
      { question: 'Is the sync real-time, and is it reliable?', answer: 'It can be push-driven or scheduled. On reliability, be skeptical of anyone promising perfection: throughput depends on API quotas on both sides, your number of users, and your configuration. What we design for is recoverability, meaning stable references so a retry matches rather than duplicates, explicit conflict rules, queued processing, and logs detailed enough to trace one event or contact.' },
      { question: 'Do you resell or administer our Workspace?', answer: 'No. We build the integration. Licenses, domain settings, and user administration stay with your IT team or your Workspace administrator, and we work alongside them on the authorization setup rather than taking it over.' },
      { question: 'Which services do you work with, and does this need a managed domain?', answer: 'Calendar, contacts, mail, files, spreadsheets, maps, and sign-in, through the official APIs. Both managed domains and individual accounts are supported, though they are configured differently: individual accounts have to be listed explicitly while the authorization app is unverified, which is a common reason a setup works for the person who built it and fails for everyone else.' },
      { question: 'Can you fix a setup that already exists?', answer: 'Often that is what we are called for. Typical causes are an authorization app left in the wrong publishing state, missing redirect paths or domains, scopes that were never granted, or expired tokens with nothing monitoring them. We audit the configuration, fix it, and put monitoring around it so the next failure is noticed by us rather than by a customer.' },
      { question: 'Will you replace Odoo or Google Workspace?', answer: 'No. Odoo stays your operational system and Workspace stays your mail, calendar, and files. We build the connection between them. If what you need is broader Odoo work rather than an integration, our main Odoo page is the better starting point.' },
      { question: 'How do we start?', answer: 'Discovery, then a mapping and configuration plan. You end up with a scope, the ownership decisions written down, and a prioritized plan for what to connect first.' },
    ],
  },
  finalCta: {
    title: 'Connect Odoo and Google',
    description: 'Tell us where it breaks: calendars kept twice, contacts nobody trusts, correspondence stuck in the inbox, or a connection that stopped working and nobody noticed. We will scope it around how your team works.',
  },
})

export const odooIntegrationGoogleFaqs = odooIntegrationGooglePageConfig.faq.items

export const odooIntegrationSlackPageConfig = buildPage({
  hero: {
    breadcrumbLabel: 'Odoo Integration',
    badge: 'Odoo Slack Integration Development in USA',
    heading: 'Odoo Slack Integration Development in USA',
    description:
      'Getting Odoo to post into a channel is the easy part, and several modules do it. The harder questions are which events are worth interrupting people for, who is allowed to approve something from chat, and whether the endpoint accepting those commands actually checks who sent them. Syntecho provides Odoo integration services for Slack, built around how your team works and what they are permitted to do.',
    bullets: [
      'Odoo events including orders, leads, tickets, and approvals posted to the right channels',
      'Odoo integration with Slack including slash commands and a bot to query and update records',
      'From setup and rollout through to ongoing support and monitoring',
    ],
    ctaLabel: 'Talk to Us About Your Odoo Slack Integration',
    ctaMicrocopy: 'Custom Odoo connector · Notifications & actions · Setup & support',
    trustStats: [
      { value: '50+ · Odoo Slack Integrations Delivered', valueClassName: 'text-xl md:text-2xl' },
      { value: 'Connected · Notifications, Alerts, Approvals, Commands', valueClassName: 'text-base md:text-lg' },
      { value: 'Slack-Connected · Odoo Events in Your Channels', valueClassName: 'text-base md:text-lg' },
      { value: 'Setup-Ready · Configuration to Go-Live and Support', valueClassName: 'text-base md:text-lg' },
    ],
  },
  trustLine:
    'Syntecho is an Odoo development company that builds your Slack integration. We start with two questions most connectors skip: which events are worth an interruption, and whose permissions apply when somebody acts from chat.',
  painPoints: {
    title: 'Where Odoo and Slack Drift Apart',
    description:
      'Both tools work perfectly well on their own. The gap is that one holds the work and the other holds the attention. Here is where that costs you.',
    items: [
      { title: 'Events are missed.', description: 'Orders, leads, and tickets arrive in Odoo and nobody is looking, so the first person to notice is often the customer asking why nothing happened.' },
      { title: 'People switch apps to check status.', description: 'A simple status question becomes another tab, another search, and another interruption, repeated throughout the day.' },
      { title: 'Approvals stall.', description: 'The request sits in Odoo and the approver lives in chat, so a decision that takes one click waits until someone remembers to go and make it.' },
      { title: 'Nothing pings when it should.', description: 'Without alerts on the conditions that actually matter, problems are found on the report rather than on the day.' },
    ],
    footer: '',
  },
  businessServices: {
    title: 'Our Odoo & Slack Integration Services',
    description:
      'Beyond Odoo Slack integration — the ERP, CRM, data, automation, and workflow services that help teams keep business operations visible and connected.',
    items: [
      { title: 'Odoo Integration', description: 'Connect Odoo with CRM, inventory, accounting, sales, and operational workflows.', href: '/odoo-integration', icon: Database },
      { title: 'ERP Software Development', description: 'Custom ERP workflows and integrations for finance, inventory, orders, approvals, and operations.', href: '/erp-software-development', icon: Building2 },
      { title: 'Custom CRM Development', description: 'Lead, contact, pipeline, customer, and sales workflow management built around your process.', href: '/custom-crm-development', icon: Users },
      { title: 'Data Analytics', description: 'Sales, finance, inventory, customer, and operations reporting across connected systems.', href: '/data-analytics', icon: BarChart3 },
      { title: 'AI Software Development', description: 'Automation for alerts, approvals, reporting, customer support, and operational workflows.', href: '/ai-software-development', icon: Brain },
      { title: 'IT Consulting', description: 'Integration planning, workflow architecture, and technology strategy for connected business systems.', href: '/it-consulting', icon: ShieldCheck },
    ],
  },
  differentiators: {
    title: 'Why Build Your Integration With Syntecho',
    items: [
      { title: 'Odoo Practitioners.', description: 'As an Odoo ERP development company that builds Slack integrations, we start from your Odoo version and hosting and from your existing channel structure rather than from a default configuration.' },
      { title: 'Permissions That Survive the Move.', description: 'Each person is linked to their own Odoo account, so what they can see and do from chat matches what they can see and do in Odoo. A single shared bot identity is simpler to build and quietly hands everyone the same access.' },
      { title: 'Verified Endpoints.', description: 'Commands and buttons reach an endpoint on your Odoo instance, and that endpoint verifies every request signature before acting. Without it, anyone who finds the address can write to your ERP, which is worth asking any vendor about.' },
      { title: 'Tuned for Signal.', description: 'We choose which events justify an interruption and route them to the people they concern. An integration that posts everything gets muted, and a muted channel is worse than no integration because everyone assumes it is being watched.' },
    ],
  },
  process: {
    title: 'How We Work',
    steps: [
      { title: 'Step 1: Discovery & Scope', description: 'your Odoo version and hosting, your workspace and channel structure, which events people actually need, and who should be able to act on them. Deliverable: scope plus an event-mapping plan.' },
      { title: 'Step 2: Design & Mapping', description: 'the decisions that determine whether this gets used: which events warrant a message and which are noise, which channels or direct messages receive what, how users are linked between the two systems, whose permissions apply to a command, and what an approval writes back to the record. Deliverable: architecture plus mapping.' },
      { title: 'Step 3: Build the Connector', description: 'custom connector and modules built in sprints, with request verification, rate limiting, and audit logging in from the start rather than added later. Deliverable: working increments each sprint.' },
      { title: 'Step 4: Test & Roll Out', description: 'everything is tested in a separate workspace first, so your team is not the test audience. Commands, approvals, formatting, and failure behavior get exercised before anyone sees a message. Then users are linked and the first channels go live. Deliverable: tested integration plus validated setup.' },
      { title: 'Step 5: Go-Live & Support', description: 'phased rollout by team, monitoring, and support, including tuning what posts once real usage shows which messages people act on and which they ignore. Deliverable: support plan plus roadmap.' },
    ],
  },
  techStack: {
    title: 'Tech Stack',
    tabs: [
      { label: 'Odoo Back Office', items: ['Odoo modules', 'Python', 'XML-RPC and JSON-RPC', 'Controllers', 'PostgreSQL'] },
      { label: 'Slack Platform', items: ['Web API', 'Events API', 'Bolt', 'Incoming webhooks', 'Slash commands', 'Block Kit', 'OAuth 2.0', 'Signing secrets'] },
      { label: 'Events & Actions', items: ['Event delivery', 'Channel routing', 'Command handling', 'Queues and retries', 'Rate limiting'] },
      { label: 'Users & Permissions', items: ['User linking between systems', 'Per-user authorization', 'Access-rights enforcement', 'Audit logging'] },
      { label: 'Reporting', items: ['Odoo dashboards', 'Notification delivery logs', 'Analytics'] },
      { label: 'Cloud / Security', items: ['AWS', 'Azure', 'GCP', 'Odoo.sh', 'Encryption', 'Audit logging', 'SOC 2-aware practices'] },
    ],
  },
  caseStudy,
  faq: {
    title: 'FAQ',
    items: [
      { question: 'What does Odoo Slack integration include, and how is it different from general Odoo work or administering our workspace?', answer: 'This is the connection between the two: Odoo events posted into chat, alerts and approvals handled there, and commands or a bot that read and update Odoo, plus any modules needed to fit your process. Broader Odoo consulting and implementation is separate work and lives on our main Odoo page. We are not workspace administrators and we do not build chat apps unrelated to Odoo.' },
      { question: 'What flows between the two?', answer: 'Outbound: orders, leads, tickets, approvals, and conditional alerts, posted to channels or direct messages and formatted so the message usually answers the question. Inbound: slash commands and interactive buttons that look up records, add notes, move stages, and approve or reject, with the result written back to the record.' },
      { question: 'Is delivery real-time, and is it reliable?', answer: 'Delivery can be event-driven rather than scheduled, but be skeptical of anyone promising perfection: throughput depends on API rate limits on both sides, your volume, and your configuration. We design for recoverability, meaning queued delivery with retries, logging of what was sent and what failed, and alerting when delivery stops rather than silence.' },
      { question: 'Whose permissions apply when someone acts from chat?', answer: 'Theirs, if it is built properly. Each person is linked to their own Odoo account, so a command respects their access rights and the audit trail names them. Connectors that run everything through one bot identity are simpler and give every user that bot’s permissions, which matters the moment a channel includes someone who should not see a record.' },
      { question: 'Is the connection secure?', answer: 'Commands and buttons arrive at an endpoint on your Odoo instance, and that endpoint verifies the signature on every request before acting on it, alongside rate limiting and audit logging. This is the part worth checking with any vendor: an endpoint that skips verification is an unauthenticated way into your ERP.' },
      { question: 'Do you administer our workspace or build unrelated apps?', answer: 'No. We build the integration between Odoo and your workspace. Licenses, channel governance, and user administration stay with your workspace admin, and we work alongside them on app registration and permissions.' },
      { question: 'Will you replace Odoo or Slack?', answer: 'No. Odoo stays your operational system and your chat tool stays where the team talks. We build the connection between them. If what you need is broader Odoo work rather than an integration, our main Odoo page is the better starting point.' },
      { question: 'How do we start?', answer: 'Discovery, then an event-mapping plan. You end up with a scope, the permission and routing decisions written down, and a prioritized plan for what to connect first, usually one team and a small set of events rather than everything at once.' },
    ],
  },
  finalCta: {
    title: 'Connect Odoo and Slack',
    description: 'Tell us where it breaks: events nobody sees, status checks that mean opening another tab, approvals waiting in Odoo, or a channel so noisy everyone muted it. We will scope it around how your team actually works.',
  },
})

export const odooIntegrationSlackFaqs = odooIntegrationSlackPageConfig.faq.items

export const odooIntegrationFreshdeskPageConfig = buildPage({
  hero: {
    breadcrumbLabel: 'Odoo Integration',
    badge: 'Odoo Freshdesk Integration Development in USA',
    heading: 'Odoo Freshdesk Integration Development in USA',
    description:
      'Connecting the two is easy to start and easy to get wrong, because Odoo has a helpdesk of its own and it is tempting to copy tickets into it. Then there are two places a ticket exists and two statuses that can change. Syntecho provides Odoo integration services for Freshdesk, starting with which system owns the ticket and building the connection from there.',
    bullets: [
      'Sync of tickets, contacts, and customers between Odoo and Freshdesk',
      'Odoo integration with Freshdesk that puts order and invoice context in front of every agent',
      'From setup and rollout through to ongoing support and monitoring',
    ],
    ctaLabel: 'Talk to Us About Your Odoo Freshdesk Integration',
    ctaMicrocopy: 'Custom Odoo connector · Ticket sync · Migration & support',
    trustStats: [
      { value: '50+ Odoo Freshdesk Integrations Delivered', valueClassName: 'text-xl md:text-2xl' },
      { value: 'Synced · Tickets, Contacts, Customers, Orders', valueClassName: 'text-base md:text-lg' },
      { value: 'Freshdesk-Connected · Support Tied to Your Odoo Operations', valueClassName: 'text-base md:text-lg' },
      { value: 'Setup-Ready · Configuration to Go-Live and Support', valueClassName: 'text-base md:text-lg' },
    ],
  },
  trustLine:
    'Syntecho is an Odoo development company that builds your Freshdesk integration. We define the matching rule for contacts with you before anything runs, because that single decision is what separates a clean customer list from a duplicated one.',
  painPoints: {
    title: 'Where Odoo and Freshdesk Drift Apart',
    description:
      'Support has the conversation and operations has the facts, and when the two systems are not connected the customer is the one who notices. Here is where the gap shows.',
    items: [
      { title: 'Agents answer blind.', description: 'Somebody asks where their order is and the agent has to open another system, ask a colleague, or promise to come back, which turns a simple reply into a follow-up.' },
      { title: 'Contacts multiply.', description: 'The same customer exists twice because a match was made on the wrong field or not at all, so history is split across records and neither is complete.' },
      { title: 'Two systems, two statuses.', description: 'When tickets are copied rather than linked, both copies can be updated and nobody is sure which one the customer is looking at.' },
      { title: 'Manual copying in both directions.', description: 'Order details are pasted into tickets and ticket outcomes are typed back into Odoo, which breaks down when volume rises or the person doing it is away.' },
    ],
    footer: '',
  },
  businessServices: {
    title: 'Our Odoo & Freshdesk Integration Services',
    description:
      'Beyond Odoo Freshdesk integration — the CRM, ERP, data, automation, and support services that help customer operations stay connected.',
    items: [
      { title: 'Odoo Integration', description: 'Connect Odoo with CRM, inventory, accounting, sales, support, and operational workflows.', href: '/odoo-integration', icon: Database },
      { title: 'Custom CRM Development', description: 'Customer, ticket, account, pipeline, and support workflow management built around your process.', href: '/custom-crm-development', icon: Users },
      { title: 'ERP Software Development', description: 'Custom ERP workflows and integrations for sales, service, finance, inventory, and operations.', href: '/erp-software-development', icon: Building2 },
      { title: 'Data Analytics', description: 'Customer support, ticket, sales, finance, and operations reporting across connected systems.', href: '/data-analytics', icon: BarChart3 },
      { title: 'AI Software Development', description: 'Automation for ticket routing, support replies, escalation, reporting, and customer workflows.', href: '/ai-software-development', icon: Brain },
      { title: 'IT Consulting', description: 'Integration planning, workflow architecture, and technology strategy for connected customer operations.', href: '/it-consulting', icon: ShieldCheck },
    ],
  },
  differentiators: {
    title: 'Why Build Your Connector With Syntecho',
    items: [
      { title: 'Odoo Practitioners.', description: 'As an Odoo ERP development company that builds Freshdesk integrations, we start from your Odoo version and hosting, your ticket fields, and your groups rather than from a default configuration.' },
      { title: 'One Owner Per Record.', description: 'Tickets stay where support works and Odoo gets a link and the context, unless you have a reason to want it the other way. What we avoid is the accidental version, where a ticket exists twice and both copies can be edited.' },
      { title: 'Sync Designed to Be Debuggable.', description: 'Stable references so records are matched rather than recreated, explicit rules for which side wins a conflict, queued processing with retries, and a log that says what happened to one specific ticket and why. We do not promise nothing will ever go wrong. We build so that when it does, it is visible and fixable.' },
      { title: 'Built for Your Support Flow.', description: 'Your ticket fields, groups, priorities, and the way your team actually escalates. The connector adapts to the desk rather than asking agents to change how they work.' },
    ],
  },
  process: {
    title: 'How We Work',
    steps: [
      { title: 'Step 1: Discovery & Sync Scope', description: 'your Odoo version and hosting, your helpdesk account, ticket fields and groups, whether Odoo helpdesk is in use, and what genuinely needs to sync. Deliverable: scope plus a field-mapping plan.' },
      { title: 'Step 2: Design & Mapping', description: 'the decisions that determine whether this works: which system owns the ticket and which owns the customer, the matching rule for contacts and what happens on no match, how statuses and priorities correspond in both directions, and which objects sync at all rather than everything by default. Deliverable: architecture plus mapping.' },
      { title: 'Step 3: Build the Connector', description: 'custom connector and modules built in sprints, with logging and error reporting in from the start rather than added after the first incident. Deliverable: working sync increments each sprint.' },
      { title: 'Step 4: Sync & Migrate', description: 'connect the two systems, import historical records within an agreed date range rather than everything, reconcile contacts, and test the awkward cases: merged tickets, reopened tickets, contacts writing from a second address, and one side being unavailable. Deliverable: tested sync plus validated setup.' },
      { title: 'Step 5: Go-Live & Support', description: 'phased go-live by team or by product, monitoring, and support, including alerting when sync stops rather than waiting for an agent to notice. Deliverable: support plan plus roadmap.' },
    ],
  },
  techStack: {
    title: 'Tech Stack',
    tabs: [
      { label: 'Odoo Back Office', items: ['Odoo modules', 'Python', 'XML-RPC and JSON-RPC', 'Controllers', 'PostgreSQL'] },
      { label: 'Freshdesk Platform', items: ['Freshdesk API', 'Webhooks', 'Custom apps', 'Authentication'] },
      { label: 'Sync & Connectors', items: ['Ticket, contact, customer, and status sync', 'Webhooks and queues', 'Retries', 'Integration logging'] },
      { label: 'Data & Migration', items: ['ETL and data migration', 'Field mapping', 'Reconciliation', 'Deduplication'] },
      { label: 'Reporting', items: ['Odoo dashboards', 'Support and operations analytics', 'Sync health reporting'] },
      { label: 'Cloud / Security', items: ['AWS', 'Azure', 'GCP', 'Odoo.sh', 'Encryption', 'Audit logging', 'SOC 2-aware practices'] },
    ],
  },
  caseStudy,
  faq: {
    title: 'FAQ',
    items: [
      { question: 'What does Odoo Freshdesk integration include, and how is it different from general Odoo work or running our support?', answer: 'This is the connection between the two: tickets, contacts, and customers synced, and Odoo order and invoice context surfaced in the ticket, plus any modules needed to fit your process. Broader Odoo consulting and implementation is separate work and lives on our main Odoo page. We are not a support provider: we do not answer your tickets and we do not replace your helpdesk.' },
      { question: 'What gets synced between the two?', answer: 'Tickets, statuses, and replies, contacts and customers, and Odoo order, invoice, and delivery context. Sync can run on events or on a schedule, and each object can move one way or both. Selecting which objects sync at all is part of the design rather than a switch that turns everything on.' },
      { question: 'Is the sync real-time, and is it reliable?', answer: 'It can be event-driven or scheduled. On reliability, be skeptical of anyone promising perfection: throughput depends on API rate limits on both sides, your volume, and your configuration. We design for recoverability, meaning stable references so a retry matches rather than duplicates, explicit conflict rules, queued processing, and a log that records what synced, what failed, and why.' },
      { question: 'Odoo has its own helpdesk. Should tickets be copied into it?', answer: 'Usually not, and this is the decision worth making first. If tickets are duplicated into Odoo, both copies can be edited and nobody is certain which status the customer sees. The pattern that holds up for most teams is that support keeps working in one desk and Odoo receives a link plus the context it needs for reporting and billing. If you have a reason to want it the other way, that works too, as long as it is a decision rather than a by-product of installing a module.' },
      { question: 'How do you avoid duplicate contacts?', answer: 'By agreeing the matching rule before anything runs, and by storing a stable reference on both sides once a match is made. We also decide with you what should happen when there is no match: create a customer record immediately, hold it for review, or link it to a company instead. Automation platforms leave this to filters you configure yourself, which is why duplicates are the most common complaint about quick integrations.' },
      { question: 'Can you migrate our existing data and setup?', answer: 'Yes. We can import and reconcile contacts, customers, and historical tickets, with deduplication and field mapping. How far back tickets need to come is worth deciding early, since limiting the import to a date range usually keeps the first import manageable.' },
      { question: 'Will you replace Odoo or Freshdesk?', answer: 'No. Odoo stays your operational system and your helpdesk stays where support works. We build the connection between them. If what you need is broader Odoo work rather than an integration, our main Odoo page is the better starting point.' },
      { question: 'How do we start?', answer: 'Discovery, then a field-mapping plan. You end up with a scope, the ownership and matching decisions written down, and a prioritized plan for what to connect first.' },
    ],
  },
  finalCta: {
    title: 'Connect Odoo and Freshdesk',
    description: 'Tell us where it breaks: agents without order context, a customer list full of duplicates, or ticket outcomes typed back into Odoo by hand. We will scope it around how your team supports customers.',
  },
})

export const odooIntegrationFreshdeskFaqs = odooIntegrationFreshdeskPageConfig.faq.items

export const odooIntegration3cxPageConfig = buildPage({
  hero: {
    breadcrumbLabel: 'Odoo Integration',
    badge: 'Odoo 3CX Integration in USA',
    heading: 'Odoo 3CX Integration in USA',
    description:
      'Popping a record on an incoming call is the easy part. The part that decides whether the integration stays useful after launch is what happens when the number does not match anything: create a contact for every wrong number and cold caller, or hold it. Syntecho provides Odoo integration services for 3CX, built around that decision and around how your numbers are actually stored.',
    bullets: [
      'Click-to-call from Odoo and inbound screen-pop of the matching record',
      'Odoo integration with 3CX that logs calls to activities and keeps contacts aligned',
      'From setup and rollout through to ongoing support and monitoring',
    ],
    ctaLabel: 'Talk to Us About Your Odoo 3CX Integration',
    ctaMicrocopy: 'Custom Odoo connector · Click-to-call & screen-pop · Setup & support',
    trustStats: [
      { value: '50+ Odoo 3CX Integrations Delivered', valueClassName: 'text-xl md:text-2xl' },
      { value: 'Connected · Click-to-Call, Screen-Pop, Logging, Contacts', valueClassName: 'text-base md:text-lg' },
      { value: '3CX-Connected · Calls Tied to Your Odoo Records', valueClassName: 'text-base md:text-lg' },
      { value: 'Setup-Ready · Configuration to Go-Live and Support', valueClassName: 'text-base md:text-lg' },
    ],
  },
  trustLine:
    'Syntecho is an Odoo development company that builds your 3CX integration. We normalize your numbers before anything goes live, because a screen-pop is only as good as the match behind it.',
  painPoints: {
    title: 'Where Odoo and 3CX Drift Apart',
    description:
      'The phone rings and the person answering has a number and nothing else. Everything else follows from that. Here is where the gap shows.',
    items: [
      { title: 'No context on the ring.', description: 'The agent answers cold, then asks for a name and an order number the system already has.' },
      { title: 'Numbers get dialed by hand.', description: 'Copying a number out of a record is slow, and mistyping it means the call goes somewhere else entirely.' },
      { title: 'Calls never reach the record.', description: 'History lives in the phone system, so the next person to speak to that customer starts from nothing again.' },
      { title: 'The same number in several formats.', description: 'Stored with a country code here, without it there, with spaces somewhere else, so matching fails and the pop shows nothing even though the contact exists.' },
    ],
    footer: '',
  },
  businessServices: {
    title: 'Our Odoo & 3CX Integration Services',
    description:
      'Beyond Odoo 3CX integration — the CRM, ERP, data, automation, and support services that help sales and customer communication stay connected.',
    items: [
      { title: 'Odoo Integration', description: 'Connect Odoo with CRM, inventory, accounting, sales, support, and operational workflows.', href: '/odoo-integration', icon: Database },
      { title: 'Custom CRM Development', description: 'Contact, lead, call, pipeline, customer, and sales workflow management built around your process.', href: '/custom-crm-development', icon: Users },
      { title: 'ERP Software Development', description: 'Custom ERP workflows and integrations for sales, service, finance, inventory, and operations.', href: '/erp-software-development', icon: Building2 },
      { title: 'Data Analytics', description: 'Call, sales, customer, support, finance, and operations reporting across connected systems.', href: '/data-analytics', icon: BarChart3 },
      { title: 'AI Software Development', description: 'Automation for call summaries, routing, lead scoring, follow-ups, and customer workflows.', href: '/ai-software-development', icon: Brain },
      { title: 'IT Consulting', description: 'Integration planning, workflow architecture, and technology strategy for connected communication systems.', href: '/it-consulting', icon: ShieldCheck },
    ],
  },
  differentiators: {
    title: 'Why Build Your Connector With Syntecho',
    items: [
      { title: 'Odoo Practitioners.', description: 'As an Odoo ERP development company that builds 3CX integrations, we start from your Odoo version, edition, and hosting and from your phone system license tier, since the tier determines what the integration can reach.' },
      { title: 'Matching Before Features.', description: 'Numbers are normalized to one format on both sides before anything is switched on, and extensions are mapped to the right users. Most disappointing screen-pops are a matching problem rather than a telephony problem.' },
      { title: 'A Rule for Unknown Callers.', description: 'Auto-creating a contact for every unrecognized number is the default in most connectors and it fills your database with wrong numbers and cold callers. We agree what should happen instead: hold it, create a lead, or create nothing.' },
      { title: 'Built for Your Telephony.', description: 'Your extensions, queues, softphones, and desk phones. The connector adapts to the setup you have rather than asking the team to answer calls differently.' },
    ],
  },
  process: {
    title: 'How We Work',
    steps: [
      { title: 'Step 1: Discovery & Scope', description: 'your Odoo version, edition, and hosting, your phone system deployment and license tier, extensions and queues, and what should pop, dial, and log. Deliverable: scope plus a mapping plan.' },
      { title: 'Step 2: Design & Mapping', description: 'the decisions that determine whether people keep using it: how numbers are normalized on both sides, which record types can be popped and in what order of priority, what happens on no match, which extension belongs to which user, and whether missed calls create follow-ups everywhere or only where someone will act on them. Deliverable: architecture plus mapping.' },
      { title: 'Step 3: Build & Configure', description: 'connector and modules built in sprints, with the server-side configuration generated and imported rather than assembled by hand, and request authentication in place from the start. Deliverable: working increments each sprint.' },
      { title: 'Step 4: Test & Normalize', description: 'numbers cleaned and deduplicated before go-live, then the awkward cases tested deliberately: internal transfers, withheld numbers, shared extensions, second numbers for the same person, and a caller who matches two records. Deliverable: tested integration plus validated setup.' },
      { title: 'Step 5: Go-Live & Support', description: 'phased rollout by team, monitoring, and support, including tuning once real call traffic shows which pops help and which are noise. Deliverable: support plan plus roadmap.' },
    ],
  },
  techStack: {
    title: 'Tech Stack',
    tabs: [
      { label: 'Odoo Back Office', items: ['Odoo modules', 'Python', 'XML-RPC and JSON-RPC', 'Controllers', 'PostgreSQL'] },
      { label: '3CX Platform', items: ['Call Control API', 'CRM template mechanism', 'Call Flow Designer', 'Webhooks', 'SIP and CTI'] },
      { label: 'Telephony & Connectors', items: ['Click-to-call', 'Screen-pop', 'Call journaling', 'Number matching', 'Extension mapping', 'Webhooks'] },
      { label: 'Data & Matching', items: ['Number normalization', 'Deduplication', 'Field mapping', 'Reconciliation'] },
      { label: 'Reporting', items: ['Odoo dashboards', 'Call activity analytics'] },
      { label: 'Cloud / Security', items: ['AWS', 'Azure', 'GCP', 'Odoo.sh', 'Encryption', 'Audit logging', 'SOC 2-aware practices'] },
    ],
  },
  caseStudy,
  faq: {
    title: 'FAQ',
    items: [
      { question: 'What does Odoo 3CX integration include, and how is it different from general Odoo work or setting up our phones?', answer: 'This is the connection between the two: click-to-call from Odoo, a screen-pop of the matching record on inbound calls, call logging into activities, and contact alignment, plus any modules needed to fit your process. Broader Odoo consulting and implementation is separate work and lives on our main Odoo page. We are not a telephony provider: we do not sell phone service and we do not install or administer your phone system.' },
      { question: 'What does the integration actually do?', answer: 'Outbound: dial from a contact, lead, or ticket, with a default number field you choose. Inbound: the matching record opens as the call rings. Both directions are logged as activities with direction, duration, and outcome, and missed calls can create follow-ups. It is configured through the phone system’s own template mechanism, which is a server-side connection rather than something installed on each desktop.' },
      { question: 'Is it real-time, and is it reliable?', answer: 'Screen-pop happens on the ring and logging follows the call. On reliability, be skeptical of anyone promising that every call will match: matching depends on the number arriving in a usable format, on withheld numbers, and on shared or switchboard numbers that legitimately belong to several contacts. We normalize numbers, define a priority order when more than one record matches, and log what happened so an unmatched call can be explained rather than guessed at.' },
      { question: 'What happens when an unknown number calls?', answer: 'Whatever you decide, and this is worth deciding rather than accepting a default. Most connectors create a contact for every unrecognized number, which means your customer list can fill with wrong numbers, recruiters, and automated dialers over time. Options are to create nothing and simply log the call, to create a lead rather than a customer, or to hold unknown callers in a review queue. We will recommend one based on who answers your phones.' },
      { question: 'Which deployments do you support, and does the license tier matter?', answer: 'On-premises, hosted, and cloud deployments, with softphones and desk phones mapped to Odoo users, and both Odoo editions. The license tier does matter and it is worth checking early: some capabilities, including device-level information, are only available on higher tiers with extensions configured, so part of what a demo shows may not be reachable on the plan you hold.' },
      { question: 'Can you set it up and support it?', answer: 'Yes. API access, the server-side configuration, extension and user mapping, pop rules, and logging behavior, followed by monitoring and support. Where numbers need cleaning first, that is part of the work rather than a prerequisite we hand back to you.' },
      { question: 'Will you replace Odoo or 3CX?', answer: 'No. Odoo stays your operational system and your phone system stays your phone system. We build the connection between them. If what you need is broader Odoo work rather than an integration, our main Odoo page is the better starting point.' },
      { question: 'How do we start?', answer: 'Discovery, then a mapping plan. You end up with a scope, the matching and unknown-caller decisions written down, and a prioritized plan for what to connect first.' },
    ],
  },
  finalCta: {
    title: 'Connect Odoo and 3CX',
    description: 'Tell us where it breaks: no context when the phone rings, numbers dialed by hand, calls that never reach the record, or a pop that shows nothing because the number is stored three different ways. We will scope it around how your team handles calls.',
  },
})

export const odooIntegration3cxFaqs = odooIntegration3cxPageConfig.faq.items

function odoo3cxCityServices(citySlug: string, cityName: string): OdooIntegrationPageConfig['businessServices'] {
  return {
    title: `Odoo Communication & Business Integrations in ${cityName}`,
    description:
      `Beyond Odoo 3CX integration — the CRM, customer support, productivity, collaboration, and Odoo development services that help ${cityName} businesses connect communication with everyday operations.`,
    items: [
      {
        title: 'Odoo Integration',
        description:
          citySlug === 'tampa'
            ? 'Connect Odoo with the business platforms, applications, and data sources used across company operations.'
            : 'Connect Odoo with communication, CRM, support, accounting, ecommerce, and productivity platforms.',
        href: `/odoo-integration/${citySlug}`,
        icon: Database,
      },
      {
        title: 'Odoo Development',
        description:
          citySlug === 'tampa'
            ? 'Customize Odoo modules, workflows, dashboards, and business processes around specific operational requirements.'
            : 'Customize Odoo modules, workflows, dashboards, and business processes around connected communication systems.',
        href: `/odoo-development/${citySlug}`,
        icon: Building2,
      },
      {
        title: 'Odoo HubSpot Integration',
        description:
          citySlug === 'tampa'
            ? 'Connect contacts, leads, deals, and customer activity between HubSpot and Odoo workflows.'
            : 'Synchronize contacts, leads, deals, and customer activity between HubSpot and Odoo workflows.',
        href: `/odoo-integration/hubspot/${citySlug}`,
        icon: Users,
      },
      {
        title: 'Odoo Freshdesk Integration',
        description:
          'Connect customer requests, support tickets, contacts, and service workflows between Freshdesk and Odoo.',
        href: `/odoo-integration/freshdesk/${citySlug}`,
        icon: ShieldCheck,
      },
      {
        title: 'Odoo Microsoft 365 Integration',
        description:
          'Integrate Odoo with Microsoft email, calendars, documents, collaboration tools, and business processes.',
        href: `/odoo-integration/microsoft-365/${citySlug}`,
        icon: Cloud,
      },
      {
        title: 'Odoo Slack Integration',
        description:
          'Connect Odoo events and business workflows with Slack notifications, conversations, and team collaboration.',
        href: `/odoo-integration/slack/${citySlug}`,
        icon: Briefcase,
      },
    ],
  }
}

export const odooIntegration3cxCityPages = {
  orlando: buildPage({
    hero: {
      breadcrumbLabel: '3CX × Odoo Integration · Orlando',
      badge: '3CX × Odoo Integration · Orlando',
      heading: '3CX Odoo Integration in Orlando',
      description:
        'Your phone system and CRM should share the same caller context. Syntecho configures 3CX Odoo integration in Orlando so matched inbound calls can show the corresponding Odoo contact and supported call events can be journaled to the appropriate record.',
      bullets: [
        'Caller lookup against Odoo contacts and companies for matched inbound calls',
        'Call journaling on the matching Odoo record for supported call events',
        'Click-to-call from Odoo through the 3CX Click2Call browser extension where supported',
      ],
      ctaLabel: 'Talk to Us About Your 3CX + Odoo Setup',
      ctaMicrocopy: 'CTI setup · Odoo CRM',
      trustStats: [
        { value: 'CTI', label: 'Caller Lookup & Click-to-Call', valueClassName: 'text-base md:text-lg' },
        { value: 'Call Logging', label: 'Matched Calls Journaled to Odoo', valueClassName: 'text-base md:text-lg' },
        { value: 'Caller Context', label: 'Phone + CRM Connected', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'Configured around how your sales and support teams handle calls, with support after rollout.',
    },
    trustLine:
      'We connect 3CX and Odoo so caller context and call activity can be available in the CRM workflow.',
    painPoints: {
      title: 'When 3CX and Odoo Do not Talk',
      description:
        'Picture an Orlando company managing several hundred vacation homes for out-of-state owners. Guests and owners call throughout the day, but agents see only a phone number until they identify the caller. Odoo holds the contacts in a mix of local and international number formats, which can prevent exact matching. Calls are not journaled in Odoo, and agents copy numbers into their phones manually.',
      items: [
        {
          title: 'No caller context.',
          description:
            'The phone rings, but agents may not see the matching Odoo contact.',
        },
        {
          title: 'Manual dialing.',
          description:
            'Numbers are copied from Odoo into the phone instead of using click-to-call.',
        },
        {
          title: 'Calls are not journaled.',
          description:
            'Without call logging, the contact history in Odoo has gaps.',
        },
        {
          title: 'Separate systems.',
          description:
            'Agents switch between the 3CX client and Odoo to identify callers and review CRM context.',
        },
      ],
      footer:
        'Connecting the systems can add inbound caller lookup, call journaling for supported matched calls, and click-to-call from Odoo.',
    },
    businessServices: odoo3cxCityServices('orlando', 'Orlando'),
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'CTI Built for How Your Team Takes Calls',
          description:
            'Caller lookup and journaling are configured around how your sales and support teams handle calls.',
        },
        {
          title: 'Built on 3CX and Odoo APIs',
          description:
            'We start with the Odoo CRM integration available in supported 3CX versions and Odoo API access. Custom Odoo-side mapping can be added where the process requires it, such as for leads or Helpdesk tickets.',
        },
        {
          title: 'Matched to Your Versions',
          description:
            'The built-in Odoo integration requires 3CX V20 Update 10 or later. We confirm the 3CX version, Odoo edition, and required features before defining the integration scope.',
        },
        {
          title: 'Supported Setup',
          description:
            'Ownership of the configuration and any custom code is defined in your contract. 3CX and Odoo licenses remain your subscriptions with each vendor, and we support the setup after rollout.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'The process has five steps, with the integration tested in a test environment before rollout.',
      steps: [
        { number: '01', title: 'Discovery', description: 'We review your 3CX version, Odoo edition, and how calls move through sales and support. Deliverable: scope.' },
        { number: '02', title: 'Design', description: 'We define which supported call events to connect and which Odoo records they map to. Deliverable: integration plan.' },
        { number: '03', title: 'Build & Configure', description: 'We configure the 3CX CRM integration and Odoo side in a test environment, including number normalization for matching. Deliverable: working integration.' },
        { number: '04', title: 'Test & Deploy', description: 'We run end-to-end test calls before rollout to the team. Deliverable: deployed, documented setup.' },
        { number: '05', title: 'Support', description: 'We make configuration adjustments as needed and review the setup after relevant 3CX or Odoo updates. Deliverable: support and notes.' },
      ],
    },
    techStack: {
      title: 'How It Connects',
      description: undefined,
      tabs: [
        { label: '3CX Side', items: ['Odoo CRM integration', 'Phone-number matching settings', 'Click2Call browser extension where supported'] },
        { label: 'Odoo Side', items: ['Contacts', 'CRM', 'API access', 'Helpdesk in Enterprise where required'] },
        { label: 'Connector', items: ['Number normalization', 'Exact-match handling', 'Call-event mapping'] },
        { label: 'Editions', items: ['Odoo Community or Enterprise, with feature availability dependent on edition', '3CX as licensed by you'] },
        { label: 'Support', items: ['Configuration documentation', 'Post-rollout maintenance'] },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        { question: 'What does connecting 3CX and Odoo do?', answer: 'It connects 3CX with Odoo so matched inbound calls can look up the corresponding contact or company and supported call events can be journaled in Odoo. Other Odoo connectors and custom modules fall under Odoo development and integration.' },
        { question: 'What does the integration actually include?', answer: 'The integration can include click-to-call from Odoo, caller lookup for matched inbound numbers, call journaling for supported events, call history on the matching contact, number normalization, and optional contact creation for unknown callers.' },
        { question: 'How does it connect?', answer: 'The built-in Odoo CRM integration requires 3CX V20 Update 10 or later and uses Odoo API access. Additional Odoo-side mapping can be added where needed, such as for leads or Helpdesk tickets; Helpdesk is available in Enterprise.' },
        { question: 'Does it work with our 3CX and Odoo versions?', answer: 'It depends. The built-in 3CX integration requires V20 Update 10 or later, and some Odoo apps, including Helpdesk, are Enterprise-only. We confirm the 3CX version, Odoo edition, and required features during discovery and do not promise compatibility before that check.' },
        { question: 'Do we own the setup and any custom code?', answer: 'Ownership of the configuration and any custom connector code is defined in your contract, while 3CX and Odoo licenses, including Enterprise where applicable, remain your subscriptions with each vendor.' },
        { question: 'Do you work with Orlando teams?', answer: 'Yes. We work with sales and support teams across Central Florida that use Odoo and 3CX. On-site sessions can be arranged.' },
        { question: 'How do we start?', answer: 'We start with a discovery call about your 3CX version, Odoo edition, and current call flow. We then plan and configure the integration in a test environment before rollout.' },
      ],
    },
    finalCta: {
      title: 'Connect 3CX and Odoo in Orlando',
      description:
        'Send us your 3CX version and Odoo edition, and we will scope the integration around how your team handles calls.',
      ctaLabel: 'Talk to Us About Your 3CX + Odoo Setup',
    },
  }),
  tampa: buildPage({
    hero: {
      breadcrumbLabel: '3CX × Odoo Integration · Tampa',
      badge: '3CX × Odoo Integration · Tampa',
      heading: '3CX Odoo Integration in Tampa',
      description:
        'Support teams need caller context without switching between the phone system and CRM. Syntecho configures 3CX Odoo integration in Tampa so matched inbound calls can show the corresponding Odoo contact and supported call events can be journaled to the appropriate record.',
      bullets: [
        'Caller lookup against Odoo contacts and companies for matched inbound calls',
        'Call journaling to Odoo for supported events, with custom mapping to Helpdesk in Enterprise where required',
        'Click-to-call from Odoo through the 3CX Click2Call extension where supported',
      ],
      ctaLabel: 'Talk to Us About Your 3CX + Odoo Setup',
      ctaMicrocopy: 'CTI setup · Odoo CRM',
      trustStats: [
        { value: 'CTI', label: 'Caller Lookup & Click-to-Call', valueClassName: 'text-base md:text-lg' },
        { value: 'Call Logging', label: 'Matched Calls Journaled to Odoo', valueClassName: 'text-base md:text-lg' },
        { value: 'Caller Context', label: 'Phone + CRM Connected', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'Configured around how your dispatchers and support agents handle calls, with support after rollout.',
    },
    trustLine:
      'We connect 3CX and Odoo so caller context and call activity can be available in the CRM workflow.',
    painPoints: {
      title: 'When 3CX and Odoo Do not Talk',
      description:
        'Picture a Tampa freight brokerage where carriers and shippers call throughout the day about loads. Several drivers may call for the same carrier, but agents see only a phone number until they identify the caller and search Odoo. Shipment issues live as Helpdesk tickets, while related calls are not linked to those records in the current setup. When a customer disputes what was said, the Odoo record does not contain that call history.',
      items: [
        {
          title: 'No caller context.',
          description:
            'Dispatchers may need to identify the caller before finding the matching Odoo record.',
        },
        {
          title: 'Manual dialing.',
          description:
            'Callbacks start with a phone number copied manually from Odoo.',
        },
        {
          title: 'Calls are not journaled.',
          description:
            'Shipment-related calls are not linked to the corresponding Odoo record in the current setup.',
        },
        {
          title: 'Separate systems.',
          description:
            'Agents switch between the 3CX client and Odoo to identify callers and review CRM context.',
        },
      ],
      footer:
        'Connecting the systems can add caller lookup for matched inbound numbers, call journaling for supported events, and Odoo-side mapping where additional record types are required.',
    },
    businessServices: odoo3cxCityServices('tampa', 'Tampa'),
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'Set Up for Your Call Flow',
          description:
            'We review which teams answer which lines and where supported call events should be journaled, then configure the integration around that call flow.',
        },
        {
          title: 'Start Native, Extend Where Needed',
          description:
            'We begin with the built-in Odoo CRM integration available in supported 3CX versions. Additional Odoo-side logic can be added where required, such as mapping calls to Helpdesk tickets.',
        },
        {
          title: 'Version Checked Up Front',
          description:
            'The built-in Odoo integration requires 3CX V20 Update 10 or later. We confirm the 3CX version, Odoo edition, and required features before defining the integration scope.',
        },
        {
          title: 'Supported Setup',
          description:
            'Ownership of the configuration and any custom code is defined in your contract. 3CX and Odoo licenses remain your subscriptions with each vendor, and we support the setup after rollout.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'The process has five steps, with the integration tested in a test environment before rollout.',
      steps: [
        { number: '01', title: 'Discovery', description: 'We review your 3CX version, Odoo edition, and how calls move through dispatch and support. Deliverable: scope.' },
        { number: '02', title: 'Design', description: 'We define which supported call events to connect and which Odoo records they map to. Deliverable: integration plan.' },
        { number: '03', title: 'Build & Configure', description: 'We configure 3CX and Odoo in a test environment, including phone-number normalization for matching. Deliverable: working integration.' },
        { number: '04', title: 'Test & Deploy', description: 'We run inbound and outbound test calls before rollout to the team. Deliverable: deployed, documented setup.' },
        { number: '05', title: 'Support', description: 'We make configuration adjustments as needed and review the setup after relevant 3CX or Odoo updates. Deliverable: support and notes.' },
      ],
    },
    techStack: {
      title: 'How It Connects',
      tabs: [
        { label: '3CX Side', items: ['Odoo CRM integration', 'Phone-number matching settings', 'Click2Call extension for Chrome or Edge where supported'] },
        { label: 'Odoo Side', items: ['Contacts', 'CRM', 'API access', 'Helpdesk in Enterprise where required'] },
        { label: 'Connector', items: ['Number normalization', 'Exact-match handling', 'Call-event mapping', 'Custom ticket linking where required'] },
        { label: 'Editions', items: ['Odoo Community or Enterprise, with feature availability dependent on edition', '3CX as licensed by you'] },
        { label: 'Support', items: ['Configuration documentation', 'Post-rollout maintenance'] },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        { question: 'What do we get by connecting 3CX to Odoo?', answer: 'Connecting 3CX and Odoo allows matched inbound numbers to look up the corresponding Odoo contact or company, while supported call events can be journaled in Odoo. Other Odoo connectors and custom modules fall under Odoo development and integration.' },
        { question: 'Which features are included?', answer: 'The integration can include click-to-call from Odoo, caller lookup for matched inbound numbers, call journaling for supported events, call history on the matching contact, number normalization, and optional contact creation for unknown callers.' },
        { question: 'How does the connection work?', answer: 'The built-in Odoo CRM integration requires 3CX V20 Update 10 or later and uses Odoo API access. Additional Odoo-side mapping can be added where needed, such as for Helpdesk tickets; Helpdesk is available in Enterprise.' },
        { question: 'Is it compatible with our versions?', answer: 'It depends on the versions and features in use. The built-in Odoo integration requires 3CX V20 Update 10 or later, and Helpdesk is available in Odoo Enterprise, not Community. We confirm the 3CX version, Odoo edition, and required features during discovery and do not promise compatibility before that check.' },
        { question: 'Do we own the setup and any custom code?', answer: 'Ownership of the configuration and any custom connector code is defined in your contract, while 3CX and Odoo licenses, including Enterprise where applicable, remain your subscriptions with each vendor.' },
        { question: 'Do you work with Tampa teams?', answer: 'Yes. We work with dispatch and support teams across Tampa Bay that use Odoo and 3CX. On-site sessions can be arranged.' },
        { question: 'How do we start?', answer: 'We start with a discovery call about your 3CX version, Odoo edition, and current call flow. We then plan and configure the integration in a test environment before rollout.' },
      ],
    },
    finalCta: {
      title: 'Connect 3CX and Odoo in Tampa',
      description:
        'Share your 3CX version and Odoo edition with us. We will scope the integration around how your team handles calls.',
      ctaLabel: 'Talk to Us About Your 3CX + Odoo Setup',
    },
  }),
  raleigh: buildPage({
    hero: {
      breadcrumbLabel: '3CX × Odoo Integration · Raleigh',
      badge: '3CX × Odoo Integration · Raleigh',
      heading: '3CX Odoo Integration in Raleigh',
      description:
        'Sales teams need caller context and call history in the CRM workflow. Syntecho configures 3CX Odoo integration in Raleigh so matched inbound calls can show the corresponding Odoo contact and supported call events can be journaled to the appropriate record.',
      bullets: [
        'Caller lookup against Odoo contacts and companies for matched inbound calls, with optional contact creation',
        'Call journaling to Odoo for supported events, with custom opportunity mapping where required',
        'Click-to-call from Odoo through the 3CX Click2Call extension where supported',
      ],
      ctaLabel: 'Talk to Us About Your 3CX + Odoo Setup',
      ctaMicrocopy: 'CTI setup · Odoo CRM',
      trustStats: [
        { value: 'CTI', label: 'Caller Lookup & Click-to-Call', valueClassName: 'text-base md:text-lg' },
        { value: 'Call Logging', label: 'Matched Calls Journaled to Odoo', valueClassName: 'text-base md:text-lg' },
        { value: 'Caller Context', label: 'Phone + CRM Connected', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'Configured around how your sales and support teams handle calls, with support after rollout.',
    },
    trustLine:
      'We connect 3CX and Odoo so caller context and call activity can be available in the CRM workflow.',
    painPoints: {
      title: 'When 3CX and Odoo Do not Talk',
      description:
        'Picture a Raleigh building-supply distributor whose inside sales reps take calls from contractors throughout the day. Some callers use job-site cell phones that are not saved in Odoo, so agents see only a phone number. Reps call back by copying numbers from the CRM. Sales managers want call activity alongside opportunities, but the current phone setup does not send that activity into the Odoo pipeline.',
      items: [
        {
          title: 'No caller context.',
          description:
            'Unsaved or unmatched numbers appear without an Odoo contact or company.',
        },
        {
          title: 'Manual dialing.',
          description:
            'Reps copy numbers from Odoo into the phone instead of using click-to-call.',
        },
        {
          title: 'Calls are not journaled.',
          description:
            'Without call logging, the contact history has gaps, and opportunity linking requires additional mapping.',
        },
        {
          title: 'Separate systems.',
          description:
            'Reps switch between the 3CX client and Odoo to identify callers and review CRM context.',
        },
      ],
      footer:
        'Connecting the systems can add caller lookup for matched inbound numbers, optional contact creation, call journaling for supported events, and additional Odoo-side mapping where required.',
    },
    businessServices: odoo3cxCityServices('raleigh', 'Raleigh'),
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'Configured Around Your Sales Floor',
          description:
            'We review which teams answer which lines and where supported call events should be journaled, then configure the integration around that call flow.',
        },
        {
          title: 'Native Connector First',
          description:
            'We start with the built-in Odoo CRM integration available in supported 3CX versions. Additional Odoo-side logic can be added where required, such as opportunity linking or custom reporting.',
        },
        {
          title: 'Checked Against Your Versions',
          description:
            'The built-in Odoo integration requires 3CX V20 Update 10 or later. We confirm the 3CX version, Odoo edition, and required features before defining the integration scope.',
        },
        {
          title: 'Supported Setup',
          description:
            'Ownership of the configuration and any custom code is defined in your contract. 3CX and Odoo licenses remain your subscriptions with each vendor, and we support the setup after rollout.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'The process has five steps, with the integration tested in a test environment before rollout.',
      steps: [
        { number: '01', title: 'Discovery', description: 'We review your 3CX version, Odoo edition, and how calls move through sales and support. Deliverable: scope.' },
        { number: '02', title: 'Design', description: 'We define which supported call events to connect and which Odoo records they map to. Deliverable: integration plan.' },
        { number: '03', title: 'Build & Configure', description: 'We configure 3CX and Odoo in a test environment, including phone-number normalization for matching. Deliverable: working integration.' },
        { number: '04', title: 'Test & Deploy', description: 'We run inbound and outbound test calls before rollout to the team. Deliverable: deployed, documented setup.' },
        { number: '05', title: 'Support', description: 'We make configuration adjustments as needed and review the setup after relevant 3CX or Odoo updates. Deliverable: support and notes.' },
      ],
    },
    techStack: {
      title: 'How It Connects',
      tabs: [
        { label: '3CX Side', items: ['Odoo CRM integration', 'Phone-number matching settings', 'Click2Call extension for Chrome or Edge where supported'] },
        { label: 'Odoo Side', items: ['Contacts', 'CRM pipeline', 'API access', 'Helpdesk in Enterprise where required'] },
        { label: 'Connector', items: ['Number normalization', 'Exact-match handling', 'Call-event mapping', 'Custom opportunity linking where required'] },
        { label: 'Editions', items: ['Odoo Community or Enterprise, with feature availability dependent on edition', '3CX as licensed by you'] },
        { label: 'Support', items: ['Configuration documentation', 'Post-rollout maintenance'] },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        { question: 'What happens when 3CX is connected to Odoo?', answer: 'Connecting 3CX and Odoo allows matched inbound numbers to look up the corresponding Odoo contact or company, while supported call events can be journaled in Odoo. Other Odoo connectors and custom modules fall under Odoo development and integration.' },
        { question: 'What does the integration include?', answer: 'The integration can include click-to-call from Odoo, caller lookup for matched inbound numbers, call journaling for supported events, call history on the matching contact, number normalization, and optional contact creation for unknown callers.' },
        { question: 'How is it connected?', answer: 'The built-in Odoo CRM integration requires 3CX V20 Update 10 or later and uses Odoo API access. Additional Odoo-side mapping can be added where needed, such as for opportunities or Helpdesk tickets; Helpdesk is available in Enterprise.' },
        { question: 'Will it work with the versions we run?', answer: 'It depends on the versions and features in use. The built-in Odoo integration requires 3CX V20 Update 10 or later, and Helpdesk is available in Odoo Enterprise, not Community. We confirm the 3CX version, Odoo edition, and required features during discovery and do not promise compatibility before that check.' },
        { question: 'Do we own the setup and any custom code?', answer: 'Ownership of the configuration and any custom connector code is defined in your contract, while 3CX and Odoo licenses, including Enterprise where applicable, remain your subscriptions with each vendor.' },
        { question: 'Do you work with Raleigh teams?', answer: 'Yes. We work with sales and support teams across the Research Triangle that use Odoo and 3CX. On-site sessions can be arranged.' },
        { question: 'How do we start?', answer: 'We start with a discovery call about your 3CX version, Odoo edition, and current call flow. We then plan and configure the integration in a test environment before rollout.' },
      ],
    },
    finalCta: {
      title: 'Connect 3CX and Odoo in Raleigh',
      description:
        'Tell us which 3CX version and Odoo edition you run. We will scope the integration around how your team handles calls.',
      ctaLabel: 'Talk to Us About Your 3CX + Odoo Setup',
    },
  }),
  nashville: buildPage({
    hero: {
      breadcrumbLabel: '3CX × Odoo Integration · Nashville',
      badge: '3CX × Odoo Integration · Nashville',
      heading: '3CX Odoo Integration in Nashville',
      description:
        'When call volume spikes, teams need caller context without searching the CRM manually. Syntecho configures 3CX Odoo integration in Nashville so matched inbound calls can show the corresponding Odoo contact, unknown callers can optionally be added as contacts, and supported call events can be journaled in Odoo.',
      bullets: [
        'Caller lookup against Odoo contacts and companies for matched inbound calls',
        'Optional contact creation for unknown callers, with call journaling for supported events',
        'Click-to-call from Odoo through the 3CX Click2Call extension where supported',
      ],
      ctaLabel: 'Talk to Us About Your 3CX + Odoo Setup',
      ctaMicrocopy: 'CTI setup · Odoo CRM',
      trustStats: [
        { value: 'CTI', label: 'Caller Lookup & Click-to-Call', valueClassName: 'text-base md:text-lg' },
        { value: 'Call Logging', label: 'Matched Calls Journaled to Odoo', valueClassName: 'text-base md:text-lg' },
        { value: 'Caller Context', label: 'Phone + CRM Connected', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'Configured around how your office handles calls during busy periods, with support after rollout.',
    },
    trustLine:
      'We connect 3CX and Odoo so caller context and call activity can be available in the CRM workflow.',
    painPoints: {
      title: 'When 3CX and Odoo Do not Talk',
      description:
        'Picture a Nashville roofing contractor the morning after a hailstorm. Many homeowners call in, and most are not already in Odoo, so office staff write down names and addresses and enter leads later. Estimators returning calls copy numbers from Odoo into their phones. By the end of the week, it is difficult to see which homeowners were called back and which were missed.',
      items: [
        {
          title: 'No caller context.',
          description:
            'New or unmatched callers appear as phone numbers without an Odoo contact or company.',
        },
        {
          title: 'Manual dialing.',
          description:
            'Estimators copy numbers from Odoo into the phone instead of using click-to-call.',
        },
        {
          title: 'Calls are not journaled.',
          description:
            'Without call logging, Odoo contact history has gaps and follow-up tracking is harder.',
        },
        {
          title: 'Separate systems.',
          description:
            'Staff switch between 3CX and Odoo to identify callers and update CRM records.',
        },
      ],
      footer:
        'Connecting the systems can add caller lookup for matched inbound numbers, optional contact creation for unknown callers, and call journaling for supported events.',
    },
    businessServices: odoo3cxCityServices('nashville', 'Nashville'),
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'Fitted to Your Busiest Days',
          description:
            'We configure caller lookup and optional contact creation around how your office handles calls during busy periods.',
        },
        {
          title: 'Native First, Custom Only If Needed',
          description:
            'We start with the built-in Odoo CRM integration available in supported 3CX versions. Additional Odoo-side logic can be added where required, such as creating leads instead of plain contacts.',
        },
        {
          title: 'Versions Confirmed Before Scope',
          description:
            'The built-in Odoo integration requires 3CX V20 Update 10 or later. We confirm the 3CX version, Odoo edition, and required features before defining the integration scope.',
        },
        {
          title: 'Supported Setup',
          description:
            'Ownership of the configuration and any custom code is defined in your contract. 3CX and Odoo licenses remain your subscriptions with each vendor, and we support the setup after rollout.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'The process has five steps, with the integration tested in a test environment before rollout.',
      steps: [
        { number: '01', title: 'Discovery', description: 'We review your 3CX version, Odoo edition, and how calls move through the team during busy periods. Deliverable: scope.' },
        { number: '02', title: 'Design', description: 'We define which supported call events to connect and how unknown callers should be handled in Odoo. Deliverable: integration plan.' },
        { number: '03', title: 'Build & Configure', description: 'We configure 3CX and Odoo in a test environment, including phone-number normalization for matching. Deliverable: working integration.' },
        { number: '04', title: 'Test & Deploy', description: 'We run test calls from known and unknown numbers before rollout. Deliverable: deployed, documented setup.' },
        { number: '05', title: 'Support', description: 'We make configuration adjustments as needed and review the setup after relevant 3CX or Odoo updates. Deliverable: support and notes.' },
      ],
    },
    techStack: {
      title: 'How It Connects',
      tabs: [
        { label: '3CX Side', items: ['Odoo CRM integration', 'Phone-number matching settings', 'Click2Call extension for Chrome or Edge where supported'] },
        { label: 'Odoo Side', items: ['Contacts', 'CRM leads', 'API access', 'Helpdesk in Enterprise where required'] },
        { label: 'Connector', items: ['Number normalization', 'Exact-match handling', 'Call-event mapping', 'Custom lead-creation rules where required'] },
        { label: 'Editions', items: ['Odoo Community or Enterprise, with feature availability dependent on edition', '3CX as licensed by you'] },
        { label: 'Support', items: ['Configuration documentation', 'Post-rollout maintenance'] },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        { question: 'What changes once 3CX and Odoo are connected?', answer: 'Connecting 3CX and Odoo allows matched inbound numbers to look up the corresponding Odoo contact or company, while supported call events can be journaled in Odoo. Other Odoo connectors and custom modules fall under Odoo development and integration.' },
        { question: 'What exactly is included?', answer: 'The integration can include click-to-call from Odoo, caller lookup for matched inbound numbers, call journaling for supported events, call history on the matching contact, number normalization, and optional contact creation for unknown callers.' },
        { question: 'How do the two systems connect?', answer: 'The built-in Odoo CRM integration requires 3CX V20 Update 10 or later and uses Odoo API access. Additional Odoo-side logic can be added where needed, such as creating leads instead of plain contacts.' },
        { question: 'Will it work with our versions?', answer: 'It depends on the versions and features in use. The built-in Odoo integration requires 3CX V20 Update 10 or later, and Helpdesk is available in Odoo Enterprise, not Community. We confirm the 3CX version, Odoo edition, and required features during discovery and do not promise compatibility before that check.' },
        { question: 'Do we own the setup and any custom code?', answer: 'Ownership of the configuration and any custom connector code is defined in your contract, while 3CX and Odoo licenses, including Enterprise where applicable, remain your subscriptions with each vendor.' },
        { question: 'Do you work with Nashville teams?', answer: 'Yes. We work with sales and support teams across Middle Tennessee that use Odoo and 3CX. On-site sessions can be arranged.' },
        { question: 'How do we start?', answer: 'We start with a discovery call about your 3CX version, Odoo edition, and current call flow. We then plan and configure the integration in a test environment before rollout.' },
      ],
    },
    finalCta: {
      title: 'Connect 3CX and Odoo in Nashville',
      description:
        'Let us know your 3CX version and Odoo edition. We will scope the integration around how your team handles calls.',
      ctaLabel: 'Talk to Us About Your 3CX + Odoo Setup',
    },
  }),
  'west-palm-beach': buildPage({
    hero: {
      breadcrumbLabel: '3CX × Odoo Integration · West Palm Beach',
      badge: '3CX × Odoo Integration · West Palm Beach',
      heading: '3CX Odoo Integration in West Palm Beach',
      description:
        'Service teams need caller context even when customers use different phone numbers. Syntecho configures 3CX Odoo integration in West Palm Beach so matched inbound calls can show the corresponding Odoo contact, while additional number matching and record linking can be handled with custom Odoo-side logic where required.',
      bullets: [
        'Caller lookup for matched inbound numbers, with additional multi-number handling where required',
        'Call journaling for supported events, with custom repair-order linking where required',
        'Click-to-call from Odoo through the 3CX Click2Call extension where supported',
      ],
      ctaLabel: 'Talk to Us About Your 3CX + Odoo Setup',
      ctaMicrocopy: 'CTI setup · Odoo CRM',
      trustStats: [
        { value: 'CTI', label: 'Caller Lookup & Click-to-Call', valueClassName: 'text-base md:text-lg' },
        { value: 'Call Logging', label: 'Matched Calls Journaled to Odoo', valueClassName: 'text-base md:text-lg' },
        { value: 'Caller Context', label: 'Phone + CRM Connected', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'Configured around how your service and sales teams handle calls, with support after rollout.',
    },
    trustLine:
      'We connect 3CX and Odoo so caller context and call activity can be available in the CRM workflow.',
    painPoints: {
      title: 'When 3CX and Odoo Do not Talk',
      description:
        "Picture a West Palm Beach boatyard that services yachts for owners who spend part of the year elsewhere. Owners may call from a seasonal cell phone or a captain's phone, while only one number may be stored on the Odoo contact. Service writers ask for the hull name before finding the repair order. Calls about work in progress are not journaled in Odoo, so the next person may lack the previous call context.",
      items: [
        {
          title: 'No caller context.',
          description:
            'A familiar owner calling from an unmatched number may not resolve to the Odoo contact.',
        },
        {
          title: 'Manual dialing.',
          description:
            'Service writers copy numbers from Odoo into the phone instead of using click-to-call.',
        },
        {
          title: 'Calls are not journaled.',
          description:
            'Repair-related conversations are not linked to the Odoo record in the current setup.',
        },
        {
          title: 'Separate systems.',
          description:
            'Staff switch between 3CX and Odoo to identify callers and review service records.',
        },
      ],
      footer:
        'Connecting the systems can add caller lookup for matched inbound numbers and call journaling for supported events, while multi-number matching and repair-order linking can be added through custom Odoo-side logic where required.',
    },
    businessServices: odoo3cxCityServices('west-palm-beach', 'West Palm Beach'),
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'Set Up Around Your Service Desk',
          description:
            'Our office is in downtown West Palm Beach, and we configure caller lookup and journaling around how your service and sales teams handle calls.',
        },
        {
          title: 'Native Connector, Then Custom Where It Counts',
          description:
            'We start with the built-in Odoo CRM integration available in supported 3CX versions. Additional Odoo-side logic can be added where required, such as multi-number matching or repair-order linking.',
        },
        {
          title: 'Versions Checked First',
          description:
            'The built-in Odoo integration requires 3CX V20 Update 10 or later. We confirm the 3CX version, Odoo edition, and required features before defining the integration scope.',
        },
        {
          title: 'Supported Setup',
          description:
            'Ownership of the configuration and any custom code is defined in your contract. 3CX and Odoo licenses remain your subscriptions with each vendor, and we support the setup after rollout.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'The process has five steps, with the integration tested in a test environment before rollout.',
      steps: [
        { number: '01', title: 'Discovery', description: 'We review your 3CX version, Odoo edition, and how calls reach the service desk. Deliverable: scope.' },
        { number: '02', title: 'Design', description: 'We define which supported call events to connect and which Odoo records they map to. Deliverable: integration plan.' },
        { number: '03', title: 'Build & Configure', description: 'We configure 3CX and Odoo in a test environment, including phone-number normalization and any required multi-number logic. Deliverable: working integration.' },
        { number: '04', title: 'Test & Deploy', description: 'We run test calls using the number-matching scenarios in scope before rollout. Deliverable: deployed, documented setup.' },
        { number: '05', title: 'Support', description: 'We make configuration adjustments as needed and review the setup after relevant 3CX or Odoo updates. Deliverable: support and notes.' },
      ],
    },
    techStack: {
      title: 'How It Connects',
      tabs: [
        { label: '3CX Side', items: ['Odoo CRM integration', 'Phone-number matching settings', 'Click2Call extension for Chrome or Edge where supported'] },
        { label: 'Odoo Side', items: ['Contacts', 'CRM', 'Repairs where used', 'API access'] },
        { label: 'Connector', items: ['Number normalization', 'Exact-match handling', 'Additional multi-number logic', 'Custom repair-order linking where required'] },
        { label: 'Editions', items: ['Odoo Community or Enterprise, with feature availability dependent on edition', '3CX as licensed by you'] },
        { label: 'Support', items: ['Configuration documentation', 'Post-rollout maintenance'] },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        { question: 'What does linking 3CX with Odoo give us?', answer: 'Connecting 3CX and Odoo allows matched inbound numbers to look up the corresponding Odoo contact or company, while supported call events can be journaled in Odoo. Other Odoo connectors and custom modules fall under Odoo development and integration.' },
        { question: 'What is included in the integration?', answer: 'The integration can include click-to-call from Odoo, caller lookup for matched inbound numbers, call journaling for supported events, call history on the matching contact, number normalization, and optional contact creation for unknown callers.' },
        { question: 'How are the systems connected?', answer: 'The built-in Odoo CRM integration requires 3CX V20 Update 10 or later and uses Odoo API access. Additional Odoo-side logic can be added where needed, such as multi-number matching or repair-order linking.' },
        { question: 'Does it support the versions we use?', answer: 'It depends on the versions and features in use. The built-in Odoo integration requires 3CX V20 Update 10 or later, and Odoo feature availability differs between Community and Enterprise. We confirm the 3CX version, Odoo edition, and required features during discovery and do not promise compatibility before that check.' },
        { question: 'Do we own the setup and any custom code?', answer: 'Ownership of the configuration and any custom connector code is defined in your contract, while 3CX and Odoo licenses, including Enterprise where applicable, remain your subscriptions with each vendor.' },
        { question: 'Do you work with West Palm Beach teams?', answer: 'Yes. We work with service and sales teams across South Florida that use Odoo and 3CX. On-site sessions can be arranged.' },
        { question: 'How do we start?', answer: 'We start with a discovery call about your 3CX version, Odoo edition, and current call flow. We then plan and configure the integration in a test environment before rollout.' },
      ],
    },
    finalCta: {
      title: 'Connect 3CX and Odoo in West Palm Beach',
      description:
        'Send over your 3CX version and Odoo edition. We will scope the integration around how your team handles calls.',
      ctaLabel: 'Talk to Us About Your 3CX + Odoo Setup',
    },
  }),
}

function odooFreshdeskCityServices(
  citySlug: string,
  cityName: string,
): OdooIntegrationPageConfig['businessServices'] {
  return {
    title: `Odoo Customer Support & Business Integrations in ${cityName}`,
    description:
      `Beyond Odoo Freshdesk integration — the communication, CRM, productivity, collaboration, and Odoo development services that help ${cityName} businesses connect customer support with everyday operations.`,
    items: [
      {
        title: 'Odoo Integration',
        description:
          'Connect Odoo with customer support, communication, CRM, accounting, ecommerce, and productivity platforms.',
        href: `/odoo-integration/${citySlug}`,
        icon: Database,
      },
      {
        title: 'Odoo Development',
        description:
          'Customize Odoo modules, workflows, dashboards, and business processes around customer service requirements.',
        href: `/odoo-development/${citySlug}`,
        icon: Building2,
      },
      {
        title: 'Odoo 3CX Integration',
        description:
          'Connect business calls, contacts, and communication activity with Odoo customer and operational workflows.',
        href: `/odoo-integration/3cx/${citySlug}`,
        icon: Users,
      },
      {
        title: 'Odoo HubSpot Integration',
        description:
          'Synchronize contacts, leads, deals, and customer activity between HubSpot and Odoo.',
        href: `/odoo-integration/hubspot/${citySlug}`,
        icon: ShieldCheck,
      },
      {
        title: 'Odoo Microsoft 365 Integration',
        description:
          'Integrate Odoo with Microsoft email, calendars, documents, and team productivity workflows.',
        href: `/odoo-integration/microsoft-365/${citySlug}`,
        icon: Cloud,
      },
      {
        title: 'Odoo Slack Integration',
        description:
          'Connect Odoo events and customer service workflows with Slack notifications and team collaboration.',
        href: `/odoo-integration/slack/${citySlug}`,
        icon: Briefcase,
      },
    ],
  }
}

export const odooIntegrationFreshdeskCityPages = {
  orlando: buildPage({
    hero: {
      breadcrumbLabel: 'Odoo × Freshdesk Integration · Orlando',
      badge: 'Odoo × Freshdesk Integration · Orlando',
      heading: 'Odoo Freshdesk Integration in Orlando',
      description:
        'Support agents should not have to leave Freshdesk to find relevant customer and order data in Odoo. Syntecho configures Odoo Freshdesk integration in Orlando so Odoo context can be surfaced in the Freshdesk workflow and mapped customer or ticket data can be exchanged where the selected plan, APIs, and connector setup support it.',
      bullets: [
        'Ticket and contact sync configured between Freshdesk and Odoo in the directions required by the workflow',
        'Odoo order and invoice context surfaced in Freshdesk through the configured integration',
        'Freshdesk tickets linked to the relevant Odoo contact or sales order',
      ],
      ctaLabel: 'Talk to Us About Your Freshdesk + Odoo Setup',
      ctaMicrocopy: 'Ticket sync · Odoo context',
      trustStats: [
        { value: 'Sync Mapping', label: 'Tickets & Contacts', valueClassName: 'text-base md:text-lg' },
        { value: 'Freshdesk Context', label: 'Odoo Orders & Invoices', valueClassName: 'text-base md:text-lg' },
        { value: 'Shared Customer Context', label: 'Support + CRM', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'Configured around how your support team resolves tickets, with support after rollout.',
    },
    trustLine:
      'We connect Freshdesk and Odoo so relevant customer, order, and ticket context can be available across the support workflow.',
    painPoints: {
      title: 'When Freshdesk and Odoo Do not Talk',
      description:
        'Picture an Orlando brand that sells charging accessories to retailers and online shoppers. Warranty claims and return requests arrive in Freshdesk, while serial numbers and order details live in Odoo. Agents copy an order number from the ticket, look it up in a second tab, and then paste the information back into Freshdesk. When a replacement is approved, someone creates the return in Odoo manually, while the Freshdesk ticket does not reflect that update.',
      items: [
        {
          title: 'No customer context.',
          description:
            'Agents cannot see relevant Odoo orders or invoices from the Freshdesk ticket.',
        },
        {
          title: 'Tickets are not linked.',
          description:
            'A Freshdesk ticket has no direct connection to the relevant Odoo contact or sales order.',
        },
        {
          title: 'Double data entry.',
          description:
            'Contacts and updates are entered in both systems, creating opportunities for the records to diverge.',
        },
        {
          title: 'Separate systems.',
          description:
            'Support and operations work in different tools without shared customer and order context.',
        },
      ],
      footer:
        'Connecting the systems can surface relevant Odoo context in Freshdesk and synchronize selected customer or ticket data where the available APIs and connector setup support it.',
    },
    businessServices: odooFreshdeskCityServices('orlando', 'Orlando'),
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'Set Up Around How Tickets Get Solved',
          description:
            'We review the questions your agents handle most often and configure the integration around the Odoo data they need in the support workflow.',
        },
        {
          title: 'Built on Freshdesk and Odoo APIs',
          description:
            'We work with the Freshdesk REST API and Odoo APIs, or extend an existing connector app where it covers part of the required workflow.',
        },
        {
          title: 'Matched to Your Plan and Version',
          description:
            'Freshdesk API access and rate limits depend on your plan, while Odoo feature availability depends on version and edition. We confirm both before defining the integration scope.',
        },
        {
          title: 'Supported Setup',
          description:
            'Ownership of the configuration and any custom code is defined in your contract. Freshdesk and Odoo licenses remain your subscriptions with each vendor, and we support the setup after rollout.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'The process has five steps, with the integration tested in a test environment before rollout.',
      steps: [
        { number: '01', title: 'Discovery', description: 'We review your Freshdesk plan, Odoo edition, and the ticket types your team handles most often. Deliverable: scope.' },
        { number: '02', title: 'Design', description: 'We define which objects exchange data, in which direction, and how fields map between systems. Deliverable: integration plan.' },
        { number: '03', title: 'Build & Configure', description: 'We configure the Freshdesk and Odoo integration in a test environment. Deliverable: working integration.' },
        { number: '04', title: 'Test & Deploy', description: 'We test representative ticket, contact, and data-mapping scenarios end to end before rollout. Deliverable: deployed, documented setup.' },
        { number: '05', title: 'Support', description: 'We make configuration adjustments as needed and review the integration after relevant Freshdesk or Odoo changes. Deliverable: support and notes.' },
      ],
    },
    techStack: {
      title: 'How It Connects',
      tabs: [
        { label: 'Freshdesk Side', items: ['Freshdesk REST API', 'Tickets', 'Contacts', 'Webhooks from automation rules where supported by the plan'] },
        { label: 'Odoo Side', items: ['Contacts', 'Sales', 'Invoicing where used', 'XML-RPC or JSON-RPC API access'] },
        { label: 'Connector', items: ['Field mapping', 'Direction-specific sync logic', 'Record linking'] },
        { label: 'Editions', items: ['Odoo Community or Enterprise, with feature availability dependent on edition', 'Freshdesk under your plan'] },
        { label: 'Support', items: ['Configuration documentation', 'Post-rollout maintenance'] },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        { question: 'What does connecting Freshdesk and Odoo do?', answer: 'Connecting Freshdesk and Odoo allows selected customer and ticket data to be exchanged between the systems, while relevant Odoo order or invoice context can be surfaced in Freshdesk through the configured integration. Other Odoo connectors and custom modules fall under Odoo development and integration.' },
        { question: 'What does the integration include?', answer: 'The integration can include ticket and contact sync in the required directions, Odoo customer and order context in Freshdesk, links from tickets to Odoo records, and selected status or activity mappings.' },
        { question: 'How does it connect?', answer: 'The integration uses the Freshdesk REST API and Odoo XML-RPC or JSON-RPC APIs, either through a custom connector or by extending an existing connector app where appropriate.' },
        { question: 'Does it work with our Freshdesk plan and Odoo version?', answer: 'It depends on the Freshdesk plan, API access, rate limits, Odoo version, and Odoo edition. We confirm those constraints during discovery and do not promise compatibility before the required access and features are verified.' },
        { question: 'Do we own the setup and any custom code?', answer: 'Ownership of the configuration and any custom connector code is defined in your contract, while Freshdesk and Odoo licenses, including Enterprise where applicable, remain your subscriptions with each vendor.' },
        { question: 'Do you work with Orlando teams?', answer: 'Yes. We work with support and customer success teams across Central Florida that use Odoo and Freshdesk. On-site sessions can be arranged.' },
        { question: 'How do we start?', answer: 'We start with a discovery call about your Freshdesk plan, required API access, Odoo edition, and current support workflow. We then configure and test the integration in a test environment before rollout.' },
      ],
    },
    finalCta: {
      title: 'Connect Freshdesk and Odoo in Orlando',
      description:
        'Send us your Freshdesk plan and Odoo edition, and we will scope the integration around how your support team works.',
      ctaLabel: 'Talk to Us About Your Freshdesk + Odoo Setup',
    },
  }),
  tampa: buildPage({
    hero: {
      breadcrumbLabel: 'Odoo × Freshdesk Integration · Tampa',
      badge: 'Odoo × Freshdesk Integration · Tampa',
      heading: 'Odoo Freshdesk Integration in Tampa',
      description:
        'B2B support teams often need order and delivery context while working in Freshdesk. Syntecho configures Odoo Freshdesk integration in Tampa so relevant Odoo order and delivery data can be surfaced in the Freshdesk workflow, with customer and company matching rules configured for the account structure in use.',
      bullets: [
        'Ticket and contact data mapped between Freshdesk and Odoo, with company-level matching where appropriate',
        'Open sales order and delivery context from Odoo surfaced in Freshdesk through the configured integration',
        'Freshdesk tickets linked to relevant Odoo records, with selected updates mapped in the required direction',
      ],
      ctaLabel: 'Talk to Us About Your Freshdesk + Odoo Setup',
      ctaMicrocopy: 'Ticket sync · Odoo context',
      trustStats: [
        { value: 'Sync Mapping', label: 'Tickets & Contacts', valueClassName: 'text-base md:text-lg' },
        { value: 'Freshdesk Context', label: 'Odoo Orders & Delivery', valueClassName: 'text-base md:text-lg' },
        { value: 'Shared Customer Context', label: 'Support + CRM', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'Configured around how your account and support teams handle B2B questions, with support after rollout.',
    },
    trustLine:
      'We connect Freshdesk and Odoo so relevant customer, order, and delivery context can be available in the support workflow.',
    painPoints: {
      title: 'When Freshdesk and Odoo Do not Talk',
      description:
        'Picture a Tampa distributor of pool and spa equipment that supplies service companies across the region. Its support desk works in Freshdesk, while orders and deliveries are managed in Odoo. Each account may have several buyers using different email addresses, so a new ticket may not immediately match an existing contact. Agents look up the company in Odoo, find the relevant order, check the delivery status, and then enter the answer back into Freshdesk.',
      items: [
        {
          title: 'No customer context.',
          description:
            'Agents cannot see relevant open orders or delivery status from the Freshdesk ticket.',
        },
        {
          title: 'Tickets are not linked.',
          description:
            'A Freshdesk ticket has no direct connection to the relevant Odoo order or account.',
        },
        {
          title: 'Double data entry.',
          description:
            'New buyer contacts may need to be entered manually in both systems.',
        },
        {
          title: 'Separate systems.',
          description:
            'Support sees tickets while sales and operations see orders, without shared customer and order context.',
        },
      ],
      footer:
        'Connecting the systems can surface relevant Odoo order context in Freshdesk and apply configured contact or company matching rules where the available APIs and data support them.',
    },
    businessServices: odooFreshdeskCityServices('tampa', 'Tampa'),
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'Set Up for B2B Accounts',
          description:
            'We can use company-domain and other matching rules where appropriate, with the matching logic configured around the account and contact data available.',
        },
        {
          title: 'Freshdesk and Odoo APIs Underneath',
          description:
            'We use the Freshdesk REST API and Odoo APIs, or extend an existing connector app where it covers part of the required workflow.',
        },
        {
          title: 'Plan and Edition Confirmed',
          description:
            'Freshdesk API access and rate limits depend on the plan, while Odoo feature availability depends on version and edition. We confirm those constraints before defining the integration scope.',
        },
        {
          title: 'Supported Setup',
          description:
            'Ownership of the configuration and any custom code is defined in your contract. Freshdesk and Odoo licenses remain your subscriptions with each vendor, and we support the setup after rollout.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'The process has five steps, with the integration tested in a test environment before rollout.',
      steps: [
        { number: '01', title: 'Discovery', description: 'We review your Freshdesk plan, Odoo edition, account structure, and the support questions your team handles most often. Deliverable: scope.' },
        { number: '02', title: 'Design', description: 'We define which records exchange data, in which direction, and how contacts map to companies or Odoo records. Deliverable: integration plan.' },
        { number: '03', title: 'Build & Configure', description: 'We configure the Freshdesk and Odoo integration in a test environment. Deliverable: working integration.' },
        { number: '04', title: 'Test & Deploy', description: 'We test representative ticket, order-context, and matching scenarios end to end before rollout. Deliverable: deployed, documented setup.' },
        { number: '05', title: 'Support', description: 'We make configuration adjustments as needed and review the integration after relevant Freshdesk or Odoo changes. Deliverable: support and notes.' },
      ],
    },
    techStack: {
      title: 'How It Connects',
      tabs: [
        { label: 'Freshdesk Side', items: ['Freshdesk REST API', 'Tickets', 'Contacts', 'Webhooks from automation rules where supported by the plan'] },
        { label: 'Odoo Side', items: ['Contacts', 'Sales', 'Inventory where used', 'XML-RPC or JSON-RPC API access'] },
        { label: 'Connector', items: ['Company-level matching rules', 'Field mapping', 'Direction-specific sync logic', 'Record linking'] },
        { label: 'Editions', items: ['Odoo Community or Enterprise, with feature availability dependent on edition', 'Freshdesk under your plan'] },
        { label: 'Support', items: ['Configuration documentation', 'Post-rollout maintenance'] },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        { question: 'What do we get by connecting Freshdesk to Odoo?', answer: 'Connecting Freshdesk and Odoo allows selected customer and ticket data to be exchanged between the systems, while relevant Odoo order and delivery context can be surfaced in Freshdesk through the configured integration. Other Odoo connectors and custom modules fall under Odoo development and integration.' },
        { question: 'Which features are included?', answer: 'The integration can include ticket and contact sync in the required directions, Odoo order and delivery context in Freshdesk, links from tickets to Odoo records, and selected status or activity mappings.' },
        { question: 'How does the connection work?', answer: 'The integration uses the Freshdesk REST API and Odoo XML-RPC or JSON-RPC APIs, either through a custom connector or by extending an existing connector app where appropriate.' },
        { question: 'Is it compatible with our plan and version?', answer: 'It depends on the Freshdesk plan, API access, rate limits, Odoo version, and Odoo edition. We confirm those constraints during discovery and do not promise compatibility before the required access and features are verified.' },
        { question: 'Do we own the setup and any custom code?', answer: 'Ownership of the configuration and any custom connector code is defined in your contract, while Freshdesk and Odoo licenses, including Enterprise where applicable, remain your subscriptions with each vendor.' },
        { question: 'Do you work with Tampa teams?', answer: 'Yes. We work with support and account teams across Tampa Bay that use Odoo and Freshdesk. On-site sessions can be arranged.' },
        { question: 'How do we start?', answer: 'We start with a discovery call about your Freshdesk plan, required API access, Odoo edition, account structure, and current support workflow. We then configure and test the integration in a test environment before rollout.' },
      ],
    },
    finalCta: {
      title: 'Connect Freshdesk and Odoo in Tampa',
      description:
        'Share your Freshdesk plan and Odoo edition. We will scope the integration around how your support team works.',
      ctaLabel: 'Talk to Us About Your Freshdesk + Odoo Setup',
    },
  }),
  raleigh: buildPage({
    hero: {
      breadcrumbLabel: 'Odoo × Freshdesk Integration · Raleigh',
      badge: 'Odoo × Freshdesk Integration · Raleigh',
      heading: 'Odoo Freshdesk Integration in Raleigh',
      description:
        'Subscription support teams often need current account and billing context while working in Freshdesk. Syntecho configures Odoo Freshdesk integration in Raleigh so relevant Odoo subscription and invoice data can be surfaced in the Freshdesk workflow, with selected customer and ticket data exchanged where the plan, APIs, and connector setup support it.',
      bullets: [
        'Ticket and contact data mapped between Freshdesk and Odoo in the directions required by the workflow',
        'Subscription status and recent invoice context from Odoo surfaced in Freshdesk through the configured integration',
        'Freshdesk tickets linked to the relevant Odoo contact or subscription, with selected updates mapped in the required direction',
      ],
      ctaLabel: 'Talk to Us About Your Freshdesk + Odoo Setup',
      ctaMicrocopy: 'Ticket sync · Odoo context',
      trustStats: [
        { value: 'Sync Mapping', label: 'Tickets & Contacts', valueClassName: 'text-base md:text-lg' },
        { value: 'Freshdesk Context', label: 'Subscription & Invoices', valueClassName: 'text-base md:text-lg' },
        { value: 'Shared Customer Context', label: 'Support + CRM', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'Configured around the tickets your support team handles most often, with support after rollout.',
    },
    trustLine:
      'We connect Freshdesk and Odoo so relevant customer, subscription, billing, and ticket context can be available in the support workflow.',
    painPoints: {
      title: 'When Freshdesk and Odoo Do not Talk',
      description:
        'Picture a Raleigh specialty coffee roaster with a few thousand monthly subscribers. Customers write in to skip a shipment or ask about a charge. The relevant subscription and billing details are managed in Odoo, so agents switch tabs and search by email. If the records do not match cleanly or updates are not shared between systems, the next agent may not have the previous account context.',
      items: [
        {
          title: 'No customer context.',
          description:
            'Agents cannot see relevant subscription or invoice details from the Freshdesk ticket.',
        },
        {
          title: 'Tickets are not linked.',
          description:
            'A Freshdesk ticket has no direct connection to the relevant Odoo contact or subscription.',
        },
        {
          title: 'Double data entry.',
          description:
            'Address and email changes may be entered in both systems, creating opportunities for the records to diverge.',
        },
        {
          title: 'Separate systems.',
          description:
            'Support works in Freshdesk while subscription and billing data are managed in Odoo, without shared account context.',
        },
      ],
      footer:
        'Connecting the systems can surface relevant Odoo account context in Freshdesk and synchronize selected customer or ticket data where the available APIs and connector setup support it.',
    },
    businessServices: odooFreshdeskCityServices('raleigh', 'Raleigh'),
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'Built Around Your Most Common Tickets',
          description:
            'We start with the questions customers ask most often and configure the integration around the Odoo data needed to support those workflows.',
        },
        {
          title: 'On Freshdesk and Odoo APIs',
          description:
            'We use the Freshdesk REST API and Odoo APIs, or extend an existing connector app where it covers part of the required workflow.',
        },
        {
          title: 'Fitted to Your Plan and Edition',
          description:
            'Freshdesk API access and rate limits depend on the plan, while Odoo Subscriptions availability depends on the Odoo edition and version in use. We confirm those constraints before defining the integration scope.',
        },
        {
          title: 'Supported Setup',
          description:
            'Ownership of the configuration and any custom code is defined in your contract. Freshdesk and Odoo licenses remain your subscriptions with each vendor, and we support the setup after rollout.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'The process has five steps, with the integration tested in a test environment before rollout.',
      steps: [
        { number: '01', title: 'Discovery', description: 'We review your Freshdesk plan, Odoo edition, subscription workflow, and the ticket types your team handles most often. Deliverable: scope.' },
        { number: '02', title: 'Design', description: 'We define which records exchange data, in which direction, and how fields map between systems. Deliverable: integration plan.' },
        { number: '03', title: 'Build & Configure', description: 'We configure the Freshdesk and Odoo integration in a test environment. Deliverable: working integration.' },
        { number: '04', title: 'Test & Deploy', description: 'We test representative ticket, account-context, and data-mapping scenarios end to end before rollout. Deliverable: deployed, documented setup.' },
        { number: '05', title: 'Support', description: 'We make configuration adjustments as needed and review the integration after relevant Freshdesk or Odoo changes. Deliverable: support and notes.' },
      ],
    },
    techStack: {
      title: 'How It Connects',
      tabs: [
        { label: 'Freshdesk Side', items: ['Freshdesk REST API', 'Tickets', 'Contacts', 'Webhooks from automation rules where supported by the plan'] },
        { label: 'Odoo Side', items: ['Contacts', 'Subscriptions where available in the edition and version in use', 'Invoicing', 'XML-RPC or JSON-RPC API access'] },
        { label: 'Connector', items: ['Email-based matching rules', 'Field mapping', 'Direction-specific sync logic', 'Record linking'] },
        { label: 'Editions', items: ['Odoo Community or Enterprise, with feature availability dependent on edition and version', 'Freshdesk under your plan'] },
        { label: 'Support', items: ['Configuration documentation', 'Post-rollout maintenance'] },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        { question: 'What happens when Freshdesk is connected to Odoo?', answer: 'Connecting Freshdesk and Odoo allows selected customer and ticket data to be exchanged between the systems, while relevant Odoo subscription and invoice context can be surfaced in Freshdesk through the configured integration. Other Odoo connectors and custom modules fall under Odoo development and integration.' },
        { question: 'What is included?', answer: 'The integration can include ticket and contact sync in the required directions, Odoo subscription and invoice context in Freshdesk, links from tickets to Odoo records, and selected status or activity mappings.' },
        { question: 'How is it connected?', answer: 'The integration uses the Freshdesk REST API and Odoo XML-RPC or JSON-RPC APIs, either through a custom connector or by extending an existing connector app where appropriate.' },
        { question: 'Will it work with our Freshdesk plan and Odoo version?', answer: 'It depends on the Freshdesk plan, API access, rate limits, Odoo version, and Odoo edition. We confirm those constraints during discovery and do not promise compatibility before the required access and features are verified.' },
        { question: 'Do we own the setup and any custom code?', answer: 'Ownership of the configuration and any custom connector code is defined in your contract, while Freshdesk and Odoo licenses, including Enterprise where applicable, remain your subscriptions with each vendor.' },
        { question: 'Do you work with Raleigh teams?', answer: 'Yes. We work with support and customer success teams across the Research Triangle that use Odoo and Freshdesk. On-site sessions can be arranged.' },
        { question: 'How do we start?', answer: 'We start with a discovery call about your Freshdesk plan, required API access, Odoo edition, subscription workflow, and current support process. We then configure and test the integration in a test environment before rollout.' },
      ],
    },
    finalCta: {
      title: 'Connect Freshdesk and Odoo in Raleigh',
      description:
        'Tell us your Freshdesk plan and Odoo edition. We will scope the integration around how your support team works.',
      ctaLabel: 'Talk to Us About Your Freshdesk + Odoo Setup',
    },
  }),
  nashville: buildPage({
    hero: {
      breadcrumbLabel: 'Odoo × Freshdesk Integration · Nashville',
      badge: 'Odoo × Freshdesk Integration · Nashville',
      heading: 'Odoo Freshdesk Integration in Nashville',
      description:
        'Customer care teams often need delivery and billing context while working in Freshdesk. Syntecho configures Odoo Freshdesk integration in Nashville so relevant Odoo order, delivery, and invoice data can be surfaced in the Freshdesk workflow, with tickets linked to the appropriate Odoo record where the configured integration supports it.',
      bullets: [
        'Ticket and contact data mapped between Freshdesk and Odoo in the directions required by the workflow',
        'Delivery and invoice context from Odoo surfaced in Freshdesk through the configured integration',
        'Freshdesk tickets linked to relevant Odoo sales orders, with selected status changes mapped in the required direction',
      ],
      ctaLabel: 'Talk to Us About Your Freshdesk + Odoo Setup',
      ctaMicrocopy: 'Ticket sync · Odoo context',
      trustStats: [
        { value: 'Sync Mapping', label: 'Tickets & Contacts', valueClassName: 'text-base md:text-lg' },
        { value: 'Freshdesk Context', label: 'Orders & Invoices', valueClassName: 'text-base md:text-lg' },
        { value: 'Shared Customer Context', label: 'Support + CRM', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'Configured around how your customer care team handles delivery and billing questions, with support after rollout.',
    },
    trustLine:
      'We connect Freshdesk and Odoo so relevant customer, order, billing, and ticket context can be available in the support workflow.',
    painPoints: {
      title: 'When Freshdesk and Odoo Do not Talk',
      description:
        'Picture a Nashville furniture retailer that sells through showrooms and its website, then delivers with its own crews. Many tickets ask about delivery timing or a remaining balance. The relevant order and billing details are managed in Odoo, so agents open the order in another tab while the customer waits. When an item arrives damaged, the agent records the claim in Freshdesk, and someone creates the replacement order in Odoo manually.',
      items: [
        {
          title: 'No customer context.',
          description:
            'Agents cannot see relevant delivery or invoice details from the Freshdesk ticket.',
        },
        {
          title: 'Tickets are not linked.',
          description:
            'A Freshdesk ticket has no direct connection to the relevant Odoo sales order.',
        },
        {
          title: 'Double data entry.',
          description:
            'Damage claims and address changes may need to be entered in both systems.',
        },
        {
          title: 'Separate systems.',
          description:
            'Customer care works in Freshdesk while order and delivery workflows are managed in Odoo, without shared context.',
        },
      ],
      footer:
        'Connecting the systems can surface relevant Odoo delivery and billing context in Freshdesk and map selected claim or order updates where the available APIs and connector setup support it.',
    },
    businessServices: odooFreshdeskCityServices('nashville', 'Nashville'),
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'Set Up for the Questions You Get Most',
          description:
            'We start with the questions customers ask most often and configure the integration around the Odoo data needed to support those workflows.',
        },
        {
          title: 'Running on Freshdesk and Odoo APIs',
          description:
            'We use the Freshdesk REST API and Odoo APIs, or extend an existing connector app where it covers part of the required workflow.',
        },
        {
          title: 'Plan and Edition Checked First',
          description:
            'Freshdesk API access and rate limits depend on the plan, while Odoo feature availability depends on version and edition. We confirm those constraints before defining the integration scope.',
        },
        {
          title: 'Supported Setup',
          description:
            'Ownership of the configuration and any custom code is defined in your contract. Freshdesk and Odoo licenses remain your subscriptions with each vendor, and we support the setup after rollout.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'The process has five steps, with the integration tested in a test environment before rollout.',
      steps: [
        { number: '01', title: 'Discovery', description: 'We review your Freshdesk plan, Odoo edition, delivery and billing workflow, and the ticket types your team handles most often. Deliverable: scope.' },
        { number: '02', title: 'Design', description: 'We define which records exchange data, in which direction, and which Odoo data agents need in Freshdesk. Deliverable: integration plan.' },
        { number: '03', title: 'Build & Configure', description: 'We configure the Freshdesk and Odoo integration in a test environment. Deliverable: working integration.' },
        { number: '04', title: 'Test & Deploy', description: 'We test representative delivery, billing, and record-linking scenarios end to end before rollout. Deliverable: deployed, documented setup.' },
        { number: '05', title: 'Support', description: 'We make configuration adjustments as needed and review the integration after relevant Freshdesk or Odoo changes. Deliverable: support and notes.' },
      ],
    },
    techStack: {
      title: 'How It Connects',
      tabs: [
        { label: 'Freshdesk Side', items: ['Freshdesk REST API', 'Tickets', 'Contacts', 'Webhooks from automation rules where supported by the plan'] },
        { label: 'Odoo Side', items: ['Contacts', 'Sales', 'Invoicing', 'XML-RPC or JSON-RPC API access'] },
        { label: 'Connector', items: ['Order matching', 'Field mapping', 'Direction-specific sync logic', 'Record linking'] },
        { label: 'Editions', items: ['Odoo Community or Enterprise, with feature availability dependent on edition and version', 'Freshdesk under your plan'] },
        { label: 'Support', items: ['Configuration documentation', 'Post-rollout maintenance'] },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        { question: 'What changes once Freshdesk and Odoo are connected?', answer: 'Connecting Freshdesk and Odoo allows selected customer and ticket data to be exchanged between the systems, while relevant Odoo order, delivery, and invoice context can be surfaced in Freshdesk through the configured integration. Other Odoo connectors and custom modules fall under Odoo development and integration.' },
        { question: 'What exactly is included?', answer: 'The integration can include ticket and contact sync in the required directions, Odoo order and invoice context in Freshdesk, links from tickets to Odoo sales orders, and selected status or activity mappings.' },
        { question: 'How do the two systems connect?', answer: 'The integration uses the Freshdesk REST API and Odoo XML-RPC or JSON-RPC APIs, either through a custom connector or by extending an existing connector app where appropriate.' },
        { question: 'Will it work with our plan and version?', answer: 'It depends on the Freshdesk plan, API access, rate limits, Odoo version, and Odoo edition. We confirm those constraints during discovery and do not promise compatibility before the required access and features are verified.' },
        { question: 'Do we own the setup and any custom code?', answer: 'Ownership of the configuration and any custom connector code is defined in your contract, while Freshdesk and Odoo licenses, including Enterprise where applicable, remain your subscriptions with each vendor.' },
        { question: 'Do you work with Nashville teams?', answer: 'Yes. We work with customer care and success teams across Middle Tennessee that use Odoo and Freshdesk. On-site sessions can be arranged.' },
        { question: 'How do we start?', answer: 'We start with a discovery call about your Freshdesk plan, required API access, Odoo edition, delivery and billing workflow, and current support process. We then configure and test the integration in a test environment before rollout.' },
      ],
    },
    finalCta: {
      title: 'Connect Freshdesk and Odoo in Nashville',
      description:
        'Let us know your Freshdesk plan and Odoo edition. We will scope the integration around how your support team works.',
      ctaLabel: 'Talk to Us About Your Freshdesk + Odoo Setup',
    },
  }),
  'west-palm-beach': buildPage({
    hero: {
      breadcrumbLabel: 'Odoo × Freshdesk Integration · West Palm Beach',
      badge: 'Odoo × Freshdesk Integration · West Palm Beach',
      heading: 'Odoo Freshdesk Integration in West Palm Beach',
      description:
        'Homeowners waiting on an installation need clear project and billing context. Syntecho configures Odoo Freshdesk integration in West Palm Beach so relevant Odoo project and invoice data can be surfaced in the Freshdesk workflow, with selected customer and ticket data exchanged where the plan, APIs, and connector setup support it.',
      bullets: [
        'Ticket and contact data mapped between Freshdesk and Odoo in the directions required by the workflow',
        'Project and invoice context from Odoo surfaced in Freshdesk through the configured integration',
        'Freshdesk tickets linked to the relevant Odoo project or customer record',
      ],
      ctaLabel: 'Talk to Us About Your Freshdesk + Odoo Setup',
      ctaMicrocopy: 'Ticket sync · Odoo context',
      trustStats: [
        { value: 'Sync Mapping', label: 'Tickets & Contacts', valueClassName: 'text-base md:text-lg' },
        { value: 'Freshdesk Context', label: 'Projects & Invoices', valueClassName: 'text-base md:text-lg' },
        { value: 'Shared Customer Context', label: 'Support + CRM', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'Configured around how your coordinators handle project questions, with support after rollout.',
    },
    trustLine:
      'We connect Freshdesk and Odoo so relevant customer, project, billing, and ticket context can be available in the support workflow.',
    painPoints: {
      title: 'When Freshdesk and Odoo Do not Talk',
      description:
        'Picture a West Palm Beach solar installer running dozens of residential jobs at once. Each installation moves through permitting and inspection in Odoo Project, while homeowners send questions through Freshdesk. Coordinators switch to Odoo to review the project status and then summarize it manually. Billing questions may also involve accounting, while the Freshdesk ticket does not necessarily contain the resulting project or billing context.',
      items: [
        {
          title: 'No customer context.',
          description:
            'Coordinators cannot see relevant project or invoice details from the Freshdesk ticket.',
        },
        {
          title: 'Tickets are not linked.',
          description:
            'A Freshdesk ticket has no direct connection to the relevant Odoo project or customer record.',
        },
        {
          title: 'Double data entry.',
          description:
            'New homeowner details may need to be entered separately in Freshdesk and Odoo.',
        },
        {
          title: 'Separate systems.',
          description:
            'The help desk works in Freshdesk while project managers update Odoo, without shared project and customer context.',
        },
      ],
      footer:
        'Connecting the systems can surface relevant Odoo project context in Freshdesk and synchronize selected customer or ticket data where the available APIs and connector setup support it.',
    },
    businessServices: odooFreshdeskCityServices('west-palm-beach', 'West Palm Beach'),
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'Tuned to Project-Based Support',
          description:
            'We configure ticket-to-project mapping around how project-based service workflows are structured in Odoo.',
        },
        {
          title: 'Standard APIs on Both Sides',
          description:
            'We use the Freshdesk REST API and Odoo XML-RPC or JSON-RPC APIs, or extend an existing connector app where it covers part of the required workflow.',
        },
        {
          title: 'Plan and Edition Verified Up Front',
          description:
            'Freshdesk API access and rate limits depend on the plan, while Odoo feature availability depends on version and edition. We confirm those constraints before defining the integration scope.',
        },
        {
          title: 'Supported Setup',
          description:
            'Ownership of the configuration and any custom code is defined in your contract. Freshdesk and Odoo licenses remain your subscriptions with each vendor, and we support the setup after rollout.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'The process has five steps, with the integration tested in a test environment before rollout.',
      steps: [
        { number: '01', title: 'Discovery', description: 'We review your Freshdesk plan, Odoo edition, project workflow, and the questions homeowners send most often. Deliverable: scope.' },
        { number: '02', title: 'Design', description: 'We define which records exchange data, in which direction, and how Freshdesk fields map to Odoo Project and customer records. Deliverable: integration plan.' },
        { number: '03', title: 'Build & Configure', description: 'We configure the Freshdesk and Odoo integration in a test environment. Deliverable: working integration.' },
        { number: '04', title: 'Test & Deploy', description: 'We test representative project, billing, and record-linking scenarios end to end before rollout. Deliverable: deployed, documented setup.' },
        { number: '05', title: 'Support', description: 'We make configuration adjustments as needed and review the integration after relevant Freshdesk or Odoo changes. Deliverable: support and notes.' },
      ],
    },
    techStack: {
      title: 'How It Connects',
      tabs: [
        { label: 'Freshdesk Side', items: ['Freshdesk REST API', 'Tickets', 'Contacts', 'Automation-rule webhooks where supported by the plan'] },
        { label: 'Odoo Side', items: ['Contacts', 'Project', 'Invoicing', 'XML-RPC or JSON-RPC API access'] },
        { label: 'Connector', items: ['Project matching rules', 'Field mapping', 'Direction-specific sync logic', 'Record linking'] },
        { label: 'Editions', items: ['Odoo Community or Enterprise, with feature availability dependent on edition and version', 'Freshdesk under your plan'] },
        { label: 'Support', items: ['Configuration documentation', 'Post-rollout maintenance'] },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        { question: 'What does linking Freshdesk with Odoo give us?', answer: 'Connecting Freshdesk and Odoo allows selected customer and ticket data to be exchanged between the systems, while relevant Odoo project and invoice context can be surfaced in Freshdesk through the configured integration. Other Odoo connectors and custom modules fall under Odoo development and integration.' },
        { question: 'What is in the integration?', answer: 'The integration can include ticket and contact sync in the required directions, Odoo project and invoice context in Freshdesk, links from tickets to Odoo projects or customer records, and selected status or activity mappings.' },
        { question: 'How are the two systems connected?', answer: 'The integration uses the Freshdesk REST API and Odoo XML-RPC or JSON-RPC APIs, either through a custom connector or by extending an existing connector app where appropriate.' },
        { question: 'Will it run on our plan and version?', answer: 'It depends on the Freshdesk plan, API access, rate limits, Odoo version, and Odoo edition. We confirm those constraints during discovery and do not promise compatibility before the required access and features are verified.' },
        { question: 'Who owns the setup and the code?', answer: 'Ownership of the configuration and any custom connector code is defined in your contract, while Freshdesk and Odoo licenses, including Enterprise where applicable, remain your subscriptions with each vendor.' },
        { question: 'Do you work with West Palm Beach teams?', answer: 'Yes. Our office is in downtown West Palm Beach, and we work with support and project teams that use Odoo and Freshdesk. On-site sessions can be arranged.' },
        { question: 'How do we start?', answer: 'We start with a discovery call about your Freshdesk plan, required API access, Odoo edition, project workflow, and current support process. We then configure and test the integration in a test environment before rollout.' },
      ],
    },
    finalCta: {
      title: 'Connect Freshdesk and Odoo in West Palm Beach',
      description:
        'Send over your Freshdesk plan and Odoo edition, and we will scope the integration around how your support team works.',
      ctaLabel: 'Talk to Us About Your Freshdesk + Odoo Setup',
    },
  }),
}

function odooGoogleCityServices(
  citySlug: string,
  cityName: string,
): OdooIntegrationPageConfig['businessServices'] {
  return {
    title: `Odoo Productivity & Collaboration Integrations in ${cityName}`,
    description:
      `Beyond Odoo Google integration — the communication, CRM, productivity, collaboration, and Odoo development services that help ${cityName} businesses connect teams, customer data, and everyday operations.`,
    items: [
      {
        title: 'Odoo Integration',
        description:
          'Connect Odoo with productivity, communication, CRM, accounting, ecommerce, and business platforms.',
        href: `/odoo-integration/${citySlug}`,
        icon: Database,
      },
      {
        title: 'Odoo Development',
        description:
          'Customize Odoo modules, workflows, dashboards, and business processes around connected workplace tools.',
        href: `/odoo-development/${citySlug}`,
        icon: Building2,
      },
      {
        title: 'Odoo Microsoft 365 Integration',
        description:
          'Connect Odoo with Microsoft email, calendars, documents, productivity applications, and business workflows.',
        href: `/odoo-integration/microsoft-365/${citySlug}`,
        icon: Cloud,
      },
      {
        title: 'Odoo Slack Integration',
        description:
          'Synchronize Odoo events, notifications, tasks, and operational updates with Slack collaboration channels.',
        href: `/odoo-integration/slack/${citySlug}`,
        icon: Briefcase,
      },
      {
        title: 'Odoo HubSpot Integration',
        description:
          'Connect HubSpot contacts, leads, deals, and customer activity with Odoo CRM and operational workflows.',
        href: `/odoo-integration/hubspot/${citySlug}`,
        icon: ShieldCheck,
      },
      {
        title: 'Odoo 3CX Integration',
        description:
          'Connect business calls, contacts, and communication activity with Odoo customer and operational data.',
        href: `/odoo-integration/3cx/${citySlug}`,
        icon: Users,
      },
    ],
  }
}

export const odooIntegrationGoogleCityPages = {
  orlando: buildPage({
    hero: {
      breadcrumbLabel: 'Odoo × Google Integration · Orlando',
      badge: 'Odoo × Google Integration · Orlando',
      heading: 'Odoo Google Integration in Orlando',
      description:
        'Your team may schedule meetings in Google Calendar and handle client email in Gmail while the sales pipeline lives in Odoo. Syntecho configures Odoo Google integration in Orlando so Google Calendar and Odoo can synchronize in both directions, while email, contact, and file workflows can be connected where the selected Odoo and Google setup supports them.',
      bullets: [
        'Two-way Google Calendar and Odoo calendar synchronization',
        'Gmail messages logged to relevant Odoo CRM records through the configured Gmail workflow',
        'Contact data synchronized where required, with Google Drive files linked to relevant Odoo records',
      ],
      ctaLabel: 'Talk to Us About Your Google + Odoo Setup',
      ctaMicrocopy: 'Calendar · Gmail · Drive',
      trustStats: [
        { value: 'Calendar Sync', label: 'Google ↔ Odoo', valueClassName: 'text-base md:text-lg' },
        { value: 'Gmail & Drive', label: 'Email Logging · File Links', valueClassName: 'text-base md:text-lg' },
        { value: 'Contacts', label: 'Configured Sync', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'Configured around how your sales and office teams use Google Workspace and Odoo, with support after rollout.',
    },
    trustLine:
      'We connect Google Workspace and Odoo so calendar, email, contact, and file context can be available in the workflows your team uses.',
    painPoints: {
      title: 'When Google and Odoo Drift Apart',
      description:
        'Picture an Orlando event venue whose sales team books property tours in Google Calendar while leads are managed in Odoo CRM. Without calendar synchronization, a tour created in Google may not appear in Odoo. Client conversations may remain in Gmail rather than being logged to the CRM, while signed contracts stored in Google Drive may not be linked to the relevant Odoo record.',
      items: [
        {
          title: 'Calendars disagree.',
          description:
            'Without synchronization, events created in Google Calendar and Odoo remain separate.',
        },
        {
          title: 'Email is not logged.',
          description:
            'Relevant Gmail conversations may remain outside the Odoo CRM record.',
        },
        {
          title: 'Files live apart.',
          description:
            'Google Drive documents may have no direct link to the relevant Odoo lead or customer.',
        },
        {
          title: 'Contacts duplicate.',
          description:
            'Customer details can exist separately in Google Contacts and Odoo when no synchronization rules are configured.',
        },
      ],
      footer:
        'Connecting the systems can synchronize Google Calendar and Odoo while adding configured email, contact, and file workflows where required.',
    },
    businessServices: odooGoogleCityServices('orlando', 'Orlando'),
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'Set Up Around How Your Team Books',
          description:
            'We review how your team schedules meetings and configure Google Calendar and Odoo synchronization around that workflow.',
        },
        {
          title: "Odoo's Own Google Features First",
          description:
            "We start with Odoo's Google Calendar synchronization and Gmail plugin where they fit the workflow. Custom Google Workspace API work can cover additional requirements such as linking Drive files to Odoo records.",
        },
        {
          title: 'Scoped to What You Use',
          description:
            'We confirm which Google services are required and review your Google Workspace setup and Odoo version before defining scope. Google Calendar synchronization requires a Google Cloud project and OAuth client configured in your Google account.',
        },
        {
          title: 'Supported Setup',
          description:
            'Ownership of the configuration and any custom code is defined in your contract. Google Workspace and Odoo accounts remain your subscriptions with each vendor, and we support the setup after rollout.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'The process has five steps, with the integration tested on a test database before rollout.',
      steps: [
        { number: '01', title: 'Discovery', description: 'We review the Google services you use, your Workspace setup, and your Odoo version and edition. Deliverable: scope.' },
        { number: '02', title: 'Design', description: 'We define which data exchanges are required, their direction, and the OAuth permissions needed. Deliverable: integration plan.' },
        { number: '03', title: 'Build & Configure', description: 'We configure the Google Cloud project, OAuth client, and Odoo integration settings on a test setup. Deliverable: working integration.' },
        { number: '04', title: 'Test & Deploy', description: 'We test the calendar, email, contact, or file workflows included in scope before rollout. Deliverable: deployed, documented setup.' },
        { number: '05', title: 'Support', description: 'We make configuration adjustments as needed and review the integration after relevant Google or Odoo changes. Deliverable: support and notes.' },
      ],
    },
    techStack: {
      title: 'How It Connects',
      tabs: [
        { label: 'Google Side', items: ['Calendar API where required', 'Gmail API where required', 'Drive API where required', 'People API where required', 'OAuth 2.0'] },
        { label: 'Odoo Side', items: ['CRM', 'Calendar', 'Contacts', 'XML-RPC or JSON-RPC API access'] },
        { label: 'Connector', items: ['Field mapping', 'OAuth token handling', 'Record linking', 'Custom synchronization logic where required'] },
        { label: 'Editions / Plans', items: ['Odoo Community or Enterprise, with feature availability dependent on version and edition', 'Google Workspace under your plan'] },
        { label: 'Support', items: ['Configuration and OAuth documentation', 'Post-rollout maintenance'] },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        { question: 'What does connecting Google Workspace and Odoo do?', answer: 'Connecting Google Workspace and Odoo can synchronize Google Calendar and Odoo in both directions, while email, contact, and file workflows can be connected where the selected APIs, OAuth permissions, and Odoo setup support them. Other Odoo connectors and custom modules fall under Odoo development and integration.' },
        { question: 'Which Google services can you connect?', answer: 'The scope can include Google Calendar, Gmail, Google Contacts, and Drive, with Google Sheets export or Google sign-in added where required and supported. We confirm the final service list during discovery.' },
        { question: 'How does it connect?', answer: "The integration uses Odoo's Google features where they fit, plus Google Workspace APIs with OAuth 2.0 and Odoo API access for custom requirements. Google Calendar synchronization requires a Google Cloud project and OAuth client configured in your Google account." },
        { question: 'Will it work with our Workspace plan and Odoo version?', answer: 'It depends on your Google OAuth configuration, the services in scope, and your Odoo version and edition. We confirm the required Google Cloud and OAuth setup, permissions, and Odoo capabilities during discovery before defining the final integration scope.' },
        { question: 'Do we own the setup and any custom code?', answer: 'Ownership of the configuration and any custom connector code is defined in your contract, while Google Workspace and Odoo accounts, including Enterprise where applicable, remain your subscriptions with each vendor.' },
        { question: 'Do you work with Orlando teams?', answer: 'Yes. We work with teams across Central Florida that use Odoo and Google Workspace. On-site sessions can be arranged.' },
        { question: 'How do we start?', answer: 'We start with a discovery call about the Google services you use, your Workspace setup, and your Odoo version and edition. We then configure and test the integration before rollout.' },
      ],
    },
    finalCta: {
      title: 'Connect Google and Odoo in Orlando',
      description:
        'Tell us which Google services you use and your Odoo edition. We will scope the integration around how your team works.',
      ctaLabel: 'Talk to Us About Your Google + Odoo Setup',
    },
  }),
  tampa: buildPage({
    hero: {
      breadcrumbLabel: 'Odoo × Google Integration · Tampa',
      badge: 'Odoo × Google Integration · Tampa',
      heading: 'Odoo Google Integration in Tampa',
      description:
        'Technicians may use Google Calendar on their phones while dispatch plans visits in Odoo. Syntecho configures Odoo Google integration in Tampa so Google Calendar and Odoo can synchronize scheduled visits in both directions, while email and file workflows can be connected where the selected setup supports them.',
      bullets: [
        'Two-way synchronization between Odoo appointments and Google Calendar, with user mapping configured as required',
        'Relevant Gmail messages logged to Odoo records through the configured Gmail workflow',
        'Google Drive files linked to relevant Odoo records through custom integration where required',
      ],
      ctaLabel: 'Talk to Us About Your Google + Odoo Setup',
      ctaMicrocopy: 'Calendar · Gmail · Drive',
      trustStats: [
        { value: 'Calendar Sync', label: 'Google ↔ Odoo', valueClassName: 'text-base md:text-lg' },
        { value: 'Gmail & Drive', label: 'Email Logging · File Links', valueClassName: 'text-base md:text-lg' },
        { value: 'Contacts', label: 'Configured Sync', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'Configured around how your dispatchers and field staff use Google Calendar and Odoo, with support after rollout.',
    },
    trustLine:
      'We connect Google Workspace and Odoo so calendar, email, contact, and file context can be available in the workflows your team uses.',
    painPoints: {
      title: 'When Google and Odoo Drift Apart',
      description:
        "Picture a Tampa pest control company with a dozen technicians on the road. Dispatch builds the day's visits in Odoo, then copies them into technicians' Google Calendars manually. When a customer requests a reschedule by email, the change remains in Gmail unless someone updates Odoo and the technician's calendar. Inspection photos are uploaded to Drive without a direct link to the relevant Odoo record.",
      items: [
        {
          title: 'Calendars disagree.',
          description:
            'Without synchronization, visits planned in Odoo need to be entered separately in Google Calendar.',
        },
        {
          title: 'Email is not logged.',
          description:
            'Reschedule requests can remain in Gmail without being reflected in the Odoo record.',
        },
        {
          title: 'Files live apart.',
          description:
            'Photos and reports in Google Drive may have no direct link to the relevant Odoo customer or visit record.',
        },
        {
          title: 'Contacts duplicate.',
          description:
            'Customer details can differ between personal or Google contacts and Odoo when no synchronization rules are configured.',
        },
      ],
      footer:
        'Connecting the systems can synchronize Google Calendar and Odoo in both directions, with user mapping and additional email, contact, or file workflows configured where required.',
    },
    businessServices: odooGoogleCityServices('tampa', 'Tampa'),
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'Built for Teams in the Field',
          description:
            'We review how dispatch assigns work and configure calendar synchronization and user mapping around that workflow.',
        },
        {
          title: 'Native Odoo Features, Then Custom',
          description:
            "We start with Odoo's Google Calendar synchronization and Gmail plugin where they fit the workflow. Custom Google Workspace API work can cover additional requirements such as linking Drive files to Odoo records.",
        },
        {
          title: 'Checked Against Your Setup',
          description:
            'We confirm your Google Workspace configuration and Odoo version before defining scope. Google Calendar synchronization requires a Google Cloud project and OAuth client configured in your Google account, with access governed by the applicable OAuth consent-screen settings.',
        },
        {
          title: 'Supported Setup',
          description:
            'Ownership of the configuration and any custom code is defined in your contract. Google Workspace and Odoo accounts remain your subscriptions with each vendor, and we support the setup after rollout.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'The process has five steps, with the integration tested on a test database before rollout.',
      steps: [
        { number: '01', title: 'Discovery', description: 'We review the Google services you use, your Workspace setup, and your Odoo version and edition. Deliverable: scope.' },
        { number: '02', title: 'Design', description: 'We define which data exchanges are required, their direction, user mapping where needed, and the OAuth permissions involved. Deliverable: integration plan.' },
        { number: '03', title: 'Build & Configure', description: 'We configure the Google Cloud project, OAuth client, and Odoo integration settings on a test setup. Deliverable: working integration.' },
        { number: '04', title: 'Test & Deploy', description: 'We test the calendar, email, contact, or file workflows included in scope before rollout. Deliverable: deployed, documented setup.' },
        { number: '05', title: 'Support', description: 'We make configuration adjustments as needed and review the integration after relevant Google or Odoo changes. Deliverable: support and notes.' },
      ],
    },
    techStack: {
      title: 'How It Connects',
      tabs: [
        { label: 'Google Side', items: ['Calendar API where required', 'Gmail API where required', 'Drive API where required', 'People API where required', 'OAuth 2.0'] },
        { label: 'Odoo Side', items: ['Calendar', 'Contacts', 'Sales', 'XML-RPC or JSON-RPC API access'] },
        { label: 'Connector', items: ['User calendar mapping', 'OAuth token handling', 'Record linking', 'Custom synchronization logic where required'] },
        { label: 'Editions / Plans', items: ['Odoo Community or Enterprise, with feature availability dependent on version and edition', 'Google Workspace under your plan'] },
        { label: 'Support', items: ['OAuth and configuration documentation', 'Post-rollout maintenance'] },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        { question: 'What happens when Google Workspace is connected to Odoo?', answer: 'Connecting Google Workspace and Odoo can synchronize Google Calendar and Odoo in both directions, while email, contact, and file workflows can be connected where the selected APIs, OAuth permissions, and Odoo setup support them. Other Odoo connectors and custom modules fall under Odoo development and integration.' },
        { question: 'Which Google services do you connect?', answer: 'The scope can include Google Calendar, Gmail, and Drive, with Google Contacts, Google Sheets export, or Google sign-in added where required and supported. We confirm the final service list during discovery.' },
        { question: 'How is it connected?', answer: "We use Odoo's Google Calendar synchronization and Gmail plugin where they fit the workflow. Additional requirements can use Google Workspace APIs with OAuth 2.0 and Odoo API access." },
        { question: 'Will it work with our setup?', answer: 'It depends on your Google OAuth configuration, the services in scope, and your Odoo version and edition. We confirm the required Google Cloud and OAuth setup, permissions, and Odoo capabilities during discovery before defining the final integration scope.' },
        { question: 'Who owns the setup and any custom code?', answer: 'Ownership of the configuration and any custom connector code is defined in your contract, while Google Workspace and Odoo accounts, including Enterprise where applicable, remain your subscriptions with each vendor.' },
        { question: 'Do you work with Tampa teams?', answer: 'Yes. We work with field and office teams across Tampa Bay that use Odoo and Google Workspace. On-site sessions can be arranged.' },
        { question: 'How do we start?', answer: 'We start with a discovery call about the Google services you use, your Workspace setup, and your Odoo version and edition. We then configure and test the integration before rollout.' },
      ],
    },
    finalCta: {
      title: 'Connect Google and Odoo in Tampa',
      description:
        'Let us know which Google services you use and your Odoo edition. We will scope the integration around how your team works.',
      ctaLabel: 'Talk to Us About Your Google + Odoo Setup',
    },
  }),
  raleigh: buildPage({
    hero: {
      breadcrumbLabel: 'Odoo × Google Integration · Raleigh',
      badge: 'Odoo × Google Integration · Raleigh',
      heading: 'Odoo Google Integration in Raleigh',
      description:
        'Recruiters may schedule interviews in Google Calendar and communicate with candidates in Gmail while the hiring pipeline is managed in Odoo. Syntecho configures Odoo Google integration in Raleigh so Google Calendar and Odoo can synchronize in both directions, while candidate email and file workflows can be connected where the selected Odoo and Google setup supports them.',
      bullets: [
        'Two-way synchronization between Google Calendar and Odoo calendar events',
        'Relevant Gmail messages logged to Odoo records through the configured Gmail workflow',
        'Google Drive files linked to relevant Odoo applicant or contact records through custom integration where required',
      ],
      ctaLabel: 'Talk to Us About Your Google + Odoo Setup',
      ctaMicrocopy: 'Calendar · Gmail · Drive',
      trustStats: [
        { value: 'Calendar Sync', label: 'Google ↔ Odoo', valueClassName: 'text-base md:text-lg' },
        { value: 'Gmail & Drive', label: 'Email Logging · File Links', valueClassName: 'text-base md:text-lg' },
        { value: 'Contacts', label: 'Configured Sync', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'Configured around how your recruiters and account managers use Google Workspace and Odoo, with support after rollout.',
    },
    trustLine:
      'We connect Google Workspace and Odoo so calendar, email, contact, and file context can be available in recruiting and client workflows.',
    painPoints: {
      title: 'When Google and Odoo Drift Apart',
      description:
        'Picture a Raleigh staffing firm placing engineers and lab technicians with local employers. Recruiters book interviews in Google Calendar while the applicant pipeline is managed in Odoo. Without synchronization, interview events and applicant records can diverge. Candidate conversations may remain in Gmail, while resumes and signed offers stored in Google Drive may not be linked to the relevant applicant record.',
      items: [
        {
          title: 'Calendars disagree.',
          description:
            'Without synchronization, interview events created in Google Calendar and Odoo remain separate.',
        },
        {
          title: 'Email is not logged.',
          description:
            'Relevant candidate conversations may remain in Gmail instead of the Odoo record.',
        },
        {
          title: 'Files live apart.',
          description:
            'Resumes and offer documents in Google Drive may have no direct link to the relevant Odoo applicant record.',
        },
        {
          title: 'Contacts duplicate.',
          description:
            'Client or candidate details can exist separately in Google and Odoo when no synchronization rules are configured.',
        },
      ],
      footer:
        'Connecting the systems can synchronize Google Calendar and Odoo while adding configured email, contact, and file workflows around applicant or client records where required.',
    },
    businessServices: odooGoogleCityServices('raleigh', 'Raleigh'),
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'Set Up for How Your Team Schedules',
          description:
            'We review how interviews and meetings are scheduled and configure Google Calendar and Odoo synchronization around that workflow.',
        },
        {
          title: "Odoo's Built-In Google Tools First",
          description:
            "We start with Odoo's Google Calendar synchronization and Gmail plugin where they fit the workflow. Custom Google Workspace API work can cover additional requirements such as linking Drive files to Odoo applicant or contact records.",
        },
        {
          title: 'Confirmed Against Your Setup',
          description:
            'Google Calendar synchronization requires a Google Cloud project and OAuth client configured in your Google account. Access is governed by the applicable OAuth consent-screen and test-user settings. We confirm those requirements together with your Odoo version and edition before defining scope.',
        },
        {
          title: 'Supported Setup',
          description:
            'Ownership of the configuration and any custom code is defined in your contract. Google Workspace and Odoo accounts remain your subscriptions with each vendor, and we support the setup after rollout.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'The process has five steps, with the integration tested on a test setup before rollout.',
      steps: [
        { number: '01', title: 'Discovery', description: 'We review the Google services you use, your Workspace setup, and your Odoo version and edition. Deliverable: scope.' },
        { number: '02', title: 'Design', description: 'We define which data exchanges are required, their direction, applicant or contact mapping where needed, and the OAuth permissions involved. Deliverable: integration plan.' },
        { number: '03', title: 'Build & Configure', description: 'We configure the Google Cloud project, OAuth client, and Odoo integration settings on a test setup. Deliverable: working integration.' },
        { number: '04', title: 'Test & Deploy', description: 'We test the calendar, email, contact, or file workflows included in scope before rollout. Deliverable: deployed, documented setup.' },
        { number: '05', title: 'Support', description: 'We make configuration adjustments as needed and review the integration after relevant Google or Odoo changes. Deliverable: support and notes.' },
      ],
    },
    techStack: {
      title: 'How It Connects',
      tabs: [
        { label: 'Google Side', items: ['Calendar API where required', 'Gmail API where required', 'Drive API where required', 'People API where required', 'OAuth 2.0'] },
        { label: 'Odoo Side', items: ['Recruitment where available in the Odoo edition and version in use', 'Calendar', 'Contacts', 'XML-RPC or JSON-RPC API access'] },
        { label: 'Connector', items: ['Applicant and contact mapping', 'OAuth token handling', 'Record linking', 'Custom synchronization logic where required'] },
        { label: 'Editions / Plans', items: ['Odoo Community or Enterprise, with feature availability dependent on version and edition', 'Google Workspace under your plan'] },
        { label: 'Support', items: ['OAuth and configuration documentation', 'Post-rollout maintenance'] },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        { question: 'What do we get by linking Google Workspace with Odoo?', answer: 'Connecting Google Workspace and Odoo can synchronize Google Calendar and Odoo in both directions, while email, contact, and file workflows can be connected where the selected APIs, OAuth permissions, and Odoo setup support them. Other Odoo connectors and custom modules fall under Odoo development and integration.' },
        { question: 'Which Google services can you connect?', answer: 'The scope can include Google Calendar, Gmail, and Drive, with Google Contacts, Google Sheets export, or Google sign-in added where required and supported. We confirm the final service list during discovery.' },
        { question: 'How does the connection work?', answer: "We use Odoo's Google Calendar synchronization and Gmail plugin where they fit the workflow. Additional requirements can use Google Workspace APIs with OAuth 2.0 and Odoo API access." },
        { question: 'Will it work with our Workspace plan and Odoo version?', answer: 'It depends on your Google OAuth configuration, the services in scope, and your Odoo version and edition. We confirm the required Google Cloud and OAuth setup, permissions, and Odoo capabilities during discovery before defining the final integration scope.' },
        { question: 'Do we own the setup and any custom code?', answer: 'Ownership of the configuration and any custom connector code is defined in your contract, while Google Workspace and Odoo accounts, including Enterprise where applicable, remain your subscriptions with each vendor.' },
        { question: 'Do you work with Raleigh teams?', answer: 'Yes. We work with recruiting and office teams across the Research Triangle that use Odoo and Google Workspace. On-site sessions can be arranged.' },
        { question: 'How do we start?', answer: 'We start with a discovery call about the Google services you use, your Workspace setup, and your Odoo version and edition. We then configure and test the integration before rollout.' },
      ],
    },
    finalCta: {
      title: 'Connect Google and Odoo in Raleigh',
      description:
        'Share which Google services you use and your Odoo edition. We will scope the integration around how your team works.',
      ctaLabel: 'Talk to Us About Your Google + Odoo Setup',
    },
  }),
  nashville: buildPage({
    hero: {
      breadcrumbLabel: 'Odoo × Google Integration · Nashville',
      badge: 'Odoo × Google Integration · Nashville',
      heading: 'Odoo Google Integration in Nashville',
      description:
        'Field sales reps may use Google Calendar and Gmail on their phones while accounts and visit planning are managed in Odoo. Syntecho configures Odoo Google integration in Nashville so Google Calendar and Odoo can synchronize visits in both directions, while email, contact, and file workflows can be connected where the selected setup supports them.',
      bullets: [
        'Two-way synchronization between Odoo visits and Google Calendar, with rep mapping configured as required',
        'Relevant Gmail messages logged to Odoo records through the configured Gmail workflow',
        'Selected contact data synchronized between Google and Odoo where the workflow requires it',
      ],
      ctaLabel: 'Talk to Us About Your Google + Odoo Setup',
      ctaMicrocopy: 'Calendar · Gmail · Drive',
      trustStats: [
        { value: 'Calendar Sync', label: 'Google ↔ Odoo', valueClassName: 'text-base md:text-lg' },
        { value: 'Gmail & Drive', label: 'Email Logging · File Links', valueClassName: 'text-base md:text-lg' },
        { value: 'Contacts', label: 'Configured Sync', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'Configured around how field sales reps use Google Workspace and Odoo, with support after rollout.',
    },
    trustLine:
      'We connect Google Workspace and Odoo so calendar, email, contact, and file context can be available in the workflows your team uses.',
    painPoints: {
      title: 'When Google and Odoo Drift Apart',
      description:
        'Picture a Nashville specialty food distributor whose reps call on restaurants and independent grocers every week. The sales manager plans visits in Odoo while reps use Google Calendar on their phones. Without synchronization, the schedules can diverge. Buyer messages may remain in Gmail instead of the Odoo account, while Google Contacts on individual phones can differ from customer data in Odoo.',
      items: [
        {
          title: 'Calendars disagree.',
          description:
            'Without synchronization, visits planned in Odoo and changes made in Google Calendar remain separate.',
        },
        {
          title: 'Email is not logged.',
          description:
            'Relevant buyer messages may remain in Gmail instead of the Odoo account record.',
        },
        {
          title: 'Files live apart.',
          description:
            'Price sheets and signed agreements in Google Drive may have no direct link to the relevant Odoo account.',
        },
        {
          title: 'Contacts duplicate.',
          description:
            'Customer details can differ between Google Contacts and Odoo when no synchronization rules are configured.',
        },
      ],
      footer:
        'Connecting the systems can synchronize Google Calendar and Odoo in both directions, with rep mapping and additional email, contact, or file workflows configured where required.',
    },
    businessServices: odooGoogleCityServices('nashville', 'Nashville'),
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'Set Up for Reps on the Road',
          description:
            'We review how managers plan visits and how reps use Google Calendar, then configure synchronization and user mapping around that workflow.',
        },
        {
          title: 'Start With What Odoo Includes',
          description:
            "We start with Odoo's Google Calendar synchronization and Gmail plugin where they fit the workflow. Custom Google Workspace API work can cover additional requirements such as contact synchronization or Drive links.",
        },
        {
          title: 'Fitted to Your Workspace',
          description:
            'We confirm your Google Workspace setup and Odoo version before defining scope, including the Google Cloud project and OAuth client required for calendar synchronization.',
        },
        {
          title: 'Supported Setup',
          description:
            'Ownership of the configuration and any custom code is defined in your contract. Google Workspace and Odoo accounts remain your subscriptions with each vendor, and we support the setup after rollout.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'The process has five steps, with the integration tested on a test setup before rollout.',
      steps: [
        { number: '01', title: 'Discovery', description: 'We review how reps plan their week, the Google services in use, and your Odoo version and edition. Deliverable: scope.' },
        { number: '02', title: 'Design', description: 'We define which data exchanges are required, their direction, user mapping where needed, and the OAuth permissions involved. Deliverable: integration plan.' },
        { number: '03', title: 'Build & Configure', description: 'We configure the Google Cloud project, OAuth client, and Odoo integration settings on a test setup. Deliverable: working integration.' },
        { number: '04', title: 'Test & Deploy', description: 'We test the calendar, email, contact, or file workflows included in scope before rollout. Deliverable: deployed, documented setup.' },
        { number: '05', title: 'Support', description: 'We make configuration adjustments as needed and review the integration after relevant Google or Odoo changes. Deliverable: support and notes.' },
      ],
    },
    techStack: {
      title: 'How It Connects',
      tabs: [
        { label: 'Google Side', items: ['Calendar API where required', 'Gmail API where required', 'People API where required', 'Drive API where required', 'OAuth 2.0'] },
        { label: 'Odoo Side', items: ['CRM', 'Calendar', 'Contacts', 'XML-RPC or JSON-RPC API access'] },
        { label: 'Connector', items: ['Rep calendar and contact mapping', 'OAuth token handling', 'Record linking', 'Custom synchronization logic where required'] },
        { label: 'Editions / Plans', items: ['Odoo Community or Enterprise, with feature availability dependent on version and edition', 'Google Workspace under your plan'] },
        { label: 'Support', items: ['OAuth and configuration documentation', 'Post-rollout maintenance'] },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        { question: 'What changes once Odoo is connected to Google Workspace?', answer: 'Connecting Google Workspace and Odoo can synchronize Google Calendar and Odoo in both directions, while email, contact, and file workflows can be connected where the selected APIs, OAuth permissions, and Odoo setup support them. Other Odoo connectors and custom modules fall under Odoo development and integration.' },
        { question: 'Which Google services are included?', answer: 'The scope can include Google Calendar, Gmail, Google Contacts, and Drive, with Google Sheets export or Google sign-in added where required and supported. We confirm the final service list during discovery.' },
        { question: 'How do the two connect?', answer: "We use Odoo's Google Calendar synchronization and Gmail plugin where they fit the workflow. Additional requirements can use Google Workspace APIs with OAuth 2.0 and Odoo API access." },
        { question: 'Will this work with what we run?', answer: 'It depends on your Google OAuth configuration, the services in scope, and your Odoo version and edition. We confirm the required Google Cloud and OAuth setup, permissions, and Odoo capabilities during discovery before defining the final integration scope.' },
        { question: 'Who owns the setup and the code?', answer: 'Ownership of the configuration and any custom connector code is defined in your contract, while Google Workspace and Odoo accounts, including Enterprise where applicable, remain your subscriptions with each vendor.' },
        { question: 'Do you work with Nashville teams?', answer: 'Yes. We work with sales and office teams across Middle Tennessee that use Odoo and Google Workspace. On-site sessions can be arranged.' },
        { question: 'How do we start?', answer: 'We start with a discovery call about how your reps work, the Google services in use, and your Odoo version and edition. We then configure and test the integration before rollout.' },
      ],
    },
    finalCta: {
      title: 'Connect Google and Odoo in Nashville',
      description:
        'Tell us which Google services your team uses and your Odoo edition, and we will scope the integration around how you work.',
      ctaLabel: 'Talk to Us About Your Google + Odoo Setup',
    },
  }),
  'west-palm-beach': buildPage({
    hero: {
      breadcrumbLabel: 'Odoo × Google Integration · West Palm Beach',
      badge: 'Odoo × Google Integration · West Palm Beach',
      heading: 'Odoo Google Integration in West Palm Beach',
      description:
        'Design projects may rely on Google Calendar, Gmail, and Drive while purchasing and billing are managed in Odoo. Syntecho configures Odoo Google integration in West Palm Beach so Google Calendar and Odoo can synchronize in both directions, while email, file, contact, and project workflows can be connected where the selected setup supports them.',
      bullets: [
        'Two-way synchronization between Google Calendar and Odoo calendar events',
        'Relevant Gmail messages logged to Odoo records through the configured Gmail workflow, with project mapping where required',
        'Google Drive folders linked to relevant Odoo project records through custom integration where required',
      ],
      ctaLabel: 'Talk to Us About Your Google + Odoo Setup',
      ctaMicrocopy: 'Calendar · Gmail · Drive',
      trustStats: [
        { value: 'Calendar Sync', label: 'Google ↔ Odoo', valueClassName: 'text-base md:text-lg' },
        { value: 'Gmail & Drive', label: 'Email Logging · File Links', valueClassName: 'text-base md:text-lg' },
        { value: 'Contacts', label: 'Configured Sync', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'Configured around how your studio uses Google Workspace and Odoo for project work, with support after rollout.',
    },
    trustLine:
      'We connect Google Workspace and Odoo so calendar, email, file, contact, and project context can be available in the workflows your team uses.',
    painPoints: {
      title: 'When Google and Odoo Drift Apart',
      description:
        'Picture a West Palm Beach interior design studio running a dozen residential projects. Designers schedule client walkthroughs in Google Calendar and discuss finishes by email, while purchase orders and invoices are managed in Odoo. Without a connected workflow, approvals in Gmail may not be reflected in the Odoo project, Drive files may remain separate from the record, and project budget data may be re-entered into spreadsheets.',
      items: [
        {
          title: 'Calendars disagree.',
          description:
            'Without synchronization, walkthroughs created in Google Calendar and Odoo remain separate.',
        },
        {
          title: 'Email is not logged.',
          description:
            'Relevant client approvals may remain in Gmail instead of the Odoo project or related record.',
        },
        {
          title: 'Files live apart.',
          description:
            'Drawings and selections in Google Drive may have no direct link to the relevant Odoo project.',
        },
        {
          title: 'Contacts duplicate.',
          description:
            'Vendor and client details can exist separately in Google and Odoo when no synchronization rules are configured.',
        },
      ],
      footer:
        'Connecting the systems can synchronize Google Calendar and Odoo while adding configured email, contact, file, and project workflows where required.',
    },
    businessServices: odooGoogleCityServices('west-palm-beach', 'West Palm Beach'),
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'Organized Around Projects',
          description:
            'Our office is in downtown West Palm Beach, and we configure calendar, email, file, and project mapping around how your studio manages client work.',
        },
        {
          title: "Odoo's Native Google Tools, Then Custom",
          description:
            "We start with Odoo's Google Calendar synchronization and Gmail plugin where they fit the workflow. Drive-folder links, project-level email mapping, and Google Sheets exports can require custom Google Workspace API work.",
        },
        {
          title: 'Matched to Your Workspace',
          description:
            'We confirm your Google Workspace setup and Odoo version before defining scope, including the Google Cloud project and OAuth client required for calendar synchronization.',
        },
        {
          title: 'Supported Setup',
          description:
            'Ownership of the configuration and any custom code is defined in your contract. Google Workspace and Odoo accounts remain your subscriptions with each vendor, and we support the setup after rollout.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'The process has five steps, with the integration tested on a test setup before rollout.',
      steps: [
        { number: '01', title: 'Discovery', description: 'We review how a project moves from the first meeting to the final invoice, the Google services in use, and your Odoo version and edition. Deliverable: scope.' },
        { number: '02', title: 'Design', description: 'We define which data exchanges are required, their direction, project mapping where needed, and the OAuth permissions involved. Deliverable: integration plan.' },
        { number: '03', title: 'Build & Configure', description: 'We configure the Google Cloud project, OAuth client, and Odoo integration settings on a test setup. Deliverable: working integration.' },
        { number: '04', title: 'Test & Deploy', description: 'We test the calendar, email, file, contact, or reporting workflows included in scope before rollout. Deliverable: deployed, documented setup.' },
        { number: '05', title: 'Support', description: 'We make configuration adjustments as needed and review the integration after relevant Google or Odoo changes. Deliverable: support and notes.' },
      ],
    },
    techStack: {
      title: 'How It Connects',
      tabs: [
        { label: 'Google Side', items: ['Calendar API where required', 'Gmail API where required', 'Drive API where required', 'Sheets API where required', 'OAuth 2.0'] },
        { label: 'Odoo Side', items: ['Project', 'Purchase', 'Contacts', 'XML-RPC or JSON-RPC API access'] },
        { label: 'Connector', items: ['Project-level mapping', 'OAuth token handling', 'Record linking', 'Custom synchronization logic where required'] },
        { label: 'Editions / Plans', items: ['Odoo Community or Enterprise, with feature availability dependent on version and edition', 'Google Workspace under your plan'] },
        { label: 'Support', items: ['OAuth and configuration documentation', 'Post-rollout maintenance'] },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        { question: 'What does connecting Google Workspace to Odoo do for us?', answer: 'Connecting Google Workspace and Odoo can synchronize Google Calendar and Odoo in both directions, while email, contact, file, and project workflows can be connected where the selected APIs, OAuth permissions, and Odoo setup support them. Other Odoo connectors and custom modules fall under Odoo development and integration.' },
        { question: 'Which Google services do you connect?', answer: 'The scope can include Google Calendar, Gmail, and Drive, with Google Contacts, Google Sheets export, or Google sign-in added where required and supported. We confirm the final service list during discovery.' },
        { question: 'How are the two systems connected?', answer: "We use Odoo's Google Calendar synchronization and Gmail plugin where they fit the workflow. Additional requirements can use Google Workspace APIs with OAuth 2.0 and Odoo API access." },
        { question: 'Will it work with our setup?', answer: 'It depends on your Google OAuth configuration, the services in scope, and your Odoo version and edition. We confirm the required Google Cloud and OAuth setup, permissions, and Odoo capabilities during discovery before defining the final integration scope.' },
        { question: 'Who owns the setup and the code?', answer: 'Ownership of the configuration and any custom connector code is defined in your contract, while Google Workspace and Odoo accounts, including Enterprise where applicable, remain your subscriptions with each vendor.' },
        { question: 'Do you work with West Palm Beach teams?', answer: 'Yes. Our office is in downtown West Palm Beach, and we work with studios and service businesses that use Odoo and Google Workspace. On-site sessions can be arranged.' },
        { question: 'How do we start?', answer: 'We start with a discovery call about one representative project, the Google services you use, and your Odoo version and edition. We then configure and test the integration before rollout.' },
      ],
    },
    finalCta: {
      title: 'Connect Google and Odoo in West Palm Beach',
      description:
        'Send us the Google services you use and your Odoo edition, and we will scope the integration around how your team works.',
      ctaLabel: 'Talk to Us About Your Google + Odoo Setup',
    },
  }),
}

function odooMagentoCityServices(
  citySlug: string,
  cityName: string,
): OdooIntegrationPageConfig['businessServices'] {
  return {
    title: `Odoo Ecommerce & Retail Integrations in ${cityName}`,
    description:
      `Beyond Odoo Magento integration — the ecommerce, marketing, storefront, and Odoo development services that help ${cityName} businesses connect online sales with inventory, customers, and everyday operations.`,
    items: [
      {
        title: 'Odoo Integration',
        description:
          'Connect Odoo with ecommerce, CRM, marketing, accounting, productivity, and enterprise platforms.',
        href: `/odoo-integration/${citySlug}`,
        icon: Database,
      },
      {
        title: 'Odoo Development',
        description:
          'Customize Odoo modules, workflows, dashboards, and business processes around ecommerce requirements.',
        href: `/odoo-development/${citySlug}`,
        icon: Building2,
      },
      {
        title: 'Odoo Shopify Integration',
        description:
          'Synchronize Shopify products, customers, orders, inventory, and fulfillment processes with Odoo.',
        href: `/odoo-integration/shopify/${citySlug}`,
        icon: Cloud,
      },
      {
        title: 'Odoo WooCommerce Integration',
        description:
          'Connect WooCommerce storefront data with Odoo sales, inventory, accounting, and delivery workflows.',
        href: `/odoo-integration/woocommerce/${citySlug}`,
        icon: ShieldCheck,
      },
      {
        title: 'Odoo Klaviyo Integration',
        description:
          'Synchronize customer profiles, purchases, segments, and marketing activity between Klaviyo and Odoo.',
        href: `/odoo-integration/klaviyo/${citySlug}`,
        icon: Users,
      },
      {
        title: 'Ecommerce Software Development',
        description:
          'Build connected ecommerce platforms, customer experiences, and operational systems for digital commerce.',
        href: `/ecommerce-software-development/${citySlug}`,
        icon: Briefcase,
      },
    ],
  }
}

export const odooIntegrationMagentoCityPages = {
  orlando: buildPage({
    hero: {
      breadcrumbLabel: 'Odoo × Magento Integration · Orlando',
      badge: 'Odoo × Magento Integration · Orlando',
      heading: 'Odoo Magento Integration in Orlando',
      description:
        'Your Magento store may handle online orders while inventory, fulfillment, and accounting are managed in Odoo. Syntecho configures Odoo Magento integration in Orlando so catalog, inventory, customer, price, and order data can move between the systems according to the source-of-truth and direction rules defined for your setup.',
      bullets: [
        'Products and variants published from Odoo to Magento where Odoo is the catalog source',
        'Inventory quantities exchanged according to configured location and source-of-truth rules',
        'Magento orders created or mapped in Odoo for fulfillment and invoicing where required',
      ],
      ctaLabel: 'Talk to Us About Your Magento + Odoo Setup',
      ctaMicrocopy: 'Catalog · Stock · Orders',
      trustStats: [
        { value: 'Catalog Sync', label: 'Odoo → Magento', valueClassName: 'text-base md:text-lg' },
        { value: 'Inventory Mapping', label: 'Location & Stock Rules', valueClassName: 'text-base md:text-lg' },
        { value: 'Orders to Odoo', label: 'Configured Flow', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'Magento integration with Odoo in Orlando, configured around how your store, inventory locations, and fulfillment workflow operate, with support after rollout.',
    },
    trustLine:
      'We connect Magento and Odoo so catalog, inventory, customer, price, and order data can follow the source-of-truth and direction rules defined for your store and operations workflow.',
    painPoints: {
      title: 'When Magento and Odoo Do not Talk',
      description:
        'Picture an Orlando outdoor and fishing gear retailer that sells from a showroom and a Magento store. Inventory is updated in Magento on a schedule, so showroom sales can leave the online quantity out of date. Web orders may then need to be entered into Odoo manually for fulfillment, while product variants are maintained separately in both systems.',
      items: [
        {
          title: 'Inventory drifts.',
          description:
            'Magento and Odoo can show different quantities when no current synchronization or location rules are configured.',
        },
        {
          title: 'Orders are re-entered.',
          description:
            'Magento orders may need to be entered manually in Odoo before fulfillment.',
        },
        {
          title: 'Catalog data is maintained twice.',
          description:
            'Products, variants, or prices can diverge when they are edited separately in both systems.',
        },
        {
          title: 'Customers are duplicated.',
          description:
            'Returning buyers can be created as new records when no matching rules are configured.',
        },
      ],
      footer:
        'Odoo integration with Magento in Orlando can use Odoo as the catalog source, exchange inventory according to configured rules, and pass Magento orders into Odoo where the selected connector and APIs support the workflow.',
    },
    businessServices: odooMagentoCityServices('orlando', 'Orlando'),
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'Set Up Around Your Stockroom',
          description:
            'We review how inventory is split across locations such as a showroom and warehouse, then configure the locations and stock rules used by the integration.',
        },
        {
          title: 'On Magento and Odoo APIs',
          description:
            'The integration can use Magento REST or GraphQL APIs and Odoo XML-RPC or JSON-RPC APIs. Where an existing connector module covers part of the required workflow, we can extend it.',
        },
        {
          title: 'Matched to Your Versions',
          description:
            'Magento Open Source and Adobe Commerce differ in available features, including some event and B2B capabilities. We confirm the Magento 2 edition and your Odoo version and edition before defining the integration scope.',
        },
        {
          title: 'Supported Setup',
          description:
            'Ownership of the configuration and any custom code is defined in your contract. Magento or Adobe Commerce and Odoo licenses remain your subscriptions or licenses with each vendor, and we support the setup after rollout.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'The process has five steps, with the integration tested against a staging or test setup before rollout.',
      steps: [
        { number: '01', title: 'Discovery', description: 'We review your Magento 2 edition, Odoo version and edition, catalog source, and how inventory moves between locations. Deliverable: scope.' },
        { number: '02', title: 'Design', description: 'We define product and variant mapping, field ownership, update direction, inventory locations, and customer-matching rules. Deliverable: integration plan.' },
        { number: '03', title: 'Build & Configure', description: 'We configure Magento API access and the Odoo connector against a staging or test environment. Deliverable: working integration.' },
        { number: '04', title: 'Test & Deploy', description: 'We test representative catalog, inventory, customer, pricing, and order flows end to end before rollout. Deliverable: deployed, documented setup.' },
        { number: '05', title: 'Support', description: 'We make configuration adjustments as needed and review the integration after relevant Magento or Odoo changes. Deliverable: support and notes.' },
      ],
    },
    techStack: {
      title: 'How It Connects',
      tabs: [
        { label: 'Magento Side', items: ['REST and GraphQL APIs', 'Event and webhook options dependent on the Magento edition and configuration'] },
        { label: 'Odoo Side', items: ['Inventory', 'Sales', 'Contacts', 'Accounting where used', 'XML-RPC or JSON-RPC API access'] },
        { label: 'Connector', items: ['Product and variant mapping', 'Direction-specific synchronization logic', 'Inventory-location rules', 'Customer matching', 'Order mapping'] },
        { label: 'Editions', items: ['Magento Open Source or Adobe Commerce', 'Odoo Community or Enterprise, with feature availability dependent on version and edition'] },
        { label: 'Support', items: ['Configuration documentation', 'Post-rollout maintenance'] },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        { question: 'What does connecting Magento and Odoo do?', answer: 'Connecting Magento and Odoo can use Odoo as the catalog source, exchange inventory according to configured location and source-of-truth rules, and pass Magento orders into Odoo where the selected connector and APIs support the workflow. Other Odoo connectors and custom modules fall under Odoo development and integration.' },
        { question: 'What does the integration include?', answer: 'The integration can include catalog publishing from Odoo, inventory synchronization according to configured direction and location rules, Magento order flow into Odoo, customer matching, and price mapping.' },
        { question: 'How does it connect?', answer: 'The integration can use Magento REST or GraphQL APIs and Odoo XML-RPC or JSON-RPC APIs, either through a custom connector or by extending an existing module where appropriate.' },
        { question: 'Does it work with our Magento and Odoo versions?', answer: 'It depends on your Magento 2 edition, available event or webhook options, connector setup, and your Odoo version and edition. We confirm those constraints during discovery before defining the final integration scope.' },
        { question: 'Open Source or Adobe Commerce: does it matter?', answer: 'Yes. Magento Open Source and Adobe Commerce differ in licensing and available features. Adobe Commerce adds capabilities such as B2B features and Adobe Commerce Webhooks, which can change how some integration flows are implemented. We confirm the edition before defining scope.' },
        { question: 'Do we own the setup and any custom code?', answer: 'Ownership of the configuration and any custom connector code is defined in your contract, while Magento or Adobe Commerce and Odoo licenses, including Enterprise where applicable, remain your licenses or subscriptions with each vendor.' },
        { question: 'Do you work with Orlando stores?', answer: 'Yes. We work with retailers and wholesalers across Central Florida that use Magento and Odoo. On-site sessions can be arranged. We start by reviewing the Magento 2 edition, Odoo version and edition, catalog source, and inventory flow, then test the integration against a staging or test setup before rollout.' },
      ],
    },
    finalCta: {
      title: 'Connect Magento and Odoo in Orlando',
      description:
        'Tell us your Magento edition and Odoo version, and we will scope the integration around how your store and warehouse work.',
      ctaLabel: 'Talk to Us About Your Magento + Odoo Setup',
    },
  }),
  tampa: buildPage({
    hero: {
      breadcrumbLabel: 'Odoo × Magento Integration · Tampa',
      badge: 'Odoo × Magento Integration · Tampa',
      heading: 'Odoo Magento Integration in Tampa',
      description:
        'Dealers and retail buyers may order through Magento while pricing, customer terms, inventory, fulfillment, and accounting are managed in Odoo. Syntecho configures Odoo Magento integration in Tampa so catalog, pricing, customer, inventory, and order data can move between the systems according to the source-of-truth and direction rules defined for your setup.',
      bullets: [
        'Dealer and retail pricing mapped from Odoo to Magento according to configured pricing rules',
        'Available quantities sent to Magento according to configured inventory and location rules',
        'Dealer and retail Magento orders created or mapped in Odoo against the relevant customer account where required',
      ],
      ctaLabel: 'Talk to Us About Your Magento + Odoo Setup',
      ctaMicrocopy: 'Catalog · Stock · Orders',
      trustStats: [
        { value: 'Catalog Sync', label: 'Odoo → Magento', valueClassName: 'text-base md:text-lg' },
        { value: 'Inventory Mapping', label: 'Location & Stock Rules', valueClassName: 'text-base md:text-lg' },
        { value: 'Orders to Odoo', label: 'Configured Flow', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'Magento integration with Odoo in Tampa, configured around stores that serve dealer and retail customers through the same commerce setup, with support after rollout.',
    },
    trustLine:
      'We connect Magento and Odoo so catalog, pricing, customer, inventory, and order data can follow the source-of-truth and direction rules defined for your dealer and retail workflows.',
    painPoints: {
      title: 'When Magento and Odoo Do not Talk',
      description:
        'Take a Tampa distributor of marine and boat parts. Marinas and repair shops may buy at dealer rates through Adobe Commerce, while retail buyers purchase the same products at standard prices. Dealer pricing and customer terms are managed in Odoo, but without an integration those values may need to be maintained separately in Magento. Web orders may also need to be entered into Odoo manually before fulfillment.',
      items: [
        {
          title: 'Inventory drifts.',
          description:
            'Magento and Odoo can show different available quantities when inventory updates and location rules are not synchronized.',
        },
        {
          title: 'Orders are re-entered.',
          description:
            'Magento orders may need to be entered manually in Odoo before fulfillment.',
        },
        {
          title: 'Pricing is maintained twice.',
          description:
            'Dealer prices can diverge when they are updated separately in Odoo and Magento.',
        },
        {
          title: 'Customer records are duplicated or unlinked.',
          description:
            'Buyers from the same dealer can be created as separate contacts when no account-matching rules are configured.',
        },
      ],
      footer:
        'Odoo integration with Magento in Tampa can use Odoo as the source for selected pricing and customer data, map that data into Magento, and pass dealer or retail orders into Odoo where the selected connector and APIs support the workflow.',
    },
    businessServices: odooMagentoCityServices('tampa', 'Tampa'),
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'Pricing Rules Mapped First',
          description:
            'Before implementation, we review your dealer tiers and define how Odoo price lists should map to Magento pricing structures for the customers in scope.',
        },
        {
          title: 'Built on Documented APIs',
          description:
            'The integration can use Magento REST or GraphQL APIs and Odoo external APIs. Where an existing connector module covers part of the required workflow, we can extend it.',
        },
        {
          title: 'Scoped to Your Edition',
          description:
            'Adobe Commerce provides B2B capabilities such as shared catalogs and company accounts. Magento Open Source can use customer groups and tier prices for pricing scenarios. We confirm the Magento 2 edition and your Odoo version and edition before defining scope.',
        },
        {
          title: 'Supported Setup',
          description:
            'Ownership of the configuration and any custom code is defined in your contract. Magento or Adobe Commerce and Odoo licenses remain your licenses or subscriptions with each vendor, and we support the setup after rollout.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'The process has five steps, with the integration tested against a staging or test setup before rollout.',
      steps: [
        { number: '01', title: 'Discovery', description: 'We review your Magento 2 edition, Odoo version and edition, pricing model, customer structure, and inventory flow. Deliverable: scope.' },
        { number: '02', title: 'Design', description: 'We define field ownership, update direction, price-list mapping, customer-account rules, inventory locations, and order flow. Deliverable: integration plan.' },
        { number: '03', title: 'Build & Configure', description: 'We configure the connector against a staging or test environment. Deliverable: working integration.' },
        { number: '04', title: 'Test & Deploy', description: 'We test representative dealer and retail pricing, customer, inventory, order, and invoicing flows end to end before rollout. Deliverable: deployed, documented setup.' },
        { number: '05', title: 'Support', description: 'We make configuration adjustments as needed and review the integration after relevant Magento or Odoo changes. Deliverable: support and notes.' },
      ],
    },
    techStack: {
      title: 'How It Connects',
      tabs: [
        { label: 'Magento Side', items: ['REST and GraphQL APIs', 'Customer groups and tier prices where used', 'B2B capabilities dependent on Adobe Commerce'] },
        { label: 'Odoo Side', items: ['Sales', 'Inventory', 'Contacts', 'Accounting and price lists where used', 'External API access'] },
        { label: 'Connector', items: ['Price-list mapping', 'Direction-specific synchronization logic', 'Customer-account matching', 'Inventory rules', 'Order mapping'] },
        { label: 'Editions', items: ['Magento Open Source or Adobe Commerce', 'Odoo Community or Enterprise, with feature availability dependent on version and edition'] },
        { label: 'Support', items: ['Configuration documentation', 'Post-rollout maintenance'] },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        { question: 'What does linking Magento with Odoo change?', answer: 'Connecting Magento and Odoo can use Odoo as the source for selected catalog and pricing data, while Magento orders can be created or mapped in Odoo where the selected connector and APIs support the workflow. Other Odoo connectors and custom modules fall under Odoo development and integration.' },
        { question: 'What is included?', answer: 'The integration can include catalog publishing from Odoo, inventory updates according to configured direction and location rules, Magento order flow into Odoo, customer matching, and price-list mapping to Magento customer groups or tier prices.' },
        { question: 'How is the connection built?', answer: 'The integration can use Magento REST or GraphQL APIs and Odoo external APIs, either through a custom connector or by extending an existing module where appropriate.' },
        { question: 'Will it fit the versions we run?', answer: 'It depends on the Magento 2 edition, available B2B or event capabilities, connector setup, and your Odoo version and edition. We confirm those constraints during discovery before defining the final scope.' },
        { question: 'Can dealers see their own prices?', answer: 'Yes. On Magento Open Source, Odoo price lists can be mapped to customer groups or tier prices where the pricing model supports it. Adobe Commerce adds B2B capabilities such as shared catalogs and company accounts. We confirm the edition and pricing requirements before defining the mapping.' },
        { question: 'Who owns the code and configuration?', answer: 'Ownership of the configuration and any custom connector code is defined in your contract, while Magento or Adobe Commerce and Odoo licenses, including Enterprise where applicable, remain your licenses or subscriptions with each vendor.' },
        { question: 'Do you work with Tampa businesses?', answer: 'Yes. We work with distributors and retailers across Tampa Bay that use Magento and Odoo. On-site sessions can be arranged. We start by reviewing the Magento edition, Odoo version and edition, pricing model, customer structure, and inventory flow, then test the integration against a staging or test setup before rollout.' },
      ],
    },
    finalCta: {
      title: 'Connect Magento and Odoo in Tampa',
      description:
        'Tell us how you price for dealers and which Magento edition you run, and we will scope the integration from there.',
      ctaLabel: 'Talk to Us About Your Magento + Odoo Setup',
    },
  }),
  raleigh: buildPage({
    hero: {
      breadcrumbLabel: 'Odoo × Magento Integration · Raleigh',
      badge: 'Odoo × Magento Integration · Raleigh',
      heading: 'Odoo Magento Integration in Raleigh',
      description:
        'Customers may order in Magento while production, inventory, fulfillment, and accounting are managed in Odoo. Syntecho configures Odoo Magento integration in Raleigh so catalog, sellable-stock, customer, pricing, order, and shipment data can move between the systems according to the source-of-truth and direction rules defined for your setup.',
      bullets: [
        'Product data and sellable-stock quantities published from Odoo to Magento according to configured rules',
        'Magento orders created or mapped in Odoo, with shipment tracking returned to Magento where supported and required',
        'Configured around your production and fulfillment workflow',
      ],
      ctaLabel: 'Talk to Us About Your Magento + Odoo Setup',
      ctaMicrocopy: 'Catalog · Stock · Orders',
      trustStats: [
        { value: 'Catalog Sync', label: 'Odoo → Magento', valueClassName: 'text-base md:text-lg' },
        { value: 'Inventory Mapping', label: 'Sellable Stock Rules', valueClassName: 'text-base md:text-lg' },
        { value: 'Orders to Odoo', label: 'Configured Flow', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'Magento integration with Odoo in Raleigh for brands that manufacture what they sell, configured around production, inventory, and fulfillment workflows, with support after rollout.',
    },
    trustLine:
      'We connect Magento and Odoo so catalog, sellable inventory, customer, pricing, order, and shipment data can follow the source-of-truth and direction rules defined for your production and fulfillment workflow.',
    painPoints: {
      title: 'When Magento and Odoo Do not Talk',
      description:
        'Consider a Raleigh skincare brand that makes creams and serums in small batches. Production is managed in Odoo Manufacturing, with lot and expiration data tracked for batches, while customers shop on Magento Open Source. Without an integration, sellable-stock updates may be entered in Magento manually, orders may need to be copied into Odoo, and shipment tracking may need to be entered back into Magento by hand.',
      items: [
        {
          title: 'Inventory drifts.',
          description:
            'Magento and Odoo can show different sellable quantities when stock rules and updates are not synchronized.',
        },
        {
          title: 'Orders are re-entered.',
          description:
            'Magento orders may need to be entered manually in Odoo before fulfillment.',
        },
        {
          title: 'Catalog data is maintained twice.',
          description:
            'Product information and prices can diverge when they are edited separately in Odoo and Magento.',
        },
        {
          title: 'Customers are duplicated.',
          description:
            'Repeat buyers or subscribers can be created as new Odoo contacts when no matching rules are configured.',
        },
      ],
      footer:
        'Odoo integration with Magento in Raleigh can use Odoo as the source for catalog and sellable-stock data, pass Magento orders into Odoo, and return shipment updates where the selected connector and APIs support those flows.',
    },
    businessServices: odooMagentoCityServices('raleigh', 'Raleigh'),
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'Fitted to How You Produce',
          description:
            'We define which Odoo inventory qualifies as sellable for Magento, such as finished lots that have passed the required production or quality steps, and configure the integration around that rule.',
        },
        {
          title: 'Standard APIs, Not Workarounds',
          description:
            'The integration can use Magento REST or GraphQL APIs and Odoo external APIs. Where an existing connector module covers part of the required workflow, we can extend it.',
        },
        {
          title: 'Checked Against Your Stack',
          description:
            'Magento Open Source and Adobe Commerce differ in available capabilities, while Odoo features depend on version, edition, and configuration. We confirm the Magento 2 edition and Odoo setup before defining the integration scope.',
        },
        {
          title: 'Supported Setup',
          description:
            'Ownership of the configuration and any custom connector code is defined in your contract. Magento or Adobe Commerce and Odoo licenses remain your licenses or subscriptions with each vendor, and we support the setup after rollout.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'The process has five steps, with the integration tested against a staging or test setup before rollout.',
      steps: [
        { number: '01', title: 'Discovery', description: 'We review your Magento 2 edition, Odoo version and edition, production flow, sellable-stock rules, and fulfillment process. Deliverable: scope.' },
        { number: '02', title: 'Design', description: 'We define field ownership, update direction, sellable-stock rules, customer matching, order flow, and shipment-update requirements. Deliverable: integration plan.' },
        { number: '03', title: 'Build & Configure', description: 'We configure the connector against a staging or test environment. Deliverable: working integration.' },
        { number: '04', title: 'Test & Deploy', description: 'We test representative catalog, sellable-stock, customer, order, fulfillment, and shipment-tracking flows end to end before rollout. Deliverable: deployed, documented setup.' },
        { number: '05', title: 'Support', description: 'We make configuration adjustments as needed and review the integration after relevant Magento or Odoo changes. Deliverable: support and notes.' },
      ],
    },
    techStack: {
      title: 'How It Connects',
      tabs: [
        { label: 'Magento Side', items: ['REST and GraphQL APIs', 'Event and webhook options dependent on the Magento edition and configuration'] },
        { label: 'Odoo Side', items: ['Manufacturing and Inventory with lot or expiration tracking where configured', 'Sales', 'Contacts', 'Accounting where used', 'External API access'] },
        { label: 'Connector', items: ['Catalog mapping', 'Sellable-stock rules', 'Direction-specific synchronization logic', 'Customer matching', 'Order mapping', 'Shipment tracking where supported'] },
        { label: 'Editions', items: ['Magento Open Source or Adobe Commerce', 'Odoo Community or Enterprise, with feature availability dependent on version and edition'] },
        { label: 'Support', items: ['Configuration documentation', 'Post-rollout maintenance'] },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        { question: 'What does connecting Magento to Odoo achieve?', answer: 'Connecting Magento and Odoo can use Odoo as the source for catalog and sellable-stock data, pass Magento orders into Odoo for fulfillment, and return shipment updates where the selected connector and APIs support the workflow. Other Odoo connectors and custom modules fall under Odoo development and integration.' },
        { question: 'What exactly gets synced?', answer: 'The integration can include catalog and sellable-stock data from Odoo to Magento, Magento order flow into Odoo, shipment tracking returned where supported, customer matching, and price mapping.' },
        { question: 'What does it connect through?', answer: 'The integration can use Magento REST or GraphQL APIs and Odoo external APIs, either through a custom connector or by extending an existing module where appropriate.' },
        { question: 'Will it work with our versions?', answer: 'It depends on the Magento 2 edition, event or webhook options in scope, connector setup, and your Odoo version, edition, and configuration. We confirm those constraints during discovery before defining the final integration scope.' },
        { question: 'Does Open Source vs Adobe Commerce make a difference?', answer: 'Yes. Magento Open Source and Adobe Commerce differ in licensing and available features. Adobe Commerce adds capabilities such as B2B features and Adobe Commerce Webhooks, which can change how some integration flows are implemented. We confirm the edition before defining scope.' },
        { question: 'Do we own what you build?', answer: 'Ownership of the configuration and any custom connector code is defined in your contract, while Magento or Adobe Commerce and Odoo licenses, including Enterprise where applicable, remain your licenses or subscriptions with each vendor.' },
        { question: 'Do you work with Raleigh companies?', answer: 'Yes. We work with brands and retailers across the Research Triangle that use Magento and Odoo. On-site sessions can be arranged. We start by reviewing the Magento 2 edition, Odoo version and edition, production flow, sellable-stock rules, and order and shipment requirements, then test the integration against a staging or test setup before rollout.' },
      ],
    },
    finalCta: {
      title: 'Connect Magento and Odoo in Raleigh',
      description:
        'Let us know which Magento edition and Odoo version you run, and we will scope the integration around how you make and ship your products.',
      ctaLabel: 'Talk to Us About Your Magento + Odoo Setup',
    },
  }),
  nashville: buildPage({
    hero: {
      breadcrumbLabel: 'Odoo × Magento Integration · Nashville',
      badge: 'Odoo × Magento Integration · Nashville',
      heading: 'Odoo Magento Integration in Nashville',
      description:
        'When orders ship from multiple locations, Magento needs inventory data that reflects the locations used for fulfillment. Syntecho configures Odoo Magento integration in Nashville so catalog, inventory, customer, pricing, and order data can move between the systems according to the source-of-truth, location, and routing rules defined for your setup.',
      bullets: [
        'Product data published from Odoo to Magento where Odoo is the catalog source',
        'Inventory by warehouse or fulfillment source mapped to Magento according to configured rules',
        'Magento orders created or mapped in Odoo and routed according to configured fulfillment rules',
      ],
      ctaLabel: 'Talk to Us About Your Magento + Odoo Setup',
      ctaMicrocopy: 'Catalog · Stock · Orders',
      trustStats: [
        { value: 'Catalog Sync', label: 'Odoo → Magento', valueClassName: 'text-base md:text-lg' },
        { value: 'Inventory Mapping', label: 'Location & Stock Rules', valueClassName: 'text-base md:text-lg' },
        { value: 'Orders to Odoo', label: 'Configured Flow', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'Magento integration with Odoo in Nashville for stores that fulfill from multiple locations, configured around warehouse and fulfillment-source mapping, with support after rollout.',
    },
    trustLine:
      'We connect Magento and Odoo so catalog, inventory, customer, pricing, and order data can follow the source-of-truth, location, and routing rules defined for your fulfillment workflow.',
    painPoints: {
      title: 'When Magento and Odoo Do not Talk',
      description:
        'Picture a Nashville home-goods retailer that ships small items from its own warehouse, stores bulky furniture with a third-party logistics provider, and uses dropship vendors for selected products. Magento may show a combined quantity that is updated on a schedule. Without an integration, staff may need to check fulfillment locations manually, enter orders in Odoo, and coordinate 3PL or vendor fulfillment separately.',
      items: [
        {
          title: 'Inventory drifts.',
          description:
            'Magento can show quantities that do not reflect the availability of the location expected to fulfill the order.',
        },
        {
          title: 'Orders are re-entered.',
          description:
            'Magento orders may need to be entered manually in Odoo before warehouse, 3PL, or vendor fulfillment can proceed.',
        },
        {
          title: 'Catalog data is maintained twice.',
          description:
            'Product details and prices can diverge when changes in Odoo are copied to Magento manually.',
        },
        {
          title: 'Customers are duplicated.',
          description:
            'Returning shoppers can be created as new Odoo contacts when no matching rules are configured.',
        },
      ],
      footer:
        'Odoo integration with Magento in Nashville can use Odoo inventory by warehouse or fulfillment route, map that availability to Magento sources or stocks, and apply configured order-routing or dropship rules where the Odoo setup supports them.',
    },
    businessServices: odooMagentoCityServices('nashville', 'Nashville'),
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'Mapped to Your Locations',
          description:
            'We review the warehouses, 3PL locations, and dropship routes involved in fulfillment, then define which inventory sources and routes the Magento workflow should use.',
        },
        {
          title: 'Through Official APIs',
          description:
            'The integration can use Magento REST or GraphQL APIs and Odoo external APIs. Where an existing connector module covers part of the required workflow, we can extend it.',
        },
        {
          title: 'Built for Your Versions',
          description:
            'Magento Open Source and Adobe Commerce differ in available capabilities, while Odoo features depend on version, edition, and configuration. We confirm the Magento 2 edition and Odoo setup before defining the integration scope.',
        },
        {
          title: 'Supported Setup',
          description:
            'Ownership of the configuration and any custom connector code is defined in your contract. Magento or Adobe Commerce and Odoo licenses remain your licenses or subscriptions with each vendor, and we support the setup after rollout.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'The process has five steps, with the integration tested against a staging or test setup before rollout.',
      steps: [
        { number: '01', title: 'Discovery', description: 'We review your Magento 2 edition, Odoo version and edition, inventory locations, fulfillment routes, and which party ships each product type. Deliverable: scope.' },
        { number: '02', title: 'Design', description: 'We define field ownership, update direction, warehouse-to-source mapping, customer matching, order routing, and dropship rules where required. Deliverable: integration plan.' },
        { number: '03', title: 'Build & Configure', description: 'We configure the connector against a staging or test environment. Deliverable: working integration.' },
        { number: '04', title: 'Test & Deploy', description: 'We test representative catalog, inventory-source, customer, order, warehouse-routing, and dropship scenarios end to end before rollout. Deliverable: deployed, documented setup.' },
        { number: '05', title: 'Support', description: 'We make configuration adjustments as needed and review the integration after relevant Magento or Odoo changes. Deliverable: support and notes.' },
      ],
    },
    techStack: {
      title: 'How It Connects',
      tabs: [
        { label: 'Magento Side', items: ['REST and GraphQL APIs', 'Inventory sources and stocks where supported by the installed Magento 2 version', 'Event or webhook options dependent on edition and configuration'] },
        { label: 'Odoo Side', items: ['Inventory with multiple warehouses where configured', 'Purchase and dropship routes where used', 'Sales', 'Contacts', 'External API access'] },
        { label: 'Connector', items: ['Warehouse-to-source mapping', 'Direction-specific synchronization logic', 'Customer matching', 'Order routing', 'Dropship rules where required'] },
        { label: 'Editions', items: ['Magento Open Source or Adobe Commerce', 'Odoo Community or Enterprise, with feature availability dependent on version and edition'] },
        { label: 'Support', items: ['Configuration documentation', 'Post-rollout maintenance'] },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        { question: 'What do we get by connecting Magento and Odoo?', answer: 'Connecting Magento and Odoo can use Odoo as the source for catalog and location-based inventory data, map that inventory to Magento sources or stocks, and pass Magento orders into Odoo according to configured fulfillment rules. Other Odoo connectors and custom modules fall under Odoo development and integration.' },
        { question: 'Which data moves between the two?', answer: 'The integration can include catalog data from Odoo, inventory by warehouse or fulfillment source, Magento order flow into Odoo, customer matching, and regular or sale-price mapping.' },
        { question: 'How are the systems connected?', answer: 'The integration can use Magento REST or GraphQL APIs and Odoo external APIs, either through a custom connector or by extending an existing module where appropriate.' },
        { question: 'Is it compatible with our versions?', answer: 'It depends on your Magento 2 version and edition, the inventory-source and event capabilities in scope, and your Odoo version, edition, and configuration. We confirm those constraints during discovery before defining the final integration scope.' },
        { question: 'Does our Magento edition matter?', answer: 'Yes. Magento Open Source and Adobe Commerce differ in licensing and available features. Adobe Commerce adds capabilities such as B2B features and Adobe Commerce Webhooks. Multi-source inventory depends on the installed Magento 2 version, so we confirm the edition and version before defining source mapping.' },
        { question: 'Is the integration ours?', answer: 'Ownership of the configuration and any custom connector code is defined in your contract, while Magento or Adobe Commerce and Odoo licenses, including Enterprise where applicable, remain your licenses or subscriptions with each vendor.' },
        { question: 'Do you work with Nashville businesses?', answer: 'Yes. We work with retailers and distributors across Middle Tennessee that use Magento and Odoo. On-site sessions can be arranged. We start by reviewing the Magento 2 version and edition, Odoo version and edition, inventory locations, fulfillment routes, and order-routing requirements, then test the integration against a staging or test setup before rollout.' },
      ],
    },
    finalCta: {
      title: 'Connect Magento and Odoo in Nashville',
      description:
        'Tell us your Magento edition and Odoo version, and where your orders ship from. We will scope the integration around your locations.',
      ctaLabel: 'Talk to Us About Your Magento + Odoo Setup',
    },
  }),
  'west-palm-beach': buildPage({
    hero: {
      breadcrumbLabel: 'Odoo × Magento Integration · West Palm Beach',
      badge: 'Odoo × Magento Integration · West Palm Beach',
      heading: 'Odoo Magento Integration in West Palm Beach',
      description:
        'In-store sales may run through Odoo Point of Sale while online sales run through Magento. Syntecho configures Odoo Magento integration in West Palm Beach so catalog, sellable-stock, customer, pricing, order, and pickup data can move between the systems according to the source-of-truth and timing rules defined for your setup.',
      bullets: [
        'Product details and serial-number context kept in Odoo where configured, with listings published to Magento',
        'Sellable-stock updates exchanged according to configured POS, storefront, and synchronization rules',
        'Magento orders created or mapped in Odoo, including pickup workflows where supported and required',
      ],
      ctaLabel: 'Talk to Us About Your Magento + Odoo Setup',
      ctaMicrocopy: 'Catalog · Stock · Orders',
      trustStats: [
        { value: 'Catalog Sync', label: 'Odoo → Magento', valueClassName: 'text-base md:text-lg' },
        { value: 'Inventory Mapping', label: 'POS & Storefront Rules', valueClassName: 'text-base md:text-lg' },
        { value: 'Orders to Odoo', label: 'Configured Flow', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'Magento integration with Odoo in West Palm Beach for retailers that sell in person and online, configured around point-of-sale, storefront, inventory, and pickup workflows, with support after rollout.',
    },
    trustLine:
      'We connect Magento and Odoo so catalog, sellable inventory, customer, pricing, order, and pickup data can follow the source-of-truth and timing rules defined for your boutique and online-store workflow.',
    painPoints: {
      title: 'When Magento and Odoo Do not Talk',
      description:
        'Imagine a West Palm Beach jewelry and watch retailer with a boutique and a Magento store. Counter sales are handled in Odoo Point of Sale, while many items may also use serial-number tracking in Odoo. If the site is updated on a schedule, a piece sold in the boutique can remain listed online until the next update. Online orders and pickup requests may also need to be entered into Odoo manually, while product details are maintained in both systems.',
      items: [
        {
          title: 'Inventory drifts.',
          description:
            'A piece sold at the counter can remain available online until the next configured inventory update.',
        },
        {
          title: 'Orders are re-entered.',
          description:
            'Magento delivery or pickup orders may need to be entered manually in Odoo before fulfillment.',
        },
        {
          title: 'Catalog data is maintained twice.',
          description:
            'Product descriptions and prices can diverge when they are entered separately in Odoo and Magento.',
        },
        {
          title: 'Customers are duplicated.',
          description:
            'In-store and online buyers can be created as separate records when no matching rules are configured.',
        },
      ],
      footer:
        'Odoo integration with Magento in West Palm Beach can use Odoo as the source for catalog and sellable-stock data, exchange inventory according to configured timing rules, and pass Magento orders into Odoo where the selected connector and APIs support the workflow.',
    },
    businessServices: odooMagentoCityServices('west-palm-beach', 'West Palm Beach'),
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'Built Around the Counter',
          description:
            'We review how boutique and online sales interact, then configure the inventory-update timing and sellable-stock rules used by the integration.',
        },
        {
          title: 'Connected Through APIs',
          description:
            'The integration can use Magento REST or GraphQL APIs and Odoo external APIs. Where an existing connector module covers part of the required workflow, we can extend it.',
        },
        {
          title: 'Confirmed Against Your Versions',
          description:
            'Magento Open Source and Adobe Commerce differ in available capabilities, while Odoo features depend on version, edition, and configuration. We confirm the Magento 2 edition and Odoo setup before defining scope.',
        },
        {
          title: 'Supported Setup',
          description:
            'Ownership of the configuration and any custom code is defined in your contract. Magento or Adobe Commerce and Odoo licenses remain your licenses or subscriptions with each vendor, and we support the setup after rollout.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'The process has five steps, with the integration tested against a staging or test setup before rollout.',
      steps: [
        { number: '01', title: 'Discovery', description: 'We review your Magento 2 edition, Odoo version and edition, point-of-sale workflow, inventory timing, pickup requirements, and how the boutique and site share stock. Deliverable: scope.' },
        { number: '02', title: 'Design', description: 'We define field ownership, update direction, inventory timing, serial-number context where required, customer matching, and pickup or order flow. Deliverable: integration plan.' },
        { number: '03', title: 'Build & Configure', description: 'We configure the connector against a staging or test environment. Deliverable: working integration.' },
        { number: '04', title: 'Test & Deploy', description: 'We test representative point-of-sale, catalog, sellable-stock, customer, delivery-order, and pickup scenarios end to end before rollout. Deliverable: deployed, documented setup.' },
        { number: '05', title: 'Support', description: 'We make configuration adjustments as needed and review the integration after relevant Magento or Odoo changes. Deliverable: support and notes.' },
      ],
    },
    techStack: {
      title: 'How It Connects',
      tabs: [
        { label: 'Magento Side', items: ['REST and GraphQL APIs', 'Event and webhook options dependent on the Magento edition and configuration'] },
        { label: 'Odoo Side', items: ['Point of Sale', 'Inventory with serial-number tracking where configured', 'Sales', 'Contacts', 'External API access'] },
        { label: 'Connector', items: ['Catalog mapping', 'Sellable-stock timing rules', 'Direction-specific synchronization logic', 'Customer matching', 'Order mapping', 'Pickup handling where supported'] },
        { label: 'Editions', items: ['Magento Open Source or Adobe Commerce', 'Odoo Community or Enterprise, with feature availability dependent on version and edition'] },
        { label: 'Support', items: ['Configuration documentation', 'Post-rollout maintenance'] },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        { question: 'What changes once Magento and Odoo are connected?', answer: 'Connecting Magento and Odoo can use Odoo as the source for catalog and sellable-stock data, exchange inventory according to configured timing rules, and pass Magento delivery or pickup orders into Odoo where the selected connector and APIs support the workflow. Other Odoo connectors and custom modules fall under Odoo development and integration.' },
        { question: 'What data does the integration handle?', answer: 'The integration can include product listings from Odoo, sellable-stock updates according to configured timing rules, delivery and pickup order flow into Odoo, customer matching, and price or markdown mapping.' },
        { question: 'What does it run on?', answer: 'The integration can use Magento REST or GraphQL APIs and Odoo external APIs, either through a custom connector or by extending an existing module where appropriate.' },
        { question: 'Will it work with what we run?', answer: 'It depends on the Magento 2 edition, event or webhook options, pickup capabilities in scope, connector setup, and your Odoo version, edition, and configuration. We confirm those constraints during discovery before defining the final scope.' },
        { question: 'Open Source or Adobe Commerce: is there a difference?', answer: 'Yes. Magento Open Source and Adobe Commerce differ in licensing and available features. Adobe Commerce adds capabilities such as B2B features and Adobe Commerce Webhooks. The available event and pickup options can also depend on the Magento version and configuration, so we confirm the setup before defining scope.' },
        { question: 'Who owns the result?', answer: 'Ownership of the configuration and any custom connector code is defined in your contract, while Magento or Adobe Commerce and Odoo licenses, including Enterprise where applicable, remain your licenses or subscriptions with each vendor.' },
        { question: 'Do you work with West Palm Beach retailers?', answer: 'Yes. We work with boutiques and online sellers across South Florida that use Magento and Odoo. On-site sessions can be arranged. We start by reviewing the Magento 2 edition, Odoo version and edition, point-of-sale workflow, inventory timing, pickup requirements, and how the boutique and site share stock, then test the integration against a staging or test setup before rollout.' },
      ],
    },
    finalCta: {
      title: 'Connect Magento and Odoo in West Palm Beach',
      description:
        'Share your Magento edition and Odoo version, and tell us how your shop and site sell today. We will scope the integration from there.',
      ctaLabel: 'Talk to Us About Your Magento + Odoo Setup',
    },
  }),
}

function odooHubspotCityServices(
  citySlug: string,
  cityName: string,
): OdooIntegrationPageConfig['businessServices'] {
  return {
    title: `Odoo CRM & Customer Experience Integrations in ${cityName}`,
    description:
      `Beyond Odoo HubSpot integration — the marketing, customer support, communication, collaboration, and Odoo development services that help ${cityName} businesses connect customer data with everyday operations.`,
    items: [
      {
        title: 'Odoo Integration',
        description:
          'Connect Odoo with CRM, marketing, support, communication, ecommerce, accounting, and productivity platforms.',
        href: `/odoo-integration/${citySlug}`,
        icon: Database,
      },
      {
        title: 'Odoo Development',
        description:
          'Customize Odoo CRM modules, sales workflows, dashboards, automations, and customer management processes.',
        href: `/odoo-development/${citySlug}`,
        icon: Building2,
      },
      {
        title: 'Odoo Klaviyo Integration',
        description:
          'Synchronize customer profiles, segments, purchases, and marketing activity between Klaviyo and Odoo.',
        href: `/odoo-integration/klaviyo/${citySlug}`,
        icon: Cloud,
      },
      {
        title: 'Odoo Freshdesk Integration',
        description:
          'Connect customer requests, support tickets, contact data, and service workflows with Odoo.',
        href: `/odoo-integration/freshdesk/${citySlug}`,
        icon: ShieldCheck,
      },
      {
        title: 'Odoo 3CX Integration',
        description:
          'Connect business calls, contacts, and communication activity with Odoo CRM and customer records.',
        href: `/odoo-integration/3cx/${citySlug}`,
        icon: Users,
      },
      {
        title: 'Odoo Slack Integration',
        description:
          'Send CRM events, lead updates, sales notifications, and customer activity to Slack collaboration channels.',
        href: `/odoo-integration/slack/${citySlug}`,
        icon: Briefcase,
      },
    ],
  }
}

export const odooIntegrationHubspotCityPages = {
  orlando: buildPage({
    hero: {
      breadcrumbLabel: 'Odoo × HubSpot Integration · Orlando',
      badge: 'Odoo × HubSpot Integration · Orlando',
      heading: 'Odoo HubSpot Integration in Orlando',
      description:
        'Marketing and sales may manage leads in HubSpot while quotations, orders, and invoices are handled in Odoo. Syntecho configures Odoo HubSpot integration in Orlando so selected lead, customer, deal, order, and invoice data can be mapped between the systems where the configured APIs and workflow support it.',
      bullets: [
        'Contact and company data mapped between HubSpot and Odoo in the directions required by the workflow',
        'HubSpot deals mapped to relevant Odoo opportunities, quotations, or sales orders',
        'Relevant Odoo order and invoice context surfaced in HubSpot through the configured integration',
      ],
      ctaLabel: 'Talk to Us About Your HubSpot + Odoo Setup',
      ctaMicrocopy: 'Contact & deal sync · Odoo + HubSpot',
      trustStats: [
        { value: 'Sync Mapping', label: 'Contacts & Companies', valueClassName: 'text-base md:text-lg' },
        { value: 'Deal Mapping', label: 'HubSpot Deals ↔ Odoo Sales', valueClassName: 'text-base md:text-lg' },
        { value: 'Record Matching', label: 'Deduplication Rules', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'HubSpot Odoo integration in Orlando, configured around how your marketing, sales, and operations teams hand off leads and customers, with support after rollout.',
    },
    trustLine:
      'We connect HubSpot and Odoo so customer, deal, order, and invoice context can be mapped across the workflows your teams use.',
    painPoints: {
      title: 'When HubSpot and Odoo Do not Talk',
      description:
        'Picture an Orlando manufacturer of commercial kitchen equipment that sells through dealers and directly to restaurant groups. Trade-show and webinar leads are managed in HubSpot, while orders and invoices are handled in Odoo. Without an integration, a won deal may need to be entered again in Odoo, marketing may lack order context, and the same dealer can exist as multiple records across the two systems.',
      items: [
        {
          title: 'Leads do not flow.',
          description:
            'Qualified HubSpot leads may require manual entry in Odoo when no lead-to-customer mapping is configured.',
        },
        {
          title: 'Deals are entered twice.',
          description:
            'A won HubSpot deal may need to be recreated as an Odoo quotation or sales record.',
        },
        {
          title: 'No order context in HubSpot.',
          description:
            'Sales and marketing may not see relevant Odoo order or invoice information from the HubSpot record.',
        },
        {
          title: 'Duplicate contacts.',
          description:
            'The same company can exist in both systems under different names or identifiers.',
        },
      ],
      footer:
        'Connecting the systems can map qualified leads, customers, deals, and Odoo order context between HubSpot and Odoo according to the configured workflow.',
    },
    businessServices: odooHubspotCityServices('orlando', 'Orlando'),
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'Set Up Around Your Hand-Off',
          description:
            'We map the point where a HubSpot lead becomes an Odoo customer and define the system of record and update direction for each field in scope.',
        },
        {
          title: 'Built on HubSpot and Odoo APIs',
          description:
            'The integration can use a HubSpot private app and Odoo XML-RPC or JSON-RPC APIs. Where an existing connector covers part of the required workflow, we can extend it instead of rebuilding the entire connection.',
        },
        {
          title: 'Matched to Your Tier and Version',
          description:
            'HubSpot API limits and automation availability depend on the subscription tier, while Odoo capabilities depend on version and edition. We confirm those constraints before defining the integration scope.',
        },
        {
          title: 'Supported Setup',
          description:
            'Ownership of the configuration and any custom code is defined in your contract. HubSpot and Odoo accounts remain your subscriptions with each vendor, and we support the setup after rollout.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'The process has five steps, with the integration tested in a test environment before rollout.',
      steps: [
        { number: '01', title: 'Discovery', description: 'We review how leads, deals, customers, and orders move today, along with your HubSpot tier and Odoo version and edition. Deliverable: scope.' },
        { number: '02', title: 'Design', description: 'We define which records exchange data, in which direction, and the matching rules used for existing records. Deliverable: integration plan.' },
        { number: '03', title: 'Build & Configure', description: 'We configure the HubSpot private app or selected connector and the Odoo side in a test environment. Deliverable: working integration.' },
        { number: '04', title: 'Test & Deploy', description: 'We test representative lead, deal, customer, and order-mapping scenarios end to end before rollout. Deliverable: deployed, documented setup.' },
        { number: '05', title: 'Support', description: 'We make configuration adjustments as needed and review the integration after relevant HubSpot or Odoo changes. Deliverable: support and notes.' },
      ],
    },
    techStack: {
      title: 'How It Connects',
      tabs: [
        { label: 'HubSpot Side', items: ['CRM APIs for contacts, companies, deals, and line items', 'Webhooks where supported by the selected setup'] },
        { label: 'Odoo Side', items: ['CRM', 'Contacts', 'Sales', 'XML-RPC or JSON-RPC API access'] },
        { label: 'Connector', items: ['Field mapping', 'Direction-specific synchronization logic', 'Record matching', 'Deduplication rules'] },
        { label: 'Tiers / Editions', items: ['HubSpot under your subscription tier', 'Odoo Community or Enterprise, with feature availability dependent on version and edition'] },
        { label: 'Support', items: ['Configuration documentation', 'Post-rollout maintenance'] },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        { question: 'What does connecting HubSpot and Odoo do?', answer: 'Connecting HubSpot and Odoo allows selected customer, company, lead, deal, order, and invoice data to be exchanged between the systems according to the configured workflow. Other Odoo connectors and custom modules fall under Odoo development and integration.' },
        { question: 'What does the integration include?', answer: 'The integration can include contact and company synchronization in the required directions, HubSpot deal mapping to Odoo sales records, qualified lead flow into Odoo, Odoo order and invoice context in HubSpot, and matching rules that reduce unnecessary duplicate creation.' },
        { question: 'How does it connect?', answer: 'The integration can use a HubSpot private app and Odoo XML-RPC or JSON-RPC APIs, either through a custom connector or by extending an existing connector where appropriate.' },
        { question: 'Does it work with our HubSpot plan and Odoo version?', answer: 'It depends on the HubSpot tier, API limits, automation features in scope, and your Odoo version and edition. HubSpot private apps can be used across tiers, but limits and automation availability vary, so we confirm those constraints during discovery before defining the final scope.' },
        { question: 'Do we own the setup and any custom code?', answer: 'Ownership of the configuration and any custom connector code is defined in your contract, while HubSpot and Odoo accounts, including Enterprise where applicable, remain your subscriptions with each vendor.' },
        { question: 'Do you work with Orlando teams?', answer: 'Yes. We work with sales and marketing teams across Central Florida that use Odoo and HubSpot. On-site sessions can be arranged.' },
        { question: 'How do we start?', answer: 'We start with a discovery call about your HubSpot tier, Odoo version and edition, and the hand-off from lead to customer. We then configure and test the integration before rollout.' },
      ],
    },
    finalCta: {
      title: 'Connect HubSpot and Odoo in Orlando',
      description:
        'Tell us your HubSpot tier and Odoo edition, and we will scope the integration around how your revenue team works.',
      ctaLabel: 'Talk to Us About Your HubSpot + Odoo Setup',
    },
  }),
  tampa: buildPage({
    hero: {
      breadcrumbLabel: 'Odoo × HubSpot Integration · Tampa',
      badge: 'Odoo × HubSpot Integration · Tampa',
      heading: 'Odoo HubSpot Integration in Tampa',
      description:
        'Customer and revenue teams may manage renewals in HubSpot while subscription and invoice data are handled in Odoo. Syntecho configures Odoo HubSpot integration in Tampa so selected customer, deal, subscription, order, and invoice data can be mapped between the systems where the configured APIs and workflow support it.',
      bullets: [
        'Contact and company data mapped between HubSpot and Odoo in the directions required by the workflow',
        'Relevant Odoo subscription and invoice context surfaced on HubSpot records through the configured integration',
        'Closed HubSpot deals mapped to relevant Odoo quotations or sales records where required',
      ],
      ctaLabel: 'Talk to Us About Your HubSpot + Odoo Setup',
      ctaMicrocopy: 'Contact & deal sync · Odoo + HubSpot',
      trustStats: [
        { value: 'Sync Mapping', label: 'Contacts & Companies', valueClassName: 'text-base md:text-lg' },
        { value: 'Deal Mapping', label: 'HubSpot Deals ↔ Odoo Sales', valueClassName: 'text-base md:text-lg' },
        { value: 'Record Matching', label: 'Deduplication Rules', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'HubSpot Odoo integration in Tampa, configured around how your sales, customer, and finance teams share account data, with support after rollout.',
    },
    trustLine:
      'We connect HubSpot and Odoo so customer, deal, subscription, order, and invoice context can be mapped across the workflows your teams use.',
    painPoints: {
      title: 'When HubSpot and Odoo Do not Talk',
      description:
        'Picture a Tampa software company that sells annual subscriptions to clinics and dental groups. Marketing and sales work in HubSpot, while subscriptions and invoices are managed in Odoo. Without an integration, account managers may prepare renewals without current billing context, marketing may lack subscription details, and finance may need to reconcile customer records across both systems.',
      items: [
        {
          title: 'Leads do not flow.',
          description:
            'Signed HubSpot customers may require manual creation in Odoo when no customer-creation or mapping workflow is configured.',
        },
        {
          title: 'Deals are entered twice.',
          description:
            'Renewal or expansion deals in HubSpot may need to be recreated as Odoo quotations.',
        },
        {
          title: 'No billing context in HubSpot.',
          description:
            'Account managers may not see relevant Odoo subscription or invoice information from the HubSpot record.',
        },
        {
          title: 'Duplicate contacts.',
          description:
            'The same clinic can exist in both systems under different names or identifiers.',
        },
      ],
      footer:
        'Connecting the systems can map customer, deal, subscription, and invoice context between HubSpot and Odoo according to the configured workflow.',
    },
    businessServices: odooHubspotCityServices('tampa', 'Tampa'),
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'Built Around the Account Lifecycle',
          description:
            'We define the system of record and update direction for each field and stage in scope, from the initial deal through renewal.',
        },
        {
          title: 'HubSpot Private App, Odoo API',
          description:
            'The integration can use a HubSpot private app and Odoo XML-RPC or JSON-RPC APIs. Where an existing connector covers part of the required workflow, we can extend it.',
        },
        {
          title: 'Tier and Edition Checked',
          description:
            'HubSpot API limits and automation availability depend on the subscription tier, while Odoo subscription functionality depends on the version and edition in use. We confirm those constraints before defining the integration scope.',
        },
        {
          title: 'Supported Setup',
          description:
            'Ownership of the configuration and any custom code is defined in your contract. HubSpot and Odoo accounts remain your subscriptions with each vendor, and we support the setup after rollout.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'The process has five steps, with the integration tested in a test environment before rollout.',
      steps: [
        { number: '01', title: 'Discovery', description: 'We review one account from the initial deal through renewal, along with your HubSpot tier and Odoo version and edition. Deliverable: scope.' },
        { number: '02', title: 'Design', description: 'We define field ownership, update direction, and the matching rules used for existing records. Deliverable: integration plan.' },
        { number: '03', title: 'Build & Configure', description: 'We configure the HubSpot private app or selected connector and the Odoo side in a test environment. Deliverable: working integration.' },
        { number: '04', title: 'Test & Deploy', description: 'We test representative account, renewal, customer, and billing-mapping scenarios end to end before rollout. Deliverable: deployed, documented setup.' },
        { number: '05', title: 'Support', description: 'We make configuration adjustments as needed and review the integration after relevant HubSpot or Odoo changes. Deliverable: support and notes.' },
      ],
    },
    techStack: {
      title: 'How It Connects',
      tabs: [
        { label: 'HubSpot Side', items: ['CRM APIs for companies, contacts, deals, and line items', 'Webhooks where supported by the selected setup'] },
        { label: 'Odoo Side', items: ['Contacts', 'Sales', 'Subscription functionality where available in the version and edition in use', 'Invoicing', 'XML-RPC or JSON-RPC API access'] },
        { label: 'Connector', items: ['Field ownership', 'Direction-specific synchronization logic', 'Record matching', 'Deduplication rules'] },
        { label: 'Tiers / Editions', items: ['HubSpot under your subscription tier', 'Odoo Community or Enterprise, with feature availability dependent on version and edition'] },
        { label: 'Support', items: ['Configuration documentation', 'Post-rollout maintenance'] },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        { question: 'What do we get by linking HubSpot with Odoo?', answer: 'Connecting HubSpot and Odoo allows selected customer, company, deal, subscription, order, and invoice data to be exchanged between the systems according to the configured workflow. Other Odoo connectors and custom modules fall under Odoo development and integration.' },
        { question: 'Which records are included?', answer: 'The integration can include contact and company synchronization in the required directions, HubSpot deal mapping to Odoo quotations or sales records, customer creation or mapping in Odoo, Odoo subscription and invoice context in HubSpot, and record-matching rules.' },
        { question: 'How are the systems connected?', answer: 'The integration can use a HubSpot private app and Odoo XML-RPC or JSON-RPC APIs, either through a custom connector or by extending an existing connector where appropriate.' },
        { question: 'Will it work with our HubSpot plan and Odoo version?', answer: 'It depends on the HubSpot tier, API limits, automation features in scope, and your Odoo version and edition. Private apps can be used across HubSpot tiers, but limits and automation availability vary, so we confirm those constraints during discovery before defining the final scope.' },
        { question: 'Who owns the setup and the code?', answer: 'Ownership of the configuration and any custom connector code is defined in your contract, while HubSpot and Odoo accounts, including Enterprise where applicable, remain your subscriptions with each vendor.' },
        { question: 'Do you work with Tampa teams?', answer: 'Yes. We work with sales and customer success teams across Tampa Bay that use Odoo and HubSpot. On-site sessions can be arranged.' },
        { question: 'How do we start?', answer: 'We start with a discovery call about one representative customer lifecycle, your HubSpot tier, and your Odoo version and edition. We then configure and test the integration before rollout.' },
      ],
    },
    finalCta: {
      title: 'Connect HubSpot and Odoo in Tampa',
      description:
        'Share your HubSpot tier and Odoo edition. We will scope the integration around how your revenue team works.',
      ctaLabel: 'Talk to Us About Your HubSpot + Odoo Setup',
    },
  }),
  raleigh: buildPage({
    hero: {
      breadcrumbLabel: 'Odoo × HubSpot Integration · Raleigh',
      badge: 'Odoo × HubSpot Integration · Raleigh',
      heading: 'Odoo HubSpot Integration in Raleigh',
      description:
        'Marketing may track engagement in HubSpot while product orders and customer records are managed in Odoo. Syntecho configures Odoo HubSpot integration in Raleigh so selected customer, deal, order, and product-purchase data can be mapped between the systems where the configured APIs and workflow support it.',
      bullets: [
        'Contact and company data mapped between HubSpot and Odoo in the directions required by the workflow',
        'Selected Odoo product-purchase data surfaced in HubSpot properties for segmentation where required',
        'HubSpot deals mapped to relevant Odoo quotations or sales records, with selected status updates mapped where required',
      ],
      ctaLabel: 'Talk to Us About Your HubSpot + Odoo Setup',
      ctaMicrocopy: 'Contact & deal sync · Odoo + HubSpot',
      trustStats: [
        { value: 'Sync Mapping', label: 'Contacts & Companies', valueClassName: 'text-base md:text-lg' },
        { value: 'Deal Mapping', label: 'HubSpot Deals ↔ Odoo Sales', valueClassName: 'text-base md:text-lg' },
        { value: 'Record Matching', label: 'Deduplication Rules', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'HubSpot Odoo integration in Raleigh, configured around how marketing, inside sales, and order processing share account data, with support after rollout.',
    },
    trustLine:
      'We connect HubSpot and Odoo so customer, deal, order, and product-purchase context can be mapped across the workflows your teams use.',
    painPoints: {
      title: 'When HubSpot and Odoo Do not Talk',
      description:
        'Picture a Raleigh supplier of lab consumables selling to university labs and biotech startups. Webinar and product-launch leads are managed in HubSpot, while institutional pricing and purchase orders are handled in Odoo. Without an integration, marketing may lack product-order context, inside sales may need to create new labs again in Odoo, and departments from the same university may appear as separate or unlinked companies.',
      items: [
        {
          title: 'Leads do not flow.',
          description:
            'Qualified HubSpot contacts may require manual creation in Odoo when no customer-creation or mapping workflow is configured.',
        },
        {
          title: 'Deals are entered twice.',
          description:
            'A quote request tracked in HubSpot may need to be recreated as an Odoo quotation.',
        },
        {
          title: 'No order context in HubSpot.',
          description:
            'Marketing may not see relevant Odoo product-purchase or order information from the HubSpot record.',
        },
        {
          title: 'Duplicate or unlinked companies.',
          description:
            'Departments from the same institution can appear as separate records without configured relationship and matching rules.',
        },
      ],
      footer:
        'Connecting the systems can map selected order-history data into HubSpot for segmentation and apply configured matching or relationship rules across HubSpot and Odoo.',
    },
    businessServices: odooHubspotCityServices('raleigh', 'Raleigh'),
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'Order Data Where Marketing Can Use It',
          description:
            'We define which Odoo fields are useful in HubSpot, such as selected product-purchase data or order dates, and map only the fields required by the workflow.',
        },
        {
          title: 'On HubSpot and Odoo APIs',
          description:
            'The integration can use a HubSpot private app and Odoo XML-RPC or JSON-RPC APIs. Where an existing connector covers part of the required workflow, we can extend it.',
        },
        {
          title: 'Fitted to Your Plan and Edition',
          description:
            'HubSpot private apps can be used across tiers, but API limits and automation availability depend on the subscription. Odoo capabilities depend on version and edition, so we confirm those constraints before defining scope.',
        },
        {
          title: 'Supported Setup',
          description:
            'Ownership of the configuration and any custom code is defined in your contract. HubSpot and Odoo accounts remain your subscriptions with each vendor, and we support the setup after rollout.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'The process has five steps, with the integration tested in a test environment before rollout.',
      steps: [
        { number: '01', title: 'Discovery', description: 'We review how an account moves from initial engagement to the first order, along with your HubSpot tier and Odoo version and edition. Deliverable: scope.' },
        { number: '02', title: 'Design', description: 'We define which fields exchange data, in which direction, and how institution, department, company, and contact records are matched. Deliverable: integration plan.' },
        { number: '03', title: 'Build & Configure', description: 'We configure the HubSpot private app or selected connector and the Odoo side in a test environment. Deliverable: working integration.' },
        { number: '04', title: 'Test & Deploy', description: 'We test representative account, deal, customer, order-context, and relationship-mapping scenarios end to end before rollout. Deliverable: deployed, documented setup.' },
        { number: '05', title: 'Support', description: 'We make configuration adjustments as needed and review the integration after relevant HubSpot or Odoo changes. Deliverable: support and notes.' },
      ],
    },
    techStack: {
      title: 'How It Connects',
      tabs: [
        { label: 'HubSpot Side', items: ['CRM APIs for contacts, companies, deals, and custom properties', 'Webhooks where supported by the selected setup'] },
        { label: 'Odoo Side', items: ['CRM', 'Contacts', 'Sales', 'XML-RPC or JSON-RPC API access'] },
        { label: 'Connector', items: ['Field mapping', 'Direction-specific synchronization logic', 'Record matching', 'Parent-child or account-relationship mapping where supported'] },
        { label: 'Tiers / Editions', items: ['HubSpot under your subscription tier', 'Odoo Community or Enterprise, with feature availability dependent on version and edition'] },
        { label: 'Support', items: ['Configuration documentation', 'Post-rollout maintenance'] },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        { question: 'What happens when HubSpot is connected to Odoo?', answer: 'Connecting HubSpot and Odoo allows selected customer, company, deal, order, and product-purchase data to be exchanged between the systems according to the configured workflow. Selected Odoo order-history data can also be mapped into HubSpot for segmentation. Other Odoo connectors and custom modules fall under Odoo development and integration.' },
        { question: 'What exactly gets synced?', answer: 'The integration can include contact and company synchronization in the required directions, HubSpot deal mapping to Odoo quotations or sales records, customer creation or mapping in Odoo, selected order-history properties in HubSpot, and record-matching rules.' },
        { question: 'How is it built?', answer: 'The integration can use a HubSpot private app and Odoo XML-RPC or JSON-RPC APIs, either through a custom connector or by extending an existing connector where appropriate.' },
        { question: 'Will it work with what we use?', answer: 'It depends on the HubSpot tier, API limits, automation features in scope, and your Odoo version and edition. Private apps can be used across HubSpot tiers, but limits and automation availability vary, so we confirm those constraints during discovery before defining the final scope.' },
        { question: 'Do we own the setup and any custom code?', answer: 'Ownership of the configuration and any custom connector code is defined in your contract, while HubSpot and Odoo accounts, including Enterprise where applicable, remain your subscriptions with each vendor.' },
        { question: 'Do you work with Raleigh teams?', answer: 'Yes. We work with marketing and sales teams across the Research Triangle that use Odoo and HubSpot. On-site sessions can be arranged.' },
        { question: 'How do we start?', answer: 'We start with a discovery call about your HubSpot tier, Odoo version and edition, and one representative account path from initial contact to order. We then configure and test the integration before rollout.' },
      ],
    },
    finalCta: {
      title: 'Connect HubSpot and Odoo in Raleigh',
      description:
        'Tell us your HubSpot tier and Odoo edition. We will scope the integration around how your revenue team works.',
      ctaLabel: 'Talk to Us About Your HubSpot + Odoo Setup',
    },
  }),
  nashville: buildPage({
    hero: {
      breadcrumbLabel: 'Odoo × HubSpot Integration · Nashville',
      badge: 'Odoo × HubSpot Integration · Nashville',
      heading: 'Odoo HubSpot Integration in Nashville',
      description:
        'Quote requests may be managed in HubSpot while production, sales orders, and invoicing are handled in Odoo. Syntecho configures Odoo HubSpot integration in Nashville so selected customer, deal, order, and invoice data can be mapped between the systems where the configured APIs, HubSpot tier, and workflow support it.',
      bullets: [
        'Company and contact data mapped between HubSpot and Odoo in the directions required by the workflow',
        'Accepted HubSpot deals mapped to relevant Odoo quotations or sales orders where required',
        'Relevant Odoo order and invoice context surfaced on HubSpot records through the configured integration',
      ],
      ctaLabel: 'Talk to Us About Your HubSpot + Odoo Setup',
      ctaMicrocopy: 'Contact & deal sync · Odoo + HubSpot',
      trustStats: [
        { value: 'Sync Mapping', label: 'Contacts & Companies', valueClassName: 'text-base md:text-lg' },
        { value: 'Deal Mapping', label: 'HubSpot Deals ↔ Odoo Sales', valueClassName: 'text-base md:text-lg' },
        { value: 'Record Matching', label: 'Deduplication Rules', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'HubSpot Odoo integration in Nashville, configured around the hand-off from sales to production and order processing, with support after rollout.',
    },
    trustLine:
      'We connect HubSpot and Odoo so customer, deal, order, and invoice context can be mapped across the workflows your teams use.',
    painPoints: {
      title: 'When HubSpot and Odoo Do not Talk',
      description:
        'Picture a Nashville company that makes branded apparel and merchandise for employers and event organizers. Inquiries and sales activity are managed in HubSpot, while production and invoicing are handled in Odoo. Without an integration, an accepted deal may need to be recreated in Odoo, while sales and marketing may lack relevant order-history or invoice context from Odoo.',
      items: [
        {
          title: 'Leads do not flow.',
          description:
            'Approved HubSpot clients may require manual creation in Odoo when no customer-creation or mapping workflow is configured.',
        },
        {
          title: 'Deals are entered twice.',
          description:
            'An accepted HubSpot deal may need to be recreated as an Odoo quotation or sales order.',
        },
        {
          title: 'No order context in HubSpot.',
          description:
            'Sales reps may not see relevant Odoo order or invoice information from the HubSpot record.',
        },
        {
          title: 'Duplicate contacts.',
          description:
            'Repeat clients can be created as new records when no matching rules are configured.',
        },
      ],
      footer:
        'Connecting the systems can map accepted deals to Odoo sales records and surface selected order or invoice context in HubSpot according to the configured workflow.',
    },
    businessServices: odooHubspotCityServices('nashville', 'Nashville'),
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'Set Up for Repeat Business',
          description:
            'We define which Odoo order and invoice fields are useful in HubSpot and map only the fields required by the sales and marketing workflow.',
        },
        {
          title: 'HubSpot and Odoo APIs Underneath',
          description:
            'The integration can use a HubSpot private app and Odoo XML-RPC or JSON-RPC APIs. Where an existing connector covers part of the required workflow, we can extend it.',
        },
        {
          title: 'Plan and Edition Confirmed First',
          description:
            'HubSpot API limits, object availability, and automation features depend on the subscription tier, while Odoo capabilities depend on version and edition. We confirm those constraints before defining the integration scope.',
        },
        {
          title: 'Supported Setup',
          description:
            'Ownership of the configuration and any custom code is defined in your contract. HubSpot and Odoo accounts remain your subscriptions with each vendor, and we support the setup after rollout.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'The process has five steps, with the integration tested in a test environment before rollout.',
      steps: [
        { number: '01', title: 'Discovery', description: 'We review one client path from inquiry to invoice, along with your HubSpot tier and Odoo version and edition. Deliverable: scope.' },
        { number: '02', title: 'Design', description: 'We define the system of record and update direction for each field, along with the matching rules used for repeat clients. Deliverable: integration plan.' },
        { number: '03', title: 'Build & Configure', description: 'We configure the HubSpot private app or selected connector and the Odoo side in a test environment. Deliverable: working integration.' },
        { number: '04', title: 'Test & Deploy', description: 'We test representative customer, deal, quotation, order, and invoice-mapping scenarios end to end before rollout. Deliverable: deployed, documented setup.' },
        { number: '05', title: 'Support', description: 'We make configuration adjustments as needed and review the integration after relevant HubSpot or Odoo changes. Deliverable: support and notes.' },
      ],
    },
    techStack: {
      title: 'How It Connects',
      tabs: [
        { label: 'HubSpot Side', items: ['CRM APIs for contacts, companies, deals, and quote-related data where available under the selected tier', 'Webhooks where supported'] },
        { label: 'Odoo Side', items: ['CRM', 'Contacts', 'Sales', 'XML-RPC or JSON-RPC API access'] },
        { label: 'Connector', items: ['Field ownership', 'Direction-specific synchronization logic', 'Record matching', 'Deduplication rules'] },
        { label: 'Tiers / Editions', items: ['HubSpot under your subscription tier', 'Odoo Community or Enterprise, with feature availability dependent on version and edition'] },
        { label: 'Support', items: ['Configuration documentation', 'Post-rollout maintenance'] },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        { question: 'What changes once HubSpot and Odoo are connected?', answer: 'Connecting HubSpot and Odoo allows selected customer, company, deal, quotation, order, and invoice data to be exchanged between the systems according to the configured workflow. Other Odoo connectors and custom modules fall under Odoo development and integration.' },
        { question: 'What does the integration include?', answer: 'The integration can include company and contact synchronization in the required directions, accepted-deal mapping to Odoo quotations or sales orders, customer creation or mapping in Odoo, selected order and invoice context in HubSpot, and record-matching rules for repeat clients.' },
        { question: 'How do the two systems connect?', answer: 'The integration can use a HubSpot private app and Odoo XML-RPC or JSON-RPC APIs, either through a custom connector or by extending an existing connector where appropriate.' },
        { question: 'Will it work with our HubSpot plan and Odoo version?', answer: 'It depends on the HubSpot tier, API limits, quote-related objects or fields in scope, automation features, and your Odoo version and edition. Private apps can be used across HubSpot tiers, but availability and limits vary, so we confirm those constraints during discovery before defining the final scope.' },
        { question: 'Who owns the setup and the code?', answer: 'Ownership of the configuration and any custom connector code is defined in your contract, while HubSpot and Odoo accounts, including Enterprise where applicable, remain your subscriptions with each vendor.' },
        { question: 'Do you work with Nashville teams?', answer: 'Yes. We work with sales and operations teams across Middle Tennessee that use Odoo and HubSpot. On-site sessions can be arranged.' },
        { question: 'How do we start?', answer: 'We start with a discovery call about one representative client path, your HubSpot tier, and your Odoo version and edition. We then configure and test the integration before rollout.' },
      ],
    },
    finalCta: {
      title: 'Connect HubSpot and Odoo in Nashville',
      description:
        'Let us know your HubSpot tier and Odoo edition, and we will scope the integration around how your revenue team works.',
      ctaLabel: 'Talk to Us About Your HubSpot + Odoo Setup',
    },
  }),
  'west-palm-beach': buildPage({
    hero: {
      breadcrumbLabel: 'Odoo × HubSpot Integration · West Palm Beach',
      badge: 'Odoo × HubSpot Integration · West Palm Beach',
      heading: 'Odoo HubSpot Integration in West Palm Beach',
      description:
        'Sales teams may work in HubSpot while device, order, and consumable-purchase data are managed in Odoo. Syntecho configures Odoo HubSpot integration in West Palm Beach so selected practice, deal, device, order, and purchase data can be mapped between the systems where the configured APIs, fields, and workflow support it.',
      bullets: [
        'Practice and contact data mapped between HubSpot and Odoo in the directions required by the workflow',
        'Selected Odoo device and consumable-purchase data surfaced on HubSpot records where tracked and required',
        'Won HubSpot deals mapped to relevant Odoo quotations or sales orders where required',
      ],
      ctaLabel: 'Talk to Us About Your HubSpot + Odoo Setup',
      ctaMicrocopy: 'Contact & deal sync · Odoo + HubSpot',
      trustStats: [
        { value: 'Sync Mapping', label: 'Contacts & Companies', valueClassName: 'text-base md:text-lg' },
        { value: 'Deal Mapping', label: 'HubSpot Deals ↔ Odoo Sales', valueClassName: 'text-base md:text-lg' },
        { value: 'Record Matching', label: 'Deduplication Rules', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'HubSpot Odoo integration in West Palm Beach, configured around how field sales and order-processing teams share practice and account data, with support after rollout.',
    },
    trustLine:
      'We connect HubSpot and Odoo so practice, deal, device, order, and consumable-purchase context can be mapped across the workflows your teams use.',
    painPoints: {
      title: 'When HubSpot and Odoo Do not Talk',
      description:
        'Picture a West Palm Beach distributor of aesthetic devices and consumables serving dermatology and plastic surgery practices. Reps manage practice relationships in HubSpot, while device sales and consumable reorders are recorded in Odoo. Without an integration, HubSpot may lack relevant device and purchase context, and a won deal may need to be entered again in Odoo.',
      items: [
        {
          title: 'Leads do not flow.',
          description:
            'Practices qualified or signed in HubSpot may require manual creation in Odoo when no customer-creation or mapping workflow is configured.',
        },
        {
          title: 'Deals are entered twice.',
          description:
            'A won HubSpot deal may need to be recreated as an Odoo quotation or sales order.',
        },
        {
          title: 'No purchase context in HubSpot.',
          description:
            'Sales reps may not see relevant Odoo device, order, or consumable-purchase information from the HubSpot record.',
        },
        {
          title: 'Duplicate or unlinked companies.',
          description:
            'Locations from the same practice can appear as separate records when no matching or relationship rules are configured.',
        },
      ],
      footer:
        'Connecting the systems can map selected device and purchase context into HubSpot and map won deals to Odoo sales records according to the configured workflow.',
    },
    businessServices: odooHubspotCityServices('west-palm-beach', 'West Palm Beach'),
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'Installed Base in Front of Sales',
          description:
            'Our office is in downtown West Palm Beach. We define which Odoo device and purchase fields are useful in HubSpot and map only the fields required by the sales workflow.',
        },
        {
          title: 'Private App and Odoo API',
          description:
            'The integration can use a HubSpot private app and Odoo XML-RPC or JSON-RPC APIs. Where an existing connector covers part of the required workflow, we can extend it.',
        },
        {
          title: 'Plan and Edition Verified',
          description:
            'HubSpot API limits and automation availability depend on the subscription tier, while Odoo device, inventory, and relationship data depend on the version, edition, and configuration in use. We confirm those constraints before defining scope.',
        },
        {
          title: 'Supported Setup',
          description:
            'Ownership of the configuration and any custom code is defined in your contract. HubSpot and Odoo accounts remain your subscriptions with each vendor, and we support the setup after rollout.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'The process has five steps, with the integration tested in a test environment before rollout.',
      steps: [
        { number: '01', title: 'Discovery', description: 'We review how a practice moves from initial engagement to device or consumable orders, along with your HubSpot tier and Odoo version and edition. Deliverable: scope.' },
        { number: '02', title: 'Design', description: 'We define field ownership, update direction, and the matching or relationship rules used for practice locations and parent accounts. Deliverable: integration plan.' },
        { number: '03', title: 'Build & Configure', description: 'We configure the HubSpot private app or selected connector and the Odoo side in a test environment. Deliverable: working integration.' },
        { number: '04', title: 'Test & Deploy', description: 'We test representative practice, contact, deal, device-context, order, and relationship-mapping scenarios end to end before rollout. Deliverable: deployed, documented setup.' },
        { number: '05', title: 'Support', description: 'We make configuration adjustments as needed and review the integration after relevant HubSpot or Odoo changes. Deliverable: support and notes.' },
      ],
    },
    techStack: {
      title: 'How It Connects',
      tabs: [
        { label: 'HubSpot Side', items: ['CRM APIs for contacts, companies, deals, and custom properties', 'Webhooks where supported by the selected setup'] },
        { label: 'Odoo Side', items: ['CRM', 'Contacts', 'Sales', 'Inventory where used', 'XML-RPC or JSON-RPC API access'] },
        { label: 'Connector', items: ['Field ownership', 'Direction-specific synchronization logic', 'Record matching', 'Parent-account relationship mapping where supported'] },
        { label: 'Tiers / Editions', items: ['HubSpot under your subscription tier', 'Odoo Community or Enterprise, with feature availability dependent on version and edition'] },
        { label: 'Support', items: ['Configuration documentation', 'Post-rollout maintenance'] },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        { question: 'What does linking HubSpot with Odoo do for us?', answer: 'Connecting HubSpot and Odoo allows selected practice, company, deal, device, order, and purchase data to be exchanged between the systems according to the configured workflow. Other Odoo connectors and custom modules fall under Odoo development and integration.' },
        { question: 'Which records are covered?', answer: 'The integration can include contact and company synchronization in the required directions, won-deal mapping to Odoo quotations or sales orders, customer creation or mapping in Odoo, selected device and purchase context in HubSpot, and record-matching or relationship rules.' },
        { question: 'How is the connection made?', answer: 'The integration can use a HubSpot private app and Odoo XML-RPC or JSON-RPC APIs, either through a custom connector or by extending an existing connector where appropriate.' },
        { question: 'Will it work with the plans we have?', answer: 'It depends on the HubSpot tier, API limits, automation features in scope, and your Odoo version, edition, and configuration. Private apps can be used across HubSpot tiers, but limits and automation availability vary, so we confirm those constraints during discovery before defining the final scope.' },
        { question: 'Who owns the setup and the code?', answer: 'Ownership of the configuration and any custom connector code is defined in your contract, while HubSpot and Odoo accounts, including Enterprise where applicable, remain your subscriptions with each vendor.' },
        { question: 'Do you work with West Palm Beach teams?', answer: 'Yes. Our office is in downtown West Palm Beach, and we work with sales and operations teams that use Odoo and HubSpot. On-site sessions can be arranged.' },
        { question: 'How do we start?', answer: 'We start with a discovery call about one representative practice lifecycle, your HubSpot tier, and your Odoo version and edition. We then configure and test the integration before rollout.' },
      ],
    },
    finalCta: {
      title: 'Connect HubSpot and Odoo in West Palm Beach',
      description:
        'Send over your HubSpot tier and Odoo edition, and we will scope the integration around how your revenue team works.',
      ctaLabel: 'Talk to Us About Your HubSpot + Odoo Setup',
    },
  }),
}
