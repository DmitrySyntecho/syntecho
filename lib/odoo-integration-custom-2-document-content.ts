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

function odooQuickBooksCityServices(
  citySlug: string,
  cityName: string,
): OdooIntegrationPageConfig['businessServices'] {
  return {
    title: `Odoo Accounting & ERP Services in ${cityName}`,
    description:
      `Beyond Odoo QuickBooks integration — the ERP, enterprise platform, analytics, and Odoo development services that help ${cityName} businesses connect accounting data with everyday operations.`,
    items: [
      {
        title: 'Odoo Integration',
        description:
          'Connect Odoo with accounting, ERP, ecommerce, CRM, productivity, and enterprise platforms.',
        href: `/odoo-integration/${citySlug}`,
        icon: Database,
      },
      {
        title: 'Odoo Development',
        description:
          'Customize Odoo accounting modules, financial workflows, dashboards, reports, and business processes.',
        href: `/odoo-development/${citySlug}`,
        icon: Building2,
      },
      {
        title: 'ERP Software Development',
        description:
          'Build custom ERP systems that connect finance, inventory, procurement, reporting, and operational workflows.',
        href: `/erp-software-development/${citySlug}`,
        icon: Briefcase,
      },
      {
        title: 'NetSuite Development',
        description:
          'Develop and customize NetSuite solutions for finance, inventory, operations, reporting, and automation.',
        href: `/netsuite-development/${citySlug}`,
        icon: Cloud,
      },
      {
        title: 'Odoo SAP Integration',
        description:
          'Exchange financial, inventory, procurement, customer, and operational data between Odoo and SAP.',
        href: `/odoo-integration/sap/${citySlug}`,
        icon: ShieldCheck,
      },
      {
        title: 'Data Analytics',
        description:
          'Transform accounting, financial, customer, and operational data into dashboards, forecasts, and actionable insights.',
        href: `/data-analytics/${citySlug}`,
        icon: BarChart3,
      },
    ],
  }
}

