import {
  BarChart3,
  Brain,
  Briefcase,
  Building2,
  Cloud,
  Database,
  ShoppingCart,
  Users,
} from 'lucide-react'
import type { OdooIntegrationPageConfig } from '@/components/odoo-integration/odoo-integration-page'

const caseStudy = {
  title: 'See How Odoo Integrations Work in Practice',
  description:
    'Explore Syntecho case studies to see how Odoo integrations, migration, synchronization, and operational handoffs come together in real delivery work.',
  href: '/work',
  ctaLabel: 'View Case Studies',
} satisfies NonNullable<OdooIntegrationPageConfig['caseStudy']>

function buildPage(config: OdooIntegrationPageConfig): OdooIntegrationPageConfig {
  return config
}

export const odooIntegrationShopifyPageConfig = buildPage({
  hero: {
    breadcrumbLabel: 'Odoo Integration',
    badge: 'Odoo Shopify Integration Development in USA',
    heading: 'Odoo Shopify Integration Development in USA',
    description:
      'Plenty of stores run fine on an off-the-shelf connector. The trouble starts when your catalog, warehouses, or pricing stop looking like the standard case, and the sync starts producing almost-correct results. Syntecho provides Odoo integration services for Shopify: a connector built around how your store actually works, with products, inventory, orders, and customers moving both ways.',
    bullets: [
      'Two-way sync of products, inventory, orders, and customers between Shopify and Odoo',
      'Odoo integration with Shopify mapped to your catalog, warehouses, pricing, and taxes',
      'From setup and data migration through to ongoing support and monitoring',
    ],
    ctaLabel: 'Talk to Us About Your Odoo Shopify Integration',
    ctaMicrocopy: 'Custom Odoo Shopify connector · Two-way sync · Migration & support',
    trustStats: [
      { value: '50+ · Odoo Shopify Integrations Delivered', valueClassName: 'text-xl md:text-2xl' },
      { value: 'Two-Way Sync · Products, Inventory, Orders, Customers', valueClassName: 'text-base md:text-lg' },
      { value: 'Shopify-Connected · Storefront Tied to Odoo Back Office', valueClassName: 'text-base md:text-lg' },
      { value: 'Migration-Ready · Setup to Go-Live and Support', valueClassName: 'text-base md:text-lg' },
    ],
  },
  trustLine:
    'Syntecho is an Odoo development company that builds your Shopify integration. Before we write anything, we agree which system owns which field, because most sync problems are ownership problems showing up as technical issues.',
  painPoints: {
    title: 'Where Shopify and Odoo Drift Apart',
    description:
      'Both systems work perfectly well on their own. The problems live in the space between them, and they usually surface during the busiest week of the year rather than on a quiet Tuesday. Here is where the gap shows.',
    items: [
      {
        title: 'Orders do not flow.',
        description:
          'Somebody re-enters them into Odoo by hand, which is fine at low volume and untenable once order volume rises, and fulfillment and accounting fall a day behind whenever that person is off.',
      },
      {
        title: 'Sync only goes one way.',
        description:
          'A one-directional setup pushes products out and then lets stock drift the moment a sale happens somewhere else, which is how a store oversells an item that Odoo knew was gone.',
      },
      {
        title: 'Products drift.',
        description:
          'New variants, prices, and taxes get updated in both places, and the two versions disagree in ways nobody notices until a customer is charged the wrong amount.',
      },
      {
        title: 'No agreed source of truth.',
        description:
          'When neither system formally owns a field, both write to it, and reconciliation becomes a recurring job rather than an exception.',
      },
    ],
    footer: '',
  },
  businessServices: {
    title: 'Our Odoo & Shopify Integration Services',
    description:
      'Beyond Odoo Shopify integration — the ecommerce, ERP, data, cloud, and automation services that help connected commerce operations run smoothly.',
    items: [
      { title: 'Odoo Integration', description: 'Connect Odoo with CRM, inventory, accounting, sales, and operational workflows.', href: '/odoo-integration', icon: Database },
      { title: 'Ecommerce Software Development', description: 'Custom storefronts, checkout, payments, marketplaces, and commerce platforms.', href: '/ecommerce-software-development', icon: ShoppingCart },
      { title: 'ERP Software Development', description: 'Custom ERP workflows and integrations for finance, inventory, orders, and operations.', href: '/erp-software-development', icon: Building2 },
      { title: 'Data Analytics', description: 'Sales, inventory, customer, finance, and operations reporting across connected systems.', href: '/data-analytics', icon: BarChart3 },
      { title: 'Cloud Migration', description: 'Scalable cloud infrastructure for ecommerce, ERP, integrations, and business data.', href: '/cloud-migration', icon: Cloud },
      { title: 'AI Software Development', description: 'Automation for product data, demand forecasting, customer support, and commerce workflows.', href: '/ai-software-development', icon: Brain },
    ],
  },
  differentiators: {
    title: 'Why Build Your Connector With Syntecho',
    items: [
      {
        title: 'Odoo Practitioners.',
        description:
          'As an Odoo ERP development company that builds Shopify integrations, we start from your Odoo version and hosting rather than from a blank page, whether that is Odoo Online, Odoo.sh, or self-hosted.',
      },
      {
        title: 'Shopify-Ready.',
        description:
          'Products, inventory, orders, customers, and fulfillment planned together, because syncing three of the five and leaving the rest manual is how most integrations quietly fail.',
      },
      {
        title: 'Sync Designed to Be Debuggable.',
        description:
          'Webhooks with queued processing and retries, linked identifiers between records, explicit conflict rules, and logs that tell you what happened to a specific order. We do not promise that nothing will ever go wrong. We build so that when it does, you can see it and fix it.',
      },
      {
        title: 'Built for Your Store.',
        description:
          'Your catalog, warehouses, price lists, and tax rules. The connector adapts to the store rather than asking the store to fit the connector.',
      },
    ],
  },
  process: {
    title: 'How We Work',
    steps: [
      { title: 'Step 1: Discovery & Sync Scope', description: 'your store, your Odoo version and hosting, catalog structure, warehouses, and what genuinely needs to sync. Deliverable: scope plus a field-mapping plan.' },
      { title: 'Step 2: Design & Mapping', description: 'the decisions that determine whether this works: which system owns product creation and which owns updates, how Shopify locations map to Odoo warehouses before any stock write is enabled, whether a customer becomes an individual Odoo partner or routes to one account, and how an order becomes an accounting record. Deliverable: architecture plus mapping.' },
      { title: 'Step 3: Build the Connector', description: 'custom connector and modules built in sprints. Deliverable: working sync increments each sprint.' },
      { title: 'Step 4: Sync & Migrate', description: 'connect the two systems, migrate and reconcile historical data, and test the awkward cases: partial refunds, cancellations, price and tax edge cases, and duplicate customers. Deliverable: tested sync plus validated migration.' },
      { title: 'Step 5: Go-Live & Support', description: 'phased go-live scheduled away from your peak season, then monitoring and support. Deliverable: support plan plus roadmap.' },
    ],
  },
  techStack: {
    title: 'Tech Stack',
    tabs: [
      { label: 'Odoo Back Office', items: ['Odoo modules', 'Python', 'XML-RPC and JSON-RPC', 'PostgreSQL'] },
      { label: 'Shopify Storefront', items: ['Shopify Admin API', 'webhooks', 'GraphQL', 'REST'] },
      { label: 'Sync & Connectors', items: ['Product, inventory, order, customer, and fulfillment sync', 'webhooks and queues', 'retries'] },
      { label: 'Data & Migration', items: ['ETL and data migration', 'field mapping', 'reconciliation', 'deduplication'] },
      { label: 'Reporting', items: ['Odoo dashboards', 'sales and inventory analytics'] },
      { label: 'Cloud / Security', items: ['AWS', 'Azure', 'GCP', 'Odoo.sh', 'encryption', 'audit logging', 'SOC 2-aware practices'] },
    ],
  },
  caseStudy,
  faq: {
    title: 'FAQ',
    items: [
      { question: 'What does Odoo Shopify integration include, and how is it different from general Odoo work or Shopify theme development?', answer: 'This is the connector between the two systems: two-way sync of products, inventory, orders, customers, and fulfillment, plus any Odoo modules needed to make your process work. Broader Odoo consulting and implementation is separate work and lives on our main Odoo page. Storefront and theme development is a different discipline again. Here the storefront stays yours and Odoo stays your back office.' },
      { question: 'What gets synced between the two systems?', answer: 'Products and variants, inventory and stock levels, orders, customers, fulfillment and tracking, and invoices and payments. Sync can run on webhooks or on a schedule, and it is mapped to your catalog structure, warehouses, price lists, and tax rules rather than to a default configuration.' },
      { question: 'Is the sync real-time, and is it reliable?', answer: 'It can be event-driven through webhooks, or scheduled, depending on what your operation needs. On reliability, be skeptical of anyone promising perfection: throughput depends on API rate limits on both sides, your data volume, and your configuration. What we design for is recoverability, meaning queued processing with retries, linked identifiers so a record is never duplicated on a retry, explicit rules for which side wins a conflict, and logs detailed enough to answer what happened to one specific order.' },
      { question: 'Should we use an off-the-shelf app or a custom connector?', answer: 'Start with an app, honestly. For a standard catalog, one warehouse, and simple tax rules, a subscription connector may be enough, and we will tell you so. Custom work makes sense when the standard case stops describing you: unusual catalog or variant structure, several storefronts or warehouses with different rules, price lists and tax logic the app cannot express, B2B workflows, or a process where an app gets you most of the way and the part it cannot handle is the part that actually costs you money. We also extend existing connectors where that is cheaper than replacing them.' },
      { question: 'Do you support multiple storefronts and warehouses?', answer: 'Yes. Several storefronts against one Odoo instance, with warehouses and locations mapped explicitly, and stock shared or kept separate depending on how you actually operate. This mapping is agreed before any stock writing is switched on, since getting it wrong is expensive to unwind.' },
      { question: 'Can you migrate our existing data and setup?', answer: 'Yes. Historical products, customers, and orders migrated and reconciled, with deduplication and field mapping. We work with your existing Odoo instance, or help you stand one up, and we check the opening numbers with you before anyone relies on them.' },
      { question: 'Will you replace Shopify or Odoo?', answer: 'No. The storefront stays your storefront and Odoo stays your back office, running inventory, purchasing, and accounting. We build the connection between them. If what you actually need is broader Odoo work rather than an integration, that is a different conversation and our main Odoo page is the better starting point.' },
      { question: 'How do we start?', answer: 'Discovery, then a field-mapping and migration plan. You end up with a scope, the ownership decisions written down, and a prioritized plan for what to sync first.' },
    ],
  },
  finalCta: {
    title: 'Connect Shopify and Odoo',
    description: 'Tell us where it breaks: orders not reaching Odoo, stock counts disagreeing, or somebody retyping data between the two. We will scope an integration around how your store actually runs, and say so if an existing app would do.',
  },
})

