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
      { label: 'Odoo Back Office', items: ['Odoo modules', 'Python', 'XML-RPC and JSON-RPC', 'webhooks', 'PostgreSQL'] },
      { label: 'SAP Interfaces', items: ['OData', 'BAPI', 'RFC', 'IDoc', 'SAP Integration Suite and PI-PO', 'Cloud Connector for on-premises'] },
      { label: 'Sync & Connectors', items: ['Master data, order, delivery, and posting sync', 'middleware and queues', 'retries', 'event-driven distribution'] },
      { label: 'Data & Migration', items: ['ETL and data migration', 'field mapping', 'reconciliation', 'deduplication'] },
      { label: 'Reporting', items: ['Odoo dashboards', 'cross-system operational and financial analytics'] },
      { label: 'Cloud / Security', items: ['AWS', 'Azure', 'GCP', 'Odoo.sh', 'encryption', 'audit logging', 'SOC 2-aware practices'] },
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
      { label: 'Google Workspace', items: ['Workspace APIs for Calendar, Gmail, Drive, Sheets, People, and Maps', 'OAuth 2.0', 'push notifications'] },
      { label: 'Sync & Connectors', items: ['Calendar, contact, mail, and file sync', 'push notifications and queues', 'retries'] },
      { label: 'Data & Migration', items: ['ETL and data migration', 'field mapping', 'reconciliation', 'deduplication'] },
      { label: 'Reporting', items: ['Odoo dashboards', 'scheduled spreadsheet exports', 'analytics'] },
      { label: 'Cloud / Security', items: ['AWS', 'Azure', 'GCP', 'Odoo.sh', 'encryption', 'audit logging', 'SOC 2-aware practices'] },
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
      { label: 'Odoo Back Office', items: ['Odoo modules', 'Python', 'XML-RPC and JSON-RPC', 'controllers', 'PostgreSQL'] },
      { label: 'Slack Platform', items: ['Web API', 'Events API', 'Bolt', 'incoming webhooks', 'slash commands', 'Block Kit', 'OAuth 2.0', 'signing secrets'] },
      { label: 'Events & Actions', items: ['Event delivery', 'channel routing', 'command handling', 'queues and retries', 'rate limiting'] },
      { label: 'Users & Permissions', items: ['User linking between systems', 'per-user authorization', 'access-rights enforcement', 'audit logging'] },
      { label: 'Reporting', items: ['Odoo dashboards', 'notification delivery logs', 'analytics'] },
      { label: 'Cloud / Security', items: ['AWS', 'Azure', 'GCP', 'Odoo.sh', 'encryption', 'audit logging', 'SOC 2-aware practices'] },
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
      { label: 'Odoo Back Office', items: ['Odoo modules', 'Python', 'XML-RPC and JSON-RPC', 'controllers', 'PostgreSQL'] },
      { label: 'Freshdesk Platform', items: ['Freshdesk API', 'webhooks', 'custom apps', 'authentication'] },
      { label: 'Sync & Connectors', items: ['Ticket, contact, customer, and status sync', 'webhooks and queues', 'retries', 'integration logging'] },
      { label: 'Data & Migration', items: ['ETL and data migration', 'field mapping', 'reconciliation', 'deduplication'] },
      { label: 'Reporting', items: ['Odoo dashboards', 'support and operations analytics', 'sync health reporting'] },
      { label: 'Cloud / Security', items: ['AWS', 'Azure', 'GCP', 'Odoo.sh', 'encryption', 'audit logging', 'SOC 2-aware practices'] },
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
      { label: 'Odoo Back Office', items: ['Odoo modules', 'Python', 'XML-RPC and JSON-RPC', 'controllers', 'PostgreSQL'] },
      { label: '3CX Platform', items: ['Call Control API', 'CRM template mechanism', 'Call Flow Designer', 'webhooks', 'SIP and CTI'] },
      { label: 'Telephony & Connectors', items: ['Click-to-call', 'screen-pop', 'call journaling', 'number matching', 'extension mapping', 'webhooks'] },
      { label: 'Data & Matching', items: ['Number normalization', 'deduplication', 'field mapping', 'reconciliation'] },
      { label: 'Reporting', items: ['Odoo dashboards', 'call activity analytics'] },
      { label: 'Cloud / Security', items: ['AWS', 'Azure', 'GCP', 'Odoo.sh', 'encryption', 'audit logging', 'SOC 2-aware practices'] },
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