export const odooIntegrationQuickbooksCityPages = {
  orlando: buildPage({
    hero: {
      breadcrumbLabel: 'Odoo × QuickBooks Integration · Orlando',
      badge: 'Odoo × QuickBooks Integration · Orlando',
      heading: 'Odoo QuickBooks Integration in Orlando',
      description:
        'Organizations may manage multiple companies in one Odoo database while keeping separate QuickBooks company accounts or files. Syntecho configures Odoo QuickBooks integration in Orlando so selected invoices, bills, payments, contacts, and account mappings can be routed by company according to the rules approved for your setup.',
      bullets: [
        'Invoices and bills created or mapped in the designated QuickBooks company according to configured entity rules',
        'Payment and deposit data mapped to invoices where source transaction data supports matching, with accounts mapped per company',
        'QuickBooks Online or Desktop, with on-site sessions available where arranged',
      ],
      ctaLabel: 'Talk to Us About Your QuickBooks + Odoo Setup',
      ctaMicrocopy: 'Invoices · Payments · Account Mapping',
      trustStats: [
        { value: 'Invoice Flow', label: 'Configured by Company', valueClassName: 'text-base md:text-lg' },
        { value: 'Account Mapping', label: 'Per Company', valueClassName: 'text-base md:text-lg' },
        { value: 'QBO or Desktop', label: 'Approach Fits Your Edition', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'Odoo integration with QuickBooks in Orlando for organizations with more than one entity, configured company by company with support after rollout.',
    },
    trustLine:
      'We connect Odoo and QuickBooks so invoices, bills, payments, contacts, and account mappings can follow the company-routing rules approved for your accounting workflow.',
    painPoints: {
      title: 'When Odoo and QuickBooks Do not Talk',
      description:
        'Picture an Orlando hospitality supplier with two companies: one sells linens and uniforms to hotels, while the other runs a laundry service for the same clients. Both operate in one Odoo database, while each has its own QuickBooks Online company. Without an integration, a bookkeeper may need to separate exported invoices by entity before entering them in QuickBooks. Card payouts can also arrive net of fees, which can make deposit-to-invoice matching a manual process.',
      items: [
        {
          title: 'Double entry.',
          description:
            'Invoices created in Odoo may need to be entered again in the corresponding QuickBooks company.',
        },
        {
          title: 'Records drift.',
          description:
            'Receivables or transaction details can differ between Odoo and QuickBooks when entries are maintained separately.',
        },
        {
          title: 'Deposit matching is manual.',
          description:
            'Deposits received net of fees may need to be traced back to the related invoices using the available processor or bank data.',
        },
        {
          title: 'Account mappings differ.',
          description:
            'Separate entities may use different QuickBooks accounts for similar types of income or expense.',
        },
      ],
      footer:
        'With configured company-routing rules, Odoo records can be mapped to the corresponding QuickBooks company and account structure approved for that entity.',
    },
    businessServices: odooQuickBooksCityServices('orlando', 'Orlando'),
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'Entity Rules Agreed First',
          description:
            'We review the company-routing and account-mapping rules with your accountant before implementation. The approved rules then define how records are routed and mapped.',
        },
        {
          title: 'Online, Company by Company',
          description:
            "Odoo QuickBooks Online integration in Orlando can authorize each QuickBooks Online company separately through Intuit's API, with a distinct connection and account map for each company in scope.",
        },
        {
          title: 'Desktop When Needed',
          description:
            'QuickBooks Desktop uses the QuickBooks Web Connector with the company file rather than the QuickBooks Online cloud API. We confirm the Desktop edition and your Odoo version and edition before defining scope.',
        },
        {
          title: 'Supported Setup',
          description:
            'Ownership of the configuration and any custom code is defined in your contract. QuickBooks and Odoo licenses or subscriptions remain yours with each vendor, and we support the setup after rollout.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'The process has five steps, with the integration tested and sample records reviewed before live company connections are used.',
      steps: [
        { number: '01', title: 'Discovery', description: 'We review your QuickBooks edition, Odoo version and edition, company structure, and how sales, purchases, and costs are assigned between entities. Deliverable: scope.' },
        { number: '02', title: 'Design', description: "We define routing rules per company and an account map for each entity based on your accountant's approval. Deliverable: integration plan." },
        { number: '03', title: 'Build & Configure', description: 'We configure the connector using test connections or file copies where appropriate for the QuickBooks edition in scope. Deliverable: working integration.' },
        { number: '04', title: 'Test & Reconcile', description: 'We exchange a representative sample of records and compare the resulting company-level data with the approved source and mapping rules before rollout. Deliverable: deployed, documented setup.' },
        { number: '05', title: 'Support', description: 'We make configuration adjustments as needed and review the integration after relevant QuickBooks or Odoo changes. Deliverable: support and notes.' },
      ],
    },
    techStack: {
      title: 'How It Connects',
      tabs: [
        { label: 'QuickBooks Side', items: ['Intuit Accounting API with separate authorization for each QuickBooks Online company in scope', 'QuickBooks Web Connector for Desktop'] },
        { label: 'Odoo Side', items: ['Invoicing or Accounting capabilities depending on version and edition', 'Multi-company where configured', 'Sales', 'Purchase', 'Contacts', 'External API access'] },
        { label: 'Connector', items: ['Company-routing rules', 'Per-company account mapping', 'Contact matching', 'Transaction mapping based on the approved accounting structure'] },
        { label: 'Editions', items: ['QuickBooks Online or supported Desktop setups', 'Odoo Community or Enterprise, with feature availability dependent on version and edition'] },
        { label: 'Support', items: ['Configuration documentation', 'Post-rollout maintenance'] },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        { question: 'What happens when Odoo and QuickBooks are connected?', answer: 'Selected invoice, bill, payment, contact, and account data can be mapped from Odoo to the corresponding QuickBooks company according to the approved routing and account-mapping rules. This is data integration, not bookkeeping or tax work. Other Odoo connectors and custom modules fall under Odoo development and integration.' },
        { question: 'Which records does it move?', answer: 'The integration can include customer invoices, vendor bills, payment and deposit data, customers and vendors, products or items where required, and a separate account map for each company in scope.' },
        { question: 'Does it matter if we use QuickBooks Online or Desktop?', answer: "Yes. QuickBooks Online uses Intuit's Accounting API with separate authorization for each company in scope. QuickBooks Desktop uses the QuickBooks Web Connector with the company file. We confirm the edition and connection approach during discovery." },
        { question: 'How is it built?', answer: "The integration can use the Intuit Accounting API for QuickBooks Online or the QuickBooks Web Connector for Desktop, together with Odoo API access. We can use a custom connector or extend an existing module where appropriate." },
        { question: 'Can it handle more than one company?', answer: 'Yes, where Odoo multi-company is configured. Records can be routed to the corresponding QuickBooks company according to approved entity and account rules. Your accountant defines how shared or intercompany items are treated, and we configure the integration around those rules.' },
        { question: 'Is the setup ours?', answer: 'Ownership of the configuration and any custom connector code is defined in your contract, while QuickBooks and Odoo licenses or subscriptions, including Enterprise where applicable, remain yours with each vendor. We do not provide accounting or tax services.' },
        { question: 'How do Orlando businesses start?', answer: 'We start with a discovery call about your QuickBooks edition, Odoo version and edition, and company structure. After your accountant approves the routing and account mapping, we test representative records using the appropriate test setup before rollout. We work with companies across Central Florida, and on-site sessions can be arranged.' },
      ],
    },
    finalCta: {
      title: 'Connect QuickBooks and Odoo in Orlando',
      description:
        'Tell us whether you use QuickBooks Online or Desktop and how many companies are in scope. We will scope the integration around your Odoo setup.',
      ctaLabel: 'Talk to Us About Your QuickBooks + Odoo Setup',
    },
  }),
  tampa: buildPage({
    hero: {
      breadcrumbLabel: 'Odoo × QuickBooks Integration · Tampa',
      badge: 'Odoo × QuickBooks Integration · Tampa',
      heading: 'Odoo QuickBooks Integration in Tampa',
      description:
        'Sales and purchasing may run in Odoo while accounting records are maintained in QuickBooks. Syntecho configures Odoo QuickBooks integration in Tampa so selected invoices, bills, payments, contacts, and account mappings can move between the systems according to the approved workflow and mapping rules.',
      bullets: [
        'Customer invoices and vendor bills created or mapped in QuickBooks from Odoo where required',
        "Payment and contact data mapped according to configured matching rules, with accounts mapped based on your accountant's approval",
        'QuickBooks Online or Desktop, with on-site sessions available where arranged',
      ],
      ctaLabel: 'Talk to Us About Your QuickBooks + Odoo Setup',
      ctaMicrocopy: 'Invoices · Payments · Account Mapping',
      trustStats: [
        { value: 'Invoice Flow', label: 'Configured Mapping', valueClassName: 'text-base md:text-lg' },
        { value: 'Account Mapping', label: 'Accountant-Approved', valueClassName: 'text-base md:text-lg' },
        { value: 'QBO or Desktop', label: 'Approach Fits Your Edition', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'Odoo integration with QuickBooks in Tampa for teams whose accounting workflow uses QuickBooks, with records mapped according to approved account rules and support after rollout.',
    },
    trustLine:
      'We connect Odoo and QuickBooks so invoices, bills, payments, contacts, and account mappings can follow the rules approved for your accounting workflow.',
    painPoints: {
      title: 'When Odoo and QuickBooks Do not Talk',
      description:
        'Take a Tampa building-supply distributor that handles sales and purchasing in Odoo while an outside accounting firm works in QuickBooks Online. Without an integration, invoices and supplier bills may need to be entered again in QuickBooks, while customer payments may be recorded separately in both systems. That can leave transaction and receivables records out of alignment.',
      items: [
        {
          title: 'Double entry.',
          description:
            'Invoices and bills created in Odoo may need to be entered again in QuickBooks.',
        },
        {
          title: 'Records drift.',
          description:
            'Balances or transaction details can differ when Odoo and QuickBooks are maintained separately.',
        },
        {
          title: 'Record comparison is manual.',
          description:
            'Closing a period may require line-by-line comparison between Odoo and QuickBooks.',
        },
        {
          title: 'Account mappings differ.',
          description:
            'Odoo and QuickBooks may use different account structures, so mapping rules need to be agreed before records are exchanged.',
        },
      ],
      footer:
        'The integration can use Odoo as the operational source for selected sales or purchasing records and map those records into QuickBooks according to the account and document rules approved for the workflow.',
    },
    businessServices: odooQuickBooksCityServices('tampa', 'Tampa'),
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'Mapped With Your Accountant',
          description:
            'Your accountant defines the QuickBooks account and tax mappings used for the records in scope. We configure those approved rules and define the system of record and update direction for each document type.',
        },
        {
          title: 'On Intuit and Odoo APIs',
          description:
            "QuickBooks Online can connect through Intuit's Accounting API with OAuth authorization, together with Odoo API access. Where an existing connector covers part of the required workflow, we can extend it.",
        },
        {
          title: 'Online or Desktop',
          description:
            "Odoo QuickBooks Online integration in Tampa can use Intuit's Accounting API. QuickBooks Desktop uses the QuickBooks Web Connector with the company file instead of the Online cloud API, so the connection method and available synchronization behavior differ.",
        },
        {
          title: 'Supported Setup',
          description:
            'Ownership of the configuration and any custom code is defined in your contract. QuickBooks and Odoo licenses or subscriptions remain yours with each vendor, and we support the setup after rollout.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'The process has five steps, with representative records tested and reviewed before the live connection is used.',
      steps: [
        { number: '01', title: 'Discovery', description: 'We review your QuickBooks edition, Odoo version and edition, and the document, payment, contact, and account data in scope. Deliverable: scope.' },
        { number: '02', title: 'Design', description: "We define document direction, account and tax mapping, contact matching, and payment-handling rules based on your accountant's approval. Deliverable: integration plan." },
        { number: '03', title: 'Build & Configure', description: 'We configure QuickBooks access and the Odoo connector using the appropriate test connection or company-file copy for the edition in scope. Deliverable: working integration.' },
        { number: '04', title: 'Test & Reconcile', description: 'We exchange representative invoices, bills, payments, and contacts and compare the resulting data against the approved mapping rules before rollout. Deliverable: deployed, documented setup.' },
        { number: '05', title: 'Support', description: 'We make configuration adjustments as needed and review the integration after relevant QuickBooks or Odoo changes. Deliverable: support and notes.' },
      ],
    },
    techStack: {
      title: 'How It Connects',
      tabs: [
        { label: 'QuickBooks Side', items: ['Intuit Accounting API with OAuth authorization for QuickBooks Online', 'QuickBooks Web Connector for Desktop'] },
        { label: 'Odoo Side', items: ['Invoicing or Accounting capabilities depending on version and edition', 'Sales', 'Purchase', 'Contacts', 'API access'] },
        { label: 'Connector', items: ['Document mapping', 'Account and tax mapping', 'Contact matching', 'Payment handling', 'Direction-specific synchronization rules'] },
        { label: 'Editions', items: ['QuickBooks Online or supported Desktop setups', 'Odoo Community or Enterprise, with feature availability dependent on version and edition'] },
        { label: 'Support', items: ['Configuration documentation', 'Post-rollout maintenance'] },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        { question: 'What does connecting Odoo and QuickBooks do?', answer: 'Selected invoices, bills, payments, contacts, and account data can be mapped between Odoo and QuickBooks according to the approved document, account, and tax rules. This is data integration, not bookkeeping or tax work. Other Odoo connectors and custom modules fall under Odoo development and integration.' },
        { question: 'What gets synced?', answer: 'The integration can include customer invoices, vendor bills, payment data, customers and vendors, products or items where required, and the approved mapping between Odoo and QuickBooks accounts.' },
        { question: 'QuickBooks Online or Desktop?', answer: "We work with both using different connection methods. QuickBooks Online uses Intuit's Accounting API with OAuth authorization, while QuickBooks Desktop uses the QuickBooks Web Connector with the company file. We confirm the edition and connection method during discovery." },
        { question: 'How does it connect?', answer: "The integration can use Intuit's Accounting API for QuickBooks Online or the QuickBooks Web Connector for Desktop, together with Odoo API access, through a custom connector or an existing module extended where appropriate." },
        { question: 'Will it work with our versions?', answer: 'We confirm compatibility during discovery. What is possible depends on the QuickBooks edition, the connection method, and the Odoo version and edition in use.' },
        { question: 'Do we own the setup and any custom code?', answer: 'Ownership of the configuration and any custom connector code is defined in your contract, while QuickBooks and Odoo licenses or subscriptions, including Enterprise where applicable, remain yours with each vendor. We do not provide accounting or tax services.' },
        { question: 'How do we start in Tampa?', answer: 'We start with a discovery call about your QuickBooks edition, Odoo version and edition, and the records in scope. Your accountant then approves the account and tax mapping, and we test representative records using the appropriate test setup before rollout. We work with companies across Tampa Bay, and on-site sessions can be arranged.' },
      ],
    },
    finalCta: {
      title: 'Connect QuickBooks and Odoo in Tampa',
      description:
        'Tell us whether you use QuickBooks Online or Desktop and which Odoo edition you run, and we will scope the integration around how your finance team works.',
      ctaLabel: 'Talk to Us About Your QuickBooks + Odoo Setup',
    },
  }),
  raleigh: buildPage({
    hero: {
      breadcrumbLabel: 'Odoo × QuickBooks Integration · Raleigh',
      badge: 'Odoo × QuickBooks Integration · Raleigh',
      heading: 'Odoo QuickBooks Integration in Raleigh',
      description:
        'Manufacturers may manage production and inventory in Odoo while financial records are maintained in QuickBooks. Syntecho configures Odoo QuickBooks integration in Raleigh so selected sales, purchasing, payment, and inventory-value data can move between the systems according to the accounting structure approved for your setup.',
      bullets: [
        'Customer invoices and supplier bills created or mapped in QuickBooks from Odoo where required',
        'Payment data mapped to related documents where source data supports matching, with accounts mapped based on controller approval',
        'QuickBooks Online or Desktop, with on-site sessions available where arranged',
      ],
      ctaLabel: 'Talk to Us About Your QuickBooks + Odoo Setup',
      ctaMicrocopy: 'Invoices · Payments · Account Mapping',
      trustStats: [
        { value: 'Invoice Flow', label: 'Configured Mapping', valueClassName: 'text-base md:text-lg' },
        { value: 'Account Mapping', label: 'Controller-Approved', valueClassName: 'text-base md:text-lg' },
        { value: 'QBO or Desktop', label: 'Approach Fits Your Edition', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'Odoo integration with QuickBooks in Raleigh for manufacturers that use Odoo for production and inventory, configured around the approved accounting and inventory-value workflow with support after rollout.',
    },
    trustLine:
      'We connect Odoo and QuickBooks so operational documents, account mappings, and selected inventory-value data can follow the accounting structure approved for your manufacturing workflow.',
    painPoints: {
      title: 'When Odoo and QuickBooks Do not Talk',
      description:
        'Take a Raleigh manufacturer of laboratory-equipment parts. Production runs in Odoo from bills of materials through finished stock, while the controller uses QuickBooks Online for financial reporting. Without an integration, sales invoices and component purchases may be entered again in QuickBooks, and maintaining inventory value in both systems can create differences that require manual review and adjustment.',
      items: [
        {
          title: 'Double entry.',
          description:
            'Sales invoices and supplier bills created in Odoo may need to be entered again in QuickBooks.',
        },
        {
          title: 'Values drift.',
          description:
            'Inventory and cost-of-goods data can differ when valuation-related records are maintained separately in Odoo and QuickBooks.',
        },
        {
          title: 'Record comparison is manual.',
          description:
            'Period-end review may require manual comparison and adjustments based on the accounting policy used by the business.',
        },
        {
          title: 'Account mappings differ.',
          description:
            'Material, labor, inventory, and cost-of-goods entries may use different account structures in Odoo and QuickBooks.',
        },
      ],
      footer:
        'The integration can keep production and inventory operations in Odoo while mapping approved documents and selected value changes into QuickBooks according to the account structure defined by your controller.',
    },
    businessServices: odooQuickBooksCityServices('raleigh', 'Raleigh'),
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'One Home for Inventory',
          description:
            'Your controller defines where inventory is valued and which financial entries should be represented in QuickBooks. We configure the integration around that approved accounting design.',
        },
        {
          title: 'Summary Entries for Online',
          description:
            'Odoo QuickBooks Online integration in Raleigh can use summarized journal entries for selected inventory or cost-of-goods value changes where the QuickBooks plan, Odoo setup, and controller-approved accounting design support that approach.',
        },
        {
          title: 'Desktop Supported Differently',
          description:
            'QuickBooks Desktop uses the QuickBooks Web Connector with the company file rather than the QuickBooks Online cloud API. We confirm the Desktop edition and your Odoo version and edition before defining scope.',
        },
        {
          title: 'Supported Setup',
          description:
            'Ownership of the configuration and any custom code is defined in your contract. QuickBooks and Odoo licenses or subscriptions remain yours with each vendor, and we support the setup after rollout.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'The process has five steps, with representative records and value mappings tested and reviewed before the live connection is used.',
      steps: [
        { number: '01', title: 'Discovery', description: 'We review your QuickBooks edition and plan, Odoo version and edition, production and inventory workflow, and where inventory is valued today. Deliverable: scope.' },
        { number: '02', title: 'Design', description: 'We define document direction, value-change handling, and account mapping based on the accounting design approved by your controller. Deliverable: integration plan.' },
        { number: '03', title: 'Build & Configure', description: 'We configure the connector using the appropriate QuickBooks Online test connection or Desktop company-file copy for the setup in scope. Deliverable: working integration.' },
        { number: '04', title: 'Test & Reconcile', description: 'We exchange representative documents and selected value changes, then compare the resulting data against the approved mapping and accounting rules before rollout. Deliverable: deployed, documented setup.' },
        { number: '05', title: 'Support', description: 'We make configuration adjustments as needed and review the integration after relevant QuickBooks or Odoo changes. Deliverable: support and notes.' },
      ],
    },
    techStack: {
      title: 'How It Connects',
      tabs: [
        { label: 'QuickBooks Side', items: ['Intuit Accounting API for QuickBooks Online, including journal entries where supported by the plan and design', 'QuickBooks Web Connector for Desktop'] },
        { label: 'Odoo Side', items: ['Manufacturing and Inventory where used', 'Invoicing or Accounting capabilities depending on version and edition', 'Purchase', 'Sales', 'External API access'] },
        { label: 'Connector', items: ['Document mapping', 'Account mapping', 'Payment handling', 'Optional summarized inventory or cost-of-goods entries where supported and approved'] },
        { label: 'Editions', items: ['QuickBooks Online or supported Desktop setups', 'Odoo Community or Enterprise, with feature availability dependent on version and edition'] },
        { label: 'Support', items: ['Configuration documentation', 'Post-rollout maintenance'] },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        { question: 'What does an Odoo and QuickBooks connection do?', answer: 'Selected invoices, bills, payments, contacts, account mappings, and approved value-change data can be mapped from Odoo to QuickBooks according to the accounting design in scope. This is data integration, not bookkeeping or tax work. Other Odoo connectors and custom modules fall under Odoo development and integration.' },
        { question: 'Which records are included?', answer: 'The integration can include customer invoices, supplier bills, payment data, customers and suppliers, products or items where required, account mapping, and optional summarized inventory or cost-of-goods entries where supported and approved.' },
        { question: 'Online or Desktop: which works?', answer: "Both use different connection methods. QuickBooks Online uses Intuit's Accounting API, while QuickBooks Desktop uses the QuickBooks Web Connector with the company file. We confirm the edition and connection method during discovery." },
        { question: 'How is it connected?', answer: "The integration can use Intuit's Accounting API for QuickBooks Online or the QuickBooks Web Connector for Desktop, together with Odoo API access, through a custom connector or an existing module extended where appropriate." },
        { question: 'Should inventory live in Odoo or QuickBooks?', answer: 'Your controller determines where inventory is valued and which financial records QuickBooks should receive. The integration can then map the approved documents and selected value changes from Odoo according to that design. Available options depend on the QuickBooks plan and the Odoo version and edition.' },
        { question: 'Do we own the configuration and code?', answer: 'Ownership of the configuration and any custom connector code is defined in your contract, while QuickBooks and Odoo licenses or subscriptions, including Enterprise where applicable, remain yours with each vendor. We do not provide accounting or tax services.' },
        { question: 'How do Raleigh manufacturers get started?', answer: 'We start with a discovery call about your QuickBooks edition and plan, Odoo version and edition, and the current inventory-valuation workflow. After your controller approves the account and value mappings, we test representative records using the appropriate test setup before rollout. We work with companies across the Research Triangle, and on-site sessions can be arranged.' },
      ],
    },
    finalCta: {
      title: 'Connect QuickBooks and Odoo in Raleigh',
      description:
        'Tell us whether you use QuickBooks Online or Desktop and where your inventory is valued today. We will scope the integration around your production and accounting workflow.',
      ctaLabel: 'Talk to Us About Your QuickBooks + Odoo Setup',
    },
  }),
  nashville: buildPage({
    hero: {
      breadcrumbLabel: 'Odoo × QuickBooks Integration · Nashville',
      badge: 'Odoo × QuickBooks Integration · Nashville',
      heading: 'Odoo QuickBooks Integration in Nashville',
      description:
        'Service teams may create project or contract billing in Odoo while accounting records are maintained in QuickBooks. Syntecho configures Odoo QuickBooks integration in Nashville so selected invoices, payments, contacts, and account mappings can move between the systems according to the approved billing and accounting workflow.',
      bullets: [
        'Invoices from Odoo project or contract workflows created or mapped in QuickBooks where required',
        'Customer payment data mapped to related invoices where source data supports matching, with accounts mapped based on accountant approval',
        'QuickBooks Desktop or Online, with on-site sessions available where arranged',
      ],
      ctaLabel: 'Talk to Us About Your QuickBooks + Odoo Setup',
      ctaMicrocopy: 'Invoices · Payments · Account Mapping',
      trustStats: [
        { value: 'Invoice Flow', label: 'Configured Mapping', valueClassName: 'text-base md:text-lg' },
        { value: 'Account Mapping', label: 'Accountant-Approved', valueClassName: 'text-base md:text-lg' },
        { value: 'QBO or Desktop', label: 'Approach Fits Your Edition', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'Odoo integration with QuickBooks in Nashville for service firms that bill from projects or contracts, configured around the approved QuickBooks connection and account structure with support after rollout.',
    },
    trustLine:
      'We connect Odoo and QuickBooks so invoices, bills, payments, contacts, and account mappings can follow the rules approved for your billing and accounting workflow.',
    painPoints: {
      title: 'When Odoo and QuickBooks Do not Talk',
      description:
        'Consider a Nashville commercial cleaning company that manages contracts and crew schedules in Odoo while accounting records are maintained in QuickBooks Desktop Enterprise. Without an integration, monthly invoices may need to be entered again in QuickBooks, while ACH payments may be recorded separately in both systems. That can leave receivables records that require manual comparison at period end.',
      items: [
        {
          title: 'Double entry.',
          description:
            'Contract or project invoices created in Odoo may need to be entered again in QuickBooks.',
        },
        {
          title: 'Records drift.',
          description:
            'Open balances or payment status can differ when Odoo and QuickBooks are maintained separately.',
        },
        {
          title: 'Record comparison is manual.',
          description:
            'Closing a period may require invoices and payment data to be compared by hand.',
        },
        {
          title: 'Account mappings differ.',
          description:
            'Service revenue and related entries may use different account structures in Odoo and QuickBooks.',
        },
      ],
      footer:
        'The integration can keep service operations and billing in Odoo while mapping approved invoices, payments, contacts, and account data into QuickBooks according to the structure defined by your accountant.',
    },
    businessServices: odooQuickBooksCityServices('nashville', 'Nashville'),
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'Your Accountant Sets the Rules',
          description:
            'Your accountant defines the account and tax mappings used for the records in scope. We configure those approved rules and the direction of each document type.',
        },
        {
          title: 'Desktop Handled Properly',
          description:
            'QuickBooks Desktop uses the QuickBooks Web Connector with the company file rather than the QuickBooks Online cloud API. Scheduled exchanges depend on the connector configuration and the availability of the machine hosting the company file.',
        },
        {
          title: 'Ready for a Move to Online',
          description:
            "If a future move to QuickBooks Online is in scope, that connection uses Intuit's Accounting API instead. The account and field mappings can be reviewed for reuse, but the Online connection is configured and tested separately.",
        },
        {
          title: 'Supported Setup',
          description:
            'Ownership of the configuration and any custom code is defined in your contract. QuickBooks and Odoo licenses or subscriptions remain yours with each vendor, and we support the setup after rollout.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'The process has five steps, with representative records tested and reviewed before the live connection is used.',
      steps: [
        { number: '01', title: 'Discovery', description: 'We review your QuickBooks edition, Odoo version and edition, and the invoices, bills, payments, contacts, and account data in scope. Deliverable: scope.' },
        { number: '02', title: 'Design', description: "We define document direction, account and tax mapping, contact matching, and payment-handling rules based on your accountant's approval. Deliverable: integration plan." },
        { number: '03', title: 'Build & Configure', description: 'We configure the connector using the appropriate QuickBooks Online test connection or Desktop company-file copy for the setup in scope. Deliverable: working integration.' },
        { number: '04', title: 'Test & Reconcile', description: 'We exchange representative invoices, bills, payments, and contacts and compare the resulting data against the approved mapping rules before rollout. Deliverable: deployed, documented setup.' },
        { number: '05', title: 'Support', description: 'We make configuration adjustments as needed and review the integration after relevant QuickBooks or Odoo changes. Deliverable: support and notes.' },
      ],
    },
    techStack: {
      title: 'How It Connects',
      tabs: [
        { label: 'QuickBooks Side', items: ['QuickBooks Web Connector for Desktop', 'Intuit Accounting API with OAuth authorization for QuickBooks Online'] },
        { label: 'Odoo Side', items: ['Invoicing or Accounting capabilities depending on version and edition', 'Sales', 'Project where used', 'Contacts', 'External API access'] },
        { label: 'Connector', items: ['Invoice and bill mapping', 'Account and tax mapping', 'Contact matching', 'Payment handling', 'Direction-specific synchronization rules'] },
        { label: 'Editions', items: ['Supported QuickBooks Desktop setups or QuickBooks Online', 'Odoo Community or Enterprise, with feature availability dependent on version and edition'] },
        { label: 'Support', items: ['Configuration documentation', 'Post-rollout maintenance'] },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        { question: 'What does linking Odoo with QuickBooks change?', answer: 'Selected invoices, bills, payments, contacts, and account data can be mapped between Odoo and QuickBooks according to the approved document, account, and tax rules. This is data integration, not bookkeeping or tax work. Other Odoo connectors and custom modules fall under Odoo development and integration.' },
        { question: 'Which records are synced?', answer: 'The integration can include customer invoices, vendor bills, payment data, customers and vendors, products or service items where required, and the approved mapping between Odoo and QuickBooks accounts.' },
        { question: 'We are on QuickBooks Desktop. Can it still connect?', answer: "Yes, using a different connection method. QuickBooks Desktop uses the QuickBooks Web Connector with the company file, and scheduled exchanges depend on the connector configuration and availability of the host machine. QuickBooks Online uses Intuit's Accounting API with OAuth authorization instead. We confirm the edition during discovery." },
        { question: 'What does the connection run on?', answer: "The integration can use the QuickBooks Web Connector for Desktop or Intuit's Accounting API for QuickBooks Online, together with Odoo API access, through a custom connector or an existing module extended where appropriate." },
        { question: 'Will it fit our versions?', answer: 'We confirm compatibility during discovery. What is possible depends on the QuickBooks edition and connection method, together with the Odoo version and edition in use.' },
        { question: 'Who owns the setup and code?', answer: 'Ownership of the configuration and any custom connector code is defined in your contract, while QuickBooks and Odoo licenses or subscriptions, including Enterprise where applicable, remain yours with each vendor. We do not provide accounting or tax services.' },
        { question: 'How do Nashville companies get started?', answer: 'We start with a discovery call about your QuickBooks edition, Odoo version and edition, and the records in scope. Your accountant then approves the account and tax mapping, and we test representative records using the appropriate Desktop or Online test setup before rollout. We work with firms across Middle Tennessee, and on-site sessions can be arranged.' },
      ],
    },
    finalCta: {
      title: 'Connect QuickBooks and Odoo in Nashville',
      description:
        'Let us know whether you use QuickBooks Desktop or Online and which Odoo edition you run. We will scope the integration around your billing and accounting workflow.',
      ctaLabel: 'Talk to Us About Your QuickBooks + Odoo Setup',
    },
  }),
  'west-palm-beach': buildPage({
    hero: {
      breadcrumbLabel: 'Odoo × QuickBooks Integration · West Palm Beach',
      badge: 'Odoo × QuickBooks Integration · West Palm Beach',
      heading: 'Odoo QuickBooks Integration in West Palm Beach',
      description:
        'Service jobs may be managed and billed in Odoo while accounting records are maintained in QuickBooks. Syntecho configures Odoo QuickBooks integration in West Palm Beach so deposit invoices, progress billing, payments, credit notes, contacts, and account data can move between the systems according to the approved job and accounting workflow.',
      bullets: [
        'Deposit and progress invoices from Odoo created or mapped in QuickBooks where required',
        'Payment and credit-note data mapped to related documents where source data supports matching, with accounts mapped based on bookkeeper approval',
        'QuickBooks Online or Desktop, with on-site sessions available where arranged',
      ],
      ctaLabel: 'Talk to Us About Your QuickBooks + Odoo Setup',
      ctaMicrocopy: 'Invoices · Payments · Account Mapping',
      trustStats: [
        { value: 'Invoice Flow', label: 'Configured Mapping', valueClassName: 'text-base md:text-lg' },
        { value: 'Account Mapping', label: 'Bookkeeper-Approved', valueClassName: 'text-base md:text-lg' },
        { value: 'QBO or Desktop', label: 'Approach Fits Your Edition', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'Odoo integration with QuickBooks in West Palm Beach for companies that bill jobs in stages, configured around approved job references, deposit handling, and account mappings with support after rollout.',
    },
    trustLine:
      'We connect Odoo and QuickBooks so deposit, progress-billing, payment, credit-note, contact, and account data can follow the job references and accounting rules approved for your workflow.',
    painPoints: {
      title: 'When Odoo and QuickBooks Do not Talk',
      description:
        'Think of a West Palm Beach yacht-maintenance and refit company. Each job may be quoted and billed in Odoo using deposits, progress invoices, and a final invoice. If accounting records are maintained separately in QuickBooks Online, each billing stage may need to be entered again manually. Deposits can also arrive before the corresponding invoice exists in QuickBooks, leaving them unapplied until the appropriate job or document can be identified.',
      items: [
        {
          title: 'Double entry.',
          description:
            'Deposit, progress, or final invoices created in Odoo may need to be entered again in QuickBooks.',
        },
        {
          title: 'Records drift.',
          description:
            'Customer balances or payment status can differ when Odoo and QuickBooks are maintained separately.',
        },
        {
          title: 'Deposit and credit matching is manual.',
          description:
            'Unapplied payments and credits may need to be traced back to the related job or invoice by hand.',
        },
        {
          title: 'Account mappings differ.',
          description:
            'Deposits, progress billing, and completed work may use different account structures in Odoo and QuickBooks.',
        },
      ],
      footer:
        'The integration can keep job and billing-stage context in Odoo while mapping approved invoices, payments, credit notes, contacts, and account data into QuickBooks according to the structure defined by your bookkeeper.',
    },
    businessServices: odooQuickBooksCityServices('west-palm-beach', 'West Palm Beach'),
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'Stages Kept Together',
          description:
            'We can map Odoo job or document references into QuickBooks fields where the selected connector and record structure support them, helping preserve context across billing stages.',
        },
        {
          title: 'Deposits Booked Your Way',
          description:
            "Your bookkeeper determines how deposits and advance payments should be recorded. Odoo QuickBooks Online integration in West Palm Beach can then apply the approved mapping through Intuit's Accounting API where the required records and references are available.",
        },
        {
          title: 'Desktop on Request',
          description:
            'QuickBooks Desktop uses the QuickBooks Web Connector with the company file rather than the QuickBooks Online cloud API. We confirm the Desktop edition and your Odoo version and edition before defining scope.',
        },
        {
          title: 'Supported Setup',
          description:
            'Ownership of the configuration and any custom code is defined in your contract. QuickBooks and Odoo licenses or subscriptions remain yours with each vendor, and we support the setup after rollout.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'The process has five steps, with representative deposit, progress-billing, payment, and final-invoice records tested and reviewed before the live connection is used.',
      steps: [
        { number: '01', title: 'Discovery', description: 'We review your QuickBooks edition, Odoo version and edition, billing stages, deposit workflow, and the documents and account data in scope. Deliverable: scope.' },
        { number: '02', title: 'Design', description: "We define document direction, deposit and progress-billing handling, account and tax mapping, job references, and payment rules based on your bookkeeper's approval. Deliverable: integration plan." },
        { number: '03', title: 'Build & Configure', description: 'We configure the connector using the appropriate QuickBooks Online test connection or Desktop company-file copy for the setup in scope. Deliverable: working integration.' },
        { number: '04', title: 'Test & Reconcile', description: 'We exchange representative deposit, progress-invoice, payment, credit-note, and final-invoice records and compare the resulting data against the approved mapping rules before rollout. Deliverable: deployed, documented setup.' },
        { number: '05', title: 'Support', description: 'We make configuration adjustments as needed and review the integration after relevant QuickBooks or Odoo changes. Deliverable: support and notes.' },
      ],
    },
    techStack: {
      title: 'How It Connects',
      tabs: [
        { label: 'QuickBooks Side', items: ['Intuit Accounting API for QuickBooks Online, including invoices, payments, and credit memos where required', 'QuickBooks Web Connector for Desktop'] },
        { label: 'Odoo Side', items: ['Sales with down-payment workflows where used', 'Invoicing or Accounting capabilities depending on version and edition', 'Purchase', 'Contacts', 'External API access'] },
        { label: 'Connector', items: ['Document mapping', 'Job-reference mapping where supported', 'Deposit and payment handling', 'Account and tax mapping', 'Direction-specific synchronization rules'] },
        { label: 'Editions', items: ['QuickBooks Online or supported Desktop setups', 'Odoo Community or Enterprise, with feature availability dependent on version and edition'] },
        { label: 'Support', items: ['Configuration documentation', 'Post-rollout maintenance'] },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        { question: 'What does connecting Odoo to QuickBooks achieve?', answer: 'Selected deposit, progress-billing, final-invoice, payment, credit-note, contact, and account data can be mapped between Odoo and QuickBooks according to the approved job, document, account, and tax rules. This is data integration, not bookkeeping or tax work. Other Odoo connectors and custom modules fall under Odoo development and integration.' },
        { question: 'What does it sync?', answer: 'The integration can include customer invoices, including deposit and progress billing, supplier bills, payment and credit-note data, customers and vendors, job or document references where supported, and approved account mappings.' },
        { question: 'Do you work with QuickBooks Online and Desktop?', answer: "Yes, using different connection methods. QuickBooks Online uses Intuit's Accounting API with OAuth authorization, while QuickBooks Desktop uses the QuickBooks Web Connector with the company file. We confirm the edition and connection method during discovery." },
        { question: 'How is the link built?', answer: "The integration can use Intuit's Accounting API for QuickBooks Online or the QuickBooks Web Connector for Desktop, together with Odoo API access, through a custom connector or an existing module extended where appropriate." },
        { question: 'How are deposits and progress billing handled?', answer: 'Your bookkeeper determines how deposits, advance payments, progress billing, and credits should be recorded. We configure the approved mapping and job or document references where the selected records and connector support them. Applying an unapplied payment or credit depends on the relevant QuickBooks document and available reference data. Available options also depend on the QuickBooks edition and the Odoo version and edition.' },
        { question: 'Is the setup ours to keep?', answer: 'Ownership of the configuration and any custom connector code is defined in your contract, while QuickBooks and Odoo licenses or subscriptions, including Enterprise where applicable, remain yours with each vendor. We do not provide accounting or tax services.' },
        { question: 'How do West Palm Beach companies get started?', answer: 'We start with a discovery call about your QuickBooks edition, Odoo version and edition, billing stages, deposit handling, and the records in scope. After your bookkeeper approves the account, tax, and document mapping, we test representative records using the appropriate test setup before rollout. We work with businesses across South Florida, and on-site sessions can be arranged.' },
      ],
    },
    finalCta: {
      title: 'Connect QuickBooks and Odoo in West Palm Beach',
      description:
        "Tell us whether you use QuickBooks Online or Desktop and how you bill your jobs. We will scope the integration around your Odoo setup and your bookkeeper's process.",
      ctaLabel: 'Talk to Us About Your QuickBooks + Odoo Setup',
    },
  }),
}

function odooSapCityServices(
  citySlug: string,
  cityName: string,
): OdooIntegrationPageConfig['businessServices'] {
  return {
    title: `Odoo Enterprise ERP Integration Services in ${cityName}`,
    description:
      `Beyond Odoo SAP integration — the ERP, enterprise software, data, and Odoo development services that help ${cityName} businesses connect large-scale systems and operational workflows.`,
    items: [
      {
        title: 'Odoo Integration',
        description:
          'Connect Odoo with ERP, accounting, CRM, ecommerce, productivity, and enterprise platforms.',
        href: `/odoo-integration/${citySlug}`,
        icon: Database,
      },
      {
        title: 'Odoo Development',
        description:
          'Customize Odoo modules, workflows, dashboards, and business processes around complex enterprise requirements.',
        href: `/odoo-development/${citySlug}`,
        icon: Building2,
      },
      {
        title: 'ERP Software Development',
        description:
          'Build custom ERP systems that connect finance, inventory, procurement, reporting, and operational workflows.',
        href: `/erp-software-development/${citySlug}`,
        icon: Briefcase,
      },
      {
        title: 'Enterprise Software Development',
        description:
          'Develop organization-wide systems and integrations that connect applications, departments, workflows, and business data.',
        href: `/enterprise-software-development/${citySlug}`,
        icon: Cloud,
      },
      {
        title: 'NetSuite Development',
        description:
          'Develop and customize NetSuite solutions for finance, inventory, operations, reporting, and automation.',
        href: `/netsuite-development/${citySlug}`,
        icon: ShieldCheck,
      },
      {
        title: 'Data Analytics',
        description:
          'Transform financial, inventory, customer, and operational data into dashboards, forecasts, and actionable business insights.',
        href: `/data-analytics/${citySlug}`,
        icon: BarChart3,
      },
    ],
  }
}

export const odooIntegrationSapCityPages = {
  orlando: buildPage({
    hero: {
      breadcrumbLabel: 'Odoo × SAP Integration · Orlando',
      badge: 'Odoo × SAP Integration · Orlando',
      heading: 'Odoo SAP Integration in Orlando',
      description:
        'A parent company may run SAP while a local operation uses Odoo for day-to-day work. Syntecho configures Odoo SAP integration in Orlando so selected master data, orders, invoices, inventory context, and related records can move between the systems according to the ownership, direction, and interface rules approved for your ERP landscape.',
      bullets: [
        'Product and business-partner data mapped between SAP and Odoo according to the defined source of truth',
        'Local orders and invoices mapped to corporate SAP in the configured direction where the approved interface supports it',
        'Scoped to your SAP product, release, deployment model, and available interfaces',
      ],
      ctaLabel: 'Talk to Us About Your SAP + Odoo Setup',
      ctaMicrocopy: 'Master data · Orders · Inventory',
      trustStats: [
        { value: 'Master Data Mapping', label: 'Defined Source of Truth', valueClassName: 'text-base md:text-lg' },
        { value: 'Orders & Invoices', label: 'Configured Directions', valueClassName: 'text-base md:text-lg' },
        { value: 'B1 or S/4HANA', label: 'Scoped to Your SAP', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'Odoo integration with SAP in Orlando for operations that exchange data with a corporate SAP system, configured around the interfaces and access approved by your SAP team, with support after rollout.',
    },
    trustLine:
      'We connect SAP and Odoo so shared master data, orders, invoices, inventory context, and related records can follow the ownership and direction rules approved for your ERP landscape.',
    painPoints: {
      title: 'When SAP and Odoo Do not Talk',
      description:
        'Picture an Orlando facilities-services company that operates locally in Odoo while its parent group uses S/4HANA. Without an integration, product data may be exported from SAP and loaded into Odoo manually, while local orders or invoices may be sent back through spreadsheets. Price changes and reporting data can then reach the two systems at different times.',
      items: [
        {
          title: 'Data is re-entered.',
          description:
            'Orders or master-data records may need to be entered or uploaded separately in Odoo and SAP.',
        },
        {
          title: 'Reporting differs.',
          description:
            'Corporate and local reports can show different figures when records are exchanged on different schedules or through manual files.',
        },
        {
          title: 'Manual extracts.',
          description:
            'Data may move through spreadsheet exports and uploads instead of a configured system interface.',
        },
        {
          title: 'Release cycles differ.',
          description:
            'SAP and Odoo changes may follow different governance and deployment schedules, which affects interface planning.',
        },
      ],
      footer:
        'The integration can keep SAP as the approved source for selected shared records while Odoo supports local operations, with data exchanged in the configured directions and on the schedule approved by both teams.',
    },
    businessServices: odooSapCityServices('orlando', 'Orlando'),
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'Working With Your SAP Team',
          description:
            'We confirm interface ownership, access, release constraints, and test-environment availability with your SAP or basis team before implementation.',
        },
        {
          title: 'Supported Interfaces Only',
          description:
            'We design the integration around the supported interfaces available for your SAP product and release, such as OData, BAPI or RFC, IDocs, or the Business One Service Layer, together with Odoo API access. The design does not rely on screen scraping or direct writes to SAP tables.',
        },
        {
          title: 'Business One or S/4HANA',
          description:
            'SAP Business One, SAP ECC, and S/4HANA use different interface options and deployment models. We confirm the SAP product, release, deployment model, allowed interfaces, and Odoo version and edition before defining scope.',
        },
        {
          title: 'Supported Setup',
          description:
            'Ownership of the configuration and any custom code is defined in your contract. SAP and Odoo licenses, subscriptions, and access rights remain governed by your agreements with each vendor, and we support the integration after rollout.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'The process has five steps. Scope and implementation effort depend on the SAP landscape, interfaces, access, and Odoo setup identified during discovery.',
      steps: [
        { number: '01', title: 'Discovery', description: 'We review your SAP product, release, deployment model, allowed interfaces, Odoo version and edition, and the records that need to move. Deliverable: scope.' },
        { number: '02', title: 'Design', description: 'We define record ownership, direction, field mapping, and the approved SAP interface or middleware for each flow. Deliverable: integration plan.' },
        { number: '03', title: 'Build & Configure', description: 'We configure the connector against the approved SAP test or quality environment and a staging or test Odoo environment. Deliverable: working integration.' },
        { number: '04', title: 'Test & Deploy', description: 'We test representative master-data and transaction flows end to end with both teams reviewing the resulting records before rollout. Deliverable: deployed, documented setup.' },
        { number: '05', title: 'Support', description: 'We review the integration after relevant SAP transports, interface changes, or Odoo upgrades and make configuration adjustments as needed. Deliverable: support and notes.' },
      ],
    },
    techStack: {
      title: 'How It Connects',
      tabs: [
        { label: 'SAP Side', items: ['Business One Service Layer or DI API where supported', 'ECC or S/4HANA through available and approved interfaces such as OData, BAPI or RFC, or IDocs'] },
        { label: 'Odoo Side', items: ['Sales', 'Purchase', 'Inventory', 'Invoicing or Accounting depending on version and edition', 'Contacts', 'API access'] },
        { label: 'Connector / Middleware', items: ['Record-ownership and direction rules', 'Field mapping', 'Approved middleware such as SAP Integration Suite where it is already part of the client landscape'] },
        { label: 'Products / Editions', items: ['SAP Business One, ECC, or S/4HANA', 'Odoo Community or Enterprise, with available interfaces and features dependent on product, release, deployment model, version, and edition'] },
        { label: 'Support', items: ['Interface documentation', 'Post-rollout maintenance'] },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        { question: 'What does connecting SAP and Odoo do?', answer: 'The integration can exchange selected shared records between SAP and Odoo according to the approved source-of-truth and direction rules. SAP can remain the corporate source for selected master data while Odoo supports local operations, and local orders or invoices can be mapped back to SAP where the approved interface supports the flow. Other Odoo connectors and custom modules fall under Odoo development and integration.' },
        { question: 'Which SAP products do you work with?', answer: 'We work with SAP Business One, SAP ECC, and S/4HANA integration scenarios. They use different interface options and deployment models, so we confirm the SAP product, release, deployment model, and available interfaces during discovery.' },
        { question: 'How does it connect?', answer: 'The integration uses interfaces available and approved for the SAP product and release in scope, such as OData, BAPI or RFC, IDocs, or the Business One Service Layer where appropriate, together with Odoo API access. Existing middleware can be used where it is part of the approved client landscape.' },
        { question: 'Does it replace SAP or Odoo?', answer: 'No. SAP and Odoo can continue serving their defined roles while the integration exchanges the selected records required by each workflow. Replacing either ERP is a separate project.' },
        { question: 'Will it work with our SAP and Odoo versions?', answer: 'Compatibility depends on the SAP product, release, deployment model, available interfaces, access approved by your SAP team, and the Odoo version and edition. We confirm those constraints during discovery before defining the final integration scope.' },
        { question: 'Do we own the setup and any custom code?', answer: 'Ownership of the configuration and any custom connector code is defined in your contract. SAP and Odoo licenses, subscriptions, and access rights remain governed by your agreements with each vendor, including any SAP licensing requirements for third-party access.' },
        { question: 'How do Orlando teams get started?', answer: 'We start with a discovery call about your SAP product, release, deployment model, available interfaces, Odoo version and edition, and the records in scope. We then agree the interface plan with your SAP or basis team and test representative flows in approved non-production environments before rollout. We work with companies across Central Florida, and on-site sessions can be arranged.' },
      ],
    },
    finalCta: {
      title: 'Connect SAP and Odoo in Orlando',
      description:
        'Tell us which SAP product your group runs and which Odoo edition you use locally. We will scope the integration around your SAP landscape.',
      ctaLabel: 'Talk to Us About Your SAP + Odoo Setup',
    },
  }),
  tampa: buildPage({
    hero: {
      breadcrumbLabel: 'Odoo × SAP Integration · Tampa',
      badge: 'Odoo × SAP Integration · Tampa',
      heading: 'Odoo SAP Integration in Tampa',
      description:
        'A company may keep SAP Business One as its ERP while using Odoo for a customer-facing portal or online store. Syntecho configures Odoo SAP integration in Tampa so selected item, pricing, inventory, customer, order, and invoice data can move between the systems according to the ownership, timing, and direction rules approved for your setup.',
      bullets: [
        'Items and customer pricing data mapped from SAP to Odoo where SAP is the approved source',
        'Portal and web orders mapped to SAP sales orders where the approved interface supports the flow',
        'Built around the interfaces available for your SAP product, release, deployment model, and access',
      ],
      ctaLabel: 'Talk to Us About Your SAP + Odoo Setup',
      ctaMicrocopy: 'Master data · Orders · Inventory',
      trustStats: [
        { value: 'Master Data Mapping', label: 'Defined Source of Truth', valueClassName: 'text-base md:text-lg' },
        { value: 'Orders & Invoices', label: 'Configured Directions', valueClassName: 'text-base md:text-lg' },
        { value: 'B1 or S/4HANA', label: 'Scoped to Your SAP', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'Odoo integration with SAP in Tampa for businesses that keep selected ERP records in SAP and run customer-facing workflows in Odoo, configured around approved interfaces and supported after rollout.',
    },
    trustLine:
      'We connect SAP and Odoo so item, pricing, inventory, customer, order, and invoice data can follow the ownership, timing, and direction rules approved for your commerce workflow.',
    painPoints: {
      title: 'When SAP and Odoo Do not Talk',
      description:
        'Imagine a Tampa importer of industrial fasteners that uses SAP Business One and an Odoo B2B portal. Without an integration, items, customer pricing, and inventory may be exported from SAP and loaded into Odoo on a schedule. Price or stock changes can therefore reach the portal later, while portal orders may need to be entered again in SAP as sales orders.',
      items: [
        {
          title: 'Data is re-entered.',
          description:
            'Portal orders may need to be entered manually in SAP before fulfillment.',
        },
        {
          title: 'Reporting differs.',
          description:
            'SAP and Odoo can show different totals when records are exchanged on different schedules or through manual files.',
        },
        {
          title: 'Manual extracts.',
          description:
            'Item, pricing, and inventory data may move through scheduled spreadsheets instead of a configured interface.',
        },
        {
          title: 'Release cycles differ.',
          description:
            'SAP and Odoo changes may follow different governance and deployment schedules, which affects interface planning.',
        },
      ],
      footer:
        'The integration can keep SAP Business One as the approved source for selected item, pricing, and inventory data while Odoo supports the portal, with orders mapped back to SAP in the configured direction and on the approved schedule.',
    },
    businessServices: odooSapCityServices('tampa', 'Tampa'),
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'SAP Stays the Record',
          description:
            'We define the source of truth and update direction for each field before implementation. Where SAP Business One is the approved source for item, pricing, or inventory data, Odoo can use those records in the customer-facing workflow.',
        },
        {
          title: "On SAP's Own Interfaces",
          description:
            'We design the integration around the supported interfaces available for your SAP product and release, such as the Business One Service Layer or DI API, or approved OData, BAPI or RFC, or IDoc interfaces for ECC or S/4HANA, together with Odoo API access.',
        },
        {
          title: 'Sized to Your Product',
          description:
            'SAP Business One, SAP ECC, and S/4HANA use different interface options and deployment models. We confirm the SAP product, release, deployment model, allowed interfaces, and Odoo version and edition before defining scope.',
        },
        {
          title: 'Supported Setup',
          description:
            'Ownership of the configuration and any custom code is defined in your contract. SAP and Odoo licenses, subscriptions, and access rights remain governed by your agreements with each vendor, and we support the integration after rollout.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'The process has five steps. Scope and implementation effort depend on the SAP landscape, interfaces, access, and Odoo setup identified during discovery.',
      steps: [
        { number: '01', title: 'Discovery', description: 'We review your SAP product, release, deployment model, allowed interfaces, Odoo version and edition, and the records the portal or store needs. Deliverable: scope.' },
        { number: '02', title: 'Design', description: 'We define field ownership, update direction, price and inventory timing, order mapping, and the approved SAP interface or middleware for each flow. Deliverable: integration plan.' },
        { number: '03', title: 'Build & Configure', description: 'We configure the connector against the approved SAP test or non-production environment and a staging or test Odoo environment. Deliverable: working integration.' },
        { number: '04', title: 'Test & Deploy', description: 'We test representative item, pricing, inventory, customer, and order flows end to end with both teams reviewing the results before rollout. Deliverable: deployed, documented setup.' },
        { number: '05', title: 'Support', description: 'We review the integration after relevant SAP patches, interface changes, or Odoo upgrades and make configuration adjustments as needed. Deliverable: support and notes.' },
      ],
    },
    techStack: {
      title: 'How It Connects',
      tabs: [
        { label: 'SAP Side', items: ['Business One Service Layer or DI API where supported', 'ECC or S/4HANA through available and approved interfaces such as OData, BAPI or RFC, or IDocs'] },
        { label: 'Odoo Side', items: ['Website or eCommerce where used', 'Sales', 'Inventory', 'Contacts', 'API access, with feature availability dependent on version and edition'] },
        { label: 'Connector / Middleware', items: ['Field ownership', 'Direction, timing, and mapping rules', 'Scheduled or event-driven exchange where the approved interfaces support it'] },
        { label: 'Products / Editions', items: ['SAP Business One, ECC, or S/4HANA', 'Odoo Community or Enterprise, with available interfaces and features dependent on product, release, deployment model, version, and edition'] },
        { label: 'Support', items: ['Interface documentation', 'Post-rollout maintenance'] },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        { question: 'What does an SAP and Odoo connection do?', answer: 'The integration can exchange selected records between SAP and Odoo according to approved source-of-truth, direction, and timing rules. SAP can remain the source for selected ERP data while Odoo supports a portal or customer-facing workflow, with orders or other records mapped back where the approved interface supports the flow. Other Odoo connectors and custom modules fall under Odoo development and integration.' },
        { question: 'Which SAP products do you work with?', answer: 'We work with SAP Business One, SAP ECC, and S/4HANA integration scenarios. They use different interface options and deployment models, so we confirm the SAP product, release, deployment model, and available interfaces during discovery.' },
        { question: 'How is the connection made?', answer: 'The integration uses interfaces available and approved for the SAP product and release in scope, such as the Business One Service Layer or DI API where appropriate, or approved OData, BAPI or RFC, or IDoc interfaces for ECC or S/4HANA, together with Odoo API access.' },
        { question: 'Does it replace SAP or Odoo?', answer: 'No. SAP and Odoo can continue serving their defined roles while the integration exchanges selected records required by the workflow. Replacing either ERP is a separate project.' },
        { question: 'Will it work with our SAP and Odoo versions?', answer: 'Compatibility depends on the SAP product, release, deployment model, available interfaces, access approved by your SAP team, and the Odoo version and edition. We confirm those constraints during discovery before defining the final scope.' },
        { question: 'Who owns the configuration and code?', answer: 'Ownership of the configuration and any custom connector code is defined in your contract. SAP and Odoo licenses, subscriptions, and access rights remain governed by your agreements with each vendor, including any SAP licensing requirements for third-party access.' },
        { question: 'How do Tampa companies get started?', answer: 'We start with a discovery call about your SAP product, release, deployment model, available interfaces, Odoo version and edition, and the records required by the portal or store. We then test representative flows in approved non-production environments before rollout. We work with companies across Tampa Bay, and on-site sessions can be arranged.' },
      ],
    },
    finalCta: {
      title: 'Connect SAP and Odoo in Tampa',
      description:
        'Tell us which SAP product you run and what Odoo handles for you. We will scope the integration around your SAP setup.',
      ctaLabel: 'Talk to Us About Your SAP + Odoo Setup',
    },
  }),
  raleigh: buildPage({
    hero: {
      breadcrumbLabel: 'Odoo × SAP Integration · Raleigh',
      badge: 'Odoo × SAP Integration · Raleigh',
      heading: 'Odoo SAP Integration in Raleigh',
      description:
        'A major customer may run SAP and send purchase orders through IDoc or EDI workflows while your production and fulfillment run in Odoo. Syntecho configures Odoo SAP integration in Raleigh so customer order data can be mapped into Odoo and approved confirmations, shipping notices, invoices, or other messages can be returned according to the customer’s specifications and connection method.',
      bullets: [
        'Customer purchase-order data mapped to Odoo sales orders according to approved message and product mappings',
        'Order confirmations and shipping notices returned in the message formats required by the customer where supported',
        'Scoped to the SAP product, message specifications, EDI or provider setup, and interfaces used by the customer or parent company',
      ],
      ctaLabel: 'Talk to Us About Your SAP + Odoo Setup',
      ctaMicrocopy: 'Master data · Orders · Inventory',
      trustStats: [
        { value: 'Master Data Mapping', label: 'Customer-to-Odoo Cross-Reference', valueClassName: 'text-base md:text-lg' },
        { value: 'Orders & Notices', label: 'Configured Message Flows', valueClassName: 'text-base md:text-lg' },
        { value: 'B1 or S/4HANA', label: 'Scoped to Your SAP', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'Odoo integration with SAP in Raleigh for suppliers exchanging order and fulfillment data with SAP-run customers, configured around customer material-number mappings and approved message specifications, with support after rollout.',
    },
    trustLine:
      'We connect customer SAP or EDI message flows with Odoo so material-number cross-references, orders, confirmations, shipping notices, invoices, and related records can follow the message specifications approved for the customer relationship.',
    painPoints: {
      title: 'When SAP and Odoo Do not Talk',
      description:
        'Take a Raleigh contract manufacturer that makes lab consumables for a large life-sciences company. The customer uses S/4HANA and an EDI provider for purchase orders, while the supplier manages production and shipping in Odoo. Without an integration, a planner may need to re-enter each order in Odoo and translate the customer’s material numbers into internal product codes. Confirmations and shipping notices may also be handled separately instead of through the customer’s approved message flow.',
      items: [
        {
          title: 'Data is re-entered.',
          description:
            'Incoming purchase orders may need to be entered manually in Odoo.',
        },
        {
          title: 'Order status can diverge.',
          description:
            'SAP-side records and Odoo can show different order or shipment details when messages are handled manually or on different schedules.',
        },
        {
          title: 'Manual exchange.',
          description:
            'Orders, confirmations, and shipping notices may move through files or email instead of a configured interface.',
        },
        {
          title: 'Message specifications change.',
          description:
            'Customer SAP or EDI requirements may change on a schedule outside your control, which affects interface maintenance.',
        },
      ],
      footer:
        'With a configured integration, incoming customer orders can be mapped into Odoo sales orders, while acknowledgements and shipment messages can be returned through the customer’s approved channel and message types.',
    },
    businessServices: odooSapCityServices('raleigh', 'Raleigh'),
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'Built Around Their Specs',
          description:
            'Where a customer provides supplier-integration specifications, we use those documents to define message mappings and test requirements before rollout.',
        },
        {
          title: 'Standard Message Types',
          description:
            'Where required by the customer’s specification, the integration can map order, order-response, shipping-notice, and invoice messages using the applicable SAP IDoc or EDI equivalents through the customer’s approved channel. Odoo connects through its available API.',
        },
        {
          title: 'Business One or S/4HANA',
          description:
            'The integration approach depends on the SAP product and the channel exposed by the customer. Business One, ECC, and S/4HANA can use different APIs, add-ons, IDoc or EDI arrangements, and provider-managed exchanges. We confirm the SAP product, release, message specifications, access, and your Odoo version and edition before defining scope.',
        },
        {
          title: 'Supported Setup',
          description:
            'Ownership of the configuration and any custom code is defined in your contract. Odoo licensing remains yours, while SAP licensing, EDI-provider access, and third-party access rights remain governed by the agreements of the organizations that hold them. We support the integration after rollout.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'The process has five steps, with representative messages tested and any required customer or provider approval completed before rollout.',
      steps: [
        { number: '01', title: 'Discovery', description: 'We review the SAP product on the other side, the message specifications and provider or channel in scope, and your Odoo version and edition. Deliverable: scope.' },
        { number: '02', title: 'Design', description: 'We define product and material-number cross-references, field mappings, message directions, validation rules, and the mapping for each message type in scope. Deliverable: integration plan.' },
        { number: '03', title: 'Build & Configure', description: 'We configure the connector against the customer-approved test endpoint, provider channel, or non-production environment and a staging or test Odoo environment. Deliverable: working integration.' },
        { number: '04', title: 'Test & Deploy', description: 'We exchange representative test messages end to end and complete the required customer or provider validation before rollout. Deliverable: deployed, documented setup.' },
        { number: '05', title: 'Support', description: 'We review rejected or failed messages and update mappings when the customer or provider changes an approved specification. Deliverable: support and notes.' },
      ],
    },
    techStack: {
      title: 'How It Connects',
      tabs: [
        { label: 'SAP / Customer Side', items: ['Customer-approved IDoc or EDI message types such as ORDERS, ORDRSP, DESADV, and INVOIC where applicable', 'Direct APIs such as OData only where access is provided'] },
        { label: 'Odoo Side', items: ['Sales', 'Inventory', 'Manufacturing where used', 'Invoicing or Accounting depending on version and edition', 'Contacts', 'API access'] },
        { label: 'Connector / Middleware', items: ['Product and material-number cross-references', 'Field and message mapping', 'Validation rules', 'Error reporting'] },
        { label: 'Products / Editions', items: ['SAP Business One, ECC, or S/4HANA on the customer side', 'Odoo Community or Enterprise, with available flows dependent on the SAP product, release, message channel, Odoo version, and edition'] },
        { label: 'Support', items: ['Message-specification documentation', 'Post-rollout maintenance'] },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        { question: 'What does connecting SAP and Odoo involve?', answer: 'The integration can exchange selected order, fulfillment, invoice, master-data, or related records between Odoo and an SAP-side customer or parent-company workflow according to approved message specifications and directions. SAP may belong to your parent organization or to a major customer. Other Odoo connectors and custom modules fall under Odoo development and integration.' },
        { question: 'Which SAP products do you work with?', answer: 'We work with SAP Business One, SAP ECC, and S/4HANA integration scenarios. The available interfaces and message channels depend on the SAP product, release, deployment model, and what the SAP-side organization exposes, so we confirm those details during discovery.' },
        { question: 'How does the data travel?', answer: 'With a customer’s SAP, the flow may use IDoc or EDI messages through the customer’s approved provider or other channel defined in its supplier specifications. Direct SAP APIs such as OData can be used only where the SAP-side organization provides and approves access. Odoo connects through its available API.' },
        { question: 'Does it replace SAP or Odoo?', answer: 'No. Each organization can keep its own ERP while the integration exchanges only the selected records and messages defined in the approved workflow. Replacing either ERP is a separate project.' },
        { question: 'Will it work with our SAP and Odoo versions?', answer: 'Compatibility depends on the customer’s message specifications, SAP product and release, EDI or provider channel, available access, and your Odoo version and edition. We review the actual specifications and connection method during discovery before defining scope.' },
        { question: 'Do we own the setup and any custom code?', answer: 'Ownership of the configuration and any custom connector code is defined in your contract. Odoo licensing remains yours, while SAP licensing, EDI-provider access, and related third-party access rights remain governed by the agreements of the organizations that hold them.' },
        { question: 'How do Raleigh suppliers get started?', answer: 'Share the SAP-side message specifications you have received, the provider or connection details available to you, and your Odoo version and edition. We then configure and test representative messages through the customer-approved test channel or non-production endpoint before rollout. We work with companies across the Research Triangle, and on-site sessions can be arranged.' },
      ],
    },
    finalCta: {
      title: 'Connect SAP and Odoo in Raleigh',
      description:
        'Tell us which SAP product sits on the other side and which Odoo edition you run. We will scope the integration around the specifications and connection method you already have.',
      ctaLabel: 'Talk to Us About Your SAP + Odoo Setup',
    },
  }),
  nashville: buildPage({
    hero: {
      breadcrumbLabel: 'Odoo × SAP Integration · Nashville',
      badge: 'Odoo × SAP Integration · Nashville',
      heading: 'Odoo SAP Integration in Nashville',
      description:
        'Purchasing may be controlled centrally in SAP while local units manage day-to-day operations in Odoo. Syntecho configures Odoo SAP integration in Nashville so approved purchasing requests, purchase-order status, receipts, vendor-invoice context, and related master data can move between the systems according to the procurement rules and interfaces defined for your landscape.',
      bullets: [
        'Approved Odoo purchasing requests mapped into the SAP procurement process according to configured rules',
        'Goods-receipt and vendor-invoice data exchanged in the configured directions where required',
        'Interfaces selected with the current ECC landscape and planned S/4HANA migration in scope',
      ],
      ctaLabel: 'Talk to Us About Your SAP + Odoo Setup',
      ctaMicrocopy: 'Master data · Orders · Inventory',
      trustStats: [
        { value: 'Master Data Mapping', label: 'Defined Source of Truth', valueClassName: 'text-base md:text-lg' },
        { value: 'Procurement Records', label: 'Configured Directions', valueClassName: 'text-base md:text-lg' },
        { value: 'B1 or S/4HANA', label: 'Scoped to Your SAP', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'Odoo integration with SAP in Nashville for organizations that buy centrally and operate locally, configured around the current SAP landscape, procurement rules, and migration roadmap, with support after rollout.',
    },
    trustLine:
      'We connect local Odoo purchasing workflows with central SAP so requests, purchase-order status, receipts, invoices, and related master data can follow the ownership, approval, and direction rules defined for your procurement process.',
    painPoints: {
      title: 'When SAP and Odoo Do not Talk',
      description:
        'Consider a Nashville group of outpatient clinics whose parent company purchases supplies centrally in SAP ECC while local operations use Odoo for inventory and internal requests. Without an integration, a coordinator may send purchasing requests to central procurement through spreadsheets, while receipts recorded locally may reach SAP later. Vendor-invoice processing can also be delayed when purchasing and receipt data are not aligned. A planned move from ECC to S/4HANA adds another constraint to the interface design.',
      items: [
        {
          title: 'Data is re-entered.',
          description:
            'Local purchasing requests may need to be entered manually in SAP from spreadsheets or email.',
        },
        {
          title: 'Status differs.',
          description:
            'Odoo and SAP can show different purchasing or receipt status when updates are recorded at different times.',
        },
        {
          title: 'Manual exchange.',
          description:
            'Purchasing and receipt data may move through email attachments or spreadsheets instead of a configured interface.',
        },
        {
          title: 'Release cycles differ.',
          description:
            'Local Odoo changes and the SAP migration program may follow different governance and deployment schedules, which affects interface planning.',
        },
      ],
      footer:
        'With a configured integration, approved Odoo purchasing requests can be mapped into the SAP procurement process, while receipt or status data can be returned in the configured direction where the approved interfaces support the flow.',
    },
    businessServices: odooSapCityServices('nashville', 'Nashville'),
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'Purchasing Rules Respected',
          description:
            'Where SAP owns vendor contracts, approval rules, or purchasing controls, the integration can map Odoo requests into that approved process rather than bypassing it.',
        },
        {
          title: 'Ready for S/4HANA',
          description:
            'If an ECC-to-S/4HANA migration is planned, we review interfaces and business objects that may remain relevant across the transition. Reuse depends on the specific SAP objects, target release, deployment model, and released or supported APIs, so the integration may still require redesign or modification after migration.',
        },
        {
          title: 'Matched to Your Product',
          description:
            'SAP Business One, SAP ECC, and S/4HANA use different interface options and deployment models. We confirm the SAP product, release, migration target, allowed interfaces, and Odoo version and edition before defining scope.',
        },
        {
          title: 'Supported Setup',
          description:
            'Ownership of the configuration and any custom code is defined in your contract. SAP and Odoo licenses, subscriptions, and access rights remain governed by your agreements with each vendor, and we support the integration after rollout.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'The process has five steps. Scope and implementation effort depend on the SAP landscape, procurement process, interfaces, migration plan, and Odoo setup identified during discovery.',
      steps: [
        { number: '01', title: 'Discovery', description: 'We review the current SAP product and release, migration plans, allowed interfaces, Odoo version and edition, and how local units create and receive purchasing requests today. Deliverable: scope.' },
        { number: '02', title: 'Design', description: 'We define record ownership, direction, field and document mapping, and the interfaces appropriate to the current landscape and planned S/4HANA target. Deliverable: integration plan.' },
        { number: '03', title: 'Build & Configure', description: 'We configure the connector against the approved SAP test or quality environment and a staging or test Odoo environment. Deliverable: working integration.' },
        { number: '04', title: 'Test & Deploy', description: 'We test representative request, purchase-order, receipt, status, and invoice-related flows end to end with both teams reviewing the results before rollout. Deliverable: deployed, documented setup.' },
        { number: '05', title: 'Support', description: 'We review the integration after relevant SAP transports, interface changes, Odoo upgrades, and the S/4HANA migration, then make configuration or mapping adjustments as needed. Deliverable: support and notes.' },
      ],
    },
    techStack: {
      title: 'How It Connects',
      tabs: [
        { label: 'SAP Side', items: ['ECC or S/4HANA through available and approved interfaces such as OData, BAPI or RFC, or IDocs where applicable', 'Business One through supported interfaces such as the Service Layer or DI API'] },
        { label: 'Odoo Side', items: ['Purchase', 'Inventory', 'Contacts', 'Invoicing or Accounting depending on version and edition', 'API access'] },
        { label: 'Connector / Middleware', items: ['Request and document mapping', 'Direction and status rules', 'Field mapping', 'Approved middleware where it is already part of the client landscape'] },
        { label: 'Products / Editions', items: ['SAP Business One, ECC, or S/4HANA', 'Odoo Community or Enterprise, with available interfaces and features dependent on product, release, deployment model, migration target, version, and edition'] },
        { label: 'Support', items: ['Interface documentation', 'Post-rollout maintenance'] },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        { question: 'What does linking SAP and Odoo accomplish?', answer: 'The integration can exchange selected procurement records between local Odoo workflows and central SAP according to approved ownership, direction, and interface rules. This can include purchasing requests, purchase-order status, receipt data, vendor-invoice context, and related master data. Other Odoo connectors and custom modules fall under Odoo development and integration.' },
        { question: 'Which SAP products do you work with?', answer: 'We work with SAP Business One, SAP ECC, and S/4HANA integration scenarios. They use different interface options and deployment models, so we confirm the SAP product, release, migration target, and available interfaces during discovery.' },
        { question: 'How is the connection made?', answer: 'The integration uses interfaces available and approved for the SAP product and release in scope, such as OData, BAPI or RFC, or IDocs where applicable, together with Odoo API access. Existing middleware can be used where it is already part of the approved client landscape.' },
        { question: 'Does it replace SAP or Odoo?', answer: 'No. Central SAP and local Odoo can continue serving their defined roles while the integration exchanges only the selected records required by the approved procurement workflow.' },
        { question: 'We are moving from ECC to S/4HANA. Should we wait?', answer: 'Not necessarily. An ECC integration can be designed with the planned S/4HANA target in mind, but every relevant interface, business object, and mapping must be revalidated against the target release and deployment model. Some components may be reusable, while others may require modification or redesign.' },
        { question: 'Do we own the setup and any custom code?', answer: 'Ownership of the configuration and any custom connector code is defined in your contract. SAP and Odoo licenses, subscriptions, and access rights remain governed by your agreements with each vendor, including any SAP licensing requirements for third-party access.' },
        { question: 'How do Nashville organizations get started?', answer: 'We start with a discovery call about your current SAP product and release, planned S/4HANA target, available interfaces, Odoo version and edition, and the local procurement workflow. We then agree the interface plan with your SAP or basis team and test representative flows in approved non-production environments before rollout. We work with organizations across Middle Tennessee, and on-site sessions can be arranged.' },
      ],
    },
    finalCta: {
      title: 'Connect SAP and Odoo in Nashville',
      description:
        'Tell us which SAP product and release your group runs and whether a migration is planned. We will scope the integration around your current landscape and migration target.',
      ctaLabel: 'Talk to Us About Your SAP + Odoo Setup',
    },
  }),
  'west-palm-beach': buildPage({
    hero: {
      breadcrumbLabel: 'Odoo × SAP Integration · West Palm Beach',
      badge: 'Odoo × SAP Integration · West Palm Beach',
      heading: 'Odoo SAP Integration in West Palm Beach',
      description:
        'A US sales office may replenish inventory from a parent company that runs SAP while the local team operates in Odoo. Syntecho configures Odoo SAP integration in West Palm Beach so selected intercompany purchase orders, sales orders, shipment status, invoices, product data, and transfer-pricing data can move between the systems according to the ownership, timing, and direction rules approved for the group.',
      bullets: [
        'Intercompany purchase-order data from Odoo mapped to SAP sales orders where the approved process supports the flow',
        'Shipment and invoice data returned to Odoo in the configured direction where the approved interfaces support it',
        'Product and transfer-pricing data mapped from the parent company’s SAP where SAP is the approved source',
      ],
      ctaLabel: 'Talk to Us About Your SAP + Odoo Setup',
      ctaMicrocopy: 'Master data · Orders · Inventory',
      trustStats: [
        { value: 'Master Data Mapping', label: 'Defined Source of Truth', valueClassName: 'text-base md:text-lg' },
        { value: 'Intercompany Records', label: 'Configured Directions', valueClassName: 'text-base md:text-lg' },
        { value: 'B1 or S/4HANA', label: 'Scoped to Your SAP', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'Odoo integration with SAP in West Palm Beach for local entities supplied by a parent company abroad, configured around the group’s approved SAP interfaces and intercompany workflow, with support after rollout.',
    },
    trustLine:
      'We connect local Odoo workflows with the parent company’s SAP so products, transfer-pricing data, intercompany orders, shipment status, invoices, and related records can follow the ownership, timing, and direction rules approved for the group.',
    painPoints: {
      title: 'When SAP and Odoo Do not Talk',
      description:
        'Picture a West Palm Beach sales and distribution office for a European manufacturer of water-treatment equipment. The parent company plans production and shipping in S/4HANA, while the US team manages local sales and stock in Odoo. Without an integration, replenishment orders may be sent to the parent as PDFs and re-entered in SAP, while shipment details and intercompany invoices may be returned separately by email and entered into Odoo manually.',
      items: [
        {
          title: 'Data is re-entered.',
          description:
            'Intercompany orders may need to be entered separately in Odoo and SAP.',
        },
        {
          title: 'Status differs.',
          description:
            'The parent SAP system and local Odoo can show different order or shipment status when updates are recorded at different times.',
        },
        {
          title: 'Manual exchange.',
          description:
            'Orders, shipment updates, and invoices may move through email or PDFs instead of a configured interface.',
        },
        {
          title: 'Release cycles differ.',
          description:
            'The group’s SAP and the local Odoo environment may follow different governance and deployment schedules, which affects interface planning.',
        },
      ],
      footer:
        'With a configured integration, selected Odoo purchase-order data can be mapped to the parent SAP sales-order process, while approved shipment, invoice, and receipt-related data can be returned to Odoo in the configured directions.',
    },
    businessServices: odooSapCityServices('west-palm-beach', 'West Palm Beach'),
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'Working Across Time Zones',
          description:
            'Where the parent SAP team operates in another time zone, test windows, reviews, and approvals can be coordinated around the availability of both teams.',
        },
        {
          title: 'Standard Intercompany Flows',
          description:
            'Where SAP already defines the intercompany order-to-invoice process, the integration can map Odoo records into that approved flow. The group’s finance team remains responsible for transfer-pricing and intercompany accounting rules.',
        },
        {
          title: "Matched to the Group's SAP",
          description:
            'SAP Business One, SAP ECC, and S/4HANA use different interface options and deployment models. We confirm the parent SAP product, release, deployment model, allowed interfaces, and your Odoo version and edition before defining scope.',
        },
        {
          title: 'Supported Setup',
          description:
            'Ownership of the configuration and any custom code is defined in your contract. SAP and Odoo licenses, subscriptions, and access rights remain governed by the agreements of the organizations that hold them, and we support the integration after rollout.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'The process has five steps. Scope and implementation effort depend on the parent SAP landscape, intercompany process, interfaces, access, and Odoo setup identified during discovery.',
      steps: [
        { number: '01', title: 'Discovery', description: 'We review the parent SAP product, release, deployment model, allowed interfaces, Odoo version and edition, and the current replenishment and intercompany process. Deliverable: scope.' },
        { number: '02', title: 'Design', description: 'We define record ownership, update direction, product and pricing mappings, order mapping, shipment status, invoice handling, and receipt-related flows. Deliverable: integration plan.' },
        { number: '03', title: 'Build & Configure', description: 'We configure the connector against the approved SAP test or non-production environment and a staging or test Odoo environment. Deliverable: working integration.' },
        { number: '04', title: 'Test & Deploy', description: 'We test representative intercompany order, confirmation, shipment, invoice, and receipt-related flows end to end with both teams reviewing the results before rollout. Deliverable: deployed, documented setup.' },
        { number: '05', title: 'Support', description: 'We review the integration after relevant SAP transports, interface changes, or Odoo upgrades and make configuration or mapping adjustments as needed. Deliverable: support and notes.' },
      ],
    },
    techStack: {
      title: 'How It Connects',
      tabs: [
        { label: 'SAP Side', items: ['S/4HANA or ECC through available and approved interfaces such as OData, BAPI or RFC, or IDocs where applicable', 'Business One through supported interfaces such as the Service Layer or DI API'] },
        { label: 'Odoo Side', items: ['Purchase', 'Inventory', 'Sales', 'Invoicing or Accounting depending on version and edition', 'Contacts', 'API access'] },
        { label: 'Connector / Middleware', items: ['Intercompany order mapping', 'Product and pricing mapping', 'Shipment-status handling', 'Invoice mapping', 'Receipt-related rules', 'Approved middleware where used'] },
        { label: 'Products / Editions', items: ['SAP Business One, ECC, or S/4HANA', 'Odoo Community or Enterprise, with available interfaces and features dependent on product, release, deployment model, version, and edition'] },
        { label: 'Support', items: ['Shared interface documentation', 'Post-rollout maintenance'] },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        { question: 'What does connecting SAP and Odoo do for a local office?', answer: 'The integration can exchange selected intercompany order, shipment, invoice, receipt-related, product, and pricing data between the parent company’s SAP and local Odoo according to approved ownership, direction, and interface rules. Other Odoo connectors and custom modules fall under Odoo development and integration.' },
        { question: 'Which SAP products do you work with?', answer: 'We work with SAP Business One, SAP ECC, and S/4HANA integration scenarios. They use different interface options and deployment models, so we confirm the parent company’s SAP product, release, deployment model, and available interfaces during discovery.' },
        { question: 'How does it connect?', answer: 'The integration uses interfaces available and approved for the parent SAP product and release in scope, such as OData, BAPI or RFC, or IDocs where applicable. Business One can use supported interfaces such as the Service Layer or DI API. Odoo connects through its available API.' },
        { question: 'Does it replace SAP or Odoo?', answer: 'No. The parent company can keep SAP and the local office can keep Odoo while the integration exchanges only the selected records required by the approved intercompany workflow.' },
        { question: 'Will it work with our SAP and Odoo versions?', answer: 'Compatibility depends on the parent SAP product and release, deployment model, available interfaces, access approved by the group’s SAP team, and the Odoo version and edition. We confirm those constraints during discovery before defining the final scope.' },
        { question: 'Do we own the setup and any custom code?', answer: 'Ownership of the configuration and any custom connector code is defined in your contract. SAP and Odoo licenses, subscriptions, and access rights remain governed by the agreements of the organizations that hold them, including any SAP licensing requirements for third-party access.' },
        { question: 'How do West Palm Beach offices get started?', answer: 'We start with a discovery call about the parent SAP product, release, deployment model, available interfaces, Odoo version and edition, and the current replenishment and intercompany process. We then agree the interface plan with the group’s SAP or basis team and test representative flows in approved non-production environments before rollout. We work with companies across South Florida, and on-site sessions can be arranged.' },
      ],
    },
    finalCta: {
      title: 'Connect SAP and Odoo in West Palm Beach',
      description:
        'Tell us which SAP product your parent company runs and which Odoo edition you use locally. We will scope the integration around the group’s SAP landscape and intercompany process.',
      ctaLabel: 'Talk to Us About Your SAP + Odoo Setup',
    },
  }),
}

function odooShopifyCityServices(
  citySlug: string,
  cityName: string,
): OdooIntegrationPageConfig['businessServices'] {
  return {
    title: `Odoo Ecommerce & Retail Integrations in ${cityName}`,
    description:
      `Beyond Odoo Shopify integration — the ecommerce, marketing, storefront, and Odoo development services that help ${cityName} businesses connect online sales with inventory, customers, and everyday operations.`,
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
        title: 'Odoo Magento Integration',
        description:
          'Synchronize Magento products, customers, orders, inventory, and fulfillment processes with Odoo.',
        href: `/odoo-integration/magento/${citySlug}`,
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

export const odooIntegrationShopifyCityPages = {
  orlando: buildPage({
    hero: {
      breadcrumbLabel: 'Odoo × Shopify Integration · Orlando',
      badge: 'Odoo × Shopify Integration · Orlando',
      heading: 'Odoo Shopify Integration in Orlando',
      description:
        'Product drops can create sharp order-volume spikes on Shopify while inventory and fulfillment are managed in Odoo. Syntecho configures Odoo Shopify integration in Orlando so catalog, inventory, customer, order, fulfillment, and tracking data can move between the systems according to the source-of-truth, direction, timing, and API rules defined for your setup.',
      bullets: [
        'Products and variants published from Odoo to Shopify where Odoo is the catalog source',
        'Sellable quantities updated according to configured order, return, and synchronization rules',
        'Tracking numbers and fulfillment status returned to Shopify where supported and required',
      ],
      ctaLabel: 'Talk to Us About Your Shopify + Odoo Setup',
      ctaMicrocopy: 'Catalog · Stock · Orders',
      trustStats: [
        { value: 'Catalog Sync', label: 'Odoo → Shopify', valueClassName: 'text-base md:text-lg' },
        { value: 'Inventory Updates', label: 'Configured Direction & Timing', valueClassName: 'text-base md:text-lg' },
        { value: 'Orders to Odoo', label: 'Configured Flow', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'Shopify Odoo integration in Orlando for brands with launch-day order spikes, configured around expected volume, API limits, and the selected data flows, with support after rollout.',
    },
    trustLine:
      'We connect Shopify and Odoo so catalog, inventory, customer, order, fulfillment, and tracking data can follow the source-of-truth, direction, and timing rules defined for your store and warehouse workflow.',
    painPoints: {
      title: 'When Shopify and Odoo Do not Talk',
      description:
        'Imagine an Orlando swimwear brand that releases small collections on Shopify while running warehouse operations in Odoo. If stock is uploaded before a launch and orders are imported into Odoo in batches, Shopify can continue accepting orders before later inventory changes are reflected. Tracking numbers may also need to be entered in Shopify manually, while return-related inventory changes may not reach the storefront through the same workflow.',
      items: [
        {
          title: 'Inventory drifts.',
          description:
            'Shopify can show sellable quantities that no longer match the inventory state in Odoo.',
        },
        {
          title: 'Orders are delayed or re-entered.',
          description:
            'Shopify orders may be imported in batches or entered manually instead of moving through a configured order flow.',
        },
        {
          title: 'Catalog data is maintained twice.',
          description:
            'New styles, variants, and prices can diverge when they are entered separately in Odoo and Shopify.',
        },
        {
          title: 'Fulfillment data is out of sync.',
          description:
            'Tracking, fulfillment status, and return-related inventory updates may require separate manual handling.',
        },
      ],
      footer:
        'Odoo integration with Shopify in Orlando can publish catalog data from Odoo, map Shopify orders into Odoo, update sellable quantities according to configured event and timing rules, and return fulfillment or tracking data where supported.',
    },
    businessServices: odooShopifyCityServices('orlando', 'Orlando'),
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'Built for Launch Days',
          description:
            'We review expected peak order volume and configure event handling and API use around the Shopify plan, rate limits, and data flows in scope. Webhooks can be used for supported events where appropriate.',
        },
        {
          title: 'On the Shopify Admin API',
          description:
            "The integration can use Shopify's GraphQL Admin API and webhooks together with Odoo API access. Where an existing Odoo connector module covers part of the required workflow, we can configure or extend it.",
        },
        {
          title: 'Shopify or Shopify Plus',
          description:
            'Shopify plans differ in API limits and available features, while Odoo capabilities depend on version and edition. We confirm the Shopify plan and Odoo setup before defining scope.',
        },
        {
          title: 'Supported Setup',
          description:
            'Ownership of the configuration and any custom code is defined in your contract. Shopify and Odoo subscriptions or licenses remain yours with each vendor, and we support the setup after rollout.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'The process has five steps, with representative catalog, order, inventory, and fulfillment flows tested before rollout.',
      steps: [
        { number: '01', title: 'Discovery', description: 'We review your Shopify plan, Odoo version and edition, expected launch-day volume, and the catalog, inventory, order, customer, return, and fulfillment flows in scope. Deliverable: scope.' },
        { number: '02', title: 'Design', description: 'We define field ownership, update direction, variant mapping, inventory timing, customer matching, order handling, and fulfillment rules. Deliverable: integration plan.' },
        { number: '03', title: 'Build & Configure', description: 'We configure the Shopify app or connector against a development or test store and a staging or test Odoo environment. Deliverable: working integration.' },
        { number: '04', title: 'Test & Deploy', description: 'We test representative launch, order, inventory, return, fulfillment, and tracking scenarios before rollout. Deliverable: deployed, documented setup.' },
        { number: '05', title: 'Support', description: 'We review the integration after relevant Shopify API-version changes, connector updates, or Odoo changes and make configuration adjustments as needed. Deliverable: support and notes.' },
      ],
    },
    techStack: {
      title: 'How It Connects',
      tabs: [
        { label: 'Shopify Side', items: ['GraphQL Admin API and webhooks where applicable', 'Versioned API releases and plan-dependent limits'] },
        { label: 'Odoo Side', items: ['Inventory', 'Sales', 'Contacts', 'Invoicing or Accounting depending on version and edition', 'API access', 'An existing marketplace connector where appropriate'] },
        { label: 'Connector', items: ['Catalog and variant mapping', 'Direction-specific order and inventory logic', 'Customer matching', 'Return-related inventory handling', 'Fulfillment or tracking updates where required'] },
        { label: 'Plans / Editions', items: ['Shopify standard plans or Shopify Plus', 'Odoo Community or Enterprise, with feature availability and API capacity dependent on plan, version, and edition'] },
        { label: 'Support', items: ['Configuration documentation', 'Post-rollout maintenance'] },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        { question: 'What does connecting Shopify and Odoo do?', answer: 'Connecting Shopify and Odoo can use Odoo as the source for catalog and sellable-inventory data, map Shopify orders into Odoo, and return fulfillment or tracking updates to Shopify according to the configured source-of-truth, direction, and timing rules. Other Odoo connectors and custom modules fall under Odoo development and integration.' },
        { question: 'What exactly is synced?', answer: 'The integration can include products and variants from Odoo, sellable-inventory updates, Shopify order flow into Odoo, customer matching, return-related inventory handling, and fulfillment or tracking updates back to Shopify where required.' },
        { question: 'How does it connect?', answer: "The integration can use a Shopify app with the GraphQL Admin API and webhooks, together with Odoo API access. Where an existing connector module covers part of the required workflow, we can configure or extend it." },
        { question: 'Will it work with our Shopify plan and Odoo version?', answer: 'Compatibility depends on the Shopify plan, API limits and features in scope, connector approach, and the Odoo version and edition. We confirm those constraints during discovery before defining the final scope.' },
        { question: 'Shopify or Shopify Plus: does it matter?', answer: 'Shopify plans differ in API capacity and available features. Shopify Plus also includes capabilities such as B2B selling. We confirm the plan and required capabilities before defining event handling, API usage, and the final integration scope.' },
        { question: 'Do we own the setup and any custom code?', answer: 'Ownership of the configuration and any custom connector code is defined in your contract, while Shopify and Odoo subscriptions or licenses, including Enterprise where applicable, remain yours with each vendor.' },
        { question: 'Do you work with Orlando brands?', answer: 'Yes. We work with DTC brands and retailers across Central Florida that use Shopify and Odoo. On-site sessions can be arranged. We start by reviewing the Shopify plan, Odoo version and edition, launch-day volume, and the data flows in scope, then test representative scenarios against a development or test store before rollout.' },
      ],
    },
    finalCta: {
      title: 'Connect Shopify and Odoo in Orlando',
      description:
        'Tell us your Shopify plan and Odoo edition, and how big your launches get. We will scope the integration around your store and warehouse workflow.',
      ctaLabel: 'Talk to Us About Your Shopify + Odoo Setup',
    },
  }),
  tampa: buildPage({
    hero: {
      breadcrumbLabel: 'Odoo × Shopify Integration · Tampa',
      badge: 'Odoo × Shopify Integration · Tampa',
      heading: 'Odoo Shopify Integration in Tampa',
      description:
        'A business may sell through Shopify online and Shopify POS while inventory and fulfillment are managed in Odoo. Syntecho configures Odoo Shopify integration in Tampa so catalog, location-based inventory, customer, order, subscription-order, fulfillment, and tracking data can move between the systems according to the source-of-truth, location, direction, and timing rules defined for your setup.',
      bullets: [
        'Products and variants published from Odoo to Shopify where Odoo is the catalog source',
        'Inventory mapped by location, with Odoo warehouses matched to Shopify locations according to configured rules',
        'Online and POS orders mapped to Odoo, including subscription-generated orders where the selected subscription app supports the flow',
      ],
      ctaLabel: 'Talk to Us About Your Shopify + Odoo Setup',
      ctaMicrocopy: 'Catalog · Stock · Orders',
      trustStats: [
        { value: 'Catalog Sync', label: 'Odoo → Shopify', valueClassName: 'text-base md:text-lg' },
        { value: 'Inventory Mapping', label: 'Location & Timing Rules', valueClassName: 'text-base md:text-lg' },
        { value: 'Orders to Odoo', label: 'Configured Flow', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'Shopify Odoo integration in Tampa for businesses that sell online and through Shopify POS, configured around location mapping, order flows, and inventory rules, with support after rollout.',
    },
    trustLine:
      'We connect Shopify and Odoo so catalog, location-based inventory, customer, order, subscription-order, fulfillment, and tracking data can follow the source-of-truth, location, direction, and timing rules defined for your retail workflow.',
    painPoints: {
      title: 'When Shopify and Odoo Do not Talk',
      description:
        'Picture a Tampa specialty coffee roaster with two cafes and an online store on Shopify while roasting and inventory are managed in Odoo. Cafe sales may run through Shopify POS, while recurring orders are created by a Shopify subscription app. Without an integration, store and online sales may be summarized and entered into Odoo later, while location-level inventory and subscription-generated orders can follow separate workflows.',
      items: [
        {
          title: 'Inventory drifts.',
          description:
            'Shopify locations and Odoo warehouses can show different quantities for the same product.',
        },
        {
          title: 'Orders are delayed or re-entered.',
          description:
            'POS and online sales may be summarized or entered manually in Odoo instead of moving through a configured order flow.',
        },
        {
          title: 'Catalog data is maintained twice.',
          description:
            'Products, variants, and prices can diverge when they are entered separately in Odoo and Shopify.',
        },
        {
          title: 'Fulfillment data is out of sync.',
          description:
            'Subscription-generated or online orders may require separate fulfillment and tracking updates when the systems are not connected.',
        },
      ],
      footer:
        'Odoo integration with Shopify in Tampa can map Shopify locations to Odoo warehouses, exchange sellable quantities according to configured location and timing rules, and map online, POS, and supported subscription-generated orders into Odoo.',
    },
    businessServices: odooShopifyCityServices('tampa', 'Tampa'),
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'Location by Location',
          description:
            'We review Shopify locations and Odoo warehouses, then define the location mapping and which locations participate in each online or in-store inventory flow.',
        },
        {
          title: "Through Shopify's APIs",
          description:
            "The integration can use Shopify's GraphQL Admin API and webhooks together with Odoo API access. Where an existing Odoo connector module covers part of the required workflow, we can configure or extend it.",
        },
        {
          title: 'Plan and Version Checked',
          description:
            'Shopify POS capabilities, location limits, API capacity, and add-ons depend on the Shopify plan and configuration, while Odoo capabilities depend on version and edition. We confirm both setups before defining scope.',
        },
        {
          title: 'Supported Setup',
          description:
            'Ownership of the configuration and any custom code is defined in your contract. Shopify and Odoo subscriptions or licenses remain yours with each vendor, and we support the setup after rollout.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'The process has five steps, with representative online, POS, inventory, subscription-order, and fulfillment flows tested before rollout.',
      steps: [
        { number: '01', title: 'Discovery', description: 'We review your Shopify plan, POS setup, locations, subscription app where used, Odoo version and edition, and the catalog, inventory, order, customer, and fulfillment flows in scope. Deliverable: scope.' },
        { number: '02', title: 'Design', description: 'We define location mapping, field ownership, update direction, inventory timing, order-channel handling, customer matching, and fulfillment rules. Deliverable: integration plan.' },
        { number: '03', title: 'Build & Configure', description: 'We configure the Shopify app or connector against a development or test store and a staging or test Odoo environment. Deliverable: working integration.' },
        { number: '04', title: 'Test & Deploy', description: 'We test representative online, POS, inventory-location, subscription-order, fulfillment, and tracking scenarios before rollout. Deliverable: deployed, documented setup.' },
        { number: '05', title: 'Support', description: 'We review the integration after relevant Shopify API-version changes, connector updates, subscription-app changes, or Odoo changes and make configuration adjustments as needed. Deliverable: support and notes.' },
      ],
    },
    techStack: {
      title: 'How It Connects',
      tabs: [
        { label: 'Shopify Side', items: ['GraphQL Admin API and webhooks where applicable', 'Location-based inventory and POS order data where supported'] },
        { label: 'Odoo Side', items: ['Inventory with multiple warehouses where configured', 'Sales', 'Contacts', 'Invoicing or Accounting depending on version and edition', 'API access'] },
        { label: 'Connector', items: ['Location mapping', 'Catalog and variant mapping', 'Order-channel handling', 'Subscription-generated order handling where supported', 'Customer matching', 'Inventory timing', 'Fulfillment updates'] },
        { label: 'Plans / Editions', items: ['Shopify standard plans or Shopify Plus', 'Odoo Community or Enterprise, with feature availability and API capacity dependent on plan, add-ons, version, and edition'] },
        { label: 'Support', items: ['Configuration documentation', 'Post-rollout maintenance'] },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        { question: 'What changes once Shopify and Odoo are connected?', answer: 'Connecting Shopify and Odoo can use Odoo as the source for catalog and location-based sellable inventory, map online and POS orders into Odoo, and return fulfillment or tracking updates according to configured source-of-truth, location, direction, and timing rules. Other Odoo connectors and custom modules fall under Odoo development and integration.' },
        { question: 'Which records are synced?', answer: 'The integration can include products and variants, location-based inventory updates, online and POS orders, subscription-generated orders where supported by the selected app, customer matching, and fulfillment or tracking updates back to Shopify.' },
        { question: 'How is it connected?', answer: "The integration can use a Shopify app with the GraphQL Admin API and webhooks, together with Odoo API access. Where an existing connector module covers part of the required workflow, we can configure or extend it." },
        { question: 'Does it support Shopify POS?', answer: 'Yes, where the Shopify POS setup and connector provide the required order and location data. In-store orders can be mapped to Odoo with their Shopify location, and inventory can follow the configured warehouse-to-location rules. POS capabilities depend on the Shopify plan and add-ons, which we confirm during discovery.' },
        { question: 'Shopify or Shopify Plus: does it matter?', answer: 'Shopify plans differ in API capacity, location and POS capabilities, and available features. Shopify Plus also includes capabilities such as B2B selling. We confirm the plan, add-ons, required data flows, and Odoo version and edition before defining scope.' },
        { question: 'Who owns the setup and code?', answer: 'Ownership of the configuration and any custom connector code is defined in your contract, while Shopify and Odoo subscriptions or licenses, including Enterprise where applicable, remain yours with each vendor.' },
        { question: 'Do you work with Tampa businesses?', answer: 'Yes. We work with shops and online sellers across Tampa Bay that use Shopify and Odoo. On-site sessions can be arranged. We start by reviewing the Shopify plan, POS setup, locations, subscription app where used, Odoo version and edition, and the data flows in scope, then test representative scenarios against a development or test store before rollout.' },
      ],
    },
    finalCta: {
      title: 'Connect Shopify and Odoo in Tampa',
      description:
        'Tell us your Shopify plan and how many locations you sell from. We will scope the integration around your Odoo setup.',
      ctaLabel: 'Talk to Us About Your Shopify + Odoo Setup',
    },
  }),
  raleigh: buildPage({
    hero: {
      breadcrumbLabel: 'Odoo × Shopify Integration · Raleigh',
      badge: 'Odoo × Shopify Integration · Raleigh',
      heading: 'Odoo Shopify Integration in Raleigh',
      description:
        'Gift sets and bundles sold on Shopify may be built from components managed separately in Odoo. Syntecho configures Odoo Shopify integration in Raleigh so catalog, bundle definitions, component-based availability, customer, order, fulfillment, and tracking data can move between the systems according to the source-of-truth, mapping, direction, and timing rules defined for your setup.',
      bullets: [
        'Single products and bundles published from Odoo to Shopify where Odoo is the catalog source',
        'Bundle availability calculated from Odoo component inventory according to configured kit and availability rules',
        'Shopify orders mapped to Odoo, with bundle components handled according to the configured kit and fulfillment workflow',
      ],
      ctaLabel: 'Talk to Us About Your Shopify + Odoo Setup',
      ctaMicrocopy: 'Catalog · Stock · Orders',
      trustStats: [
        { value: 'Catalog Sync', label: 'Odoo → Shopify', valueClassName: 'text-base md:text-lg' },
        { value: 'Bundle Inventory', label: 'Component-Based Rules', valueClassName: 'text-base md:text-lg' },
        { value: 'Orders to Odoo', label: 'Configured Flow', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'Shopify Odoo integration in Raleigh for brands that sell bundles alongside single products, configured around bundle definitions, component availability, and order mapping, with support after rollout.',
    },
    trustLine:
      'We connect Shopify and Odoo so catalog, bundle definitions, component-based availability, customer, order, fulfillment, and tracking data can follow the source-of-truth, mapping, direction, and timing rules defined for your workflow.',
    painPoints: {
      title: 'When Shopify and Odoo Do not Talk',
      description:
        'Take a Raleigh home-fragrance brand that sells candles and diffusers individually and in seasonal gift sets. Shopify may represent each set as a separate product, while Odoo manages the underlying components. Without an integration, bundle availability can be maintained separately from component inventory, and Shopify orders may need to be imported into Odoo in batches while warehouse staff determine which components each set requires.',
      items: [
        {
          title: 'Bundle availability drifts.',
          description:
            'Shopify can continue showing a set as available after one of its required components is no longer available in Odoo.',
        },
        {
          title: 'Orders are delayed or re-entered.',
          description:
            'Shopify orders may be imported in batches, while bundle components may require separate manual handling in Odoo.',
        },
        {
          title: 'Catalog data is maintained twice.',
          description:
            'Bundle definitions can diverge when sets are configured separately in Shopify and Odoo.',
        },
        {
          title: 'Fulfillment data is out of sync.',
          description:
            'Shipment status and tracking may require separate manual updates when they do not flow back to Shopify.',
        },
      ],
      footer:
        'Odoo integration with Shopify in Raleigh can use Odoo kit definitions and component inventory to support bundle availability and fulfillment, while Shopify orders are mapped into Odoo according to the configured bundle and order workflow.',
    },
    businessServices: odooShopifyCityServices('raleigh', 'Raleigh'),
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'Bundles Defined Once',
          description:
            'Where Odoo kit bills of materials are used, we define the bundle structure and availability logic for the integration based on the selected Odoo and Shopify setup.',
        },
        {
          title: 'Shopify and Odoo APIs',
          description:
            "The integration can use Shopify's GraphQL Admin API and webhooks together with Odoo API access. Where an existing Odoo connector module covers part of the required workflow, we can configure or extend it.",
        },
        {
          title: 'Plan and Version First',
          description:
            'Shopify bundle options depend on the selected app, plan, and configuration, while Odoo kit handling depends on version, edition, and installed modules. We confirm both setups before defining scope.',
        },
        {
          title: 'Supported Setup',
          description:
            'Ownership of the configuration and any custom code is defined in your contract. Shopify and Odoo subscriptions or licenses remain yours with each vendor, and we support the setup after rollout.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'The process has five steps, with representative single-product, bundle, inventory, order, and fulfillment scenarios tested before rollout.',
      steps: [
        { number: '01', title: 'Discovery', description: 'We review your Shopify plan, bundle app or representation, Odoo version and edition, kit setup where used, and the catalog, inventory, order, customer, and fulfillment flows in scope. Deliverable: scope.' },
        { number: '02', title: 'Design', description: 'We define bundle and component mappings, field ownership, availability logic, update direction, order handling, and fulfillment rules. Deliverable: integration plan.' },
        { number: '03', title: 'Build & Configure', description: 'We configure the Shopify app or connector against a development or test store and a staging or test Odoo environment. Deliverable: working integration.' },
        { number: '04', title: 'Test & Deploy', description: 'We test representative single-product, bundle, component-availability, order, fulfillment, and tracking scenarios before rollout. Deliverable: deployed, documented setup.' },
        { number: '05', title: 'Support', description: 'We review the integration after relevant Shopify API-version changes, bundle-app changes, connector updates, or Odoo changes and make configuration adjustments as needed. Deliverable: support and notes.' },
      ],
    },
    techStack: {
      title: 'How It Connects',
      tabs: [
        { label: 'Shopify Side', items: ['GraphQL Admin API and webhooks where applicable', 'Bundle representation dependent on the selected Shopify app or product setup'] },
        { label: 'Odoo Side', items: ['Inventory', 'Kit bills of materials where configured and supported', 'Sales', 'Contacts', 'API access'] },
        { label: 'Connector', items: ['Catalog and bundle mapping', 'Component-based availability logic', 'Order mapping', 'Customer matching', 'Fulfillment or tracking updates where required'] },
        { label: 'Plans / Editions', items: ['Shopify standard plans or Shopify Plus', 'Odoo Community or Enterprise, with feature availability dependent on plan, bundle app, version, edition, and installed modules'] },
        { label: 'Support', items: ['Configuration documentation', 'Post-rollout maintenance'] },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        { question: 'What does connecting Shopify to Odoo do?', answer: 'Connecting Shopify and Odoo can use Odoo as the source for catalog and component-based availability data, map Shopify orders into Odoo according to the configured bundle workflow, and return fulfillment or tracking updates where supported. Other Odoo connectors and custom modules fall under Odoo development and integration.' },
        { question: 'What gets synced?', answer: 'The integration can include products and bundles, component-based availability updates, Shopify order flow into Odoo, customer matching, and fulfillment or tracking updates back to Shopify where required.' },
        { question: 'How does it connect?', answer: "The integration can use a Shopify app with the GraphQL Admin API and webhooks, together with Odoo API access. Where an existing connector module covers part of the required workflow, we can configure or extend it." },
        { question: 'Can it handle bundles and gift sets?', answer: 'Yes, where the selected Odoo setup supports kit bills of materials and the Shopify bundle setup can be mapped to that structure. Bundle availability can be calculated from component inventory, and order handling can follow the configured kit workflow. Shopify bundle representation depends on the selected app, plan, and configuration, which we confirm during discovery.' },
        { question: 'Shopify or Shopify Plus: does it matter?', answer: 'Shopify plans differ in API capacity and available features, while bundle behavior can also depend on the selected app. Shopify Plus includes capabilities such as B2B selling. We confirm the plan, bundle setup, required data flows, and Odoo version and edition before defining scope.' },
        { question: 'Do we own the setup and any custom code?', answer: 'Ownership of the configuration and any custom connector code is defined in your contract, while Shopify and Odoo subscriptions or licenses, including Enterprise where applicable, remain yours with each vendor.' },
        { question: 'Do you work with Raleigh brands?', answer: 'Yes. We work with brands and retailers across the Research Triangle that use Shopify and Odoo. On-site sessions can be arranged. We start by reviewing the Shopify plan, bundle app or product setup, Odoo version and edition, kit configuration where used, and the data flows in scope, then test representative scenarios against a development or test store before rollout.' },
      ],
    },
    finalCta: {
      title: 'Connect Shopify and Odoo in Raleigh',
      description:
        'Tell us your Shopify plan and Odoo edition, and how your sets are put together. We will scope the integration from there.',
      ctaLabel: 'Talk to Us About Your Shopify + Odoo Setup',
    },
  }),
  nashville: buildPage({
    hero: {
      breadcrumbLabel: 'Odoo × Shopify Integration · Nashville',
      badge: 'Odoo × Shopify Integration · Nashville',
      heading: 'Odoo Shopify Integration in Nashville',
      description:
        'A brand may sell to consumers and wholesale buyers through Shopify while products, price lists, payment terms, invoicing, and fulfillment are managed in Odoo. Syntecho configures Odoo Shopify integration in Nashville so catalog, pricing, customer, inventory, order, payment-term, fulfillment, and tracking data can move between the systems according to the source-of-truth, account, direction, and timing rules defined for your setup.',
      bullets: [
        'Retail and wholesale catalog data published from Odoo to Shopify where Odoo is the catalog source',
        'Trade pricing and payment-term data mapped from Odoo to Shopify where the selected B2B setup supports those fields',
        'Wholesale orders mapped to Odoo for invoicing according to the configured customer and payment-term rules',
      ],
      ctaLabel: 'Talk to Us About Your Shopify + Odoo Setup',
      ctaMicrocopy: 'Catalog · Stock · Orders',
      trustStats: [
        { value: 'Catalog Sync', label: 'Odoo → Shopify', valueClassName: 'text-base md:text-lg' },
        { value: 'Inventory Mapping', label: 'Retail & Trade Rules', valueClassName: 'text-base md:text-lg' },
        { value: 'Orders to Odoo', label: 'Configured Flow', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'Shopify Odoo integration in Nashville for brands with consumer and trade customers, configured around account-level pricing, customer mapping, order flow, and invoicing rules, with support after rollout.',
    },
    trustLine:
      'We connect Shopify and Odoo so catalog, pricing, customer, inventory, order, payment-term, fulfillment, and tracking data can follow the source-of-truth, account, direction, and timing rules defined for your retail and wholesale workflow.',
    painPoints: {
      title: 'When Shopify and Odoo Do not Talk',
      description:
        'Consider a Nashville hot-sauce maker that sells bottles to consumers on Shopify and cases to grocers and restaurants. Retail orders may flow through Shopify while trade buyers use a separate manual process when their negotiated pricing or payment terms are not represented in the storefront. Without an integration, trade orders may be entered manually in Odoo, while products and naming can be maintained separately for retail and wholesale.',
      items: [
        {
          title: 'Inventory drifts.',
          description:
            'Retail and wholesale channels can show different sellable quantities when they do not follow the same inventory source and update rules.',
        },
        {
          title: 'Orders are re-entered.',
          description:
            'Trade orders may arrive through email or another manual channel and then be entered into Odoo.',
        },
        {
          title: 'Catalog data is maintained twice.',
          description:
            'Product names, variants, and pricing can diverge when retail and wholesale data are maintained separately.',
        },
        {
          title: 'Fulfillment data is out of sync.',
          description:
            'Wholesale shipment status and tracking may require separate manual updates when they do not flow back to Shopify.',
        },
      ],
      footer:
        'Odoo integration with Shopify in Nashville can use Odoo as the source for catalog, customer, price-list, and payment-term data, map retail and supported wholesale orders into Odoo, and return fulfillment or tracking updates according to the configured Shopify B2B or wholesale setup.',
    },
    businessServices: odooShopifyCityServices('nashville', 'Nashville'),
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'Trade Pricing Kept in Odoo',
          description:
            'Where Odoo is the source for trade pricing and payment terms, we map those rules to the selected Shopify B2B or wholesale setup where the required fields and features are available.',
        },
        {
          title: 'Admin API and Webhooks',
          description:
            "The integration can use Shopify's GraphQL Admin API and webhooks together with Odoo API access. Where an existing Odoo connector module covers part of the required workflow, we can configure or extend it.",
        },
        {
          title: 'Depends on Your Plan',
          description:
            'Shopify B2B or wholesale capabilities depend on the plan, enabled features, and storefront setup, while Odoo price-list and invoicing behavior depends on version and edition. We confirm both setups before defining scope.',
        },
        {
          title: 'Supported Setup',
          description:
            'Ownership of the configuration and any custom code is defined in your contract. Shopify and Odoo subscriptions or licenses remain yours with each vendor, and we support the setup after rollout.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'The process has five steps, with representative retail and wholesale catalog, pricing, customer, order, invoicing, and fulfillment flows tested before rollout.',
      steps: [
        { number: '01', title: 'Discovery', description: 'We review your Shopify plan and wholesale setup, Odoo version and edition, customer and price-list structure, payment terms, and the retail and trade flows in scope. Deliverable: scope.' },
        { number: '02', title: 'Design', description: 'We define catalog ownership, customer and company matching, price-list mapping, payment-term handling, order direction, inventory rules, and fulfillment updates. Deliverable: integration plan.' },
        { number: '03', title: 'Build & Configure', description: 'We configure the Shopify app or connector against a development or test store and a staging or test Odoo environment. Deliverable: working integration.' },
        { number: '04', title: 'Test & Deploy', description: 'We test representative retail and wholesale catalog, pricing, customer, order, invoice, fulfillment, and tracking scenarios before rollout. Deliverable: deployed, documented setup.' },
        { number: '05', title: 'Support', description: 'We review the integration after relevant Shopify API-version changes, B2B or wholesale configuration changes, connector updates, or Odoo changes and make configuration adjustments as needed. Deliverable: support and notes.' },
      ],
    },
    techStack: {
      title: 'How It Connects',
      tabs: [
        { label: 'Shopify Side', items: ['GraphQL Admin API and webhooks where applicable', 'B2B company, catalog, pricing, and payment-term capabilities dependent on the plan and enabled features'] },
        { label: 'Odoo Side', items: ['Sales with price lists and payment terms where configured', 'Inventory', 'Contacts', 'Invoicing or Accounting depending on version and edition', 'API access'] },
        { label: 'Connector', items: ['Catalog and price-list mapping', 'Company and buyer matching', 'Payment-term handling', 'Inventory rules', 'Order mapping', 'Fulfillment updates where required'] },
        { label: 'Plans / Editions', items: ['Shopify standard plans or Shopify Plus', 'Odoo Community or Enterprise, with feature availability dependent on plan, enabled B2B or wholesale features, version, and edition'] },
        { label: 'Support', items: ['Configuration documentation', 'Post-rollout maintenance'] },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        { question: 'How does linking Shopify with Odoo help?', answer: 'Connecting Shopify and Odoo can use Odoo as the source for catalog, pricing, customer, and sellable-inventory data, map retail and supported wholesale orders into Odoo, and return fulfillment or tracking updates according to the configured account, source-of-truth, direction, and timing rules. Other Odoo connectors and custom modules fall under Odoo development and integration.' },
        { question: 'Which data moves between them?', answer: 'The integration can include products, retail and wholesale pricing data, sellable-inventory updates, retail and supported trade orders, wholesale company and buyer matching, payment terms, and fulfillment or tracking updates back to Shopify where required.' },
        { question: 'What does it run on?', answer: "The integration can use a Shopify app with the GraphQL Admin API and webhooks, together with Odoo API access. Where an existing connector module covers part of the required workflow, we can configure or extend it." },
        { question: 'Can the integration support wholesale pricing?', answer: 'Yes, where the selected Shopify setup provides the required B2B or wholesale pricing features. Odoo price lists and payment terms can be mapped to the corresponding Shopify company, catalog, or wholesale structure where those fields are available. If the native B2B features required by the workflow are not available, a separate wholesale configuration may be needed.' },
        { question: 'Shopify or Shopify Plus: does it matter?', answer: 'Shopify plans differ in API capacity and available B2B features. We confirm the plan, enabled company or catalog capabilities, wholesale workflow, required data flows, and Odoo version and edition before defining scope.' },
        { question: 'Is the setup ours?', answer: 'Ownership of the configuration and any custom connector code is defined in your contract, while Shopify and Odoo subscriptions or licenses, including Enterprise where applicable, remain yours with each vendor.' },
        { question: 'Do you work with Nashville brands?', answer: 'Yes. We work with brands and distributors across Middle Tennessee that use Shopify and Odoo. On-site sessions can be arranged. We start by reviewing the Shopify plan and B2B or wholesale setup, Odoo version and edition, customer and price-list structure, payment terms, and the data flows in scope, then test representative scenarios against a development or test store before rollout.' },
      ],
    },
    finalCta: {
      title: 'Connect Shopify and Odoo in Nashville',
      description:
        'Tell us your Shopify plan and how your wholesale customers order today. We will scope the integration around your Odoo setup.',
      ctaLabel: 'Talk to Us About Your Shopify + Odoo Setup',
    },
  }),
  'west-palm-beach': buildPage({
    hero: {
      breadcrumbLabel: 'Odoo × Shopify Integration · West Palm Beach',
      badge: 'Odoo × Shopify Integration · West Palm Beach',
      heading: 'Odoo Shopify Integration in West Palm Beach',
      description:
        'International Shopify sales can introduce multiple markets, currencies, country-specific pricing, and fulfillment details while Odoo manages operations and accounting workflows. Syntecho configures Odoo Shopify integration in West Palm Beach so catalog, market pricing, inventory, customer, order, currency, fulfillment, and tracking data can move between the systems according to the source-of-truth, market, direction, and timing rules defined for your setup.',
      bullets: [
        'Products and market-specific pricing data published from Odoo to Shopify where Odoo is the approved source',
        'Shopify orders mapped to Odoo with available market and currency data according to the configured order and accounting workflow',
        'Fulfillment status and tracking returned to Shopify where supported and required',
      ],
      ctaLabel: 'Talk to Us About Your Shopify + Odoo Setup',
      ctaMicrocopy: 'Catalog · Stock · Orders',
      trustStats: [
        { value: 'Catalog Sync', label: 'Odoo → Shopify', valueClassName: 'text-base md:text-lg' },
        { value: 'Inventory Mapping', label: 'Market & Timing Rules', valueClassName: 'text-base md:text-lg' },
        { value: 'Orders to Odoo', label: 'Configured Flow', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'Shopify Odoo integration in West Palm Beach for stores selling across multiple markets, configured around market pricing, currency handling, order flow, and fulfillment rules, with support after rollout.',
    },
    trustLine:
      'We connect Shopify and Odoo so catalog, market pricing, inventory, customer, order, currency, fulfillment, and tracking data can follow the source-of-truth, market, direction, and timing rules defined for your international sales workflow.',
    painPoints: {
      title: 'When Shopify and Odoo Do not Talk',
      description:
        'Picture a West Palm Beach maker of performance fishing apparel that sells across the US and Latin America through Shopify Markets. Without an integration, foreign-currency orders may be re-entered in Odoo manually, while country-specific pricing can be maintained separately in Shopify. International fulfillment and tracking may also require separate manual steps when the systems are not connected.',
      items: [
        {
          title: 'Inventory drifts.',
          description:
            'Shopify markets can show sellable quantities that no longer match the inventory state in Odoo.',
        },
        {
          title: 'Orders are re-entered.',
          description:
            'International Shopify orders may need to be entered manually in Odoo, including their market and currency context.',
        },
        {
          title: 'Catalog and pricing data are maintained twice.',
          description:
            'Base product data and market-specific pricing can diverge when they are managed separately.',
        },
        {
          title: 'Fulfillment data is out of sync.',
          description:
            'International fulfillment status and tracking may require separate manual updates.',
        },
      ],
      footer:
        'Odoo integration with Shopify in West Palm Beach can use Odoo as the source for catalog data, map market-specific pricing where configured, carry available Shopify market and currency data into Odoo, and return fulfillment or tracking updates where supported.',
    },
    businessServices: odooShopifyCityServices('west-palm-beach', 'West Palm Beach'),
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'Market by Market',
          description:
            'We review the markets in scope and define which system is the source for base and market-specific pricing, together with the mapping rules used by the integration.',
        },
        {
          title: 'Currency Kept as Paid',
          description:
            "The integration can carry available Shopify order-currency data into Odoo and use the Odoo multi-currency configuration available for the selected version and edition. Shopify connectivity can use the GraphQL Admin API and webhooks, while an existing Odoo connector module can be configured or extended where appropriate.",
        },
        {
          title: 'Checked Against Your Plan',
          description:
            'Shopify market capabilities and API limits depend on the plan and configuration, while Odoo multi-currency and accounting capabilities depend on version and edition. We confirm both setups before defining scope.',
        },
        {
          title: 'Supported Setup',
          description:
            'Ownership of the configuration and any custom code is defined in your contract. Shopify and Odoo subscriptions or licenses remain yours with each vendor, and we support the setup after rollout.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'The process has five steps, with representative market, currency, order, inventory, fulfillment, and tracking scenarios tested before rollout.',
      steps: [
        { number: '01', title: 'Discovery', description: 'We review your Shopify plan, markets and currencies, Odoo version and edition, pricing ownership, and the catalog, inventory, order, customer, and fulfillment flows in scope. Deliverable: scope.' },
        { number: '02', title: 'Design', description: 'We define market and price ownership, order-currency mapping, inventory rules, customer matching, order direction, and fulfillment updates. Deliverable: integration plan.' },
        { number: '03', title: 'Build & Configure', description: 'We configure the Shopify app or connector against a development or test store with the required market setup and a staging or test Odoo environment. Deliverable: working integration.' },
        { number: '04', title: 'Test & Deploy', description: 'We test representative market, pricing, currency, order, inventory, fulfillment, and tracking scenarios before rollout. Deliverable: deployed, documented setup.' },
        { number: '05', title: 'Support', description: 'We review the integration after relevant Shopify market or API changes, new-market configuration, connector updates, or Odoo changes and make configuration adjustments as needed. Deliverable: support and notes.' },
      ],
    },
    techStack: {
      title: 'How It Connects',
      tabs: [
        { label: 'Shopify Side', items: ['GraphQL Admin API and webhooks where applicable', 'Market, order-currency, and market-pricing data available according to the Shopify setup'] },
        { label: 'Odoo Side', items: ['Sales', 'Inventory', 'Contacts', 'Invoicing or Accounting and multi-currency capabilities depending on version and edition', 'API access'] },
        { label: 'Connector', items: ['Market and pricing mapping', 'Order-currency handling', 'Inventory rules', 'Customer matching', 'Order mapping', 'Fulfillment updates where required'] },
        { label: 'Plans / Editions', items: ['Shopify standard plans or Shopify Plus', 'Odoo Community or Enterprise, with feature availability dependent on plan, market configuration, version, and edition'] },
        { label: 'Support', items: ['Configuration documentation', 'Post-rollout maintenance'] },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        { question: 'What happens when Shopify and Odoo are linked?', answer: 'Connecting Shopify and Odoo can use Odoo as the source for catalog and sellable-inventory data, map Shopify market and currency information into Odoo orders, and return fulfillment or tracking updates according to configured source-of-truth, market, direction, and timing rules. Other Odoo connectors and custom modules fall under Odoo development and integration.' },
        { question: 'What is synced?', answer: 'The integration can include products and variants, market-specific pricing data, sellable-inventory updates, Shopify orders with available market and currency data, international customer records, and fulfillment or tracking updates back to Shopify.' },
        { question: 'How does the connection work?', answer: "The integration can use a Shopify app with the GraphQL Admin API and webhooks, together with Odoo API access. Where an existing connector module covers part of the required workflow, we can configure or extend it." },
        { question: 'Can it handle orders in other currencies?', answer: 'Yes, where the Shopify order data and selected Odoo version and edition support the required currency fields and workflow. The integration can pass available market and order-currency data into Odoo, while exchange-rate policy, accounting treatment, taxes, duties, and customs remain outside the integration scope.' },
        { question: 'Shopify or Shopify Plus: does it matter?', answer: 'Shopify plans differ in API capacity and market capabilities. We confirm the plan, market configuration, required data flows, and Odoo version and edition before defining scope.' },
        { question: 'Who owns the result?', answer: 'Ownership of the configuration and any custom connector code is defined in your contract, while Shopify and Odoo subscriptions or licenses, including Enterprise where applicable, remain yours with each vendor.' },
        { question: 'Do you work with West Palm Beach sellers?', answer: 'Yes. We work with brands and online sellers across South Florida that use Shopify and Odoo. On-site sessions can be arranged. We start by reviewing the Shopify plan and market setup, Odoo version and edition, pricing ownership, currencies, and the data flows in scope, then test representative scenarios against a development or test store before rollout.' },
      ],
    },
    finalCta: {
      title: 'Connect Shopify and Odoo in West Palm Beach',
      description:
        'Tell us your Shopify plan and which countries you sell to. We will scope the integration around your Odoo setup.',
      ctaLabel: 'Talk to Us About Your Shopify + Odoo Setup',
    },
  }),
}

function odooSlackCityServices(
  citySlug: string,
  cityName: string,
): OdooIntegrationPageConfig['businessServices'] {
  return {
    title: `Odoo Collaboration & Workflow Integrations in ${cityName}`,
    description:
      `Beyond Odoo Slack integration - the productivity, CRM, customer support, and Odoo development services that help ${cityName} businesses connect team communication with everyday operations.`,
    items: [
      {
        title: 'Odoo Integration',
        description:
          'Connect Odoo with collaboration, productivity, CRM, support, accounting, ecommerce, and enterprise platforms.',
        href: `/odoo-integration/${citySlug}`,
        icon: Database,
      },
      {
        title: 'Odoo Development',
        description:
          'Customize Odoo modules, workflows, dashboards, alerts, and automations around team collaboration requirements.',
        href: `/odoo-development/${citySlug}`,
        icon: Building2,
      },
      {
        title: 'Odoo Google Integration',
        description:
          'Connect Odoo with Google email, calendars, documents, productivity tools, and collaborative workflows.',
        href: `/odoo-integration/google/${citySlug}`,
        icon: Cloud,
      },
      {
        title: 'Odoo Microsoft 365 Integration',
        description:
          'Integrate Odoo with Microsoft email, calendars, documents, productivity applications, and business processes.',
        href: `/odoo-integration/microsoft-365/${citySlug}`,
        icon: ShieldCheck,
      },
      {
        title: 'Odoo HubSpot Integration',
        description:
          'Synchronize contacts, leads, deals, and customer activity between HubSpot and Odoo workflows.',
        href: `/odoo-integration/hubspot/${citySlug}`,
        icon: Users,
      },
      {
        title: 'Odoo Freshdesk Integration',
        description:
          'Connect customer requests, support tickets, contacts, and service workflows between Freshdesk and Odoo.',
        href: `/odoo-integration/freshdesk/${citySlug}`,
        icon: Briefcase,
      },
    ],
  }
}

export const odooIntegrationSlackCityPages = {
  orlando: buildPage({
    hero: {
      breadcrumbLabel: 'Odoo × Slack Integration · Orlando',
      badge: 'Odoo × Slack Integration · Orlando',
      heading: 'Odoo Slack Integration in Orlando',
      description:
        'Field managers may work in Slack while purchase approvals, service requests, orders, and other operational events are recorded in Odoo. Syntecho configures Odoo Slack integration in Orlando so selected events can be routed to the appropriate Slack channels and configured actions can be sent back to Odoo where the workflow supports them.',
      bullets: [
        'Selected Odoo orders, service requests, and other events posted to configured Slack channels',
        'Configured purchase-approval actions triggered from Slack where the Odoo workflow and callback setup support them',
        'Channel routing and alert rules configured around the events and teams in scope',
      ],
      ctaLabel: 'Talk to Us About Your Slack + Odoo Setup',
      ctaMicrocopy: 'Alerts · Approvals · Channels',
      trustStats: [
        { value: 'Event Alerts', label: 'Odoo → Slack Channels', valueClassName: 'text-base md:text-lg' },
        { value: 'Slack Actions', label: 'Configured Approval Callbacks', valueClassName: 'text-base md:text-lg' },
        { value: 'Routed by Channel', label: 'Right Alert, Right Place', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'Slack Odoo integration in Orlando for field and office teams, configured around selected events, channel routing, reminders, and approval actions, with support after rollout.',
    },
    trustLine:
      'We connect Odoo and Slack so selected events, reminders, and approval actions can follow the channel, permission, callback, and workflow rules defined for your team.',
    painPoints: {
      title: 'When Odoo Events Never Reach the Team',
      description:
        'Picture an Orlando commercial HVAC contractor whose managers spend much of the day at job sites while purchase approvals and service requests are managed in Odoo. Without an integration, managers may need to open Odoo separately to review approvals, while dispatchers may rely on repeated checks or email notifications to notice new requests.',
      items: [
        {
          title: 'Events are missed.',
          description:
            'A new service request or order may remain unnoticed until someone checks Odoo.',
        },
        {
          title: 'Repeated checking.',
          description:
            'Office staff may keep Odoo open or refresh it frequently to catch changes.',
        },
        {
          title: 'Approvals are delayed.',
          description:
            'Purchase orders may wait when the responsible manager is away from Odoo.',
        },
        {
          title: 'Email alerts are easy to miss.',
          description:
            'Odoo notifications can be mixed with other email and require separate monitoring.',
        },
      ],
      footer:
        'The integration can route selected Odoo events to configured Slack channels and allow supported approval or update actions to call back into Odoo without requiring the user to open the Odoo interface for that specific action.',
    },
    businessServices: odooSlackCityServices('orlando', 'Orlando'),
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'Less Noise, Not More',
          description:
            'We define which Odoo events should create Slack messages, which channels receive them, and which events do not need a Slack notification.',
        },
        {
          title: 'On Slack and Odoo APIs',
          description:
            'The integration can use a Slack app with Block Kit messages and interactive controls, while Odoo automation or event logic determines when a message is sent. Interactive actions require a callback path that can reach the Odoo workflow directly or through an intermediary service.',
        },
        {
          title: 'Discuss or Slack?',
          description:
            'Odoo includes Discuss, and third-party Slack modules may also be available. If your team already works in Slack, we review whether an existing module covers part of the required workflow before extending or building a connector.',
        },
        {
          title: 'Supported Setup',
          description:
            'Ownership of the configuration and any custom code is defined in your contract. Slack and Odoo subscriptions or licenses remain yours with each vendor, and we support the setup after rollout.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'The process has five steps, with representative notifications and interactive actions tested in a separate Slack workspace or test setup before rollout.',
      steps: [
        {
          number: '01',
          title: 'Discovery',
          description:
            'We review the Odoo events, reminders, approval actions, channel requirements, responsible users, and the Odoo version and edition in scope. Deliverable: scope.',
        },
        {
          number: '02',
          title: 'Design',
          description:
            'We define event triggers, channel routing, message content, interactive actions, callback behavior, and the Odoo workflow behind each action. Deliverable: integration plan.',
        },
        {
          number: '03',
          title: 'Build & Configure',
          description:
            'We configure the Slack app and Odoo event logic against a test Slack workspace or app setup and a staging or test Odoo environment. Deliverable: working integration.',
        },
        {
          number: '04',
          title: 'Test & Deploy',
          description:
            'We test representative notifications, channel routing, approval callbacks, and other configured actions end to end before rollout. Deliverable: deployed, documented setup.',
        },
        {
          number: '05',
          title: 'Support',
          description:
            'We review message volume, routing, callback behavior, and the integration after relevant Slack or Odoo changes, then make configuration adjustments as needed. Deliverable: support and notes.',
        },
      ],
    },
    techStack: {
      title: 'How It Connects',
      tabs: [
        {
          label: 'Slack Side',
          items: [
            'Slack app with bot access',
            'Block Kit messages',
            'Interactive controls',
            'Incoming webhooks where appropriate',
          ],
        },
        {
          label: 'Odoo Side',
          items: [
            'Automation or event rules depending on version and edition',
            'Purchase',
            'Sales',
            'Project where used',
            'Discuss',
            'API access',
          ],
        },
        {
          label: 'Connector',
          items: [
            'Event triggers',
            'Channel mapping',
            'Message formatting',
            'Interactive callbacks',
            'Workflow-specific update rules',
          ],
        },
        {
          label: 'Editions',
          items: [
            'Slack Free or paid plans',
            'Odoo Community or Enterprise, with available app, automation, and approval capabilities dependent on plan, version, edition, and configuration',
          ],
        },
        {
          label: 'Support',
          items: ['Configuration documentation', 'Post-rollout maintenance'],
        },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        {
          question: 'What does connecting Odoo and Slack do?',
          answer:
            'The integration can post selected Odoo events to configured Slack channels and allow supported interactive actions to call back into the relevant Odoo workflow. Other Odoo connectors and custom modules fall under Odoo development and integration.',
        },
        {
          question: 'Which events can go to Slack?',
          answer:
            'Events can include orders, leads, service requests, tasks, purchase-approval requests, and overdue reminders where the relevant Odoo modules and event logic are available. The selected events are mapped to configured Slack channels or recipients.',
        },
        {
          question: 'How does it connect?',
          answer:
            'The integration can use a Slack app for messages and interactive controls together with Odoo automation or event logic and API access. Interactive actions require a callback path that can reach the Odoo workflow directly or through an intermediary service.',
        },
        {
          question: 'Can configured approval actions be triggered from Slack?',
          answer:
            'Yes, where the Odoo approval workflow, permissions, Slack interaction, and callback path are configured to support the action. A Slack message can present selected details and interactive controls, while the resulting action is validated and applied through the configured Odoo workflow. More complex approval logic is reviewed during discovery.',
        },
        {
          question: 'Does Odoo already have Discuss?',
          answer:
            'Yes. Odoo includes Discuss. A Slack integration is relevant when the team already works in Slack and needs selected Odoo events or actions surfaced there instead of relying on another communication interface.',
        },
        {
          question: 'Do we own the setup and any custom code?',
          answer:
            'Ownership of the configuration and any custom connector code is defined in your contract, while Slack and Odoo subscriptions or licenses, including Enterprise where applicable, remain yours with each vendor.',
        },
        {
          question: 'How do Orlando teams get started?',
          answer:
            'We start with a discovery call about the Odoo events, reminders, approval actions, Slack channels, and Odoo version and edition in scope. We then test representative notifications and interactive actions in a separate Slack workspace or test setup before rollout. We work with companies across Central Florida, and on-site sessions can be arranged.',
        },
      ],
    },
    finalCta: {
      title: 'Connect Slack and Odoo in Orlando',
      description:
        'Tell us which Odoo events your team needs to see and which actions should be available in Slack. We will scope the integration around your workflow.',
      ctaLabel: 'Talk to Us About Your Slack + Odoo Setup',
    },
  }),
  tampa: buildPage({
    hero: {
      breadcrumbLabel: 'Odoo × Slack Integration · Tampa',
      badge: 'Odoo × Slack Integration · Tampa',
      heading: 'Odoo Slack Integration in Tampa',
      description:
        'Sales, warehouse, and purchasing teams may work in Slack while confirmed orders, inventory events, quotes, leads, and approvals are recorded in Odoo. Syntecho configures Odoo Slack integration in Tampa so selected events can be routed to the appropriate channels or users according to the timing, recipient, permission, and workflow rules defined for your operation.',
      bullets: [
        'Selected confirmed orders posted to the warehouse channel with the relevant shipping-cutoff or ship-by context',
        'Low-stock events from configured Odoo inventory or reordering rules routed to purchasing',
        'Selected quote and lead updates routed to the mapped Slack user or channel responsible for the account',
      ],
      ctaLabel: 'Talk to Us About Your Slack + Odoo Setup',
      ctaMicrocopy: 'Alerts · Approvals · Channels',
      trustStats: [
        { value: 'Event Alerts', label: 'Odoo → Slack Channels', valueClassName: 'text-base md:text-lg' },
        { value: 'Slack Actions', label: 'Configured Approval Callbacks', valueClassName: 'text-base md:text-lg' },
        { value: 'Routed by Channel', label: 'Right Alert, Right Place', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'Slack Odoo integration in Tampa for sales, warehouse, and purchasing teams, configured around selected events, recipients, timing rules, direct messages, reminders, and approval actions, with support after rollout.',
    },
    trustLine:
      'We connect Odoo and Slack so selected order, inventory, quote, lead, reminder, and approval events can follow the channel, recipient, timing, permission, and callback rules defined for your team.',
    painPoints: {
      title: 'When Odoo Events Never Reach the Team',
      description:
        'Think of a Tampa distributor of restaurant supplies. Sales reps confirm orders in Odoo throughout the day, while the warehouse works from pick lists and a shared Slack channel. Without an integration, the warehouse may not see a newly confirmed order until a later check, purchasing may learn about low inventory through a manual report, and account reps may need to check Odoo separately for quote or lead changes.',
      items: [
        {
          title: 'Events are missed.',
          description:
            'A confirmed order may remain unnoticed until the warehouse checks Odoo or prints another batch.',
        },
        {
          title: 'Repeated checking.',
          description:
            'A supervisor may refresh Odoo frequently around shipping cutoffs to catch new orders or status changes.',
        },
        {
          title: 'Approvals are delayed.',
          description:
            'Orders that require a configured approval or credit-related review may wait when the responsible manager is away from Odoo.',
        },
        {
          title: 'Email alerts are easy to miss.',
          description:
            'Reorder, quote, or other Odoo notifications may be mixed with other email and require separate monitoring.',
        },
      ],
      footer:
        'The integration can route selected Odoo events to the configured channel or user responsible for them, with timing rules based on operational cutoffs where required.',
    },
    businessServices: odooSlackCityServices('tampa', 'Tampa'),
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'Built Around Your Cutoffs',
          description:
            'We review operational cutoffs and define alert timing, routing, and escalation rules around the events that require attention.',
        },
        {
          title: 'Slack App and Odoo Rules',
          description:
            'The integration can use Odoo automation or event logic to determine when a Slack message is sent, with a Slack app presenting Block Kit messages and interactive controls. Interactive actions require a callback path that can reach the configured Odoo workflow directly or through an intermediary service.',
        },
        {
          title: 'Ready Module First',
          description:
            'Odoo includes Discuss, and third-party Slack modules may also be available. We review whether an existing module covers part of the required workflow for the Odoo version and edition in use before extending or building a connector.',
        },
        {
          title: 'Supported Setup',
          description:
            'Ownership of the configuration and any custom code is defined in your contract. Slack and Odoo subscriptions or licenses remain yours with each vendor, and we support the setup after rollout.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'The process has five steps, with representative notifications, direct messages, routing rules, and interactive actions tested in a separate Slack workspace or test setup before rollout.',
      steps: [
        {
          number: '01',
          title: 'Discovery',
          description:
            'We review the Odoo events, recipients, shipping cutoffs, reminders, approval actions, Slack user or channel requirements, and the Odoo version and edition in scope. Deliverable: scope.',
        },
        {
          number: '02',
          title: 'Design',
          description:
            'We define event triggers, recipient and channel mapping, timing rules, direct-message behavior, message content, interactive actions, callbacks, and the Odoo workflow behind each action. Deliverable: integration plan.',
        },
        {
          number: '03',
          title: 'Build & Configure',
          description:
            'We configure the Slack app and Odoo event logic against a test Slack workspace or app setup and a staging or test Odoo environment. Deliverable: working integration.',
        },
        {
          number: '04',
          title: 'Test & Deploy',
          description:
            'We test representative order, inventory, quote, lead, routing, direct-message, reminder, and interactive-action scenarios before rollout. Deliverable: deployed, documented setup.',
        },
        {
          number: '05',
          title: 'Support',
          description:
            'We review message volume, routing, user mapping, callback behavior, and the integration after relevant Slack or Odoo changes, then make configuration adjustments as needed. Deliverable: support and notes.',
        },
      ],
    },
    techStack: {
      title: 'How It Connects',
      tabs: [
        {
          label: 'Slack Side',
          items: [
            'Slack app with bot access',
            'Block Kit messages and interactive controls',
            'Direct messages where the app and workspace permissions allow them',
          ],
        },
        {
          label: 'Odoo Side',
          items: [
            'Automation or event rules depending on version and edition',
            'Sales',
            'Inventory with configured reordering logic where used',
            'Purchase',
            'API access',
          ],
        },
        {
          label: 'Connector',
          items: [
            'Event triggers',
            'Timing conditions',
            'User and channel mapping',
            'Direct-message routing',
            'Interactive callbacks',
            'Workflow-specific update rules',
          ],
        },
        {
          label: 'Editions',
          items: [
            'Slack Free or paid plans',
            'Odoo Community or Enterprise, with available app, messaging, automation, and approval capabilities dependent on plan, version, edition, and configuration',
          ],
        },
        {
          label: 'Support',
          items: ['Configuration documentation', 'Post-rollout maintenance'],
        },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        {
          question: 'What does an Odoo and Slack connection do?',
          answer:
            'The integration can post selected Odoo events to configured Slack channels or mapped users and allow supported interactive actions to call back into the relevant Odoo workflow. Other Odoo connectors and custom modules fall under Odoo development and integration.',
        },
        {
          question: 'Which Odoo events can be sent?',
          answer:
            'Events can include confirmed orders, accepted quotes, leads, low-inventory conditions, late receipts, approval requests, and other configured events where the relevant Odoo modules and event logic are available. The selected events are mapped to the appropriate channel or recipient.',
        },
        {
          question: 'How is it set up?',
          answer:
            'The integration can use a Slack app for messages and interactive controls together with Odoo automation or event logic and API access. Interactive actions require a callback path that can reach the Odoo workflow directly or through an intermediary service.',
        },
        {
          question: 'Can alerts go to one person instead of a channel?',
          answer:
            'Yes, where the Odoo user and Slack account can be matched using an available identifier and the Slack app has permission to send the message. Account-specific events can then be routed to a mapped user, while warehouse or purchasing events can go to shared channels.',
        },
        {
          question: 'Does Odoo already have Discuss?',
          answer:
            'Yes. Odoo includes Discuss. A Slack integration is relevant when sales, warehouse, or purchasing teams already work in Slack and need selected Odoo events or actions surfaced there.',
        },
        {
          question: 'Is the setup ours?',
          answer:
            'Ownership of the configuration and any custom connector code is defined in your contract, while Slack and Odoo subscriptions or licenses, including Enterprise where applicable, remain yours with each vendor.',
        },
        {
          question: 'How do Tampa teams get started?',
          answer:
            'We start with a discovery call about the Odoo events, recipients, shipping cutoffs, reminders, approval actions, Slack user or channel requirements, and the Odoo version and edition in scope. We then test representative notifications, direct messages, routing rules, and interactive actions in a separate Slack workspace or test setup before rollout. We work with companies across Tampa Bay, and on-site sessions can be arranged.',
        },
      ],
    },
    finalCta: {
      title: 'Connect Slack and Odoo in Tampa',
      description:
        'Tell us which Odoo events each team needs, which users or channels should receive them, and when your shipping cutoffs fall. We will scope the integration around your workflow.',
      ctaLabel: 'Talk to Us About Your Slack + Odoo Setup',
    },
  }),
  raleigh: buildPage({
    hero: {
      breadcrumbLabel: 'Odoo × Slack Integration · Raleigh',
      badge: 'Odoo × Slack Integration · Raleigh',
      heading: 'Odoo Slack Integration in Raleigh',
      description:
        'Project teams may plan work, tasks, deadlines, and timesheets in Odoo while coordinating day to day in Slack. Syntecho configures Odoo Slack integration in Raleigh so selected project events can be routed to mapped Slack channels or digests according to the project, permission, timing, and workflow rules defined for your team.',
      bullets: [
        'Project-to-channel mapping, with channel creation available where Slack permissions and the configured workflow support it',
        'Selected task assignments, stage changes, and deadline updates posted to the mapped project channel',
        'Scheduled digests available for routine project events according to configured timing rules',
      ],
      ctaLabel: 'Talk to Us About Your Slack + Odoo Setup',
      ctaMicrocopy: 'Alerts · Approvals · Channels',
      trustStats: [
        { value: 'Event Alerts', label: 'Odoo → Slack Channels', valueClassName: 'text-base md:text-lg' },
        { value: 'Slack Actions', label: 'Configured Approval Callbacks', valueClassName: 'text-base md:text-lg' },
        { value: 'Routed by Channel', label: 'Right Alert, Right Place', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'Slack Odoo integration in Raleigh for firms managing multiple projects, configured around project-to-channel mapping, selected events, digests, reminders, and approval actions, with support after rollout.',
    },
    trustLine:
      'We connect Odoo and Slack so selected project events, digests, reminders, budget or timesheet conditions, and approval actions can follow the project, channel, permission, timing, and workflow rules defined for your team.',
    painPoints: {
      title: 'When Odoo Events Never Reach the Team',
      description:
        'Take a Raleigh engineering consultancy managing many client projects in Odoo Project while the team coordinates in Slack. Without an integration, project channels may be created and maintained separately, task assignments or deadline changes may not be reflected in Slack, and project managers may need to open Odoo reports to review timesheet or budget-related conditions. Broad email notifications can also create more noise than useful project context.',
      items: [
        {
          title: 'Project events are missed.',
          description:
            'A task assignment or change may remain unnoticed until the assignee checks Odoo.',
        },
        {
          title: 'Repeated checking.',
          description:
            'Project managers may open Odoo frequently to review task, stage, deadline, or timesheet changes.',
        },
        {
          title: 'Approvals are delayed.',
          description:
            'Extra hours, change requests, or other configured approvals may wait until the responsible manager reviews them.',
        },
        {
          title: 'Email alerts create noise.',
          description:
            'Routine project notifications can be mixed with other email and may be filtered or ignored.',
        },
      ],
      footer:
        'The integration can map Odoo projects to Slack channels, route selected project events to those channels, and collect routine changes into scheduled digests according to configured rules.',
    },
    businessServices: odooSlackCityServices('raleigh', 'Raleigh'),
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'Digest or Instant',
          description:
            'We define which project events should create individual Slack messages and which can be collected into a scheduled digest, with timing configured by event type.',
        },
        {
          title: 'Client Channels Kept Separate',
          description:
            'Where client-facing or shared Slack channels are used, routing rules can keep internal project data such as hours or budget-related information within designated internal channels.',
        },
        {
          title: "Built on the Platforms' APIs",
          description:
            'The integration can use a Slack app to post messages and create channels where its permissions allow, while Odoo automation, scheduled actions, or project event logic supply the configured events. Where Discuss or an existing Slack module covers part of the required workflow, we can use or extend that approach.',
        },
        {
          title: 'Supported Setup',
          description:
            'Ownership of the configuration and any custom code is defined in your contract. Slack and Odoo subscriptions or licenses remain yours with each vendor, and we support the setup after rollout.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'The process has five steps, with representative project channels, notifications, digests, and interactive actions tested before broader rollout.',
      steps: [
        {
          number: '01',
          title: 'Discovery',
          description:
            'We review the project events, channel structure, digest needs, timesheet or budget conditions, approval actions, Slack permissions, and the Odoo version and edition in scope. Deliverable: scope.',
        },
        {
          number: '02',
          title: 'Design',
          description:
            'We define project-to-channel mapping, individual-message versus digest rules, internal and client-facing routing, reminders, interactive actions, callbacks, and the Odoo workflow behind each action. Deliverable: integration plan.',
        },
        {
          number: '03',
          title: 'Build & Configure',
          description:
            'We configure the Slack app and Odoo project event logic against a test Slack workspace or app setup and a staging or test Odoo environment. Deliverable: working integration.',
        },
        {
          number: '04',
          title: 'Test & Deploy',
          description:
            'We test representative project-channel mapping, task and deadline events, digests, reminders, and configured interactive actions before broader rollout. Deliverable: deployed, documented setup.',
        },
        {
          number: '05',
          title: 'Support',
          description:
            'We review message volume, digest content, routing, channel mapping, callback behavior, and the integration after relevant Slack or Odoo changes, then make configuration adjustments as needed. Deliverable: support and notes.',
        },
      ],
    },
    techStack: {
      title: 'How It Connects',
      tabs: [
        {
          label: 'Slack Side',
          items: [
            'Slack app with channel and messaging capabilities where permitted',
            'Block Kit messages',
            'Interactive controls where the workflow requires them',
          ],
        },
        {
          label: 'Odoo Side',
          items: [
            'Project',
            'Timesheets where available and configured',
            'Automation or event rules',
            'Scheduled actions',
            'API access',
          ],
        },
        {
          label: 'Connector',
          items: [
            'Project-to-channel mapping',
            'Event filtering',
            'Digest scheduling',
            'Internal or client-facing routing rules',
            'Interactive callbacks',
            'Workflow-specific update logic',
          ],
        },
        {
          label: 'Editions',
          items: [
            'Slack Free or paid plans',
            'Odoo Community or Enterprise, with available channel, Slack Connect, timesheet, automation, and approval capabilities dependent on plan, version, edition, permissions, and configuration',
          ],
        },
        {
          label: 'Support',
          items: ['Configuration documentation', 'Post-rollout maintenance'],
        },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        {
          question: 'What does linking Odoo with Slack do for project teams?',
          answer:
            'The integration can route selected Odoo project events, such as task assignments, stage changes, or deadline updates, to mapped Slack channels and allow supported interactive actions to call back into the relevant Odoo workflow. Other Odoo connectors and custom modules fall under Odoo development and integration.',
        },
        {
          question: 'Which Odoo events can reach Slack?',
          answer:
            'Events can include task assignments, stage changes, deadline updates, approval requests, and timesheet- or budget-related conditions where the relevant Odoo data and rules are available. The selected events are assigned to individual messages, digests, or reminders according to the configured routing.',
        },
        {
          question: 'How does it connect?',
          answer:
            'The integration can use a Slack app for channel and messaging actions where permitted, while Odoo automation, scheduled actions, or project event logic supply the configured events. Interactive actions require a callback path that can reach the Odoo workflow directly or through an intermediary service.',
        },
        {
          question: 'Can updates come as a daily summary?',
          answer:
            'Yes. Selected events can create individual Slack messages, while routine project events can be collected into a scheduled digest. The event groups and digest timing are defined during configuration.',
        },
        {
          question: 'Does Odoo already have Discuss?',
          answer:
            'Yes. Odoo includes Discuss. A Slack integration is relevant when the team already works in Slack and needs selected Odoo project events, digests, or actions surfaced there. Client-facing or shared channels are handled according to the Slack plan, permissions, and routing rules in scope.',
        },
        {
          question: 'Do we own the setup and any custom code?',
          answer:
            'Ownership of the configuration and any custom connector code is defined in your contract, while Slack and Odoo subscriptions or licenses, including Enterprise where applicable, remain yours with each vendor.',
        },
        {
          question: 'How do Raleigh firms get started?',
          answer:
            'We start with a discovery call about the project events, channel structure, digest needs, timesheet or budget conditions, approval actions, Slack permissions, and the Odoo version and edition in scope. We then test representative project-channel mapping, notifications, digests, and interactive actions before broader rollout. We work with companies across the Research Triangle, and on-site sessions can be arranged.',
        },
      ],
    },
    finalCta: {
      title: 'Connect Slack and Odoo in Raleigh',
      description:
        'Tell us how many projects you run, how your Slack channels are organized, and which Odoo events or digests the team needs. We will scope the integration around your workflow.',
      ctaLabel: 'Talk to Us About Your Slack + Odoo Setup',
    },
  }),
  nashville: buildPage({
    hero: {
      breadcrumbLabel: 'Odoo × Slack Integration · Nashville',
      badge: 'Odoo × Slack Integration · Nashville',
      heading: 'Odoo Slack Integration in Nashville',
      description:
        'Support teams may manage tickets, priorities, SLA rules, and follow-up in Odoo while engineers coordinate in Slack. Syntecho configures Odoo Slack integration in Nashville so selected ticket and SLA events can be routed to the appropriate Slack channels or recipients, with supported thread or approval actions sent back to Odoo where the configured workflow allows them.',
      bullets: [
        'Selected high-priority or urgent ticket events posted to configured support channels',
        'SLA warnings and after-hours escalation events routed according to configured priority, timing, and recipient rules',
        'Selected Slack thread replies appended to the related Odoo ticket where message mapping and callback rules support it',
      ],
      ctaLabel: 'Talk to Us About Your Slack + Odoo Setup',
      ctaMicrocopy: 'Alerts · Approvals · Channels',
      trustStats: [
        { value: 'Event Alerts', label: 'Odoo → Slack Channels', valueClassName: 'text-base md:text-lg' },
        { value: 'Slack Actions', label: 'Configured Approval Callbacks', valueClassName: 'text-base md:text-lg' },
        { value: 'Routed by Channel', label: 'Right Alert, Right Place', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'Slack Odoo integration in Nashville for support desks working with response-time and escalation rules, configured around ticket priority, routing, reminders, thread handling, and approval actions, with support after rollout.',
    },
    trustLine:
      'We connect Odoo and Slack so selected ticket, SLA, escalation, reminder, thread, and approval events can follow the priority, channel, recipient, timing, permission, and workflow rules defined for your support process.',
    painPoints: {
      title: 'When Odoo Events Never Reach the Team',
      description:
        'Consider a Nashville managed IT services company that uses Odoo Helpdesk for support while engineers coordinate in Slack. Without an integration, high-priority tickets may remain visible only in Odoo, after-hours cases may rely on manual monitoring, and troubleshooting discussed in Slack may not be reflected on the related ticket. Out-of-scope work or on-site visits may also follow a separate approval process.',
      items: [
        {
          title: 'Ticket events are missed.',
          description:
            'A high-priority case may remain unnoticed until someone checks Odoo.',
        },
        {
          title: 'Repeated checking.',
          description:
            'Team leads may keep the Helpdesk queue open or refresh it frequently to catch priority changes.',
        },
        {
          title: 'Approvals are delayed.',
          description:
            'Out-of-scope work or other configured exceptions may wait until the responsible manager reviews them.',
        },
        {
          title: 'Email alerts are easy to miss.',
          description:
            'SLA or ticket notifications can be mixed with other email and require separate monitoring.',
        },
      ],
      footer:
        'The integration can route selected ticket and SLA events to configured Slack channels or recipients and append selected thread replies to the related Odoo ticket where the message and workflow rules support it.',
    },
    businessServices: odooSlackCityServices('nashville', 'Nashville'),
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'Escalation You Define',
          description:
            'We define which ticket priorities and SLA conditions create Slack messages, which channels or recipients receive them, and how after-hours routing works for the support process in scope.',
        },
        {
          title: 'History Stays on the Ticket',
          description:
            'Selected Slack thread replies can be appended to the related Odoo ticket where the Events API, message mapping, permissions, and callback flow are configured to support that history.',
        },
        {
          title: 'Discuss First, Then Slack',
          description:
            'Odoo includes Discuss, and third-party Slack modules may also be available. We review whether an existing module covers part of the required support workflow before extending or building a connector.',
        },
        {
          title: 'Supported Setup',
          description:
            'Ownership of the configuration and any custom code is defined in your contract. Slack and Odoo subscriptions or licenses remain yours with each vendor, and we support the setup after rollout.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'The process has five steps, with representative ticket, SLA, escalation, thread, and approval scenarios tested before rollout.',
      steps: [
        {
          number: '01',
          title: 'Discovery',
          description:
            'We review the Helpdesk teams, ticket priorities, SLA policies where used, after-hours routing, approval actions, Slack channel or recipient requirements, and the Odoo version and edition in scope. Deliverable: scope.',
        },
        {
          number: '02',
          title: 'Design',
          description:
            'We define event triggers, priority and SLA routing, after-hours recipient rules, message content, thread mapping, interactive actions, callbacks, and the Odoo workflow behind each action. Deliverable: integration plan.',
        },
        {
          number: '03',
          title: 'Build & Configure',
          description:
            'We configure the Slack app and Odoo support event logic against a test Slack workspace or app setup and a staging or test Odoo environment. Deliverable: working integration.',
        },
        {
          number: '04',
          title: 'Test & Deploy',
          description:
            'We test representative ticket-priority, SLA, escalation, thread-reply, routing, and configured approval scenarios before rollout. Deliverable: deployed, documented setup.',
        },
        {
          number: '05',
          title: 'Support',
          description:
            'We review thresholds, routing, thread mapping, callback behavior, and the integration after relevant Slack or Odoo changes, then make configuration adjustments as needed. Deliverable: support and notes.',
        },
      ],
    },
    techStack: {
      title: 'How It Connects',
      tabs: [
        {
          label: 'Slack Side',
          items: [
            'Slack app with Block Kit messages and Events API subscriptions for thread events where required',
            'Subject to workspace permissions and app configuration',
          ],
        },
        {
          label: 'Odoo Side',
          items: [
            'Helpdesk and SLA capabilities where available in the selected Odoo edition and version',
            'Automation or event rules',
            'Chatter',
            'API access',
          ],
        },
        {
          label: 'Connector',
          items: [
            'Ticket-priority filtering',
            'Channel and recipient routing',
            'SLA and escalation rules',
            'Thread-to-ticket mapping',
            'Interactive callbacks',
            'Workflow-specific update logic',
          ],
        },
        {
          label: 'Editions',
          items: [
            'Slack Free or paid plans',
            'Odoo edition and version appropriate to the Helpdesk, SLA, automation, and chatter capabilities required by the workflow',
          ],
        },
        {
          label: 'Support',
          items: ['Configuration documentation', 'Post-rollout maintenance'],
        },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        {
          question: 'What does an Odoo and Slack link do for support teams?',
          answer:
            'The integration can route selected high-priority ticket and SLA events from Odoo to configured Slack channels or recipients and append selected thread replies to the related ticket where the message mapping, permissions, and callback flow support it. Other Odoo connectors and custom modules fall under Odoo development and integration.',
        },
        {
          question: 'Which events can be sent?',
          answer:
            'Events can include high-priority tickets, SLA or deadline conditions, approval requests for extra work, and other configured support events where the relevant Odoo data and rules are available. The selected events are mapped to configured channels or recipients.',
        },
        {
          question: 'How does it connect?',
          answer:
            'The integration can use a Slack app for messages and Events API subscriptions for selected thread events, together with Odoo automation or event logic and API access. Interactive or thread-to-ticket actions require a callback path that can reach the Odoo workflow directly or through an intermediary service.',
        },
        {
          question: 'Can after-hours tickets follow on-call routing rules?',
          answer:
            'Yes, where the support workflow has an available on-call schedule or recipient mapping. Routing rules can use priority, timing, and the configured schedule or recipient data to select the appropriate Slack channel or user.',
        },
        {
          question: 'Does Odoo already have Discuss?',
          answer:
            'Yes. Odoo includes Discuss. A Slack integration is relevant when engineers already coordinate in Slack and need selected Odoo support events, thread actions, or escalations surfaced there.',
        },
        {
          question: 'Who owns the setup?',
          answer:
            'Ownership of the configuration and any custom connector code is defined in your contract, while Slack and Odoo subscriptions or licenses, including Enterprise where applicable, remain yours with each vendor.',
        },
        {
          question: 'How do Nashville teams get started?',
          answer:
            'We start with a discovery call about the Helpdesk setup, ticket priorities, SLA policies where used, after-hours routing, approval actions, Slack channels or recipients, and the Odoo version and edition in scope. We then test representative ticket, SLA, escalation, thread, and approval scenarios before rollout. We work with companies across Middle Tennessee, and on-site sessions can be arranged.',
        },
      ],
    },
    finalCta: {
      title: 'Connect Slack and Odoo in Nashville',
      description:
        'Tell us how your support desk is organized, which ticket or SLA events matter, and how after-hours routing works. We will scope the integration around your Odoo setup.',
      ctaLabel: 'Talk to Us About Your Slack + Odoo Setup',
    },
  }),
  'west-palm-beach': buildPage({
    hero: {
      breadcrumbLabel: 'Odoo × Slack Integration · West Palm Beach',
      badge: 'Odoo × Slack Integration · West Palm Beach',
      heading: 'Odoo Slack Integration in West Palm Beach',
      description:
        'Website inquiries may enter Odoo CRM while sales reps spend much of the day working from Slack on their phones. Syntecho configures Odoo Slack integration in West Palm Beach so selected lead, reminder, deal-stage, handoff, and approval events can be routed to configured Slack channels or users, with supported actions sent back to Odoo through the defined workflow.',
      bullets: [
        'Selected new-lead events from Odoo CRM posted to configured Slack channels or users',
        'A configured Claim action that requests lead assignment in Odoo and returns the current assignment result',
        'Configured reminders for untouched leads and won-deal notifications routed to the relevant sales or operations recipients',
      ],
      ctaLabel: 'Talk to Us About Your Slack + Odoo Setup',
      ctaMicrocopy: 'Alerts · Approvals · Channels',
      trustStats: [
        { value: 'Event Alerts', label: 'Odoo → Slack Channels', valueClassName: 'text-base md:text-lg' },
        { value: 'Slack Actions', label: 'Configured Claim & Approval Callbacks', valueClassName: 'text-base md:text-lg' },
        { value: 'Routed by Channel', label: 'Right Alert, Right Place', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'Slack Odoo integration in West Palm Beach for sales teams working across mobile and desktop, configured around lead routing, assignment, reminders, won-deal handoff, and approval actions, with support after rollout.',
    },
    trustLine:
      'We connect Odoo and Slack so selected lead, reminder, deal-stage, handoff, and approval events can follow the channel, recipient, permission, timing, and workflow rules defined for your sales process.',
    painPoints: {
      title: 'When Odoo Events Never Reach the Team',
      description:
        'Picture a West Palm Beach company that installs impact windows and doors. Quote requests from the website enter Odoo CRM while sales reps spend much of the day visiting customers and checking Slack between appointments. Without an integration, a new lead may wait for manual assignment, reps may need to open Odoo to see which leads are still unassigned, and operations may learn about a won deal through a separate handoff.',
      items: [
        {
          title: 'Lead events are missed.',
          description:
            'New inquiries may remain unassigned until someone checks the Odoo pipeline.',
        },
        {
          title: 'Repeated checking.',
          description:
            'A sales manager may open or refresh Odoo CRM frequently to review new inquiries and assignment status.',
        },
        {
          title: 'Approvals are delayed.',
          description:
            'Discount requests or other configured sales exceptions may wait until the responsible manager reviews them.',
        },
        {
          title: 'Email alerts are easy to miss.',
          description:
            'Lead-assignment or follow-up notifications can be mixed with other email and require separate monitoring.',
        },
      ],
      footer:
        'The integration can route selected lead events to the configured sales channel or users, allow a supported Claim action to request assignment in Odoo, and notify operations about won deals according to the defined routing rules.',
    },
    businessServices: odooSlackCityServices('west-palm-beach', 'West Palm Beach'),
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'Speed to Lead',
          description:
            'We define which lead events should create Slack messages, which channels or users receive them, and how the Claim action should behave when more than one rep may respond.',
        },
        {
          title: 'Rules You Set',
          description:
            'We configure reminder intervals and supported approval conditions around the lead-assignment and sales rules already defined for the Odoo workflow in scope.',
        },
        {
          title: "Slack App on Odoo's API",
          description:
            'The integration can use a Slack app with Block Kit messages and interactive Claim or approval controls, while Odoo automation or event logic supplies the configured events. Interactive actions require a callback path that can reach the Odoo workflow directly or through an intermediary service. Where Discuss or an existing Slack module covers part of the workflow, we can use or extend that approach.',
        },
        {
          title: 'Supported Setup',
          description:
            'Ownership of the configuration and any custom code is defined in your contract. Slack and Odoo subscriptions or licenses remain yours with each vendor, and we support the setup after rollout.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'The process has five steps, with representative lead, assignment, reminder, won-deal, and approval scenarios tested before rollout.',
      steps: [
        {
          number: '01',
          title: 'Discovery',
          description:
            'We review lead sources, current assignment rules, reminder needs, won-deal handoff, approval actions, Slack channels or users, and the Odoo version and edition in scope. Deliverable: scope.',
        },
        {
          number: '02',
          title: 'Design',
          description:
            'We define lead-event triggers, channel and user routing, Claim behavior, duplicate-claim handling, reminder timing, approval callbacks, and the Odoo workflow behind each action. Deliverable: integration plan.',
        },
        {
          number: '03',
          title: 'Build & Configure',
          description:
            'We configure the Slack app and Odoo CRM event logic against a test Slack workspace or app setup and a staging or test Odoo environment. Deliverable: working integration.',
        },
        {
          number: '04',
          title: 'Test & Deploy',
          description:
            'We test representative lead creation, routing, Claim, duplicate-claim, reminder, won-deal, and approval scenarios before rollout. Deliverable: deployed, documented setup.',
        },
        {
          number: '05',
          title: 'Support',
          description:
            'We review routing, reminder timing, assignment behavior, callback handling, and the integration after relevant Slack or Odoo changes, then make configuration adjustments as needed. Deliverable: support and notes.',
        },
      ],
    },
    techStack: {
      title: 'How It Connects',
      tabs: [
        {
          label: 'Slack Side',
          items: [
            'Slack app with Block Kit messages and interactive Claim or approval controls',
            'Direct messages where the app and workspace permissions allow them',
          ],
        },
        {
          label: 'Odoo Side',
          items: [
            'CRM with lead assignment and automation or event rules depending on version and edition',
            'Sales where used',
            'API access',
          ],
        },
        {
          label: 'Connector',
          items: [
            'Lead-event triggers',
            'Channel and user mapping',
            'Claim handling',
            'Duplicate-claim validation',
            'Reminder timing',
            'Won-deal routing',
            'Interactive callbacks',
            'Workflow-specific update rules',
          ],
        },
        {
          label: 'Editions',
          items: [
            'Slack Free or paid plans',
            'Odoo Community or Enterprise, with available messaging, automation, CRM assignment, and approval capabilities dependent on plan, version, edition, permissions, and configuration',
          ],
        },
        {
          label: 'Support',
          items: ['Configuration documentation', 'Post-rollout maintenance'],
        },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        {
          question: 'What does connecting Odoo and Slack do for a sales team?',
          answer:
            'The integration can route selected Odoo CRM and sales events to configured Slack channels or users and allow supported Claim or approval actions to call back into the relevant Odoo workflow. Other Odoo connectors and custom modules fall under Odoo development and integration.',
        },
        {
          question: 'Which events can be sent to Slack?',
          answer:
            'Events can include new leads, untouched-lead reminders, discount approval requests, won deals, and other configured CRM or sales events where the relevant Odoo data and rules are available. The selected events are mapped to configured channels or users.',
        },
        {
          question: 'How does it connect?',
          answer:
            'The integration can use a Slack app for messages and interactive controls together with Odoo automation or event logic and API access. Interactive actions require a callback path that can reach the Odoo workflow directly or through an intermediary service.',
        },
        {
          question: 'What happens if two reps tap Claim at once?',
          answer:
            'Where Claim is configured with assignment validation, Odoo checks the current lead state before applying the requested assignment. If the lead has already been assigned, a later Claim request can return the current assignment instead of overwriting it.',
        },
        {
          question: 'Does Odoo already have Discuss?',
          answer:
            'Yes. Odoo includes Discuss. A Slack integration is relevant when sales reps already work in Slack and need selected Odoo CRM events or actions surfaced there.',
        },
        {
          question: 'Who owns the setup and code?',
          answer:
            'Ownership of the configuration and any custom connector code is defined in your contract, while Slack and Odoo subscriptions or licenses, including Enterprise where applicable, remain yours with each vendor.',
        },
        {
          question: 'How do West Palm Beach teams get started?',
          answer:
            'We start with a discovery call about lead sources, assignment rules, reminder needs, won-deal handoff, approval actions, Slack channels or users, and the Odoo version and edition in scope. We then test representative lead, Claim, reminder, handoff, and approval scenarios before rollout. We work with companies across South Florida, and on-site sessions can be arranged.',
        },
      ],
    },
    finalCta: {
      title: 'Connect Slack and Odoo in West Palm Beach',
      description:
        'Tell us where your leads come from, how they are assigned today, and which Slack channels or users should receive the relevant events. We will scope the integration around your Odoo setup.',
      ctaLabel: 'Talk to Us About Your Slack + Odoo Setup',
    },
  }),
}

function odooWoocommerceCityServices(
  citySlug: string,
  cityName: string,
): OdooIntegrationPageConfig['businessServices'] {
  return {
    title: `Odoo Ecommerce & Retail Integrations in ${cityName}`,
    description:
      `Beyond Odoo WooCommerce integration - the ecommerce, marketing, storefront, and Odoo development services that help ${cityName} businesses connect online sales with inventory, customers, and everyday operations.`,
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
        title: 'Odoo Magento Integration',
        description:
          'Connect Magento storefront data with Odoo sales, inventory, accounting, and delivery workflows.',
        href: `/odoo-integration/magento/${citySlug}`,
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

export const odooIntegrationWoocommerceCityPages = {
  orlando: buildPage({
    hero: {
      breadcrumbLabel: 'Odoo × WooCommerce Integration · Orlando',
      badge: 'Odoo × WooCommerce Integration · Orlando',
      heading: 'Odoo WooCommerce Integration in Orlando',
      description:
        'WooCommerce stores may collect personalization, add-on, or variation data that also needs to reach Odoo for order handling and production. Syntecho configures Odoo WooCommerce integration in Orlando so selected catalog, inventory, customer, order, personalization, fulfillment, and tracking data can move between the systems according to the source-of-truth, field-mapping, direction, and timing rules defined for your setup.',
      bullets: [
        'Products and variations published from Odoo to WooCommerce where Odoo is the catalog source',
        'WooCommerce orders mapped to Odoo with supported personalization or add-on fields where the active plugin exposes them',
        'Inventory and fulfillment updates exchanged according to configured direction and timing rules',
      ],
      ctaLabel: 'Talk to Us About Your WooCommerce + Odoo Setup',
      ctaMicrocopy: 'Catalog · Stock · Orders',
      trustStats: [
        { value: 'Catalog Sync', label: 'Odoo → WooCommerce', valueClassName: 'text-base md:text-lg' },
        { value: 'Inventory Updates', label: 'Configured Direction & Timing', valueClassName: 'text-base md:text-lg' },
        { value: 'Orders to Odoo', label: 'Configured Flow', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'WooCommerce Odoo integration in Orlando for WordPress stores that rely on plugins and custom order fields, configured around the data structures your store actually uses, with support after rollout.',
    },
    trustLine:
      'We connect WooCommerce and Odoo so catalog, variation, inventory, customer, order, personalization, fulfillment, and tracking data can follow the source-of-truth, field-mapping, direction, and timing rules defined for your store.',
    painPoints: {
      title: 'When WooCommerce and Odoo Do not Talk',
      description:
        'Picture a medical uniform supplier selling scrubs and lab coats through WooCommerce, with embroidery options collected at checkout through a product add-ons plugin while production and invoicing are handled in Odoo. Without an integration, orders and personalization details may be copied into Odoo manually, while website inventory can be updated separately from the inventory state in Odoo.',
      items: [
        {
          title: 'Inventory drifts.',
          description:
            'WooCommerce can show sellable quantities that no longer match the inventory state in Odoo.',
        },
        {
          title: 'Orders are re-entered.',
          description:
            'WooCommerce orders and personalization details may need to be copied into Odoo manually.',
        },
        {
          title: 'Catalog data is maintained twice.',
          description:
            'Products, variations, colors, or sizes can diverge when they are managed separately in Odoo and WooCommerce.',
        },
        {
          title: 'Fulfillment data is out of sync.',
          description:
            'Shipment status and tracking may require separate manual updates when they do not flow back to WooCommerce.',
        },
      ],
      footer:
        'To integrate Odoo with WooCommerce in Orlando, we start with the WordPress and WooCommerce plugins in use, then map supported add-on or custom fields into the appropriate Odoo order data where the plugin and API structure expose them.',
    },
    businessServices: odooWoocommerceCityServices('orlando', 'Orlando'),
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'Plugins Reviewed First',
          description:
            'Shipping, product add-on, and other WooCommerce plugins can change the order data structure. We review the active plugins and the fields they expose before defining the mapping to Odoo.',
        },
        {
          title: 'On the WooCommerce REST API',
          description:
            'The integration can use the WooCommerce REST API and webhooks together with Odoo API access. Where an existing connector module covers part of the required workflow, we can configure or extend it.',
        },
        {
          title: 'Fitted to Your Hosting',
          description:
            'WordPress hosting, caching, WooCommerce configuration, and installed plugins can affect webhook delivery and connector behavior. We review the store environment together with the Odoo version and edition before defining scope.',
        },
        {
          title: 'Supported Setup',
          description:
            'Ownership of the configuration and any custom code is defined in your contract. WordPress hosting, WooCommerce or plugin licenses, and Odoo subscriptions or licenses remain governed by your agreements with the relevant providers, and we support the integration after rollout.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'The process has five steps, with representative catalog, personalization, order, inventory, and fulfillment scenarios tested in a staging or test setup before rollout.',
      steps: [
        {
          number: '01',
          title: 'Discovery',
          description:
            'We review the WordPress and WooCommerce versions, active plugins, custom or add-on fields, Odoo version and edition, and the catalog, inventory, order, customer, and fulfillment flows in scope. Deliverable: scope.',
        },
        {
          number: '02',
          title: 'Design',
          description:
            'We define field ownership, product and variation mapping, add-on or custom field mapping, inventory direction, customer matching, order handling, and fulfillment rules. Deliverable: integration plan.',
        },
        {
          number: '03',
          title: 'Build & Configure',
          description:
            'We configure the selected connector approach against a staging or test WooCommerce store and a staging or test Odoo environment. Deliverable: working integration.',
        },
        {
          number: '04',
          title: 'Test & Deploy',
          description:
            'We test representative product, variation, personalization, order, inventory, fulfillment, and tracking scenarios before rollout. Deliverable: deployed, documented setup.',
        },
        {
          number: '05',
          title: 'Support',
          description:
            'We review the integration after relevant WooCommerce, WordPress, plugin, connector, or Odoo changes and make configuration or mapping adjustments as needed. Deliverable: support and notes.',
        },
      ],
    },
    techStack: {
      title: 'How It Connects',
      tabs: [
        {
          label: 'WooCommerce Side',
          items: [
            'REST API and webhooks where applicable',
            'Add-on or custom order data mapped from the fields exposed by the active plugins',
          ],
        },
        {
          label: 'Odoo Side',
          items: [
            'Sales',
            'Inventory',
            'Contacts',
            'Manufacturing or work-order flows where used and supported',
            'API access',
          ],
        },
        {
          label: 'Connector',
          items: [
            'Product and variation mapping',
            'Plugin-specific add-on or custom field mapping',
            'Inventory rules',
            'Customer matching',
            'Order mapping',
            'Fulfillment or tracking updates where required',
          ],
        },
        {
          label: 'Environment',
          items: [
            'WordPress and WooCommerce versions',
            'Hosting and plugin configuration',
            'Odoo Community or Enterprise, with available features dependent on version, edition, plugins, and connector approach',
          ],
        },
        {
          label: 'Support',
          items: ['Configuration documentation', 'Post-rollout maintenance'],
        },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        {
          question: 'What does connecting WooCommerce and Odoo do?',
          answer:
            'Connecting WooCommerce and Odoo can use Odoo as the source for catalog and sellable-inventory data, map WooCommerce orders and supported custom fields into Odoo, and return fulfillment or tracking updates according to configured source-of-truth, field-mapping, direction, and timing rules. Other Odoo connectors and custom modules fall under Odoo development and integration.',
        },
        {
          question: 'What gets synced?',
          answer:
            'The integration can include products and variations, sellable-inventory updates, WooCommerce orders, supported add-on or custom fields, customer matching, and fulfillment or tracking updates back to WooCommerce.',
        },
        {
          question: 'How does it connect?',
          answer:
            'The integration can use the WooCommerce REST API and webhooks together with Odoo API access. Where an existing connector module covers part of the required workflow, we can configure or extend it.',
        },
        {
          question: 'Will it work with our WooCommerce and Odoo versions?',
          answer:
            'Compatibility depends on the WordPress and WooCommerce versions, hosting and caching setup, active plugins, fields exposed through the WooCommerce order structure or API, connector approach, and the Odoo version and edition. We confirm those constraints during discovery before defining the final scope.',
        },
        {
          question: 'Our store has many plugins. Does that matter?',
          answer:
            'Yes. Shipping, product add-on, and other plugins can change how order data is stored or exposed. We review the active plugins and their available fields before defining which personalization or add-on data can be mapped to Odoo.',
        },
        {
          question: 'Do we own the setup and any custom code?',
          answer:
            'Ownership of the configuration and any custom connector code is defined in your contract. WordPress hosting, WooCommerce or plugin licenses, and Odoo subscriptions or licenses, including Enterprise where applicable, remain governed by your agreements with the relevant providers.',
        },
        {
          question: 'Do you work with Orlando stores?',
          answer:
            'Yes. We work with retailers and brands across Central Florida that use WooCommerce and Odoo. On-site sessions can be arranged. We start by reviewing the WordPress and WooCommerce setup, active plugins, custom fields, Odoo version and edition, and the data flows in scope, then test representative scenarios in a staging or test setup before rollout.',
        },
      ],
    },
    finalCta: {
      title: 'Connect WooCommerce and Odoo in Orlando',
      description:
        'Tell us about your WordPress and WooCommerce setup, the plugins and custom fields it uses, and your Odoo edition. We will scope the integration around the data flows your store requires.',
      ctaLabel: 'Talk to Us About Your WooCommerce + Odoo Setup',
    },
  }),
  tampa: buildPage({
    hero: {
      breadcrumbLabel: 'Odoo × WooCommerce Integration · Tampa',
      badge: 'Odoo × WooCommerce Integration · Tampa',
      heading: 'Odoo WooCommerce Integration in Tampa',
      description:
        'WooCommerce stores may collect delivery dates, pickup times, or fulfillment methods through checkout plugins while Odoo manages sales and inventory workflows. Syntecho configures Odoo WooCommerce integration in Tampa so selected catalog, inventory, customer, order, delivery or pickup, fulfillment, and tracking data can move between the systems according to the source-of-truth, field-mapping, direction, and timing rules defined for your setup.',
      bullets: [
        'Delivery or pickup slot data mapped to Odoo where the active checkout plugin exposes the required fields',
        'Sellable quantities updated according to configured inventory, reservation, direction, and timing rules',
        'WooCommerce order status updated from Odoo where the configured fulfillment workflow and status mapping support it',
      ],
      ctaLabel: 'Talk to Us About Your WooCommerce + Odoo Setup',
      ctaMicrocopy: 'Catalog · Stock · Orders',
      trustStats: [
        { value: 'Catalog Sync', label: 'Odoo → WooCommerce', valueClassName: 'text-base md:text-lg' },
        { value: 'Inventory Updates', label: 'Configured Direction & Timing', valueClassName: 'text-base md:text-lg' },
        { value: 'Orders to Odoo', label: 'Configured Flow', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'WooCommerce Odoo integration in Tampa for stores offering local delivery or pickup, configured around checkout fields, inventory rules, order status, and fulfillment workflows, with support after rollout.',
    },
    trustLine:
      'We connect WooCommerce and Odoo so catalog, inventory, customer, order, delivery or pickup, fulfillment, and tracking data can follow the source-of-truth, field-mapping, direction, and timing rules defined for your store.',
    painPoints: {
      title: 'When WooCommerce and Odoo Do not Talk',
      description:
        'Imagine a specialty seafood and provisions market that sells online through WooCommerce and uses a checkout plugin for delivery dates, time windows, or store pickup while purchasing and inventory are managed in Odoo. Without an integration, orders and selected slots may be re-entered manually, while website inventory can be updated separately from the inventory state in Odoo.',
      items: [
        {
          title: 'Inventory drifts.',
          description:
            'WooCommerce can show sellable quantities that no longer match the inventory state in Odoo.',
        },
        {
          title: 'Orders are re-entered.',
          description:
            'WooCommerce orders and their delivery or pickup details may need to be copied into Odoo manually.',
        },
        {
          title: 'Catalog data is maintained twice.',
          description:
            'Products, daily specials, or prices can diverge when they are managed separately in Odoo and WooCommerce.',
        },
        {
          title: 'Fulfillment data is out of sync.',
          description:
            'Ready-for-pickup, delivery, or tracking updates may require separate manual handling.',
        },
      ],
      footer:
        'To integrate Odoo with WooCommerce in Tampa for this type of store, we review the active delivery or pickup plugin and map its supported order fields to the appropriate Odoo date, order, or fulfillment fields where the selected Odoo workflow supports them.',
    },
    businessServices: odooWoocommerceCityServices('tampa', 'Tampa'),
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'Slots That Mean Something',
          description:
            'Delivery-date and pickup plugins can store checkout selections in different order fields or metadata. We review the active plugin and define how its supported fields map to the relevant Odoo order or fulfillment data.',
        },
        {
          title: 'On the WooCommerce REST API',
          description:
            'The integration can use the WooCommerce REST API and webhooks together with Odoo API access. Where an existing connector module covers part of the required workflow and plugin setup, we can configure or extend it.',
        },
        {
          title: 'Checked Against Your Site',
          description:
            'WordPress hosting, caching, WooCommerce configuration, and plugin versions can affect webhook delivery and connector behavior, while Odoo capabilities depend on version and edition. We confirm these constraints before defining scope.',
        },
        {
          title: 'Supported Setup',
          description:
            'Ownership of the configuration and any custom code is defined in your contract. WordPress hosting, WooCommerce or plugin licenses, and Odoo subscriptions or licenses remain governed by your agreements with the relevant providers, and we support the integration after rollout.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'The process has five steps, with representative delivery, pickup, inventory, order, and fulfillment scenarios tested in a staging or test setup before rollout.',
      steps: [
        {
          number: '01',
          title: 'Discovery',
          description:
            'We review the WordPress and WooCommerce versions, hosting, active checkout and delivery plugins, exposed slot fields, Odoo version and edition, and the catalog, inventory, order, customer, and fulfillment flows in scope. Deliverable: scope.',
        },
        {
          number: '02',
          title: 'Design',
          description:
            'We define field ownership, product and pricing mapping, delivery or pickup field mapping, inventory direction, customer matching, order handling, and fulfillment or status rules. Deliverable: integration plan.',
        },
        {
          number: '03',
          title: 'Build & Configure',
          description:
            'We configure the selected connector approach against a staging or test WooCommerce store and a staging or test Odoo environment. Deliverable: working integration.',
        },
        {
          number: '04',
          title: 'Test & Deploy',
          description:
            'We test representative delivery, pickup, slot-field, inventory, order, fulfillment, and status scenarios before rollout. Deliverable: deployed, documented setup.',
        },
        {
          number: '05',
          title: 'Support',
          description:
            'We review the integration after relevant WooCommerce, WordPress, plugin, connector, or Odoo changes and make configuration or mapping adjustments as needed. Deliverable: support and notes.',
        },
      ],
    },
    techStack: {
      title: 'How It Connects',
      tabs: [
        {
          label: 'WooCommerce Side',
          items: [
            'REST API and webhooks where applicable',
            'Delivery or pickup data mapped from the order fields or metadata exposed by the active plugin',
          ],
        },
        {
          label: 'Odoo Side',
          items: [
            'Sales',
            'Inventory',
            'Purchase where used',
            'Contacts',
            'Relevant date or fulfillment fields where supported by the selected workflow',
            'API access',
          ],
        },
        {
          label: 'Connector',
          items: [
            'Delivery or pickup field mapping',
            'Inventory rules',
            'Customer matching',
            'Order mapping',
            'Fulfillment or order-status updates where required',
          ],
        },
        {
          label: 'Environment',
          items: [
            'WordPress and WooCommerce versions',
            'Hosting and plugin configuration',
            'Odoo Community or Enterprise, with available features dependent on version, edition, plugins, and connector approach',
          ],
        },
        {
          label: 'Support',
          items: ['Configuration documentation', 'Post-rollout maintenance'],
        },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        {
          question: 'What changes once WooCommerce and Odoo are connected?',
          answer:
            'Connecting WooCommerce and Odoo can use Odoo as the source for catalog and sellable-inventory data, map WooCommerce orders and supported delivery or pickup fields into Odoo, and return configured fulfillment or status updates to the store. Other Odoo connectors and custom modules fall under Odoo development and integration.',
        },
        {
          question: 'Which data is synced?',
          answer:
            'The integration can include products and pricing data, sellable-inventory updates, WooCommerce orders with supported delivery or pickup fields, customer matching, and configured fulfillment or order-status updates back to WooCommerce.',
        },
        {
          question: 'How does it connect?',
          answer:
            'The integration can use the WooCommerce REST API and webhooks together with Odoo API access. Where an existing connector module covers part of the required workflow and plugin setup, we can configure or extend it.',
        },
        {
          question: 'Can delivery dates and pickup times come across?',
          answer:
            'Yes, where the active delivery or pickup plugin exposes the required fields and the selected Odoo workflow has an appropriate target field or mapping. The exact approach depends on the plugin, its order-data structure, and the Odoo version and edition, so we confirm those details during discovery.',
        },
        {
          question: 'Our store has many plugins. Does that matter?',
          answer:
            'Yes. Shipping, delivery, pickup, and other checkout plugins can change how order data is stored or exposed. We review the active plugins and their available fields before defining which data can be mapped to Odoo.',
        },
        {
          question: 'Who owns the setup and code?',
          answer:
            'Ownership of the configuration and any custom connector code is defined in your contract. WordPress hosting, WooCommerce or plugin licenses, and Odoo subscriptions or licenses, including Enterprise where applicable, remain governed by your agreements with the relevant providers.',
        },
        {
          question: 'Do you work with Tampa stores?',
          answer:
            'Yes. We work with shops and online sellers across Tampa Bay that use WooCommerce and Odoo. On-site sessions can be arranged. We start by reviewing the WordPress and WooCommerce setup, delivery or pickup plugins, exposed fields, Odoo version and edition, and the data flows in scope, then test representative scenarios in a staging or test setup before rollout.',
        },
      ],
    },
    finalCta: {
      title: 'Connect WooCommerce and Odoo in Tampa',
      description:
        'Tell us how customers choose delivery or pickup in your store, which plugins provide those fields, and which Odoo edition you run. We will scope the integration around the required data flows.',
      ctaLabel: 'Talk to Us About Your WooCommerce + Odoo Setup',
    },
  }),
  raleigh: buildPage({
    hero: {
      breadcrumbLabel: 'Odoo × WooCommerce Integration · Raleigh',
      badge: 'Odoo × WooCommerce Integration · Raleigh',
      heading: 'Odoo WooCommerce Integration in Raleigh',
      description:
        'Businesses may run multiple WooCommerce storefronts while using one Odoo environment for sales, inventory, customers, and fulfillment. Syntecho configures Odoo WooCommerce integration in Raleigh so selected catalog, inventory, customer, order, store, fulfillment, and tracking data can move between the systems according to the source-of-truth, store-mapping, deduplication, direction, and timing rules defined for your setup.',
      bullets: [
        'Multiple WooCommerce sites connected to one Odoo environment with store-specific mapping',
        'Sellable quantities distributed to configured stores according to inventory source and timing rules',
        'WooCommerce orders mapped to Odoo with the originating store identified',
      ],
      ctaLabel: 'Talk to Us About Your WooCommerce + Odoo Setup',
      ctaMicrocopy: 'Catalog · Stock · Orders',
      trustStats: [
        { value: 'Catalog Sync', label: 'Odoo → WooCommerce', valueClassName: 'text-base md:text-lg' },
        { value: 'Inventory Updates', label: 'Multi-Store Rules', valueClassName: 'text-base md:text-lg' },
        { value: 'Orders to Odoo', label: 'Configured Flow', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'WooCommerce Odoo integration in Raleigh for businesses with multiple storefronts, configured around store mapping, inventory rules, order origin, customer matching, and migration from existing connectors, with support after rollout.',
    },
    trustLine:
      'We connect multiple WooCommerce stores to Odoo so catalog, inventory, customer, order, store, fulfillment, and tracking data can follow the source-of-truth, store-mapping, deduplication, direction, and timing rules defined for your setup.',
    painPoints: {
      title: 'When WooCommerce and Odoo Do not Talk',
      description:
        'Take a company that sells pet supplies through two WooCommerce sites, both fulfilled from a warehouse managed in Odoo. One storefront may rely on an older connector while another uses manual imports or exports. Without a consistent integration, the stores can follow different inventory timing, orders may be imported through different paths, and customer records can be created separately across storefronts.',
      items: [
        {
          title: 'Inventory drifts.',
          description:
            'One storefront can show sellable quantities that no longer match the inventory state used by the other store or Odoo.',
        },
        {
          title: 'Order handling differs by store.',
          description:
            'One storefront may use manual imports while another connector may create repeat records if its identifiers or retry behavior are not handled correctly.',
        },
        {
          title: 'Catalog data is maintained multiple times.',
          description:
            'Shared products can diverge when they are edited separately in Odoo and each WooCommerce storefront.',
        },
        {
          title: 'Fulfillment data is inconsistent.',
          description:
            'Shipment status or tracking may return to one storefront but require separate handling on another.',
        },
      ],
      footer:
        'To integrate Odoo with WooCommerce in Raleigh across multiple storefronts, we define store-specific identifiers and mappings, review existing connector records, and configure one integration approach for the stores in scope.',
    },
    businessServices: odooWoocommerceCityServices('raleigh', 'Raleigh'),
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'One Odoo, Many Stores',
          description:
            'We define how each WooCommerce storefront is identified in Odoo and how orders, reporting fields, catalog data, and inventory rules are separated or shared for the workflow in scope.',
        },
        {
          title: 'Replacing Fragile Plugins',
          description:
            'When replacing an existing connector, we review previously transferred records and identifiers before cutover so the new integration can distinguish existing data from new transactions. The retirement sequence depends on the current plugin and store setup.',
        },
        {
          title: 'Built on Documented APIs',
          description:
            'The integration can use the WooCommerce REST API and webhooks for each storefront together with Odoo API access. We review the WordPress, WooCommerce, plugin, and Odoo versions and configurations before defining scope.',
        },
        {
          title: 'Supported Setup',
          description:
            'Ownership of the configuration and any custom code is defined in your contract. WordPress hosting, WooCommerce or plugin licenses, and Odoo subscriptions or licenses remain governed by your agreements with the relevant providers, and we support the integration after rollout.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'The process has five steps, with representative storefront, inventory, order, customer, and fulfillment scenarios tested in staging or test environments before rollout.',
      steps: [
        {
          number: '01',
          title: 'Discovery',
          description:
            'We review the WooCommerce storefronts in scope, their current connectors or manual processes, WordPress and WooCommerce versions, active plugins, Odoo version and edition, and the catalog, inventory, order, customer, and fulfillment flows. Deliverable: scope.',
        },
        {
          number: '02',
          title: 'Design',
          description:
            'We define store identifiers, product and catalog rules, inventory ownership, order-origin tagging, duplicate checks, customer matching, existing-record matching, and fulfillment routing. Deliverable: integration plan.',
        },
        {
          number: '03',
          title: 'Build & Configure',
          description:
            'We configure the selected connector approach against staging or test copies of the WooCommerce stores and a staging or test Odoo environment. Deliverable: working integration.',
        },
        {
          number: '04',
          title: 'Test & Deploy',
          description:
            'We test representative multi-store catalog, inventory, order-origin, duplicate-check, customer-matching, fulfillment, and tracking scenarios before rollout. Deliverable: deployed, documented setup.',
        },
        {
          number: '05',
          title: 'Support',
          description:
            'We review the integration after relevant WooCommerce, WordPress, plugin, connector, or Odoo changes and make configuration or mapping adjustments as needed. Deliverable: support and notes.',
        },
      ],
    },
    techStack: {
      title: 'How It Connects',
      tabs: [
        {
          label: 'WooCommerce Side',
          items: [
            'REST API access and webhooks where applicable',
            'Configured separately for each storefront',
          ],
        },
        {
          label: 'Odoo Side',
          items: [
            'Sales',
            'Inventory',
            'Contacts',
            'Store or channel identifiers configured using the fields available in the selected version and edition',
            'API access',
          ],
        },
        {
          label: 'Connector',
          items: [
            'Store identification',
            'Product and inventory mapping',
            'Order-origin tagging',
            'Duplicate checks',
            'Customer matching',
            'Fulfillment or tracking updates where required',
          ],
        },
        {
          label: 'Environment',
          items: [
            'WordPress and WooCommerce versions',
            'Hosting and plugin configuration for each storefront',
            'Odoo Community or Enterprise, with available features dependent on version, edition, plugins, and connector approach',
          ],
        },
        {
          label: 'Support',
          items: ['Configuration documentation', 'Post-rollout maintenance'],
        },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        {
          question: 'What does connecting WooCommerce to Odoo do?',
          answer:
            'Connecting multiple WooCommerce stores to Odoo can use Odoo as the source for selected catalog and inventory data, map orders with an originating-store identifier, match customers according to configured rules, and return fulfillment or tracking updates to the relevant storefront. Other Odoo connectors and custom modules fall under Odoo development and integration.',
        },
        {
          question: 'What is synced?',
          answer:
            'The integration can include products, sellable-inventory updates, orders with store identifiers, customer matching, and fulfillment or tracking updates returned to the originating storefront where required.',
        },
        {
          question: 'How does it connect?',
          answer:
            'Each WooCommerce storefront can use its own REST API access and webhooks where applicable, together with Odoo API access. Where an existing connector module covers part of the required workflow, we can configure or extend it.',
        },
        {
          question: 'Can several WooCommerce stores share one Odoo?',
          answer:
            'Yes. Multiple WooCommerce storefronts can be connected to one Odoo environment when each store has a defined identifier and mapping. Orders and reporting fields can remain store-specific, while inventory can follow the shared warehouse or source rules configured for the setup.',
        },
        {
          question: 'We already have a sync plugin. Can we switch?',
          answer:
            'Usually, where the existing connector and records can be identified. We review orders and other records already transferred by the old plugin, define matching and duplicate-check rules, test the replacement in staging or a test setup, and plan the cutover sequence around the current WordPress and connector configuration.',
        },
        {
          question: 'Who owns the configuration and code?',
          answer:
            'Ownership of the configuration and any custom connector code is defined in your contract. WordPress hosting, WooCommerce or plugin licenses, and Odoo subscriptions or licenses, including Enterprise where applicable, remain governed by your agreements with the relevant providers.',
        },
        {
          question: 'Do you work with Raleigh businesses?',
          answer:
            'Yes. We work with retailers and brands across the Research Triangle that use WooCommerce and Odoo. On-site sessions can be arranged. We start by reviewing the storefronts, current connectors or manual processes, WordPress and WooCommerce versions, active plugins, Odoo version and edition, and the data flows in scope, then test representative scenarios in staging or test environments before rollout.',
        },
      ],
    },
    finalCta: {
      title: 'Connect WooCommerce and Odoo in Raleigh',
      description:
        'Tell us how many WooCommerce storefronts you run, how they exchange data with Odoo today, and which catalog, inventory, order, customer, or fulfillment flows need to be connected. We will scope the integration around your setup.',
      ctaLabel: 'Talk to Us About Your WooCommerce + Odoo Setup',
    },
  }),
  nashville: buildPage({
    hero: {
      breadcrumbLabel: 'Odoo × WooCommerce Integration · Nashville',
      badge: 'Odoo × WooCommerce Integration · Nashville',
      heading: 'Odoo WooCommerce Integration in Nashville',
      description:
        'Brands may take WooCommerce preorders while incoming purchase quantities, expected dates, sales orders, refunds, and returns are managed in Odoo. Syntecho configures Odoo WooCommerce integration in Nashville so selected catalog, on-hand and incoming-inventory context, customer, order, preorder, fulfillment, refund, and return data can move between the systems according to the source-of-truth, mapping, direction, and timing rules defined for your setup.',
      bullets: [
        'Preorder availability derived from configured incoming purchase quantities where the selected WooCommerce setup supports the rule',
        'Expected-date data mapped from Odoo purchasing to the storefront where the selected theme or plugin supports the display',
        'Refund and return data mapped to Odoo, with inventory adjusted only through the configured return or receipt workflow',
      ],
      ctaLabel: 'Talk to Us About Your WooCommerce + Odoo Setup',
      ctaMicrocopy: 'Catalog · Stock · Orders',
      trustStats: [
        { value: 'Catalog Sync', label: 'Odoo → WooCommerce', valueClassName: 'text-base md:text-lg' },
        { value: 'Preorder Inventory', label: 'Configured Incoming-Stock Rules', valueClassName: 'text-base md:text-lg' },
        { value: 'Orders to Odoo', label: 'Configured Flow', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'WooCommerce Odoo integration in Nashville for brands that sell ahead of incoming deliveries, configured around preorder rules, expected-date data, refund handling, and return workflows, with support after rollout.',
    },
    trustLine:
      'We connect WooCommerce and Odoo so catalog, on-hand and incoming-inventory context, customer, order, preorder, fulfillment, refund, and return data can follow the source-of-truth, mapping, direction, and timing rules defined for your setup.',
    painPoints: {
      title: 'When WooCommerce and Odoo Do not Talk',
      description:
        'Consider a kitchenware brand that launches new cast-iron products through WooCommerce while purchasing and receiving are managed in Odoo. If backorders or preorders are handled separately from incoming purchase quantities, the storefront can accept more demand than the configured incoming supply. Expected dates may also be maintained manually, while refunds and physical returns can follow separate processes in WooCommerce and Odoo.',
      items: [
        {
          title: 'Preorder availability drifts.',
          description:
            'The storefront can accept preorder demand that no longer matches the incoming quantities used by the Odoo workflow.',
        },
        {
          title: 'Orders and refunds are re-entered.',
          description:
            'WooCommerce transactions may need to be copied into Odoo manually when the systems are not connected.',
        },
        {
          title: 'Catalog data is maintained twice.',
          description:
            'Products, prices, and preorder-related fields can diverge when they are managed separately in Odoo and WooCommerce.',
        },
        {
          title: 'Fulfillment data is out of sync.',
          description:
            'Shipment status and tracking for preorder items may require separate manual updates.',
        },
      ],
      footer:
        'To integrate Odoo with WooCommerce in Nashville for preorders, we define how selected incoming purchase quantities affect storefront availability, how expected-date data is exposed, and how preorder orders move through the configured Odoo fulfillment workflow when inventory becomes available.',
    },
    businessServices: odooWoocommerceCityServices('nashville', 'Nashville'),
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'Preorders Within Limits',
          description:
            'We define how selected incoming purchase quantities can contribute to preorder availability, together with the WooCommerce backorder or preorder rules used by the storefront.',
        },
        {
          title: 'Dates From Purchasing',
          description:
            'Where the storefront supports an expected-date field or display, selected purchasing dates from Odoo can be mapped to that field according to the configured product and purchase workflow.',
        },
        {
          title: 'On the WooCommerce REST API',
          description:
            'The integration can use the WooCommerce REST API and webhooks together with Odoo API access. We review the WordPress, WooCommerce, plugin, and Odoo versions and configurations before defining scope.',
        },
        {
          title: 'Supported Setup',
          description:
            'Ownership of the configuration and any custom code is defined in your contract. WordPress hosting, WooCommerce or plugin licenses, and Odoo subscriptions or licenses remain governed by your agreements with the relevant providers, and we support the integration after rollout.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'The process has five steps, with representative preorder, incoming-supply, expected-date, fulfillment, refund, and return scenarios tested before rollout.',
      steps: [
        {
          number: '01',
          title: 'Discovery',
          description:
            'We review the WooCommerce preorder or backorder setup, active plugins, incoming purchase workflow, expected-date fields, refund and return handling, Odoo version and edition, and the data flows in scope. Deliverable: scope.',
        },
        {
          number: '02',
          title: 'Design',
          description:
            'We define product and field ownership, preorder-availability rules, qualifying incoming quantities, expected-date mapping, order handling, refund mapping, and return or inventory-adjustment rules. Deliverable: integration plan.',
        },
        {
          number: '03',
          title: 'Build & Configure',
          description:
            'We configure the selected connector approach against a staging or test WooCommerce store and a staging or test Odoo environment. Deliverable: working integration.',
        },
        {
          number: '04',
          title: 'Test & Deploy',
          description:
            'We test representative preorder, incoming-purchase, expected-date, receipt, fulfillment, refund, return, and tracking scenarios before rollout. Deliverable: deployed, documented setup.',
        },
        {
          number: '05',
          title: 'Support',
          description:
            'We review the integration after relevant WooCommerce, WordPress, plugin, connector, or Odoo changes and make configuration or mapping adjustments as needed. Deliverable: support and notes.',
        },
      ],
    },
    techStack: {
      title: 'How It Connects',
      tabs: [
        {
          label: 'WooCommerce Side',
          items: [
            'REST API and webhooks where applicable',
            'Backorder or preorder settings and refund data mapped according to the active storefront configuration',
          ],
        },
        {
          label: 'Odoo Side',
          items: [
            'Purchase with available expected-date data',
            'Inventory',
            'Sales',
            'Invoicing or Accounting for refund or credit-note workflows where used',
            'Return operations where configured',
            'API access',
          ],
        },
        {
          label: 'Connector',
          items: [
            'Preorder-availability rules using selected incoming quantities',
            'Expected-date mapping',
            'Order handling',
            'Refund mapping',
            'Return or inventory-update logic where required',
          ],
        },
        {
          label: 'Environment',
          items: [
            'WordPress and WooCommerce versions',
            'Hosting and plugin configuration',
            'Odoo Community or Enterprise, with available features dependent on version, edition, plugins, and connector approach',
          ],
        },
        {
          label: 'Support',
          items: ['Configuration documentation', 'Post-rollout maintenance'],
        },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        {
          question: 'What does linking WooCommerce with Odoo do?',
          answer:
            'Connecting WooCommerce and Odoo can map orders into Odoo, use selected on-hand and incoming inventory data in configured preorder-availability rules, and return fulfillment or tracking updates to the store. Other Odoo connectors and custom modules fall under Odoo development and integration.',
        },
        {
          question: 'Which data is synced?',
          answer:
            'The integration can include products, on-hand inventory, selected incoming quantities, orders and supported preorder flows, customer matching, fulfillment or tracking updates, refund data, and return-related data where required.',
        },
        {
          question: 'How does it connect?',
          answer:
            'The integration can use the WooCommerce REST API and webhooks together with Odoo API access. Where an existing connector module covers part of the required workflow and plugin setup, we can configure or extend it.',
        },
        {
          question: 'Can preorder availability use incoming purchase quantities?',
          answer:
            'Yes, where the WooCommerce setup supports the required preorder or backorder rule. Selected incoming purchase quantities from Odoo can contribute to configured preorder availability, and expected-date data can be mapped to the storefront where the active plugin or theme exposes an appropriate field or display.',
        },
        {
          question: 'Our store has many plugins. Does that matter?',
          answer:
            'Yes. Preorder, backorder, refund, and related plugins can change how order and product data is stored or exposed. We review the active plugins and their available fields before defining the mapping to Odoo.',
        },
        {
          question: 'Do we own the setup and any custom code?',
          answer:
            'Ownership of the configuration and any custom connector code is defined in your contract. WordPress hosting, WooCommerce or plugin licenses, and Odoo subscriptions or licenses, including Enterprise where applicable, remain governed by your agreements with the relevant providers.',
        },
        {
          question: 'Do you work with Nashville brands?',
          answer:
            'Yes. We work with brands and retailers across Middle Tennessee that use WooCommerce and Odoo. On-site sessions can be arranged. We start by reviewing the preorder or backorder setup, active plugins, incoming purchase workflow, refund and return handling, Odoo version and edition, and the data flows in scope, then test representative scenarios in a staging or test setup before rollout.',
        },
      ],
    },
    finalCta: {
      title: 'Connect WooCommerce and Odoo in Nashville',
      description:
        'Tell us how you handle preorders today, which WooCommerce plugins are involved, and which Odoo edition you run. We will scope the integration around the required data flows.',
      ctaLabel: 'Talk to Us About Your WooCommerce + Odoo Setup',
    },
  }),
  'west-palm-beach': buildPage({
    hero: {
      breadcrumbLabel: 'Odoo × WooCommerce Integration · West Palm Beach',
      badge: 'Odoo × WooCommerce Integration · West Palm Beach',
      heading: 'Odoo WooCommerce Integration in West Palm Beach',
      description:
        'Large WooCommerce catalogs can require frequent product, attribute, image, pricing, and inventory updates while Odoo remains the operational source for selected records. Syntecho configures Odoo WooCommerce integration in West Palm Beach so catalog, pricing, inventory, customer, order, fulfillment, and tracking data can move between the systems according to the source-of-truth, change-tracking, batch, direction, and timing rules defined for your setup.',
      bullets: [
        'Large product catalogs published from Odoo to WooCommerce using configured batch and field-mapping rules',
        'WooCommerce selling-price updates derived from Odoo where the configured pricing rules define the relationship',
        'WooCommerce orders mapped to Odoo with inventory updates returned according to configured rules',
      ],
      ctaLabel: 'Talk to Us About Your WooCommerce + Odoo Setup',
      ctaMicrocopy: 'Catalog · Stock · Orders',
      trustStats: [
        { value: 'Catalog Sync', label: 'Odoo → WooCommerce', valueClassName: 'text-base md:text-lg' },
        { value: 'Inventory Updates', label: 'Configured Direction & Timing', valueClassName: 'text-base md:text-lg' },
        { value: 'Orders to Odoo', label: 'Configured Flow', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary:
        'WooCommerce Odoo integration in West Palm Beach for stores with large catalogs, configured around batch sizing, change tracking, hosting constraints, and the product and pricing fields in scope, with support after rollout.',
    },
    trustLine:
      'We connect WooCommerce and Odoo so catalog, attributes, images, pricing, inventory, customer, order, fulfillment, and tracking data can follow the source-of-truth, change-tracking, batch, direction, and timing rules defined for your setup.',
    painPoints: {
      title: 'When WooCommerce and Odoo Do not Talk',
      description:
        'Picture a pool and spa supply distributor with a large parts catalog in Odoo and a WooCommerce store for contractors and homeowners. Supplier pricing may be updated in Odoo while storefront product and selling-price updates still depend on separate spreadsheet imports or plugins. Large imports can fail or complete only partially, while orders and inventory changes may also require separate manual handling.',
      items: [
        {
          title: 'Inventory drifts.',
          description:
            'WooCommerce can show sellable quantities that no longer match the inventory state in Odoo.',
        },
        {
          title: 'Orders are re-entered.',
          description:
            'WooCommerce orders may need to be entered into Odoo manually.',
        },
        {
          title: 'Catalog and pricing data are maintained twice.',
          description:
            'Product or selling-price changes can require separate updates in Odoo and WooCommerce.',
        },
        {
          title: 'Fulfillment data is out of sync.',
          description:
            'Shipment status and tracking may require separate manual updates when they do not flow back to WooCommerce.',
        },
      ],
      footer:
        'To integrate Odoo with WooCommerce in West Palm Beach for a large catalog, we define which records and fields need to be published, how changes are identified, and how update batches are sized and scheduled for the available hosting environment.',
    },
    businessServices: odooWoocommerceCityServices('west-palm-beach', 'West Palm Beach'),
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'Change-Based Updates',
          description:
            'Where the required change data is available, the integration can identify selected records or fields that changed in Odoo and publish those updates without requiring a full catalog refresh each time.',
        },
        {
          title: 'Batch Pacing',
          description:
            'WooCommerce runs on your hosting, so batch size, update frequency, image handling, and heavier catalog operations are configured around the capacity and behavior observed in the store environment.',
        },
        {
          title: 'Documented APIs',
          description:
            'The integration can use the WooCommerce REST API, including batch operations where appropriate, and webhooks together with Odoo API access. We review the WordPress, WooCommerce, plugin, hosting, and Odoo versions and configurations before defining scope.',
        },
        {
          title: 'Supported Setup',
          description:
            'Ownership of the configuration and any custom code is defined in your contract. WordPress hosting, WooCommerce or plugin licenses, and Odoo subscriptions or licenses remain governed by your agreements with the relevant providers, and we support the integration after rollout.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'The process has five steps, with representative catalog, pricing, inventory, order, fulfillment, and batch-update scenarios tested in a staging or test setup before rollout.',
      steps: [
        {
          number: '01',
          title: 'Discovery',
          description:
            'We review catalog size, product and pricing ownership, update frequency, hosting, WordPress and WooCommerce versions, active plugins, Odoo version and edition, and the catalog, inventory, order, customer, and fulfillment flows in scope. Deliverable: scope.',
        },
        {
          number: '02',
          title: 'Design',
          description:
            'We define product, attribute, image, and pricing mapping, change-tracking rules, inventory direction, customer matching, order handling, batch size, and update timing. Deliverable: integration plan.',
        },
        {
          number: '03',
          title: 'Build & Configure',
          description:
            'We configure the selected connector approach against a staging or test WooCommerce store and a staging or test Odoo environment. Deliverable: working integration.',
        },
        {
          number: '04',
          title: 'Test & Deploy',
          description:
            'We test representative catalog, pricing, image, inventory, order, fulfillment, tracking, and batch-update scenarios before rollout. Deliverable: deployed, documented setup.',
        },
        {
          number: '05',
          title: 'Support',
          description:
            'We review the integration after relevant WooCommerce, WordPress, plugin, hosting, connector, or Odoo changes and make configuration, mapping, or batch adjustments as needed. Deliverable: support and notes.',
        },
      ],
    },
    techStack: {
      title: 'How It Connects',
      tabs: [
        {
          label: 'WooCommerce Side',
          items: [
            'REST API with batch operations where appropriate',
            'Webhooks where used',
          ],
        },
        {
          label: 'Odoo Side',
          items: [
            'Inventory',
            'Purchase with vendor pricing where used',
            'Sales and pricing rules where applicable',
            'Contacts',
            'API access',
          ],
        },
        {
          label: 'Connector',
          items: [
            'Product and pricing field mapping',
            'Change tracking where available',
            'Inventory rules',
            'Customer and order mapping',
            'Batch scheduling',
            'Fulfillment or tracking updates where required',
          ],
        },
        {
          label: 'Environment',
          items: [
            'WordPress and WooCommerce versions',
            'Hosting and plugin configuration',
            'Odoo Community or Enterprise, with available features dependent on version, edition, plugins, and connector approach',
          ],
        },
        {
          label: 'Support',
          items: ['Configuration documentation', 'Post-rollout maintenance'],
        },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        {
          question: 'What changes once WooCommerce and Odoo are linked?',
          answer:
            'Connecting WooCommerce and Odoo can use Odoo as the source for selected catalog and pricing data, map WooCommerce orders into Odoo, and return inventory, fulfillment, or tracking updates according to configured field, direction, batch, and timing rules. Other Odoo connectors and custom modules fall under Odoo development and integration.',
        },
        {
          question: 'What is synced?',
          answer:
            'The integration can include products, attributes, images, pricing data, sellable-inventory updates, orders, customer matching, and fulfillment or tracking updates back to WooCommerce.',
        },
        {
          question: 'How does it connect?',
          answer:
            'The integration can use the WooCommerce REST API, including batch operations where appropriate, together with Odoo API access. Where an existing connector module covers part of the required workflow, we can configure or extend it.',
        },
        {
          question: 'Will a large catalog slow our site down?',
          answer:
            'Catalog size and update volume can affect store performance. We review hosting capacity, plugin behavior, image handling, batch size, and update timing during discovery and testing, then configure the integration around the environment in scope.',
        },
        {
          question: 'Our store has many plugins. Does that matter?',
          answer:
            'Yes. Plugins that add product fields, filters, pricing logic, or other catalog behavior can change how data is stored or exposed. We review the active plugins and their available fields before defining the mapping.',
        },
        {
          question: 'Who owns the result?',
          answer:
            'Ownership of the configuration and any custom connector code is defined in your contract. WordPress hosting, WooCommerce or plugin licenses, and Odoo subscriptions or licenses, including Enterprise where applicable, remain governed by your agreements with the relevant providers.',
        },
        {
          question: 'Do you work with West Palm Beach businesses?',
          answer:
            'Yes. We work with distributors and retailers across South Florida that use WooCommerce and Odoo. On-site sessions can be arranged. We start by reviewing catalog size, pricing ownership, hosting, WordPress and WooCommerce versions, active plugins, Odoo version and edition, and the data flows in scope, then test representative scenarios in a staging or test setup before rollout.',
        },
      ],
    },
    finalCta: {
      title: 'Connect WooCommerce and Odoo in West Palm Beach',
      description:
        'Tell us roughly how many products you manage, how often catalog or pricing data changes, and what hosting and Odoo setup you use. We will scope the integration around the required data flows and update volume.',
      ctaLabel: 'Talk to Us About Your WooCommerce + Odoo Setup',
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