export const odooIntegrationShopifyFaqs = odooIntegrationShopifyPageConfig.faq.items

export const odooIntegrationQuickbooksPageConfig = buildPage({
  hero: {
    breadcrumbLabel: 'Odoo Integration',
    badge: 'Odoo QuickBooks Integration Development in USA',
    heading: 'Odoo QuickBooks Integration Development in USA',
    description:
      'There are plenty of ready-made connectors, and for a common setup one of them may be enough. Businesses usually come to us when their combination stops being common: an older Odoo version, a QuickBooks country edition without a maintained module, several companies, or a chart of accounts the standard mapping cannot express. Syntecho provides Odoo integration services for QuickBooks, with a connector built around how your business actually keeps its books.',
    bullets: [
      'Sync of invoices, bills, payments, customers, and vendors between Odoo and QuickBooks',
      'Odoo integration with QuickBooks mapped to your chart of accounts, taxes, and journals',
      'From setup and data migration through to ongoing support and monitoring',
    ],
    ctaLabel: 'Talk to Us About Your Odoo QuickBooks Integration',
    ctaMicrocopy: 'Custom Odoo QuickBooks connector · Accounting sync · Migration & support',
    trustStats: [
      { value: '50+ · Odoo QuickBooks Integrations Delivered', valueClassName: 'text-xl md:text-2xl' },
      { value: 'Synced · Invoices, Payments, Customers, Accounts', valueClassName: 'text-base md:text-lg' },
      { value: 'QuickBooks-Connected · Odoo Operations Tied to Your Books', valueClassName: 'text-base md:text-lg' },
      { value: 'Migration-Ready · Setup to Go-Live and Support', valueClassName: 'text-base md:text-lg' },
    ],
  },
  trustLine:
    'Syntecho is an Odoo development company that builds your QuickBooks integration. We start with account mapping and the Odoo journal each payment method posts to, because that is where reconciliation succeeds or fails.',
  painPoints: {
    title: 'Where Odoo and QuickBooks Drift Apart',
    description:
      'Each system does its own job well. The trouble sits between them, and it usually shows up during close, when somebody is comparing two screens and the numbers do not match. Here is where the gap shows.',
    items: [
      { title: 'Invoices do not flow.', description: 'Somebody re-enters them by hand, which works until volume rises or that person takes a week off, and then the books fall a week behind.' },
      { title: 'Balances disagree.', description: 'The two systems report different numbers, and close turns into an investigation of which one is wrong rather than a review of the results.' },
      { title: 'Records duplicate.', description: 'The same customer or vendor exists twice with slightly different names, because nothing links the two records and every sync creates rather than matches.' },
      { title: 'Accounts and taxes do not line up.', description: 'When the chart of accounts is not mapped deliberately, transactions land in almost the right place, which is worse than obviously wrong because nobody notices for a quarter.' },
    ],
    footer: '',
  },
  businessServices: {
    title: 'Our Odoo & QuickBooks Integration Services',
    description:
      'Beyond Odoo QuickBooks integration — the ERP, accounting, data, cloud, and automation services that help finance and operations stay connected.',
    items: [
      { title: 'Odoo Integration', description: 'Connect Odoo with CRM, inventory, accounting, sales, and operational workflows.', href: '/odoo-integration', icon: Database },
      { title: 'Accounting Software Development', description: 'Custom finance workflows, accounting platforms, reconciliation tools, and reporting systems.', href: '/accounting-software-development', icon: Briefcase },
      { title: 'ERP Software Development', description: 'Custom ERP workflows and integrations for finance, inventory, orders, and operations.', href: '/erp-software-development', icon: Building2 },
      { title: 'Data Analytics', description: 'Finance, sales, inventory, cash flow, and operations reporting across connected systems.', href: '/data-analytics', icon: BarChart3 },
      { title: 'Cloud Migration', description: 'Scalable cloud infrastructure for accounting, ERP, integrations, and business data.', href: '/cloud-migration', icon: Cloud },
      { title: 'AI Software Development', description: 'Automation for reconciliation, invoice processing, forecasting, and finance workflows.', href: '/ai-software-development', icon: Brain },
    ],
  },
  differentiators: {
    title: 'Why Build Your Connector With Syntecho',
    items: [
      { title: 'Odoo Practitioners.', description: 'As an Odoo ERP development company that builds QuickBooks integrations, we start from your Odoo version and hosting, whether that is Odoo Online, Odoo.sh, or self-hosted, and from which edition of QuickBooks you actually run.' },
      { title: 'Accounting-Literate.', description: 'We work to how your finance team already posts. Which journal a payment method belongs to, how tax codes correspond, and what a credit note should become on the other side are decided with your bookkeeper, not guessed at.' },
      { title: 'Sync Designed to Be Debuggable.', description: 'Linked identifiers so records are matched rather than recreated, explicit rules for which side wins a conflict, queued processing with retries, and logs that answer what happened to one specific invoice. We do not promise that nothing will ever go wrong. We build so that when it does, it is visible and fixable.' },
      { title: 'Built for Your Books.', description: 'Your chart of accounts, your tax setup, your entities. The connector adapts to your setup rather than asking your accounting process to change around it.' },
    ],
  },
  process: {
    title: 'How We Work',
    steps: [
      { title: 'Step 1: Discovery & Sync Scope', description: 'your Odoo version and hosting, which QuickBooks edition and country you use, your chart of accounts, and what genuinely needs to sync. Deliverable: scope plus a field-mapping plan.' },
      { title: 'Step 2: Design & Mapping', description: 'the decisions that determine whether this works: how QuickBooks accounts align to Odoo accounts, how customers and vendors are matched so nothing duplicates, how tax codes correspond, which Odoo journal each payment method posts to, and which system owns each record type. Deliverable: architecture plus mapping, agreed with your finance team.' },
      { title: 'Step 3: Build the Connector', description: 'custom connector and modules built in sprints. Deliverable: working sync increments each sprint.' },
      { title: 'Step 4: Sync & Migrate', description: 'connect the two systems, migrate and reconcile historical data, and test the awkward cases: partial payments, credit notes, refunds, multi-currency, and duplicate contacts. Deliverable: tested sync plus validated migration.' },
      { title: 'Step 5: Go-Live & Support', description: 'phased go-live scheduled away from close and filing deadlines, then monitoring and support. Deliverable: support plan plus roadmap.' },
    ],
  },
  techStack: {
    title: 'Tech Stack',
    tabs: [
      { label: 'Odoo Back Office', items: ['Odoo modules', 'Python', 'XML-RPC and JSON-RPC', 'PostgreSQL'] },
      { label: 'QuickBooks Accounting', items: ['QuickBooks Online API', 'OAuth', 'webhooks', 'Desktop via connector'] },
      { label: 'Sync & Connectors', items: ['Invoice, bill, payment, customer, vendor, and account sync', 'webhooks and queues', 'retries'] },
      { label: 'Data & Migration', items: ['ETL and data migration', 'field mapping', 'reconciliation', 'deduplication'] },
      { label: 'Reporting', items: ['Odoo dashboards', 'financial and sales analytics'] },
      { label: 'Cloud / Security', items: ['AWS', 'Azure', 'GCP', 'Odoo.sh', 'encryption', 'audit logging', 'SOC 2-aware practices'] },
    ],
  },
  caseStudy,
  faq: {
    title: 'FAQ',
    items: [
      { question: 'What does Odoo QuickBooks integration include, and how is it different from general Odoo work or from accounting?', answer: 'This is the connector between the two systems: sync of invoices, bills, payments, customers, vendors, and your chart of accounts, plus any Odoo modules needed to fit your process. Broader Odoo consulting and implementation is separate work and lives on our main Odoo page. And we are not an accounting practice: we build the integration, we do not keep your books or prepare your taxes.' },
      { question: 'What gets synced between the two systems?', answer: 'Invoices, vendor bills, payments, credit notes and refunds, customers and vendors, chart of accounts, tax codes, payment terms, and journal entries. Sync can run on events or on a schedule, and each record type can be set to move one way or both, which is a decision we make with you rather than a default.' },
      { question: 'Is the sync real-time, and is it reliable?', answer: 'It can be event-driven or scheduled, depending on what your close process needs. On reliability, treat anyone promising instant updates and no discrepancies with caution: throughput depends on API rate limits on both sides, your volume, and your configuration. What we design for is recoverability, meaning linked identifiers so a retry matches rather than duplicates, explicit conflict rules, queued processing, and logs detailed enough to trace one invoice end to end.' },
      { question: 'Should we use an existing connector module or a custom one?', answer: 'Use an existing module if one fits, and we will say so. They cover common setups well. The gap tends to appear at the edges: an Odoo version a publisher no longer maintains, a country edition of QuickBooks with its own module that does not match yours, several companies, multi-currency, or a chart of accounts and tax setup the standard mapping cannot express. We also extend an existing module where that is cheaper than replacing it.' },
      { question: 'Which QuickBooks edition do you support, and can you handle several companies?', answer: 'We work with QuickBooks Online through its API, and with Desktop through a connector. Several companies are supported, each connected with its own credentials and company identifier so the books stay properly separate rather than merged into one set.' },
      { question: 'Can you migrate our existing data?', answer: 'Yes. Customers, vendors, invoices, and the chart of accounts migrated and reconciled, with deduplication and field mapping. How far back you need history to go is a scoping question worth settling early, since retention requirements for tax purposes usually decide the size of the job.' },
      { question: 'Do you do our bookkeeping, accounting, or taxes?', answer: 'No. We build the integration. Your bookkeeper or accountant continues to own the books, the closing process, and anything filed. We will happily work alongside them on the mapping, and in practice the mapping decisions should be theirs rather than ours.' },
      { question: 'Will you replace Odoo or QuickBooks?', answer: 'No. Odoo stays your operational system and QuickBooks stays your accounting system. We build the connection between them. If what you need is broader Odoo work rather than an integration, our main Odoo page is the better starting point.' },
    ],
  },
  finalCta: {
    title: 'Connect Odoo and QuickBooks',
    description: 'Tell us where it breaks: invoices not reaching your books, balances that disagree at close, or somebody retyping data between the two. We will scope an integration around how your business runs, and say so if an existing module would do.',
  },
})

