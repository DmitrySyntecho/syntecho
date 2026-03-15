import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { ArrowRight, Check, ChevronDown, Cog, Code, Workflow, LayoutDashboard, Headphones, ChevronRight, Users, Plug, Zap } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'
import { ServiceFAQ } from '@/components/service-faq'

// Breadcrumb component for SEO
function Breadcrumb({ service }: { service: string }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex items-center gap-2 text-sm text-muted-foreground" itemScope itemType="https://schema.org/BreadcrumbList">
        <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
          <Link href="/" itemProp="item" className="hover:text-primary transition-colors">
            <span itemProp="name">Home</span>
          </Link>
          <meta itemProp="position" content="1" />
        </li>
        <ChevronRight className="h-3.5 w-3.5" />
        <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
          <Link href="/services" itemProp="item" className="hover:text-primary transition-colors">
            <span itemProp="name">Services</span>
          </Link>
          <meta itemProp="position" content="2" />
        </li>
        <ChevronRight className="h-3.5 w-3.5" />
        <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
          <span itemProp="name" className="text-foreground/80">{service}</span>
          <meta itemProp="position" content="3" />
        </li>
      </ol>
    </nav>
  )
}

type ServiceData = {
  icon: typeof Cog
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
    icon: Cog,
    title: 'Business Systems Engineering',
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
    relatedServices: ['automation-integrations', 'custom-software-development', 'odoo-integration-services'],
  },
  'custom-software-development': {
    icon: Code,
    title: 'Custom Software Development',
    subtitle: 'Strategic software systems built for competitive advantage',
    description: 'Custom software development for mid-market companies and enterprises that outgrow generic tools. We build the operational systems that give you competitive advantage: from real-time inventory management to AI-powered forecasting. Not outsourcing - strategic partnerships with businesses growing faster than their technology.',
    metaTitle: 'Custom Software Development Services | Enterprise Solutions | Syntheco',
    metaDescription: 'Strategic custom software development for companies outgrowing off-the-shelf tools. We build operational systems, internal tools, and platforms that work exactly how your business works.',
    keywords: ['custom software development', 'custom software development services', 'bespoke software', 'custom business software', 'enterprise software development'],
    benefits: [
      'Software engineered around your exact workflows, not forced into generic boxes',
      'Full ownership of code and data - no licensing lockdown or per-user fees',
      'Systems that scale with your growth without expensive migrations',
      'Integration with your entire tech stack, not siloed solutions',
      'Competitive moat through proprietary technology and processes',
      'Clear cost structure with transparent timelines and fixed scopes when needed',
    ],
    useCases: [
      { 
        title: 'Operational Systems', 
        description: 'Real-time inventory management, dynamic pricing, fulfillment automation, and resource scheduling built to your exact workflows - not Shopify plugins or generic WMS.' 
      },
      { 
        title: 'SaaS Platforms', 
        description: 'Multi-tenant platforms with subscriptions, usage tracking, and customer reporting. Whether you are monetizing a tool or serving your market, we engineer production-grade infrastructure.' 
      },
      { 
        title: 'Data Integration Hubs', 
        description: 'Connect CRM, billing, operations, and analytics into unified dashboards. Data flows consistently; reporting is real-time; no manual data entry between systems.' 
      },
      { 
        title: 'Internal AI Systems', 
        description: 'Custom ML models for demand forecasting, anomaly detection, customer churn prediction, and workflow optimization - built into your operations.' 
      },
      { 
        title: 'Legacy Migration', 
        description: 'Escape outdated mainframe systems or monolithic apps. We modernize your architecture while preserving data and business logic - zero business downtime.' 
      },
      { 
        title: 'API and Integration Layer', 
        description: 'Build the backbone that connects all your tools. GraphQL APIs, webhooks, and real-time event streams that enable your whole stack to communicate.' 
      },
    ],
    integrations: ['React', 'Next.js', 'Node.js', 'Python', 'TypeScript', 'PostgreSQL', 'MongoDB', 'Redis', 'Stripe', 'AWS', 'Vercel', 'Docker', 'Kubernetes'],
    process: [
      { step: 'Strategic Discovery', description: 'Deep stakeholder interviews, workflow mapping, and competitive analysis. We understand not just what you need, but why you need it.' },
      { step: 'Architecture Design', description: 'Scalable system design with clear data models, service boundaries, and integration points. You review and approve before a line of code is written.' },
      { step: 'Sprint Development', description: 'Bi-weekly sprints with working software demos, your feedback, and continuous iteration. No surprises at launch - you guide the direction.' },
      { step: 'Quality Assurance', description: 'Automated test coverage, load testing, and security scanning. Your systems are production-ready from day one.' },
      { step: 'Staged Rollout', description: 'Controlled production deployment with monitoring, runbooks, and on-call support. We own reliability - not you.' },
      { step: 'Growth Support', description: 'Post-launch retainers for optimization, feature expansion, and scaling as your business grows.' },
    ],
    faqs: [
      { question: 'When should we build custom software vs use a platform?', answer: 'Custom when your competitive advantage depends on unique workflows, data, or capabilities. Platforms for standard processes. Many companies use both - custom for differentiators, platforms for commodity functions.' },
      { question: 'How much does custom software development really cost?', answer: 'Complexity drives cost, not features. A well-scoped project that solves a real problem typically ranges $100K-$500K+. We provide fixed estimates after discovery and can structure payment across milestones.' },
      { question: 'How do you handle scope creep?', answer: 'Clear requirements, written specifications, and milestone-based delivery. New requests go into future phases or are prioritized in sprint planning. You always see working software and control the direction.' },
      { question: 'Can we expand the system later?', answer: 'That is the entire point of custom development - your architecture is designed for growth. Adding features in year two costs a fraction of rebuilding.' },
      { question: 'What if we need developers fast?', answer: 'We can structure team augmentation where our developers embed with yours, or lead full projects independently. We integrate into your existing culture and processes.' },
      { question: 'Who owns the code?', answer: 'You do. Full source code, documentation, and infrastructure access. If you part ways, you have everything to operate or hand off to another team.' },
    ],
    relatedServices: ['business-systems-engineering', 'software-development-services', 'automation-integrations'],
  },
  'custom-software-development-services': {
    icon: Code,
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
    relatedServices: ['software-development-services', 'custom-application-development', 'software-development-consulting', 'odoo-integration-services', 'automation-integrations', 'portals-dashboards', 'business-systems-engineering'],
  },
  'automation-integrations': {
    icon: Workflow,
    title: 'Automation & Integrations',
    subtitle: 'Connect any system, automate any workflow',
    description: 'We build custom API integrations, workflow automation, and AI-powered processes that eliminate manual data entry, reduce errors, and keep your entire tech stack in sync.',
    benefits: [
      'Custom REST and GraphQL APIs',
      'AI-powered workflow automation',
      'Webhook-based event processing',
      'ETL pipelines for data migration',
      'Real-time data synchronization',
    ],
    useCases: [
      { title: 'System Integration', description: 'Connect CRM, ERP, accounting, and custom tools into a unified data ecosystem.' },
      { title: 'AI Process Automation', description: 'Deploy AI to handle data classification, document processing, and intelligent routing.' },
      { title: 'Workflow Automation', description: 'Automate repetitive tasks like data entry, notifications, and report generation.' },
      { title: 'Third-Party APIs', description: 'Integrate with any third-party service using their API, from shipping to social media.' },
    ],
    integrations: ['REST APIs', 'GraphQL', 'Webhooks', 'OpenAI', 'Zapier', 'Make', 'AWS Lambda', 'Message Queues'],
    process: [
      { step: 'Integration Mapping', description: 'Document all systems, data flows, and transformation requirements.' },
      { step: 'API & Workflow Design', description: 'Design scalable architecture with proper authentication and error handling.' },
      { step: 'Development', description: 'Build integrations with comprehensive error handling and logging.' },
      { step: 'Testing', description: 'End-to-end testing of all data flows, edge cases, and failure scenarios.' },
      { step: 'Monitoring', description: 'Set up real-time monitoring, alerting, and dashboards for all integrations.' },
    ],
    faqs: [
      { question: 'Can you integrate with legacy systems?', answer: 'Yes, we work with legacy APIs, SOAP services, FTP transfers, and even screen scraping when necessary.' },
      { question: 'How do you handle API rate limits?', answer: 'We implement queuing, backoff strategies, and caching to work within rate limits while maximizing throughput.' },
      { question: 'Can you replace our Zapier workflows?', answer: 'Yes, we often replace fragile Zapier/Make workflows with robust, custom-built integrations that are faster and more reliable.' },
      { question: 'Do you build AI-powered automations?', answer: 'Yes, we integrate AI models for document processing, data extraction, classification, and intelligent routing into your workflows.' },
    ],
    relatedServices: ['business-systems-engineering', 'odoo-integration-services', 'custom-software-development'],
  },
  'portals-dashboards': {
    icon: LayoutDashboard,
    title: 'Portals & Dashboards',
    subtitle: 'Real-time visibility for your team and customers',
    description: 'We build client portals, admin dashboards, and reporting interfaces that give your team and customers self-service access to the data and actions they need.',
    benefits: [
      'Custom client-facing portals',
      'Role-based admin dashboards',
      'Real-time analytics and reporting',
      'Self-service tools that reduce support load',
      'Mobile-responsive interfaces',
    ],
    useCases: [
      { title: 'Client Portals', description: 'Self-service portals where customers can manage accounts, view invoices, and track orders.' },
      { title: 'Admin Dashboards', description: 'Internal tools for managing users, content, orders, and business operations.' },
      { title: 'Reporting Interfaces', description: 'Custom dashboards that pull data from multiple sources into actionable views.' },
      { title: 'Partner Portals', description: 'Vendor and partner management interfaces with role-based access control.' },
    ],
    integrations: ['React', 'Next.js', 'Chart.js', 'D3.js', 'PostgreSQL', 'Supabase', 'Stripe', 'REST APIs'],
    process: [
      { step: 'Requirements & Wireframes', description: 'Define user roles, data sources, and key workflows with wireframes.' },
      { step: 'UI/UX Design', description: 'Design intuitive interfaces with proper information hierarchy and navigation.' },
      { step: 'Development', description: 'Build with real-time data, role-based access, and responsive design.' },
      { step: 'Integration', description: 'Connect to your existing systems and data sources.' },
      { step: 'Launch & Iterate', description: 'Deploy with analytics tracking and iterate based on user behavior.' },
    ],
    faqs: [
      { question: 'Can customers log in and see their own data?', answer: 'Yes, we build secure, role-based portals where each customer sees only their own data, invoices, and interactions.' },
      { question: 'Can it pull data from multiple systems?', answer: 'Absolutely. We build unified dashboards that aggregate data from your CRM, billing, support, and custom databases.' },
      { question: 'Is it mobile-friendly?', answer: 'Yes, all our portals and dashboards are fully responsive and work on tablets and phones.' },
      { question: 'How do you handle permissions?', answer: 'We implement role-based access control (RBAC) so different users see different data and actions based on their role.' },
    ],
    relatedServices: ['custom-software-development', 'custom-application-development', 'support-scale'],
  },
  'support-scale': {
    icon: Headphones,
    title: 'Support & Scale',
    subtitle: 'Keep your systems running at peak performance',
    description: 'Ongoing monitoring, performance optimization, security hardening, and dedicated engineering support. We keep the systems we build -- and the ones you already have -- running smoothly.',
    benefits: [
      '24/7 system monitoring and alerting',
      'Performance optimization and tuning',
      'Security audits and hardening',
      'Auto-scaling infrastructure management',
      'Dedicated engineering support hours',
    ],
    useCases: [
      { title: 'Ongoing Maintenance', description: 'Bug fixes, updates, and improvements on a retainer basis so you always have engineering capacity.' },
      { title: 'Performance Optimization', description: 'Speed up page loads, optimize databases, and improve Core Web Vitals scores.' },
      { title: 'Security Hardening', description: 'Protect against DDoS, SQL injection, XSS, and other threats with proper infrastructure setup.' },
      { title: 'Scaling Support', description: 'Prepare for traffic spikes, optimize cloud costs, and scale infrastructure as you grow.' },
    ],
    integrations: ['Cloudflare', 'AWS', 'Vercel', 'DataDog', 'Sentry', 'Docker', 'Kubernetes', 'Terraform'],
    process: [
      { step: 'Infrastructure Audit', description: 'Comprehensive review of your current setup, performance, and security posture.' },
      { step: 'Monitoring Setup', description: 'Deploy 24/7 monitoring with automated alerting and incident response.' },
      { step: 'Optimization Sprint', description: 'Address immediate performance and security issues in a focused sprint.' },
      { step: 'Ongoing Retainer', description: 'Dedicated engineering hours for maintenance, improvements, and scaling.' },
      { step: 'Quarterly Reviews', description: 'Regular health checks with recommendations for continued improvement.' },
    ],
    faqs: [
      { question: 'What does 24/7 monitoring include?', answer: 'Uptime monitoring, error tracking, performance metrics, and automated alerts for any anomalies. Most issues are auto-remediated.' },
      { question: 'Can you support systems you did not build?', answer: 'Yes, we regularly take over maintenance and support for existing systems built by other teams.' },
      { question: 'How does the retainer work?', answer: 'You get a fixed number of engineering hours per month for maintenance, improvements, and support. Unused hours roll over.' },
      { question: 'Can you optimize our cloud costs?', answer: 'Absolutely. We typically reduce cloud costs by 30-50% through right-sizing, reserved instances, and architecture optimization.' },
    ],
    relatedServices: ['business-systems-engineering', 'automation-integrations'],
  },
  'software-development-services': {
    icon: Code,
    title: 'Software Development Services',
    subtitle: 'Custom systems, portals, integrations, dashboards, and automation for business operations',
    description: 'Syntecho provides software development services for growing businesses that outgrow standard tools and disconnected systems. We help you plan, build, integrate, and improve software systems around real operations - custom applications, internal tools, client portals, workflow automation, dashboards, and system modernization that support growth.',
    metaTitle: 'Software Development Services for Business Systems & Custom Solutions | Syntecho',
    metaDescription: 'Syntecho provides software development services for growing businesses, including custom systems, portals, integrations, dashboards, workflow tools, and AI automation.',
    keywords: ['software development services', 'software development services company', 'software development service', 'software development consulting services', 'software development solutions', 'custom software development services'],
    benefits: [
      'Software systems designed around how your business actually operates, not forcing workflows into generic boxes',
      'End-to-end ownership from planning through launch and support - no hand-offs or missing pieces',
      'Full technical ownership of code, data, and infrastructure - no licensing lockdown or per-user fees',
      'Integration across your entire tech stack - CRM, ERP, accounting, analytics, platforms',
      'Operational visibility through dashboards and reporting built into your workflows',
      'Systems that scale with your business growth without expensive migrations or redesigns',
    ],
    useCases: [
      { 
        title: 'Custom Business Systems', 
        description: 'Operations management platforms, inventory systems, project tracking, resource scheduling, financial forecasting - built around your exact workflows and processes.' 
      },
      { 
        title: 'Client and Vendor Portals', 
        description: 'Self-service portals for clients to track orders and manage accounts. Vendor portals for supply chain visibility. Partner platforms extending your business.' 
      },
      { 
        title: 'Workflow Automation', 
        description: 'Eliminate manual processes: form submission → approval → execution → reporting. Smart routing, notifications, and AI-assisted workflow optimization.' 
      },
      { 
        title: 'Dashboards and Reporting', 
        description: 'Real-time operational dashboards for leadership and teams. Business intelligence built into your operations instead of external reports and exports.' 
      },
      { 
        title: 'System Integration Services', 
        description: 'Connect CRM, ERP, accounting, payment processing, and custom systems. Data flows cleanly; reporting is real-time; no manual data entry between tools.' 
      },
      { 
        title: 'Internal Tools and Utilities', 
        description: 'Custom applications that extend your team capability - data migration tools, analytics engines, client management systems, AI-powered assistants.' 
      },
    ],
    integrations: ['React', 'Next.js', 'Node.js', 'Python', 'TypeScript', 'PostgreSQL', 'MongoDB', 'Salesforce', 'NetSuite', 'Odoo', 'QuickBooks', 'Stripe', 'AWS', 'Vercel'],
    process: [
      { step: 'Discovery and Operations Analysis', description: 'We interview stakeholders, map current workflows, identify pain points, and understand your operational challenges. We learn how your business really works.' },
      { step: 'Requirements and Architecture', description: 'Document clear requirements and design scalable architecture with data models, service boundaries, and integration points. You review and approve before development.' },
      { step: 'Build and Iterate', description: 'Development in 2-week sprints with working software demos each sprint. Your feedback shapes priorities. You guide direction throughout.' },
      { step: 'Integration and Implementation', description: 'We integrate with existing systems, handle data migration carefully, and prepare your team for go-live with comprehensive training and documentation.' },
      { step: 'Production Launch', description: 'Controlled rollout with monitoring, alerting, and on-call support. We own reliability during launch - your team transitions smoothly to operations.' },
      { step: 'Ongoing Support and Evolution', description: 'Post-launch retainers for optimization, new features, and scaling. Your software evolves with your business needs and growth.' },
    ],
    faqs: [
      { question: 'What are software development services?', answer: 'Software development services involve designing and building software systems specifically for business needs. Unlike off-the-shelf platforms, we engineer solutions around your actual operations, workflows, and integrations. This means better fit, higher efficiency, and less workaround.' },
      { question: 'What types of software can Syntecho help build?', answer: 'We build internal business systems, client and vendor portals, workflow automation tools, custom dashboards and reporting, integrations between systems, SaaS applications, and customer-facing platforms. Basically any software that gives you operational advantage or extends your capabilities.' },
      { question: 'Do software development services always mean building from scratch?', answer: 'Not necessarily. Sometimes we modernize existing systems, migrate off legacy platforms, or enhance current applications. Often projects combine custom development with system integrations - connecting new software to your existing stack.' },
      { question: 'How do I know which software development service we need?', answer: 'It depends on your situation. Custom systems for unique workflows. Portals to extend to clients and partners. Integrations to connect disconnected tools. Dashboards for operational visibility. Consulting to determine the best approach. We help you figure out what your business actually needs.' },
      { question: 'Can Syntecho work with the tools we already use?', answer: 'Yes, integration with existing systems is core to our approach. We build software that connects seamlessly with CRM, ERP, accounting software, payment processing, and custom systems. We ensure data flows cleanly across your entire tech stack.' },
    ],
    relatedServices: ['custom-software-development-services', 'custom-application-development', 'business-systems-engineering', 'automation-integrations', 'odoo-integration-services'],
  },
  'custom-application-development': {
    icon: Code,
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
    relatedServices: ['software-development-services', 'custom-software-development-services', 'software-development-consulting', 'odoo-integration-services', 'automation-integrations', 'portals-dashboards', 'business-systems-engineering'],
  },
  'software-development-consulting': {
    icon: Users,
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
    relatedServices: ['software-development-services', 'custom-software-development-services', 'custom-application-development', 'odoo-integration-services', 'automation-integrations', 'portals-dashboards', 'business-systems-engineering'],
  },
  'odoo-integration-services': {
    icon: Plug,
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
    relatedServices: ['software-development-services', 'custom-software-development-services', 'software-development-consulting', 'automation-integrations', 'portals-dashboards', 'api-integration-services', 'business-systems-engineering'],
  },
  'api-integration-services': {
    icon: Plug,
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
    relatedServices: ['software-development-services', 'custom-software-development-services', 'software-development-consulting', 'odoo-integration-services', 'automation-integrations', 'portal-development-services', 'business-systems-engineering'],
  },
  'portal-development-services': {
    icon: LayoutDashboard,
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
    relatedServices: ['software-development-services', 'custom-software-development-services', 'custom-application-development', 'software-development-consulting', 'odoo-integration-services', 'api-integration-services', 'automation-integrations'],
  },
  'ai-automation-services': {
    icon: Zap,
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
    relatedServices: ['software-development-services', 'custom-software-development-services', 'software-development-consulting', 'api-integration-services', 'portal-development-services', 'odoo-integration-services', 'custom-application-development'],
  },
}

