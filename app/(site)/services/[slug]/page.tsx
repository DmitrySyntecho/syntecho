import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { EstimatorTeaser } from '@/components/estimator/estimator-teaser'
import { PageHero } from '@/components/redesign/kit/page-hero'
import { Section, FeatureGrid, CheckList, Steps, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'
import { FaqList } from '@/components/redesign/kit/faq'
import { Reveal } from '@/components/redesign/motion'
import { ogImage } from '@/lib/og'

type ServiceData = {
  title: string
  subtitle: string
  description: string
  metaTitle?: string
  metaDescription?: string
  keywords?: string[]
  benefits: string[]
  useCases: { title: string; description: string }[]
  integrations: string[]
  process: { step: string; description: string }[]
  faqs: { question: string; answer: string }[]
  relatedServices?: string[]
}

const servicesData: Record<string, ServiceData> = {
  'business-systems-engineering': {
    title: 'Business Systems Engineering',
    metaTitle: 'Business Systems Engineering | Syntecho',
    metaDescription: 'We audit your systems, design the ideal architecture, and connect your CRM, billing, and operations into a unified platform — no more data silos.',
    subtitle: 'Architect and connect your entire business stack',
    description: 'We audit your existing systems, design the ideal architecture, and connect your CRM, billing, operations, and communications into a unified platform. No more duct-tape integrations or data silos.',
    benefits: [
      'Full systems audit and gap analysis',
      'CRM + billing + ops architecture design',
      'Data pipeline design and implementation',
      'Tool consolidation and migration planning',
      'Ongoing system health monitoring',
    ],
    useCases: [
      { title: 'CRM Architecture', description: 'Design and implement HubSpot or Salesforce setups that actually match how your team sells.' },
      { title: 'Lead-to-Cash Pipeline', description: 'Connect marketing, sales, billing, and fulfillment into one continuous data flow.' },
      { title: 'Tool Consolidation', description: 'Replace 10 disconnected tools with 3 that work together and share data automatically.' },
      { title: 'Data Infrastructure', description: 'Build data pipelines that keep all your systems in sync in real time.' },
    ],
    integrations: ['HubSpot', 'Salesforce', 'Stripe', 'QuickBooks', 'Zapier', 'Segment', 'AWS', 'PostgreSQL'],
    process: [
      { step: 'Systems Audit', description: 'We map every tool, integration, and data flow in your current stack.' },
      { step: 'Architecture Design', description: 'Design the target state with proper data models and integration patterns.' },
      { step: 'Prioritized Roadmap', description: 'Identify quick wins and long-term improvements with clear sequencing.' },
      { step: 'Implementation', description: 'Build integrations, migrate data, and configure systems in phases.' },
      { step: 'Monitoring & Iteration', description: 'Set up health dashboards and iterate based on real usage data.' },
    ],
    faqs: [
      { question: 'How is this different from CRM consulting?', answer: 'We go beyond CRM setup. We engineer the entire system connecting your CRM, billing, operations, and customer communications into a unified platform.' },
      { question: 'Do you replace our existing tools?', answer: 'Not necessarily. We often optimize and connect existing tools rather than replacing them. We only recommend changes when they provide clear ROI.' },
      { question: 'How long does a systems audit take?', answer: 'A typical audit takes 1-2 weeks depending on the complexity of your stack. You get a detailed report with prioritized recommendations.' },
      { question: 'Can you work with our internal team?', answer: 'Absolutely. We can lead the project end-to-end or work alongside your developers and ops team.' },
    ],
    relatedServices: ['custom-software-development-services', 'odoo-integration-services', 'custom-application-development'],
  },
  'custom-software-development-services': {
    title: 'Custom Software Development Services Built Around Your Business',
    subtitle: 'We design and build custom software systems tailored to your workflows, team structure, reporting needs, and operational goals',
    description: 'Syntecho designs and builds custom software for companies that need better workflows, cleaner operations, stronger visibility, and systems that fit how the business actually runs. We specialize in internal business systems, client and vendor portals, workflow automation, dashboards and reporting, ERP/CRM integrations, and API-connected systems.',
    metaTitle: 'Custom Software Development Services for Growing Businesses | Syntecho',
    metaDescription: 'Syntecho provides custom software development services for businesses that need tailored systems, portals, dashboards, workflow tools, integrations, and scalable operational software.',
    keywords: ['custom software development services', 'custom software development', 'custom software development company', 'custom software development solutions', 'custom software developers', 'custom software consulting', 'bespoke software development services', 'custom software development services usa'],
    benefits: [
      'Software designed around your actual workflows, not forcing your processes into generic boxes',
      'Internal systems, portals, dashboards, and automation built for operational fit',
      'Full integration across your tech stack - CRM, ERP, accounting, payment processing, and custom systems',
      'Stronger visibility and control through custom dashboards and reporting',
      'Faster operations through automated workflows and reduced manual work',
      'Long-term flexibility and scalability without expensive migrations',
    ],
    useCases: [
      { 
        title: 'Operations Management Systems', 
        description: 'Custom systems purpose-built for your operations: inventory management, project tracking, resource scheduling, financial forecasting, and operational dashboards.' 
      },
      { 
        title: 'Vendor and Partner Portals', 
        description: 'Self-service portals that let vendors manage accounts, track orders, and collaborate with your team. Partner portals for supply chain visibility and integration.' 
      },
      { 
        title: 'Customer Self-Service Portals', 
        description: 'Client portals for order tracking, account management, support requests, and collaboration. Improves customer satisfaction and reduces support volume.' 
      },
      { 
        title: 'Internal Workflow Tools', 
        description: 'Custom tools that automate internal processes: form submission → approval → execution → reporting, all with smart routing and notifications.' 
      },
      { 
        title: 'Quote, Order, and Request Systems', 
        description: 'Purpose-built systems for managing quotes, orders, or requests with configurable approval workflows, pricing rules, and customer communication.' 
      },
      { 
        title: 'Reporting and KPI Dashboards', 
        description: 'Real-time operational dashboards for leadership and teams. Business intelligence built into your operations instead of external reports and exports.' 
      },
      { 
        title: 'Approval and Compliance Workflows', 
        description: 'Automated workflows for approvals, compliance checks, and audit trails. Ensures consistency, reduces errors, and maintains full compliance history.' 
      },
      { 
        title: 'ERP and CRM-Connected Applications', 
        description: 'Software that connects seamlessly with Salesforce, NetSuite, Odoo, QuickBooks, and custom systems. Data flows cleanly with no manual entry.' 
      },
    ],
    integrations: ['React', 'Next.js', 'Node.js', 'Python', 'TypeScript', 'PostgreSQL', 'MongoDB', 'Stripe', 'Salesforce', 'NetSuite', 'Odoo', 'AWS', 'Vercel', 'GraphQL'],
    process: [
      { step: 'Discovery and Workflow Analysis', description: 'We interview stakeholders, map current processes, identify pain points, and understand your operational challenges. This discovery informs everything that follows.' },
      { step: 'Solution Architecture and Planning', description: 'We design scalable systems with clear data models, service boundaries, and integration points. You review and approve the architecture before development starts.' },
      { step: 'Phased Implementation', description: 'Our team builds your system in 2-week sprints with regular demos and feedback incorporation. You control priorities and see working software continuously.' },
      { step: 'Integration-Aware Development', description: 'We integrate with your existing systems, migrate data carefully, and prepare your team for go-live with training and documentation.' },
      { step: 'Practical Business Focus', description: 'We manage controlled production rollout with monitoring and on-call support. You have peace of mind that your systems are reliable and support operations.' },
      { step: 'Ongoing Support and Optimization', description: 'Post-launch, we work with you on optimization, new features, and scaling. Your software evolves with your business needs.' },
    ],
    faqs: [
      { question: 'What are custom software development services?', answer: 'Custom software development services involve designing and building software systems specifically for your business needs. Unlike off-the-shelf platforms, custom software is engineered around your exact workflows, operations, integrations, and reporting needs. This means better fit, higher efficiency, and less workaround.' },
      { question: 'How is custom software different from off-the-shelf software?', answer: 'Off-the-shelf software forces your business to adapt to the tool. Custom software is built around how your business actually operates. Custom software integrates seamlessly with your entire tech stack. Off-the-shelf often requires painful workarounds or expensive plugins. Most mature companies use both: custom for competitive advantages and specific workflows, off-the-shelf for standard processes.' },
      { question: 'What kinds of custom software can Syntecho build?', answer: 'We build internal business systems, customer and vendor portals, workflow automation tools, custom dashboards and reporting, integrations between systems, SaaS applications, and customer-facing platforms. Essentially any software that gives you operational advantage, improves efficiency, extends your capabilities, or supports growth.' },
      { question: 'Can custom software integrate with our current tools?', answer: 'Yes, integration is core to our approach. We build software that connects seamlessly with CRM (Salesforce), ERP (NetSuite, Odoo), accounting software (QuickBooks), payment processing (Stripe), and custom systems. This ensures data flows cleanly across your entire tech stack without manual entry or data silos.' },
      { question: 'Do all custom software projects need to start with a full rebuild?', answer: 'Not necessarily. Sometimes we modernize existing systems, migrate off legacy platforms, or enhance current applications. Often projects combine new custom development with system integrations - connecting new software to your existing stack. We assess your situation and recommend the most cost-effective path.' },
      { question: 'How do we know if we need custom software?', answer: 'You likely need custom software if: workflows are too specific for standard tools, teams use too many disconnected systems, manual work is slowing execution, you need stronger visibility and control, growth is exposing system limitations, or off-the-shelf tools require painful workarounds. If your processes are standard industry practice, platforms are usually better.' },
    ],
    relatedServices: ['custom-software-development-services', 'custom-application-development', 'software-development-consulting', 'odoo-integration-services', 'api-integration-services', 'business-systems-engineering'],
  },
  'custom-application-development': {
    title: 'Custom Application Development for Real Business Workflows',
    subtitle: 'We build custom applications that help businesses manage workflows, users, approvals, reporting, and operations with more structure and less friction',
    description: 'Syntecho builds custom applications for businesses that need internal apps, portals, workflow systems, dashboards, and integrated software built around real operations. We specialize in custom business applications, customer and vendor portals, workflow automation tools, reporting dashboards, and ERP/CRM-connected applications.',
    metaTitle: 'Custom Application Development Services for Business Workflows | Syntecho',
    metaDescription: 'Syntecho provides custom application development services for businesses that need internal apps, portals, workflow systems, dashboards, and integrated software built around real operations.',
    keywords: ['custom application development', 'custom application development company', 'custom application development services', 'custom app development company', 'custom application software', 'custom application development solutions', 'application development company', 'custom application development usa'],
    benefits: [
      'Applications built around your workflows, not forcing processes into generic templates',
      'Better user experience designed specifically for your team and business logic',
      'Cleaner process control with structured workflows, approvals, and automation',
      'Seamless integration with your existing CRM, ERP, and business systems',
      'Easier to expand with new features and workflows as your business grows',
      'Full code and data ownership with no licensing fees or platform lock-in',
    ],
    useCases: [
      { 
        title: 'Internal Business Applications', 
        description: 'Custom applications for operations management, inventory tracking, project management, resource scheduling, and process control - built around your exact workflows.' 
      },
      { 
        title: 'Customer-Facing Portals', 
        description: 'Self-service applications for clients to track orders, manage accounts, submit requests, or access data. Improves customer satisfaction and reduces your support burden.' 
      },
      { 
        title: 'Vendor and Partner Portals', 
        description: 'Applications for vendors and partners to collaborate with your team. Supply chain visibility, order management, and real-time communication.' 
      },
      { 
        title: 'Workflow and Approval Applications', 
        description: 'Eliminate spreadsheets and email for process management. Form submission → intelligent routing → approval workflows → execution with full audit trails.' 
      },
      { 
        title: 'Reporting and Dashboard Applications', 
        description: 'Real-time dashboards and reporting tools built into your operations. KPI tracking, business intelligence, and operational visibility in one place.' 
      },
      { 
        title: 'ERP, CRM, and API-Connected Applications', 
        description: 'Custom applications that integrate seamlessly with Salesforce, NetSuite, Odoo, QuickBooks, and other systems. Data flows cleanly without manual entry.' 
      },
      { 
        title: 'Quote, Order, and Request Systems', 
        description: 'Purpose-built applications for managing quotes, orders, or requests with configurable workflows, pricing rules, approval chains, and customer communication.' 
      },
      { 
        title: 'Task, Field Service, and Coordination Tools', 
        description: 'Applications for field teams, coordinators, or project managers. Real-time task tracking, location services, photo capture, and reporting.' 
      },
    ],
    integrations: ['React', 'Next.js', 'Node.js', 'Python', 'TypeScript', 'PostgreSQL', 'MongoDB', 'Salesforce', 'NetSuite', 'Odoo', 'QuickBooks', 'Stripe', 'AWS', 'Vercel'],
    process: [
      { step: 'Workflow and Requirements Discovery', description: 'We interview stakeholders, map existing workflows, identify pain points, and document requirements. We understand not just what you need, but why.' },
      { step: 'Application Architecture and Design', description: 'We design the application with clear data models, user flows, and integration points. You review and approve the design before development begins.' },
      { step: 'Phased Development and Iteration', description: 'Build in 2-week sprints with working features delivered each sprint. Your feedback shapes priorities and direction throughout development.' },
      { step: 'Integration and System Connection', description: 'We integrate with your existing systems, handle data migration, and prepare your team for go-live with training and documentation.' },
      { step: 'Production Launch and Rollout', description: 'Controlled rollout with monitoring and support. We manage the launch and ensure your team transitions smoothly to the new application.' },
      { step: 'Ongoing Support and Feature Evolution', description: 'Post-launch support for optimization, bug fixes, and new features. Your application evolves with your business needs.' },
    ],
    faqs: [
      { question: 'What is custom application development?', answer: 'Custom application development involves designing and building software applications specifically for your business needs and workflows. Unlike off-the-shelf software, custom applications are built around how your business actually operates - your processes, your team structure, your integrations, and your reporting needs. This results in better user experience, higher efficiency, and stronger alignment with operations.' },
      { question: 'What kinds of applications can Syntecho build?', answer: 'We build internal business applications, customer-facing portals, vendor and partner portals, workflow automation tools, reporting and dashboard applications, quote and order systems, field service apps, and applications that integrate with your existing CRM, ERP, or other systems. Essentially any application that gives you operational advantage or improves how your team works.' },
      { question: 'How is custom application development different from custom software development?', answer: 'Custom application development typically focuses on a specific application for a specific workflow or user group. Custom software development is broader - it might include multiple connected systems, complex integrations, or comprehensive business system redesigns. Applications are often more focused and phased. We can help with both - sometimes starting with a focused application, then expanding into broader software systems.' },
      { question: 'Can a custom application integrate with our ERP or CRM?', answer: 'Yes, integration is a core part of our approach. We build applications that connect seamlessly with Salesforce, NetSuite, Odoo, QuickBooks, and other systems. This ensures data flows cleanly across your entire tech stack without manual entry or data silos.' },
      { question: 'Do we need to replace everything to build a custom application?', answer: 'No. Custom applications often work alongside your existing systems. You might build a custom portal on top of Salesforce, or a custom workflow tool that connects to your ERP. We assess your situation and recommend the most practical path - sometimes a focused application makes more sense than a full rebuild.' },
      { question: 'How do I know if we need a custom app?', answer: 'You likely need a custom application if: a specific workflow needs a better system, teams use spreadsheets and email for process management, existing platforms do not provide the right user experience, you need an app connected to your existing systems, or a phased approach makes more sense than a full rebuild. If your needs align with standard industry processes, platforms are usually better. We help you figure out what your business actually needs.' },
    ],
    relatedServices: ['custom-software-development-services', 'custom-software-development-services', 'software-development-consulting', 'odoo-integration-services', 'business-systems-engineering'],
  },
  'software-development-consulting': {
    title: 'Software Development Consulting for Smarter System Decisions',
    subtitle: 'We help businesses define software priorities, evaluate existing systems, plan architecture, reduce implementation risk, and move toward the right solution with more clarity',
    description: 'Syntecho provides software development consulting services to help businesses plan systems, evaluate architecture, improve workflows, assess platforms, and define the right path for implementation. Consulting helps you understand your current environment, identify bottlenecks, evaluate options, define requirements, assess integrations, and plan phased implementation.',
    metaTitle: 'Software Development Consulting Services for Business Systems | Syntecho',
    metaDescription: 'Syntecho provides software development consulting services to help businesses plan systems, evaluate architecture, improve workflows, assess platforms, and define the right path for implementation.',
    keywords: ['software development consulting', 'software development consulting services', 'software development consultant', 'software development consulting company', 'software development consultants', 'software development consulting firm', 'software development consultation', 'software development advisory services'],
    benefits: [
      'Better decisions before development - clarity before major investment',
      'Clear priorities and requirements defined upfront',
      'Reduced implementation risk through structured discovery and planning',
      'Stronger alignment across teams on strategy and direction',
      'A more practical roadmap for execution and scaling',
      'Business-first analysis that guides technical decisions',
    ],
    useCases: [
      { 
        title: 'Evaluating Whether to Build or Buy', 
        description: 'Determine if custom development, platform implementation, or SaaS solutions make sense for your specific situation. Understand costs, timelines, and trade-offs.' 
      },
      { 
        title: 'Defining a Custom Software Roadmap', 
        description: 'Plan phased custom development with clear priorities, milestones, and success metrics. Understand what to build first, what to integrate, what to defer.' 
      },
      { 
        title: 'Planning ERP or CRM Integrations', 
        description: 'Assess platform fit, plan integration strategy with existing systems, define custom development needs, and prepare for implementation.' 
      },
      { 
        title: 'Reviewing Portal or Internal Tool Concepts', 
        description: 'Evaluate proposed applications for workflow fit, architecture feasibility, integration points, and implementation approach before committing resources.' 
      },
      { 
        title: 'Assessing Legacy System Modernization', 
        description: 'Understand current state, identify technical debt, evaluate migration approaches, and plan phased modernization strategy.' 
      },
      { 
        title: 'Structuring Workflow Automation Opportunities', 
        description: 'Identify automation potential, prioritize high-impact opportunities, plan implementation, and reduce manual process friction.' 
      },
      { 
        title: 'Preparing for Phased Digital Transformation', 
        description: 'Define multi-phase technology strategy, align business and technical priorities, and establish clear execution roadmap.' 
      },
      { 
        title: 'Clarifying Requirements Before Development Starts', 
        description: 'Conduct structured discovery to document clear requirements, define scope, assess risks, and avoid costly development direction changes.' 
      },
    ],
    integrations: ['Architecture Planning', 'System Analysis', 'Workflow Evaluation', 'Platform Assessment', 'Integration Strategy', 'Risk Reduction'],
    process: [
      { step: 'Business-First Discovery', description: 'Understand your business goals, current workflows, challenges, and vision. We learn how your business actually operates and what success looks like.' },
      { step: 'Structured System Assessment', description: 'Analyze existing systems, processes, team structure, and technology landscape. Identify bottlenecks, inefficiencies, and opportunities.' },
      { step: 'Options and Recommendations', description: 'Present multiple strategic paths with clear pros/cons, costs, risks, and timelines. Tailor guidance to your specific situation, not generic advice.' },
      { step: 'Practical Implementation Roadmap', description: 'Develop phased roadmap with clear priorities, milestones, dependencies, and success metrics that guide actual execution.' },
      { step: 'Advisory Support During Execution', description: 'Guide your team through implementation decisions, review vendor selections, manage timelines, and ensure quality delivery.' },
      { step: 'Implementation-Aware Guidance', description: 'Provide ongoing strategic support as your technology evolves, helping you adapt and scale.' },
    ],
    faqs: [
      { question: 'What is software development consulting?', answer: 'Software development consulting helps businesses make strategic technology decisions. We analyze your situation, define requirements, evaluate options, and create roadmaps before development starts. Consulting is about reducing risk and ensuring you invest in the right solution.' },
      { question: 'What does a software development consultant do?', answer: 'Consultants analyze your systems and workflows, identify opportunities and risks, evaluate platform and technology options, define clear requirements, and create phased implementation roadmaps. We guide strategy before development begins - helping you answer "what" and "why" before builders tackle "how".' },
      { question: 'Is consulting only for companies planning custom software?', answer: 'No. Consulting helps with custom software planning, platform evaluation and implementation, system modernization, workflow automation opportunities, and general technology strategy. It applies whenever you need clarity before major technology investment.' },
      { question: 'Can software development consulting help with existing systems?', answer: 'Yes. We assess existing systems for technical debt and modernization potential, plan integration strategies, evaluate whether to extend or replace, and help structure improvement roadmaps. Many engagements focus on improving what you already have.' },
      { question: 'Does consulting lead into implementation?', answer: 'Often, yes. After consulting defines strategy and roadmap, implementation typically follows. However, consulting can be standalone - you might use our recommendations with another vendor. We are advisory partners first.' },
      { question: 'How do we know if consulting is the right first step?', answer: 'Consulting makes sense when: you are unclear about what to build, you have disconnected systems causing friction, you face uncertainty about custom vs. platform, you want to reduce risk before major investment, or you need help defining requirements before development starts. If you are ready to build and know exactly what you need, development might be the first step.' },
    ],
    relatedServices: ['custom-software-development-services', 'custom-application-development', 'software-development-consulting', 'odoo-integration-services', 'portal-development-services', 'business-systems-engineering'],
  },
  'odoo-integration-services': {
    title: 'Odoo Integration Services for Connected Business Operations',
    subtitle: 'We help businesses connect Odoo with the systems they already use so data, workflows, reporting, and operations move more cleanly across the business',
    description: 'Syntecho provides Odoo integration services for businesses that need Odoo connected with CRM, finance, eCommerce, portals, reporting, and custom operational workflows. We help you turn Odoo into an operational hub by integrating it cleanly with your entire tech stack.',
    metaTitle: 'Odoo Integration Services for ERP, CRM, Finance & Operations | Syntecho',
    metaDescription: 'Syntecho provides Odoo integration services for businesses that need Odoo connected with CRM, finance, eCommerce, portals, reporting, and custom operational workflows.',
    keywords: ['odoo integration services', 'odoo integration', 'odoo integrations', 'odoo integrator', 'odoo integrators', 'odoo integration consultants', 'odoo erp integration', 'odoo api integration', 'connect odoo', 'best odoo integration'],
    benefits: [
      'Cleaner data flow - Odoo stays synchronized with CRM, finance, eCommerce, and portals without manual work',
      'Less operational friction - workflows connect across systems instead of relying on exports and manual data entry',
      'Better reporting and visibility - unified operational dashboards instead of fragmented spreadsheets',
      'Stronger system adoption - teams work in systems that are actually connected and relevant to their role',
      'Faster processes - automation replaces manual workarounds between disconnected tools',
      'Long-term scalability - integrations grow with your business without expensive rebuilds',
    ],
    useCases: [
      { 
        title: 'Odoo and CRM Integration', 
        description: 'Keep CRM and Odoo aligned so leads flow from CRM into sales orders, and customer data stays consistent across both systems.' 
      },
      { 
        title: 'Odoo and Finance Integration', 
        description: 'Connect Odoo accounting with QuickBooks, external banking, or corporate finance systems. Invoices, expenses, and reconciliation flow cleanly.' 
      },
      { 
        title: 'Odoo and eCommerce/Website Integration', 
        description: 'Sync Odoo inventory with Shopify, WooCommerce, or custom websites. Orders, product data, and fulfillment connect in real-time.' 
      },
      { 
        title: 'Odoo and Portal Integration', 
        description: 'Build customer or vendor portals that connect to Odoo - order tracking, invoice access, and reporting without logging into Odoo directly.' 
      },
      { 
        title: 'Odoo and Workflow Automation', 
        description: 'Automate workflows triggered by Odoo data - approvals, notifications, task creation, and status updates across connected systems.' 
      },
      { 
        title: 'Odoo as Operational Hub', 
        description: 'Use Odoo as the system of record for operations, connected to CRM, finance, eCommerce, portals, and reporting dashboards.' 
      },
      { 
        title: 'Odoo API and Custom Integration', 
        description: 'Build custom integrations connecting Odoo with proprietary systems, legacy platforms, or specialized business tools.' 
      },
      { 
        title: 'Odoo Reporting and Data Sync', 
        description: 'Synchronize data from Odoo to data warehouses, analytics platforms, or custom reporting systems for business intelligence.' 
      },
    ],
    integrations: ['Odoo ERP', 'Odoo CRM', 'Odoo API', 'Salesforce', 'HubSpot', 'Shopify', 'WooCommerce', 'QuickBooks', 'Stripe', 'Custom Systems'],
    process: [
      { step: 'Workflow and Data Assessment', description: 'Map how data currently flows between systems. Identify manual work, disconnects, and integration opportunities.' },
      { step: 'Integration Architecture Design', description: 'Design clean integration points between Odoo and your tech stack. Plan APIs, data sync, and automation workflows.' },
      { step: 'Integration Development', description: 'Build and test integrations. We use Odoo native integration tools, middleware, or custom APIs depending on what makes sense.' },
      { step: 'Data Synchronization', description: 'Ensure data stays clean across systems with conflict resolution and error handling built in.' },
      { step: 'Testing and Validation', description: 'Thoroughly test all integration workflows with real data before production. Validate data accuracy and system performance.' },
      { step: 'Production Launch and Support', description: 'Deploy integrations with monitoring, runbooks, and on-call support to ensure smooth operation.' },
    ],
    faqs: [
      { question: 'What are Odoo integration services?', answer: 'Odoo integration services help businesses connect Odoo with the other systems they use - CRM, accounting, eCommerce, portals, reporting, and custom tools. Integration ensures data flows cleanly between systems so teams do not need to export and re-enter data manually.' },
      { question: 'Can Odoo integrate with the systems we already use?', answer: 'Yes, that is the core value of Odoo integration services. We connect Odoo with Salesforce, HubSpot, Shopify, QuickBooks, Stripe, and custom systems. Odoo becomes the operational hub with everything else feeding clean data into and out of it.' },
      { question: 'What types of Odoo integrations does Syntecho help with?', answer: 'We help with Odoo API integrations, CRM and lead flow integration, finance and accounting sync, website and eCommerce integration, portal and workflow integration, reporting and data synchronization, and custom system integrations.' },
      { question: 'Do we need custom development for Odoo integrations?', answer: 'It depends on what you are connecting. Many Odoo integrations use native connectors or middleware. Some require custom development for unique workflows. We assess your situation and recommend the most practical approach.' },
      { question: 'How do we know if Odoo should be the system of record?', answer: 'Odoo works as your operational system of record when it is connected to CRM, finance, inventory, and reporting. If your current setup is fragmented with data in multiple places, Odoo as a hub usually makes sense. We help you assess during discovery.' },
      { question: 'Can Odoo integration help reduce manual work?', answer: 'Yes, that is the primary benefit. Integration eliminates manual exports, data re-entry, and workarounds. Workflows automate across systems. Data stays synchronized without human intervention.' },
    ],
    relatedServices: ['custom-software-development-services', 'custom-software-development-services', 'software-development-consulting', 'api-integration-services', 'business-systems-engineering'],
  },
  'api-integration-services': {
    title: 'API Integration Services for Connected Business Systems',
    subtitle: 'We help businesses connect ERP, CRM, finance, portals, websites, dashboards, and custom applications so data and workflows move more reliably across the organization',
    description: 'Syntecho provides API integration services for businesses that need ERP, CRM, finance, portals, websites, dashboards, and operational systems connected through reliable workflows and data sync. We help you turn fragmented software environments into connected operational systems.',
    metaTitle: 'API Integration Services for ERP, CRM, Portals & Business Systems | Syntecho',
    metaDescription: 'Syntecho provides API integration services for businesses that need ERP, CRM, finance, portals, websites, dashboards, and operational systems connected through reliable workflows and data sync.',
    keywords: ['api integration services', 'api integration', 'api integration company', 'api integration solutions', 'api integration service', 'api integration consultants', 'api integration development services', 'custom api integration services', 'business system integration services'],
    benefits: [
      'Less duplicate data entry - systems stay synchronized without manual work',
      'Faster operational workflows - data moves cleanly between systems automatically',
      'Better reporting consistency - unified data across ERP, CRM, finance, and dashboards',
      'Stronger process control - structured workflows and automation across systems',
      'Better scalability - integrations grow with your business without breaking',
      'Reduced manual handoffs - teams work in connected systems instead of exporting and re-entering',
    ],
    useCases: [
      { 
        title: 'ERP Integrations', 
        description: 'Connect ERP systems (NetSuite, Odoo, SAP) with CRM, accounting, inventory, and operational workflows. Data flows cleanly from order to fulfillment to accounting.' 
      },
      { 
        title: 'CRM Integrations', 
        description: 'Sync CRM with ERP, accounting, eCommerce, and support systems. Leads flow automatically, customer data stays consistent, sales and operations align.' 
      },
      { 
        title: 'Finance and Accounting Integrations', 
        description: 'Connect accounting systems (QuickBooks, Xero) with ERP, CRM, and expense management. Invoices, expenses, and reconciliation happen automatically.' 
      },
      { 
        title: 'Portal and Website Integrations', 
        description: 'Build customer and vendor portals connected to your backend systems. Orders, tracking, invoices, and data sync without manual intervention.' 
      },
      { 
        title: 'Custom Application Integrations', 
        description: 'Connect custom apps, legacy systems, and specialized tools. Custom API workflows for unique business processes and automation.' 
      },
      { 
        title: 'Workflow Automation Through APIs', 
        description: 'Automate workflows triggered by system events - approvals, notifications, task creation, status updates across connected platforms.' 
      },
      { 
        title: 'Reporting and Data Synchronization', 
        description: 'Sync data from multiple systems into data warehouses, analytics platforms, or custom reporting dashboards for business intelligence.' 
      },
      { 
        title: 'Website and Form Integrations', 
        description: 'Connect website forms, eCommerce systems, and customer touchpoints to backend operational systems. Lead capture, order processing, and data collection automated.' 
      },
    ],
    integrations: ['ERP Systems', 'CRM Platforms', 'Accounting Software', 'API Development', 'Middleware Solutions', 'Data Synchronization', 'Webhooks', 'Custom Workflows'],
    process: [
      { step: 'Systems and Workflow Assessment', description: 'Map your current systems, data flows, and manual work. Identify integration opportunities and prioritize business-critical connections.' },
      { step: 'Integration Architecture Design', description: 'Design clean API connections between systems. Plan data sync, conflict resolution, error handling, and workflow automation.' },
      { step: 'API Integration Development', description: 'Build and test integrations using APIs, webhooks, middleware, or custom connectors depending on the systems and requirements.' },
      { step: 'Data Mapping and Validation', description: 'Map data fields between systems, set up transformation logic, and validate data accuracy and consistency.' },
      { step: 'Testing and Monitoring Setup', description: 'Test all integration workflows with real data. Set up monitoring, alerting, and error recovery processes.' },
      { step: 'Production Launch and Support', description: 'Deploy integrations with documentation and runbooks. Provide ongoing support for maintenance, optimization, and scaling.' },
    ],
    faqs: [
      { question: 'What are API integration services?', answer: 'API integration services help businesses connect their software systems so data and workflows move reliably across the organization. Instead of manual exports, re-entry, and duplicate data, integrations create clean connections between ERP, CRM, finance, portals, and other platforms.' },
      { question: 'What types of systems can be integrated through APIs?', answer: 'Virtually any system with an API can be integrated. ERP systems (NetSuite, Odoo, SAP), CRM platforms (Salesforce, HubSpot), accounting software (QuickBooks, Xero), eCommerce platforms, custom applications, websites, and data warehouses can all be connected.' },
      { question: 'Do API integrations require custom development?', answer: 'It depends on the systems and complexity. Some integrations use pre-built connectors or middleware. Others require custom API development for unique workflows or specialized logic. We assess your situation and recommend the most practical approach.' },
      { question: 'Can API integrations reduce manual work?', answer: 'Yes, that is the primary benefit. Integrations eliminate manual exports, data re-entry, duplicate entry across systems, and fragmented workflows. Data syncs automatically, processes automate across systems, and teams work in connected tools.' },
      { question: 'How do we know what should be integrated first?', answer: 'We prioritize based on business impact - start with connections that eliminate the most manual work or create the biggest operational friction. Usually this is CRM-to-ERP, ERP-to-accounting, or order-to-fulfillment workflows.' },
      { question: 'Can Syntecho help with both integration strategy and implementation?', answer: 'Yes. We can assess your situation and recommend integration strategy, then implement the integrations we design. We can also provide consulting on integration roadmaps or handle implementation if you define the strategy.' },
    ],
    relatedServices: ['custom-software-development-services', 'custom-software-development-services', 'software-development-consulting', 'odoo-integration-services', 'portal-development-services', 'business-systems-engineering'],
  },
  'portal-development-services': {
    title: 'Portal Development Services for Connected Business Workflows',
    subtitle: 'We build custom portals that help businesses manage customer, vendor, partner, and internal workflows with better visibility, cleaner coordination, and stronger system integration',
    description: 'Syntecho provides portal development services for businesses that need customer portals, vendor portals, partner portals, internal workflow portals, and portals connected to ERP, CRM, finance, and reporting systems. We help you centralize requests, documents, approvals, status tracking, communication, and workflows in connected portal experiences.',
    metaTitle: 'Portal Development Services for Client, Vendor & Partner Workflows | Syntecho',
    metaDescription: 'Syntecho provides portal development services for businesses that need customer portals, vendor portals, partner portals, internal workflow portals, and integrated operational systems.',
    keywords: ['portal development services', 'portal development company', 'custom portal development', 'portal development solutions', 'portal software development', 'customer portal development', 'vendor portal development', 'partner portal development', 'web portal development services'],
    benefits: [
      'Better workflow structure - centralize requests, documents, approvals, and communication in one place',
      'Less manual coordination - reduce email, spreadsheets, and fragmented workflows',
      'Better visibility for users and admins - track status, approvals, and progress in real-time',
      'Cleaner document and request management - organized storage and searchability',
      'Stronger integration across the business - portals connected to ERP, CRM, finance, and reporting',
      'Better user adoption - portals designed around how teams actually work',
    ],
    useCases: [
      { 
        title: 'Customer and Client Portals', 
        description: 'Self-service portals for clients to manage accounts, track orders, access invoices, submit requests, and communicate with your team.' 
      },
      { 
        title: 'Client Service Portals', 
        description: 'Support portals for ticket tracking, knowledge base access, status updates, and customer self-service.' 
      },
      { 
        title: 'Vendor Portals', 
        description: 'Portals for vendors to manage orders, track shipments, update catalogs, and coordinate with your team.' 
      },
      { 
        title: 'Partner Portals', 
        description: 'Partner-facing portals for collaboration, resource sharing, performance tracking, and integrated workflows.' 
      },
      { 
        title: 'Supplier Onboarding Portals', 
        description: 'Structured onboarding workflows for vendors with document collection, compliance verification, and approval workflows.' 
      },
      { 
        title: 'Internal Operations Portals', 
        description: 'Internal portals for team workflows, approval routing, document management, and operational visibility.' 
      },
      { 
        title: 'Approval and Request Portals', 
        description: 'Workflow portals for request submission, approval routing, status tracking, and audit trails.' 
      },
      { 
        title: 'ERP-Connected Portals', 
        description: 'Portals that connect to Odoo, NetSuite, or other systems so customer data stays synchronized and up-to-date.' 
      },
    ],
    integrations: ['React', 'Next.js', 'Node.js', 'TypeScript', 'PostgreSQL', 'MongoDB', 'Odoo API', 'Salesforce API', 'NetSuite API', 'REST APIs', 'Webhooks'],
    process: [
      { step: 'User Role and Workflow Analysis', description: 'Map portal user roles, workflows, approval processes, and information needs. Understand what each user sees and does.' },
      { step: 'Portal Architecture and Design', description: 'Design portal structure with user flows, data models, and integration points. You review and approve before development.' },
      { step: 'Portal Development and Iteration', description: 'Build portal features in 2-week sprints with regular demos. Your feedback guides priorities and direction.' },
      { step: 'System Integration', description: 'Integrate portal with backend systems - ERP, CRM, finance, reporting. Ensure data stays synchronized.' },
      { step: 'User Testing and Training', description: 'Test with real users, refine based on feedback, and prepare team for launch with documentation and training.' },
      { step: 'Production Launch and Support', description: 'Controlled rollout with monitoring and on-call support. We manage launch so your team transitions smoothly.' },
    ],
    faqs: [
      { question: 'What are portal development services?', answer: 'Portal development services involve designing and building custom portals - web applications where specific users access data and workflows relevant to them. Portals centralize customer interactions, vendor coordination, partner collaboration, or internal workflows in structured, connected experiences instead of email and spreadsheets.' },
      { question: 'What types of portals can Syntecho build?', answer: 'We build customer portals, client service portals, vendor portals, partner portals, supplier onboarding portals, internal operations portals, approval and request portals, and ERP-connected portals. Essentially any portal that gives users self-service access and improves how workflows are managed.' },
      { question: 'Can a portal integrate with our ERP or CRM?', answer: 'Yes, integration is core to our portal approach. We build portals that connect seamlessly with Odoo, NetSuite, Salesforce, and other systems. Customer data stays synchronized; portal information feeds back into your operational systems.' },
      { question: 'What is the difference between a portal and a standard web application?', answer: 'A portal is a web application with role-based access control focused on specific workflows and information. Users see only what is relevant to them. A web application can be more general. Portals emphasize structured workflows, approvals, document management, and status tracking for specific user groups.' },
      { question: 'Do portal projects require custom development?', answer: 'Many portals require custom development to fit your specific workflows, integrations, and data structures. Some use portal platforms with configuration, but custom development usually provides better workflow fit and tighter system integration.' },
      { question: 'How do we know if a portal is the right solution?', answer: 'You likely need a portal if: customers or vendors need self-service access to data and status, workflows require approvals and tracking, document management is important, you want to reduce manual email coordination, or you need to connect users to operational systems like ERP or CRM. If your needs are simpler, a dashboard or standard web app might be better.' },
    ],
    relatedServices: ['custom-software-development-services', 'custom-software-development-services', 'custom-application-development', 'software-development-consulting', 'odoo-integration-services', 'api-integration-services', 'automation-integrations'],
  },
  'ai-automation-services': {
    title: 'AI Automation Services for Business Workflows and Operations',
    subtitle: 'We help businesses design and implement AI automation systems that reduce manual work, improve process flow, connect tools, and support faster, more structured execution across operations',
    description: 'Syntecho provides AI automation services for businesses that want to improve workflows, reduce manual work, connect systems, and build practical AI-driven operational processes. We help businesses apply AI to workflows that matter: routing requests, organizing information, supporting approvals, handling repetitive actions, improving visibility, and helping teams move faster with less manual effort.',
    metaTitle: 'AI Automation Services for Business Workflows & Operations | Syntecho',
    metaDescription: 'Syntecho provides AI automation services for businesses that want to improve workflows, reduce manual work, connect systems, and build practical AI-driven operational processes.',
    keywords: ['ai automation services', 'ai automation company', 'ai workflow automation services', 'business process automation with ai', 'ai automation solutions', 'ai business automation services', 'ai automation consulting', 'ai automation development services', 'custom ai automation'],
    benefits: [
      'Less repetitive manual work - AI handles routine tasks, data entry, and process steps',
      'Faster workflow execution - automation reduces delays and speeds decision-making',
      'Better consistency across teams - AI applies consistent rules and logic every time',
      'Stronger use of system data - AI turns operational data into actionable automation',
      'Better operational scalability - automate processes without hiring more staff',
      'More practical AI - automation tied to real workflows and business value',
    ],
    useCases: [
      { 
        title: 'Workflow Automation with AI', 
        description: 'Automate request routing, approval workflows, and task assignment. AI learns patterns and prioritizes intelligently.' 
      },
      { 
        title: 'AI-Powered Data Handling', 
        description: 'Extract information from documents, emails, and systems. AI categorizes, validates, and routes data automatically.' 
      },
      { 
        title: 'Internal Process Automation', 
        description: 'Automate operational processes: order processing, invoicing, compliance checks, and status updates.' 
      },
      { 
        title: 'AI Agents and Task Support Systems', 
        description: 'Build AI agents that handle repetitive tasks, respond to queries, and assist with operational work.' 
      },
      { 
        title: 'ERP, CRM, and API-Connected Automation', 
        description: 'AI automation connected to your operational systems - data flows between systems automatically with AI logic.' 
      },
      { 
        title: 'Reporting and Visibility Automation', 
        description: 'Automate report generation, alerts, and operational dashboards. Get visibility into processes without manual work.' 
      },
    ],
    integrations: ['AI Models', 'LLMs', 'Machine Learning', 'ERP Systems', 'CRM Platforms', 'Workflow Engines', 'APIs', 'Data Pipelines'],
    process: [
      { step: 'Workflow and Opportunity Assessment', description: 'Understand current processes, identify manual work, and find where AI can add value. Not every process needs automation.' },
      { step: 'AI Automation Architecture Design', description: 'Design automation workflows with AI logic, decision points, and integration with operational systems.' },
      { step: 'AI Automation Development', description: 'Build automation using AI models, workflow engines, and system integrations. Test with real operational data.' },
      { step: 'System Integration and Data Flow', description: 'Connect automation to ERP, CRM, and operational systems so AI automation is part of real workflows.' },
      { step: 'Testing, Refinement, and Controls', description: 'Test automation thoroughly, refine AI logic based on results, and establish human controls for exceptions.' },
      { step: 'Deployment and Ongoing Optimization', description: 'Deploy automation in phases, monitor performance, and continuously improve AI logic based on real-world results.' },
    ],
    faqs: [
      { question: 'What are AI automation services?', answer: 'AI automation services help businesses apply artificial intelligence to repetitive workflows and operational processes. Instead of hiring more staff to handle manual work, AI automation handles routine tasks, data entry, approvals, routing, and decision-making. The goal is less manual work, faster execution, and more consistent operations.' },
      { question: 'What is the difference between AI automation and traditional automation?', answer: 'Traditional automation follows fixed rules: "if this happens, do that." AI automation learns patterns and adapts. It can prioritize intelligently, handle variations, and improve over time. AI automation is better for complex processes with judgment involved. Traditional automation is better for highly predictable workflows.' },
      { question: 'Can AI automation connect to our existing systems?', answer: 'Yes, AI automation should connect to your operational systems. We build automation that integrates with ERP, CRM, accounting, and custom systems so AI logic operates on real operational data and feeds results back into your workflows.' },
      { question: 'Do AI automation projects require custom development?', answer: 'Most AI automation projects require custom development to fit your specific workflows, data, and systems. Some use AI automation platforms with configuration, but custom development usually provides better workflow fit and tighter system integration.' },
      { question: 'Is AI automation only for large enterprises?', answer: 'No. AI automation applies to any business that has repetitive manual work. Smaller companies often benefit most because they have limited staff and automation directly improves efficiency. The key is finding the right processes to automate first.' },
      { question: 'How do we know where to start with AI automation?', answer: 'Start with processes that are repetitive, cause delays, or require significant manual effort. Prioritize high-impact workflows - order processing, approval routing, data entry, or reporting. We help you assess and prioritize during the discovery process.' },
    ],
    relatedServices: ['custom-software-development-services', 'custom-software-development-services', 'software-development-consulting', 'api-integration-services', 'portal-development-services', 'odoo-integration-services', 'custom-application-development'],
  },
}

export async function generateStaticParams() {
  return Object.keys(servicesData).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const service = servicesData[slug]
  if (!service) return {}
  
  const title = service.metaTitle || `${service.title} | Professional Services | Syntecho`
  const description = service.metaDescription || service.description
  
  return {
    title,
    description,
    keywords: service.keywords?.join(', '),
    openGraph: {
      title,
      description,
      type: 'website',
      siteName: 'Syntecho',
      url: `https://www.syntecho.com/services/${slug}`,
      images: ogImage(title, `/services/${slug}`),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ogImage(title, `/services/${slug}`),
    },
    alternates: {
      canonical: `/services/${slug}`,
    },
  }
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = servicesData[slug]
  if (!service) notFound()

  return (
    <>
      <PageHero
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services' }, { label: service.title }]}
        kicker={service.subtitle}
        title={service.title}
        description={service.description}
        bullets={service.benefits.slice(0, 4)}
        cta={{ label: 'Get a Free Consultation', href: '/contact' }}
        secondary={{ label: 'All Services', href: '/services' }}
        microcopy="No credit card required. Free 30-min call."
        aside={
          <div className="hidden lg:block">
            <div className="rd-card rd-card-dark flex flex-col gap-6 p-8">
              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: '50+', label: 'Projects delivered' },
                  { value: '99%', label: 'Client satisfaction' },
                  { value: '4–8mo', label: 'Avg. time to launch' },
                  { value: '24/7', label: 'Support coverage' },
                ].map((s) => (
                  <div key={s.label} className="rounded-[14px] p-4" style={{ boxShadow: '0 0 0 1px var(--rd-line-dark) inset' }}>
                    <div className="text-[28px] font-medium leading-none tracking-[-0.03em] text-white">{s.value}</div>
                    <div className="mt-2 text-[13px]" style={{ color: 'var(--rd-on-dark-3)' }}>
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex flex-col gap-4 border-t pt-6" style={{ borderColor: 'var(--rd-line-dark)' }}>
                <span className="rd-kicker">
                  <span className="rd-shard" aria-hidden="true" />
                  Our Process
                </span>
                {service.process.slice(0, 3).map((step, idx) => (
                  <div key={step.step} className="flex items-start gap-4">
                    <span className="font-mono text-[13px]" style={{ color: 'var(--rd-accent-soft)' }}>
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <p className="text-[15px] font-medium text-white">{step.step}</p>
                      <p className="mt-1 text-[13px] leading-snug" style={{ color: 'var(--rd-on-dark-3)' }}>
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        }
      />

      <Section tone="white" kicker="Benefits" title="What you get">
        <CheckList items={service.benefits} />
      </Section>

      <Section tone="paper" kicker="Use Cases" title="Common applications">
        <FeatureGrid cols={2} items={service.useCases.map((useCase) => ({ title: useCase.title, description: useCase.description }))} />
      </Section>

      <Section tone="white" kicker="Integrations" title="Technologies we work with">
        <div className="flex flex-wrap gap-2.5 rounded-[18px] p-6 md:p-8" style={{ background: 'var(--rd-paper)' }}>
          {service.integrations.map((integration) => (
            <span
              key={integration}
              className="rounded-[10px] bg-white px-4 py-2.5 text-[14px] font-medium"
              style={{ boxShadow: '0 0 0 1px var(--rd-line) inset', color: 'var(--rd-text)' }}
            >
              {integration}
            </span>
          ))}
        </div>
      </Section>

      <Section tone="dark" kicker="Our Process" title="How we deliver">
        <Steps items={service.process.map((step) => ({ title: step.step, description: step.description }))} />
      </Section>

      <section className="rd rd-white py-24 md:py-28">
        <div className="rd-container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal from="left" className="flex flex-col gap-5 lg:sticky lg:top-32 lg:self-start">
            <span className="rd-kicker">
              <span className="rd-shard" aria-hidden="true" />
              FAQs
            </span>
            <h2 className="rd-h2">Frequently asked questions</h2>
          </Reveal>
          <FaqList items={service.faqs.map((f) => ({ q: f.question, a: f.answer }))} />
        </div>
      </section>

      {/* Related Services - Internal Linking for SEO */}
      {service.relatedServices && service.relatedServices.length > 0 && (
        <Section tone="paper" kicker="Related Services" title="Explore more services">
          <FeatureGrid
            items={service.relatedServices.flatMap((relatedSlug) => {
              const related = servicesData[relatedSlug]
              if (!related) return []
              return [{ title: related.title, description: related.subtitle, href: `/services/${relatedSlug}` }]
            })}
          />
        </Section>
      )}

      {/* Cost Estimator Teaser */}
      <section className="rd rd-white py-16 md:py-20">
        <div className="rd-container max-w-[960px]">
          <EstimatorTeaser
            variant="default"
            headline="Get a Project Estimate"
            description="Answer a few questions about your project scope, timeline, and requirements to get an instant cost estimate."
            ctaText="Start Free Estimate"
          />
        </div>
      </section>

      <CtaBand
        title={`Ready to get started with ${service.title.toLowerCase()}?`}
        text={<>Let&apos;s talk about your project. We&apos;ll provide a clear plan, timeline, and budget.</>}
        action={<CtaLink href="/contact">Book a Call</CtaLink>}
        secondary={{ label: 'Get a Free Assessment', href: '/tools/ai-readiness-assessment' }}
      />
    </>
  )
}