export const odooIntegrationQuickbooksFaqs = odooIntegrationQuickbooksPageConfig.faq.items

export const odooIntegrationHubspotPageConfig = buildPage({
  hero: {
    breadcrumbLabel: 'Odoo Integration',
    badge: 'Odoo HubSpot Integration Development in USA',
    heading: 'Odoo HubSpot Integration Development in USA',
    description:
      'Ready-made connectors move contacts and deals between the two systems, and for a simple pipeline that may be enough. Businesses come to us when the flow has to reach further: a won deal that becomes a sales order with the right products, pricing, and delivery terms, and an invoice your sales team can see without opening Odoo. Syntecho provides Odoo integration services for HubSpot, built around how your business actually sells and fulfills.',
    bullets: [
      'Sync of contacts, companies, deals, and products between Odoo and HubSpot',
      'Odoo integration with HubSpot mapped to your deal stages, products, and workflows',
      'From setup and data migration through to ongoing support and monitoring',
    ],
    ctaLabel: 'Talk to Us About Your Odoo HubSpot Integration',
    ctaMicrocopy: 'Custom Odoo HubSpot connector · CRM sync · Migration & support',
    trustStats: [
      { value: '50+ · Odoo HubSpot Integrations Delivered', valueClassName: 'text-xl md:text-2xl' },
      { value: 'Synced · Contacts, Companies, Deals, Products', valueClassName: 'text-base md:text-lg' },
      { value: 'HubSpot-Connected · Sales Tied to Your Odoo Operations', valueClassName: 'text-base md:text-lg' },
      { value: 'Migration-Ready · Setup to Go-Live and Support', valueClassName: 'text-base md:text-lg' },
    ],
  },
  trustLine:
    'Syntecho is an Odoo development company that builds your HubSpot integration. The first thing we settle is which deal stage creates an order, because everything downstream depends on that one decision.',
  painPoints: {
    title: 'Where Odoo and HubSpot Drift Apart',
    description:
      'Sales lives in one system and delivery lives in the other, which is fine until a customer asks a question that spans both. Here is where the gap shows.',
    items: [
      { title: 'Deals do not become orders.', description: 'A rep marks a deal won and somebody retypes it into Odoo, so fulfillment starts later and the order does not always match what was actually sold.' },
      { title: 'Records disagree.', description: 'The same company exists twice with different names and owners, so sales and operations are looking at different versions of the customer and both think theirs is right.' },
      { title: 'Products and prices drift.', description: 'The catalog in the CRM and the catalog in the ERP are maintained separately, so quotes go out with prices the ERP will not honor.' },
      { title: 'Neither team can see the other side.', description: 'Sales cannot tell whether an invoice was paid without asking finance, and finance cannot see what is about to land from the pipeline.' },
    ],
    footer: '',
  },
  businessServices: {
    title: 'Our Odoo & HubSpot Integration Services',
    description:
      'Beyond Odoo HubSpot integration — the CRM, ERP, data, cloud, and automation services that help sales and operations stay connected.',
    items: [
      { title: 'Odoo Integration', description: 'Connect Odoo with CRM, inventory, accounting, sales, and operational workflows.', href: '/odoo-integration', icon: Database },
      { title: 'Custom CRM Development', description: 'Lead, contact, pipeline, customer, and sales workflow management built around your process.', href: '/custom-crm-development', icon: Users },
      { title: 'ERP Software Development', description: 'Custom ERP workflows and integrations for sales, finance, inventory, and operations.', href: '/erp-software-development', icon: Building2 },
      { title: 'Data Analytics', description: 'Sales, pipeline, customer, revenue, inventory, and operations reporting across connected systems.', href: '/data-analytics', icon: BarChart3 },
      { title: 'Cloud Migration', description: 'Scalable cloud infrastructure for CRM, ERP, integrations, and business data.', href: '/cloud-migration', icon: Cloud },
      { title: 'AI Software Development', description: 'Automation for lead scoring, sales workflows, customer support, and revenue operations.', href: '/ai-software-development', icon: Brain },
    ],
  },
  differentiators: {
    title: 'Why Build Your Connector With Syntecho',
    items: [
      { title: 'Odoo Practitioners.', description: 'As an Odoo ERP development company that builds HubSpot integrations, we start from your Odoo version and hosting and from your CRM tier, custom properties, and pipeline structure rather than from a blank page.' },
      { title: 'Both Sides of the Handover.', description: 'The interesting part is not the contact sync, it is what happens at close: which stage triggers an order, how products and pricing carry across, and what returns to the CRM once finance has done its work.' },
      { title: 'Sync Designed to Be Debuggable.', description: 'Linked identifiers so records are matched rather than recreated, explicit rules for which side wins a conflict, queued processing with retries, and logs that answer what happened to one specific deal. We do not promise that nothing will ever go wrong. We build so that when it does, it is visible and fixable.' },
      { title: 'Built for Your Pipeline.', description: 'Your stages, products, and workflows. The connector adapts to how your team already sells rather than asking them to change the pipeline to suit the software.' },
    ],
  },
  process: {
    title: 'How We Work',
    steps: [
      { title: 'Step 1: Discovery & Sync Scope', description: 'your Odoo version and hosting, your CRM tier and portal setup, custom properties, pipeline structure, and what genuinely needs to sync. Access is set up through a private app rather than a legacy key. Deliverable: scope plus a field-mapping plan.' },
      { title: 'Step 2: Design & Mapping', description: 'the decisions that determine whether this works: which stage creates a sales order, whether a company or a contact becomes the Odoo customer, how deal line items map to Odoo products and price lists, what happens when a won deal is amended or reopened after an order exists, and which system owns each field. Deliverable: architecture plus mapping.' },
      { title: 'Step 3: Build the Connector', description: 'custom connector and modules built in sprints against a sandbox and a staging database. Deliverable: working sync increments each sprint.' },
      { title: 'Step 4: Sync & Migrate', description: 'connect the two systems, migrate and reconcile historical data, then run the full chain end to end, deal to order to invoice to payment, with your sales and finance people confirming the result rather than a developer confirming that records appeared. Deliverable: tested sync plus validated migration.' },
      { title: 'Step 5: Go-Live & Support', description: 'phased go-live, monitoring, and support. Deliverable: support plan plus roadmap.' },
    ],
  },
  techStack: {
    title: 'Tech Stack',
    tabs: [
      { label: 'Odoo Back Office', items: ['Odoo modules', 'Python', 'XML-RPC and JSON-RPC', 'PostgreSQL'] },
      { label: 'HubSpot CRM', items: ['HubSpot CRM API', 'private app authentication', 'webhooks', 'workflows'] },
      { label: 'Sync & Connectors', items: ['Contact, company, deal, product, and order sync', 'webhooks and queues', 'retries with backoff'] },
      { label: 'Data & Migration', items: ['ETL and data migration', 'field mapping', 'reconciliation', 'deduplication'] },
      { label: 'Reporting', items: ['Odoo dashboards', 'sales and pipeline analytics'] },
      { label: 'Cloud / Security', items: ['AWS', 'Azure', 'GCP', 'Odoo.sh', 'encryption', 'audit logging', 'SOC 2-aware practices'] },
    ],
  },
  caseStudy,
  faq: {
    title: 'FAQ',
    items: [
      { question: 'What does Odoo HubSpot integration include, and how is it different from general Odoo work or from marketing services?', answer: 'This is the connector between the two systems: sync of contacts, companies, deals, products, and orders, plus any Odoo modules needed to fit your process. Broader Odoo consulting and implementation is separate work and lives on our main Odoo page. We are also not a marketing or CRM agency: we do not run campaigns or manage your pipeline. It is worth being precise here: a ready-made connector handles straightforward record sync well, and custom work makes sense once the flow has to reach into Odoo sales, inventory, or accounting logic.' },
      { question: 'What gets synced between the two systems?', answer: 'Contacts, companies, deals, products and quotes, and won deals becoming sales orders, with invoice or payment status returning to the CRM. Activities such as notes, emails, and meetings can be included. Sync can run on events or on a schedule, and each record type can move one way or both, which is a decision we make with you rather than a default.' },
      { question: 'Is the sync real-time, and is it reliable?', answer: 'It can be event-driven through webhooks, or scheduled. On reliability, be skeptical of anyone promising perfection: throughput depends on API rate limits on both sides, which bite hardest during bulk imports and migrations, as well as on your volume and configuration. What we design for is recoverability, meaning linked identifiers so a retry matches rather than duplicates, explicit conflict rules, queued processing with backoff, and logs detailed enough to trace one deal end to end.' },
      { question: 'Do you run our marketing or manage our CRM?', answer: 'No. We build the integration. Campaigns, pipeline management, and the day-to-day work in the CRM stay with your team, and the mapping decisions are made with your sales operations people rather than around them.' },
      { question: 'Which hubs do you work with, and can you connect several portals?', answer: 'We work through the CRM API across the sales, marketing, and operations tiers, and what is possible depends on your tier, custom properties, and pipeline configuration, which we audit in discovery. Several portals or business units can connect to one Odoo instance, each with its own credentials and mapping.' },
      { question: 'Can you migrate our existing data and setup?', answer: 'Yes. Contacts, companies, deals, and products migrated and reconciled, with deduplication and field mapping including deal stages. We work with your existing Odoo instance, or help you stand one up, and we check the result with you before anyone relies on it.' },
      { question: 'Will you replace Odoo or HubSpot?', answer: 'No. The CRM stays where your team sells and Odoo stays your operational and financial system. We build the connection between them, which is what lets sales see billing status and finance see what is coming from the pipeline. If what you need is broader Odoo work rather than an integration, our main Odoo page is the better starting point.' },
      { question: 'How do we start?', answer: 'Discovery, then a field-mapping and migration plan. You end up with a scope, the stage and ownership decisions written down, and a prioritized plan for what to sync first.' },
    ],
  },
  finalCta: {
    title: 'Connect Odoo and HubSpot',
    description: 'Tell us where it breaks: won deals not becoming orders, records that disagree, or somebody retyping data between the two. We will scope an integration around how your business runs, and say so if an existing connector would do.',
  },
})