export async function generateStaticParams() {
  return Object.keys(servicesData).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const service = servicesData[slug]
  if (!service) return {}
  
  const title = service.metaTitle || `${service.title} | Professional Services | Syntheco`
  const description = service.metaDescription || service.description
  
  return {
    title,
    description,
    keywords: service.keywords?.join(', '),
    openGraph: {
      title,
      description,
      type: 'website',
      siteName: 'Syntheco',
      url: `https://syntheco.dev/services/${slug}`,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
    alternates: {
      canonical: `https://syntheco.dev/services/${slug}`,
    },
  }
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = servicesData[slug]
  if (!service) notFound()

  const Icon = service.icon

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-20 lg:pt-44 lg:pb-28">
        <div className="pointer-events-none absolute inset-0">
          <div className="grid-pattern absolute inset-0" />
          <div className="absolute top-20 left-1/3 h-[500px] w-[500px] rounded-full bg-primary/15 blur-[160px]" />
          <div className="vignette absolute inset-0" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6">
          <FadeIn>
            <Breadcrumb service={service.title} />
            <div className="flex items-start gap-5">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-primary/10 ring-1 ring-primary/20">
                <Icon className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h1 className="text-3xl font-bold leading-tight tracking-tight text-foreground md:text-4xl lg:text-5xl text-balance">
                  {service.title}
                </h1>
                <p className="mt-2 text-lg text-primary">{service.subtitle}</p>
                <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">{service.description}</p>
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
                <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Benefits</span>
                <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">What you get</h2>
              </div>
            </FadeIn>
            <FadeIn delay={100}>
              <ul className="space-y-4">
                {service.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <span className="text-foreground/90">{benefit}</span>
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
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Use Cases</span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">Common applications</h2>
          </FadeIn>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {service.useCases.map((useCase, index) => (
              <FadeIn key={useCase.title} delay={index * 80}>
                <div className="card-glow rounded-2xl border border-border/50 bg-card p-6">
                  <h3 className="text-lg font-semibold text-foreground">{useCase.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{useCase.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Integrations */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Integrations</span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">Technologies we work with</h2>
          </FadeIn>
          <FadeIn delay={100}>
            <div className="mt-8 flex flex-wrap gap-3">
              {service.integrations.map((integration) => (
                <span
                  key={integration}
                  className="rounded-xl border border-border/50 bg-card px-4 py-2 text-sm font-medium text-foreground/80 transition-colors hover:border-primary/30 hover:text-primary"
                >
                  {integration}
                </span>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Process */}
      <section className="py-20">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-1/2 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-[160px]" />
        </div>
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Our Process</span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">How we deliver</h2>
          </FadeIn>
          <div className="mt-12 space-y-6">
            {service.process.map((step, index) => (
              <FadeIn key={step.step} delay={index * 80}>
                <div className="card-glow flex items-start gap-6 rounded-2xl border border-border/50 bg-card p-6">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-sm font-bold text-primary">
                    {String(index + 1).padStart(2, '0')}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">{step.step}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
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
              <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">FAQs</span>
              <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">Frequently asked questions</h2>
            </div>
          </FadeIn>
          <FadeIn delay={100}>
            <ServiceFAQ faqs={service.faqs} />
          </FadeIn>
        </div>
      </section>

      {/* Related Services - Internal Linking for SEO */}
      {service.relatedServices && service.relatedServices.length > 0 && (
        <section className="py-20 border-t border-border/30">
          <div className="mx-auto max-w-7xl px-6">
            <FadeIn>
              <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Related Services</span>
              <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">Explore more services</h2>
            </FadeIn>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {service.relatedServices.map((relatedSlug, index) => {
                const related = servicesData[relatedSlug]
                if (!related) return null
                const RelatedIcon = related.icon
                return (
                  <FadeIn key={relatedSlug} delay={index * 80}>
                    <Link
                      href={`/services/${relatedSlug}`}
                      className="group card-glow flex items-start gap-4 rounded-2xl border border-border/50 bg-card p-5 transition-all hover:border-primary/30"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 ring-1 ring-primary/20">
                        <RelatedIcon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">{related.title}</h3>
                        <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{related.subtitle}</p>
                      </div>
                    </Link>
                  </FadeIn>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="relative py-24">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        </div>
        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground md:text-4xl text-balance">
              Ready to get started with {service.title.toLowerCase()}?
            </h2>
            <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted-foreground">
              Let&apos;s talk about your project. We&apos;ll provide a clear plan, timeline, and budget.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30"
              >
                Book a Call <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/assessment"
                className="inline-flex items-center gap-2 rounded-xl border border-primary/50 px-7 py-3.5 text-sm font-semibold text-primary transition-all hover:bg-primary/10"
              >
                Get a Free Assessment
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