export const odooIntegrationHubspotFaqs = odooIntegrationHubspotPageConfig.faq.items

export const odooIntegrationMagentoPageConfig = buildPage({
  hero: {
    breadcrumbLabel: 'Odoo Integration',
    badge: 'Odoo Magento Integration Development in USA',
    heading: 'Odoo Magento Integration Development in USA',
    description:
      'There are plenty of connectors, though a fair number were built for older platform versions and never moved on. Merchants come to us for two reasons: nothing on the shelf matches their combination of versions, or their catalog is complicated enough that a standard mapping bends it out of shape. Syntecho provides Odoo integration services for Magento, with a connector built around your catalog rather than around a default configuration.',
    bullets: [
      'Two-way sync of products, inventory, orders, and customers between Magento and Odoo',
      'Odoo integration with Magento mapped to your catalog, warehouses, pricing, and taxes',
      'From setup and data migration through to ongoing support and monitoring',
    ],
    ctaLabel: 'Talk to Us About Your Odoo Magento Integration',
    ctaMicrocopy: 'Custom Odoo Magento connector · Two-way sync · Migration & support',
    trustStats: [
      { value: '50+ · Odoo Magento Integrations Delivered', valueClassName: 'text-xl md:text-2xl' },
      { value: 'Two-Way Sync · Products, Inventory, Orders, Customers', valueClassName: 'text-base md:text-lg' },
      { value: 'Magento-Connected · Storefront Tied to Odoo Back Office', valueClassName: 'text-base md:text-lg' },
      { value: 'Migration-Ready · Setup to Go-Live and Support', valueClassName: 'text-base md:text-lg' },
    ],
  },
  trustLine:
    'Syntecho is an Odoo development company that builds your Magento integration. The first thing we check is whether every product carries a unique reference on both sides, because a catalog that does not match cannot be synced by anyone.',
  painPoints: {
    title: 'Where Magento and Odoo Drift Apart',
    description:
      'Both systems do their own job. The problems live between them, and they tend to appear when the store is least ready for them. Here is where the gap shows.',
    items: [
      { title: 'Orders do not flow.', description: 'Somebody re-enters them into Odoo by hand, which works at low volume and breaks down as order volume grows.' },
      { title: 'Stock counts disagree.', description: 'When inventory only moves one way, the storefront can keep selling something the warehouse already shipped, and corrections happen after the customer notices.' },
      { title: 'The catalog does not translate cleanly.', description: 'Configurable products, attribute sets, and customer-specific price lists do not always map onto a standard product record, so the sync needs deliberate structure.' },
      { title: 'No agreed source of truth.', description: 'When neither system formally owns a field, both write to it, and reconciliation becomes a standing job rather than an occasional fix.' },
    ],
    footer: '',
  },
  businessServices: {
    title: 'Our Odoo & Magento Integration Services',
    description:
      'Beyond Odoo Magento integration — the ecommerce, ERP, data, cloud, and automation services that help connected commerce operations run smoothly.',
    items: [
      { title: 'Odoo Integration', description: 'Connect Odoo with CRM, inventory, accounting, sales, and operational workflows.', href: '/odoo-integration', icon: Database },
      { title: 'Ecommerce Software Development', description: 'Custom storefronts, checkout, payments, marketplaces, and commerce platforms.', href: '/ecommerce-software-development', icon: ShoppingCart },
      { title: 'ERP Software Development', description: 'Custom ERP workflows and integrations for finance, inventory, orders, and operations.', href: '/erp-software-development', icon: Building2 },
      { title: 'Data Analytics', description: 'Sales, inventory, customer, finance, and operations reporting across connected systems.', href: '/data-analytics', icon: BarChart3 },
      { title: 'Cloud Migration', description: 'Scalable cloud infrastructure for ecommerce, ERP, integrations, and business data.', href: '/cloud-migration', icon: Cloud },
      { title: 'AI Software Development', description: 'Automation for product data, demand forecasting, customer support, and commerce workflows.', href: '/ai-software-development', icon: Brain },
    ],
  },
  differentiators: {
    title: 'Why Build Your Connector With Syntecho',
    items: [
      { title: 'Odoo Practitioners.', description: 'As an Odoo ERP development company that builds Magento integrations, we start from your actual versions and hosting on both sides, because version compatibility can decide whether the project works.' },
      { title: 'Catalog-First.', description: 'Configurable products, attribute sets, customer groups, and price lists are worked out before anything is written, because on this platform the catalog is usually the hard part.' },
      { title: 'Sync Designed to Be Debuggable.', description: 'Matching on stable references so records are linked rather than recreated, explicit rules for which side wins a conflict, queued processing with retries, and logs that answer what happened to one specific order. We do not promise that nothing will ever go wrong. We build so that when it does, you can see it and fix it.' },
      { title: 'Built for Your Store.', description: 'Your catalog, warehouses, pricing, and workflows. The connector adapts to the store rather than asking the store to fit the connector.' },
    ],
  },
  process: {
    title: 'How We Work',
    steps: [
      { title: 'Step 1: Discovery & Sync Scope', description: 'your store and Odoo versions and hosting, catalog structure, warehouses, and what genuinely needs to sync. We check reference uniqueness across the catalog first, since that determines whether anything else is possible. Deliverable: scope plus a field-mapping plan.' },
      { title: 'Step 2: Design & Mapping', description: 'the decisions that determine whether this works: how configurable products and attribute sets become Odoo variants, how websites and store views map to warehouses and companies, how customer groups and price lists translate, which order statuses import and from what date, and which system owns each field. Deliverable: architecture plus mapping.' },
      { title: 'Step 3: Build the Connector', description: 'custom connector and modules built in sprints against a staging environment. Deliverable: working sync increments each sprint.' },
      { title: 'Step 4: Sync & Migrate', description: 'connect the two systems, migrate and reconcile historical data, then run the chain end to end: order placed, invoiced, delivered in Odoo, tracking number returned to the storefront. Awkward cases get tested deliberately, including partial shipments, credit memos, and tax and price edge cases. Deliverable: tested sync plus validated migration.' },
      { title: 'Step 5: Go-Live & Support', description: 'phased go-live scheduled away from your peak season, then monitoring and support. Deliverable: support plan plus roadmap.' },
    ],
  },
  techStack: {
    title: 'Tech Stack',
    tabs: [
      { label: 'Odoo Back Office', items: ['Odoo modules', 'Python', 'XML-RPC and JSON-RPC', 'PostgreSQL'] },
      { label: 'Magento Commerce', items: ['Magento REST and GraphQL APIs', 'webhooks', 'OAuth', 'Open Source and Adobe Commerce'] },
      { label: 'Sync & Connectors', items: ['Product, inventory, order, customer, and fulfillment sync', 'webhooks and queues', 'retries'] },
      { label: 'Data & Migration', items: ['ETL and data migration', 'field and attribute mapping', 'reconciliation', 'deduplication'] },
      { label: 'Reporting', items: ['Odoo dashboards', 'sales and inventory analytics'] },
      { label: 'Cloud / Security', items: ['AWS', 'Azure', 'GCP', 'Odoo.sh', 'encryption', 'audit logging', 'SOC 2-aware practices'] },
    ],
  },
  caseStudy,
  faq: {
    title: 'FAQ',
    items: [
      { question: 'What does Odoo Magento integration include, and how is it different from general Odoo work or storefront development?', answer: 'This is the connector between the two systems: two-way sync of products, inventory, orders, customers, and fulfillment, plus any Odoo modules needed to fit your process. Broader Odoo consulting and implementation is separate work and lives on our main Odoo page. Storefront and theme development is a different discipline again and stays with you or your agency. On the choice between an existing connector and a custom one: if your versions are current and your catalog is straightforward, an existing product may well do, and we will say so.' },
      { question: 'What gets synced between the two systems?', answer: 'Products including configurable products and attributes, inventory across warehouses, orders, customers and customer groups, prices and price lists, tax rules, shipping and fulfillment with tracking, and credit memos. Sync can run on events or on a schedule, and each record type can move one way or both.' },
      { question: 'Is the sync real-time, and is it reliable?', answer: 'It can be event-driven or scheduled, depending on what your operation needs. On reliability, be skeptical of anyone promising perfection: throughput depends on API rate limits on both sides, your catalog size, and your configuration. What we design for is recoverability, meaning stable references so a retry matches rather than duplicates, explicit rules for which side wins a conflict, queued processing, and logs detailed enough to answer what happened to one specific order.' },
      { question: 'Do you build or redesign our storefront?', answer: 'No. We build the back-office integration. The storefront, its theme, and its front-end work stay with you or with your existing agency, and we are happy to coordinate with them on anything that touches both sides.' },
      { question: 'Which edition do you support, and can you handle several stores?', answer: 'We work with Magento Open Source and Adobe Commerce through the REST and GraphQL APIs. Several websites, store views, and warehouses can run against one Odoo back office, with stock shared or kept separate depending on how you actually operate. Version compatibility on both sides is confirmed in discovery rather than assumed.' },
      { question: 'Can you migrate our existing data and setup?', answer: 'Yes. Products, attributes, customers, and orders migrated and reconciled, with deduplication and field mapping. Two questions worth settling early: whether every product reference is unique and consistent across both systems, and how far back historical orders need to come, since a cut-off date usually saves more than it costs.' },
      { question: 'Will you replace Odoo or Magento?', answer: 'No. The storefront stays your storefront and Odoo stays your back office, running inventory, purchasing, and accounting. We build the connection between them. If what you need is broader Odoo work rather than an integration, our main Odoo page is the better starting point.' },
      { question: 'How do we start?', answer: 'Discovery, then a field-mapping and migration plan. You end up with a scope, the catalog and ownership decisions written down, and a prioritized plan for what to sync first.' },
    ],
  },
  finalCta: {
    title: 'Connect Magento and Odoo',
    description: 'Tell us where it breaks: orders not reaching Odoo, stock counts disagreeing, or a catalog that no standard connector handles properly. We will scope an integration around how your store actually runs, and say so if an existing product would do.',
  },
})

export const odooIntegrationMagentoFaqs = odooIntegrationMagentoPageConfig.faq.items

export const odooIntegrationWoocommercePageConfig = buildPage({
  hero: {
    breadcrumbLabel: 'Odoo Integration',
    badge: 'Odoo WooCommerce Integration Development in USA',
    heading: 'Odoo WooCommerce Integration Development in USA',
    description:
      'Ready-made connectors handle a plain store well. The complication with this platform is that a store is rarely plain: it sits inside a content management system where subscription, booking, custom field, and payment plugins each reshape what an order actually looks like. Syntecho provides Odoo integration services for WooCommerce, with a connector built around your store as it is rather than as a standard configuration assumes.',
    bullets: [
      'Two-way sync of products, inventory, orders, and customers between WooCommerce and Odoo',
      'Odoo integration with WooCommerce mapped to your catalog, warehouses, pricing, and taxes',
      'From setup and data migration through to ongoing support and monitoring',
    ],
    ctaLabel: 'Talk to Us About Your Odoo WooCommerce Integration',
    ctaMicrocopy: 'Custom Odoo WooCommerce connector · Two-way sync · Migration & support',
    trustStats: [
      { value: '50+ Odoo WooCommerce Integrations Delivered', valueClassName: 'text-xl md:text-2xl' },
      { value: 'Two-Way Sync · Products, Inventory, Orders, Customers', valueClassName: 'text-base md:text-lg' },
      { value: 'WooCommerce-Connected · Storefront Tied to Odoo Back Office', valueClassName: 'text-base md:text-lg' },
      { value: 'Migration-Ready · Setup to Go-Live and Support', valueClassName: 'text-base md:text-lg' },
    ],
  },
  trustLine:
    'Syntecho is an Odoo development company that builds your WooCommerce integration. We ask about your plugins before we ask about your catalog, because on this platform the plugins usually decide what the data looks like.',
  painPoints: {
    title: 'Where WooCommerce and Odoo Drift Apart',
    description:
      'Both systems do their own job. The problems live between them, and they usually surface at the worst possible moment. Here is where the gap shows.',
    items: [
      { title: 'Orders do not flow.', description: 'Somebody re-enters them into Odoo by hand, which works at low volume and breaks down as order volume grows.' },
      { title: 'Stock counts disagree.', description: 'When inventory only moves one way, the storefront can keep selling something the warehouse already shipped, and corrections happen after the customer notices.' },
      { title: 'Guest orders have nowhere to go.', description: 'Plenty of checkouts happen without an account, so the connector either matches the person by email or files the order against a placeholder customer. If that decision is made casually, it can distort customer records and reporting.' },
      { title: 'Variations slow everything down.', description: 'Products with many variations are processed one at a time through the storefront API, so a large catalog takes longer to update than a simple catalog.' },
    ],
    footer: '',
  },
  businessServices: {
    title: 'Our Odoo & WooCommerce Integration Services',
    description:
      'Beyond Odoo WooCommerce integration — the ecommerce, ERP, data, cloud, and automation services that help connected commerce operations run smoothly.',
    items: [
      { title: 'Odoo Integration', description: 'Connect Odoo with CRM, inventory, accounting, sales, and operational workflows.', href: '/odoo-integration', icon: Database },
      { title: 'Ecommerce Software Development', description: 'Custom storefronts, checkout, payments, marketplaces, and commerce platforms.', href: '/ecommerce-software-development', icon: ShoppingCart },
      { title: 'ERP Software Development', description: 'Custom ERP workflows and integrations for finance, inventory, orders, and operations.', href: '/erp-software-development', icon: Building2 },
      { title: 'Data Analytics', description: 'Sales, inventory, customer, finance, and operations reporting across connected systems.', href: '/data-analytics', icon: BarChart3 },
      { title: 'Cloud Migration', description: 'Scalable cloud infrastructure for ecommerce, ERP, integrations, and business data.', href: '/cloud-migration', icon: Cloud },
      { title: 'AI Software Development', description: 'Automation for product data, demand forecasting, customer support, and commerce workflows.', href: '/ai-software-development', icon: Brain },
    ],
  },
  differentiators: {
    title: 'Why Build Your Connector With Syntecho',
    items: [
      { title: 'Odoo Practitioners.', description: 'As an Odoo ERP development company that builds WooCommerce integrations, we start from your Odoo version and hosting and from the plugins running on your store, rather than from a default configuration.' },
      { title: 'Plugin-Aware.', description: 'Subscriptions, bookings, custom fields, and payment gateways all change what an order contains. We map what your store actually sends, including the fee and tax lines that standard connectors quietly drop.' },
      { title: 'Sync Designed to Be Debuggable.', description: 'Matching on stable references so records are linked rather than recreated, explicit rules for which side wins a conflict, queued processing with retries, and logs that answer what happened to one specific order. We do not promise that nothing will ever go wrong. We build so that when it does, you can see it and fix it.' },
      { title: 'Built for Your Store.', description: 'Your catalog, warehouses, pricing, and workflows. The connector adapts to the store rather than asking the store to fit the connector.' },
    ],
  },
  process: {
    title: 'How We Work',
    steps: [
      { title: 'Step 1: Discovery & Sync Scope', description: 'your store and Odoo versions and hosting, the plugins in play, catalog structure including how many variations you carry, warehouses, and what genuinely needs to sync. We check reference uniqueness across the catalog first. Deliverable: scope plus a field-mapping plan.' },
      { title: 'Step 2: Design & Mapping', description: 'the decisions that determine whether this works: how variations map to Odoo, how guest orders are handled and whether they create customers, how stores map to warehouses and companies, how coupons, fees, and taxes translate into order lines, and which system owns each field. Deliverable: architecture plus mapping.' },
      { title: 'Step 3: Build the Connector', description: 'custom connector and modules built in sprints against a staging site. Deliverable: working sync increments each sprint.' },
      { title: 'Step 4: Sync & Migrate', description: 'connect the two systems, migrate and reconcile historical data, then run the chain end to end: order placed, invoiced, delivered in Odoo, tracking returned to the storefront. Awkward cases get tested deliberately, including guest checkouts, refunds, partial deliveries, and bulk variation updates at your real catalog size. Deliverable: tested sync plus validated migration.' },
      { title: 'Step 5: Go-Live & Support', description: 'phased go-live scheduled away from your peak season, then monitoring and support, including a plan for what happens when a plugin update changes the data underneath. Deliverable: support plan plus roadmap.' },
    ],
  },
  techStack: {
    title: 'Tech Stack',
    tabs: [
      { label: 'Odoo Back Office', items: ['Odoo modules', 'Python', 'XML-RPC and JSON-RPC', 'PostgreSQL'] },
      { label: 'WooCommerce Storefront', items: ['WooCommerce REST API', 'signed webhooks', 'WordPress hooks and plugins'] },
      { label: 'Sync & Connectors', items: ['Product, inventory, order, customer, and fulfillment sync', 'webhooks and queues', 'retries'] },
      { label: 'Data & Migration', items: ['ETL and data migration', 'field and attribute mapping', 'reconciliation', 'deduplication'] },
      { label: 'Reporting', items: ['Odoo dashboards', 'sales and inventory analytics'] },
      { label: 'Cloud / Security', items: ['AWS', 'Azure', 'GCP', 'Odoo.sh', 'encryption', 'audit logging', 'SOC 2-aware practices'] },
    ],
  },
  caseStudy,
  faq: {
    title: 'FAQ',
    items: [
      { question: 'What does Odoo WooCommerce integration include, and how is it different from general Odoo work or storefront development?', answer: 'This is the connector between the two systems: two-way sync of products, inventory, orders, customers, and fulfillment, plus any Odoo modules needed to fit your process. Broader Odoo consulting and implementation is separate work and lives on our main Odoo page. Storefront, theme, and WordPress front-end work are separate from this integration and stay with you or your agency. On the choice between an existing connector and a custom one: if your store is close to standard, an existing product may well do, and we will say so.' },
      { question: 'What gets synced between the two systems?', answer: 'Products including variations and attributes, inventory across warehouses, orders including guest checkouts, customers, prices and coupons, tax rules, and shipping and fulfillment with tracking. Sync can run on webhooks or on a schedule, and each record type can move one way or both.' },
      { question: 'Is the sync real-time, and is it reliable?', answer: 'It can be event-driven through webhooks, or scheduled. On reliability, be skeptical of anyone promising perfection: this platform processes product variations individually through its API, so a large catalog is genuinely slower to update than a small one, and throughput also depends on rate limits, hosting, and your plugin stack. What we design for is recoverability, meaning stable references so a retry matches rather than duplicates, explicit conflict rules, queued processing, and logs detailed enough to trace one order.' },
      { question: 'Do you build or redesign our storefront?', answer: 'No. We build the back-office integration. The storefront, its theme, and the WordPress side stay with you or your existing agency, and we are happy to coordinate with them on anything that touches both systems.' },
      { question: 'Can you handle guest checkouts and heavily customized stores?', answer: 'Yes, and both are worth deciding rather than defaulting. Guest orders can be matched to an existing customer by email, or filed against a placeholder, and the right answer depends on how you report and invoice. Customization matters too: subscription, booking, custom field, and payment plugins change what an order contains, and we map what your store actually sends rather than what a standard schema expects.' },
      { question: 'Can you migrate our existing data and setup?', answer: 'Yes. Products, variations, customers, and orders migrated and reconciled, with deduplication and field mapping. Two things are worth settling early: whether every product reference is unique and consistent on both sides, and how far back historical orders need to come, since a cut-off usually saves more than it costs.' },
      { question: 'Will you replace Odoo or WooCommerce?', answer: 'No. The storefront stays your storefront and Odoo stays your back office, running inventory, purchasing, and accounting. We build the connection between them. If what you need is broader Odoo work rather than an integration, our main Odoo page is the better starting point.' },
      { question: 'How do we start?', answer: 'Discovery, then a field-mapping and migration plan. You end up with a scope, the plugin and ownership decisions written down, and a prioritized plan for what to sync first.' },
    ],
  },
  finalCta: {
    title: 'Connect WooCommerce and Odoo',
    description: 'Tell us where it breaks: orders not reaching Odoo, stock counts disagreeing, or a store customized enough that no standard connector fits. We will scope an integration around how your store actually runs, and say so if an existing product would do.',
  },
})

export const odooIntegrationWoocommerceFaqs = odooIntegrationWoocommercePageConfig.faq.items
