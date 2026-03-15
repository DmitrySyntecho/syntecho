import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { ArrowRight, Check, ChevronDown, Cog, Code, Workflow, LayoutDashboard, Headphones, ChevronRight, Users, Plug } from 'lucide-react'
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
    subtitle: 'Web apps and platforms built for your business',
    description: 'We build custom web applications from the ground up using modern frameworks and best practices. Whether you need an MVP, a SaaS platform, or a complex enterprise system, we deliver software that scales.',
    benefits: [
      'Modern tech stack (React, Next.js, Node.js)',
      'Responsive, mobile-first design',
      'Scalable architecture from day one',
      'Full ownership of code and IP',
      'Post-launch support and iteration',
    ],
    useCases: [
      { title: 'SaaS Platforms', description: 'Multi-tenant applications with subscriptions, user management, and analytics dashboards.' },
      { title: 'E-Commerce', description: 'Custom storefronts with payment processing, inventory management, and fulfillment integrations.' },
      { title: 'Internal Tools', description: 'Admin panels, reporting dashboards, and workflow tools that save your team hours daily.' },
      { title: 'Customer Portals', description: 'Self-service portals for clients to manage accounts, view data, and interact with your business.' },
    ],
    integrations: ['React', 'Next.js', 'Node.js', 'TypeScript', 'PostgreSQL', 'AWS', 'Vercel', 'Docker'],
    process: [
      { step: 'Discovery & Scoping', description: 'We define requirements, user stories, and technical architecture together.' },
      { step: 'Design & Prototyping', description: 'UI/UX design with interactive prototypes for feedback before development.' },
      { step: 'Agile Development', description: 'Two-week sprints with demos and continuous delivery of working features.' },
      { step: 'QA & Launch', description: 'Comprehensive testing, performance optimization, and monitored deployment.' },
      { step: 'Post-Launch', description: 'Bug fixes, monitoring, and feature iteration based on real user feedback.' },
    ],
    faqs: [
      { question: 'How long does a typical project take?', answer: 'Most projects take 8-16 weeks depending on scope. MVPs can be delivered in 6-8 weeks, while complex platforms may take 4-6 months.' },
      { question: 'Do we own the code?', answer: 'Yes, 100%. You own all code, designs, and intellectual property we create for you.' },
      { question: 'What technologies do you use?', answer: 'We primarily work with React/Next.js for frontend, Node.js for backend, and PostgreSQL for databases. We choose the best tools for each project.' },
      { question: 'Can you work with our existing team?', answer: 'Absolutely. We can augment your team or work independently, integrating with your existing workflows and tools.' },
    ],
    relatedServices: ['software-development-services', 'custom-application-development', 'portals-dashboards'],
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
    subtitle: 'End-to-end software engineering for growing businesses',
    description: 'Comprehensive software development services including custom web applications, SaaS platforms, mobile apps, and enterprise systems. We handle the full development lifecycle from discovery to deployment and ongoing support.',
    metaTitle: 'Software Development Services | Custom Web & App Development | Syntheco',
    metaDescription: 'Professional software development services for businesses. Custom web apps, SaaS platforms, mobile development, and enterprise solutions. Get a free assessment today.',
    keywords: ['software development services', 'custom software development', 'web application development', 'software engineering', 'SaaS development', 'enterprise software'],
    benefits: [
      'Full-cycle development from concept to launch',
      'Modern tech stack (React, Next.js, Node.js, Python)',
      'Agile methodology with bi-weekly demos',
      'Dedicated project manager and QA team',
      'Post-launch support and maintenance included',
      'Transparent pricing with fixed-scope options',
    ],
    useCases: [
      { title: 'Custom Web Applications', description: 'Bespoke web apps built to your exact specifications, from internal tools to customer-facing platforms.' },
      { title: 'SaaS Platform Development', description: 'Multi-tenant SaaS applications with subscriptions, user management, and analytics built in.' },
      { title: 'Enterprise Software', description: 'Large-scale systems for operations, logistics, HR, and cross-departmental workflows.' },
      { title: 'MVP Development', description: 'Rapid prototyping and MVP builds to validate your product idea before scaling.' },
      { title: 'Legacy Modernization', description: 'Upgrade outdated systems to modern architectures while preserving business logic.' },
      { title: 'API Development', description: 'RESTful and GraphQL APIs for internal systems or third-party integrations.' },
    ],
    integrations: ['React', 'Next.js', 'Node.js', 'Python', 'TypeScript', 'PostgreSQL', 'MongoDB', 'AWS', 'Vercel', 'Docker'],
    process: [
      { step: 'Discovery & Planning', description: 'Requirements gathering, user research, and technical architecture design.' },
      { step: 'UI/UX Design', description: 'Wireframes, prototypes, and user interface design with your approval.' },
      { step: 'Development Sprints', description: 'Bi-weekly sprints with demos and continuous integration/deployment.' },
      { step: 'Quality Assurance', description: 'Automated testing, manual QA, and performance optimization.' },
      { step: 'Deployment & Launch', description: 'Production deployment with monitoring, alerting, and documentation.' },
      { step: 'Ongoing Support', description: 'Post-launch maintenance, bug fixes, and feature iterations.' },
    ],
    faqs: [
      { question: 'How long does a typical software project take?', answer: 'Most projects range from 8-20 weeks depending on complexity. MVPs can be delivered in 6-8 weeks, while enterprise systems may take 4-6 months.' },
      { question: 'What technologies do you specialize in?', answer: 'Our core stack is React/Next.js for frontend, Node.js/Python for backend, and PostgreSQL/MongoDB for databases. We select the best tools for each project.' },
      { question: 'Do you provide ongoing support after launch?', answer: 'Yes, all projects include 30 days of post-launch support. We also offer retainer agreements for ongoing maintenance and feature development.' },
      { question: 'How do you handle project management?', answer: 'Each project has a dedicated project manager. We use agile methodology with Jira/Linear for tracking, Slack for communication, and bi-weekly demo calls.' },
      { question: 'Can you work with our existing development team?', answer: 'Absolutely. We can augment your team, lead specific initiatives, or work independently while integrating with your workflows.' },
      { question: 'What is your pricing model?', answer: 'We offer both fixed-scope projects and time-and-materials engagements. Fixed-scope provides budget certainty, while T&M offers flexibility for evolving requirements.' },
    ],
    relatedServices: ['custom-software-development', 'custom-application-development', 'software-development-consulting'],
  },
  'custom-application-development': {
    icon: Code,
    title: 'Custom Application Development',
    subtitle: 'Bespoke software built exactly for your business',
    description: 'Custom application development services for businesses that need software tailored to their unique processes. We build web applications, mobile apps, and enterprise systems that off-the-shelf software cannot provide.',
    metaTitle: 'Custom Application Development | Bespoke Software Solutions | Syntheco',
    metaDescription: 'Custom application development services for unique business needs. We build bespoke web apps, mobile applications, and enterprise software tailored to your workflows.',
    keywords: ['custom application development', 'bespoke software', 'custom web application', 'enterprise application development', 'tailored software solutions'],
    benefits: [
      'Software designed around your exact workflows',
      'No licensing fees or per-user costs',
      'Full ownership of code and intellectual property',
      'Scalable architecture that grows with you',
      'Integration with your existing tech stack',
      'Competitive advantage through unique capabilities',
    ],
    useCases: [
      { title: 'Operations Management', description: 'Custom systems for inventory, logistics, scheduling, and resource management unique to your business.' },
      { title: 'Client Management Platforms', description: 'CRM alternatives built around how you actually manage client relationships and projects.' },
      { title: 'Industry-Specific Software', description: 'Applications for healthcare, finance, construction, or other verticals with specialized requirements.' },
      { title: 'Data Management Systems', description: 'Custom databases and interfaces for complex data that generic tools cannot handle.' },
      { title: 'Workflow Automation Platforms', description: 'Systems that automate your specific business processes end-to-end.' },
      { title: 'Multi-Platform Applications', description: 'Web and mobile apps with shared backend for consistent experience across devices.' },
    ],
    integrations: ['React', 'React Native', 'Next.js', 'Node.js', 'Python', 'PostgreSQL', 'GraphQL', 'AWS', 'Azure'],
    process: [
      { step: 'Business Analysis', description: 'Deep dive into your processes, pain points, and requirements with stakeholder interviews.' },
      { step: 'Solution Architecture', description: 'Technical design with data models, system architecture, and integration plans.' },
      { step: 'Prototype & Validation', description: 'Interactive prototypes to validate the solution before full development.' },
      { step: 'Iterative Development', description: 'Phased delivery with regular demos and feedback incorporation.' },
      { step: 'Testing & Deployment', description: 'Comprehensive testing, training, and monitored production rollout.' },
      { step: 'Evolution & Support', description: 'Ongoing improvements based on real usage and changing business needs.' },
    ],
    faqs: [
      { question: 'When should I choose custom development over off-the-shelf?', answer: 'When your processes are unique enough that generic software requires significant workarounds, or when you need a competitive advantage through proprietary technology.' },
      { question: 'How much does custom application development cost?', answer: 'Projects typically range from $50K-$300K+ depending on complexity. We provide detailed estimates after discovery and can structure payments across milestones.' },
      { question: 'How do you ensure the application meets our needs?', answer: 'We use iterative development with frequent demos, user testing, and feedback loops. You see working software early and often.' },
      { question: 'What happens if our requirements change during development?', answer: 'Agile methodology accommodates change. We prioritize features in sprints and can adjust scope as you learn more about what you need.' },
      { question: 'Do you provide training for our team?', answer: 'Yes, we provide documentation, training sessions, and video guides for all users and administrators of the system.' },
    ],
    relatedServices: ['software-development-services', 'business-systems-engineering', 'portals-dashboards'],
  },
  'software-development-consulting': {
    icon: Users,
    title: 'Software Development Consulting',
    subtitle: 'Strategic guidance for your technology initiatives',
    description: 'Software development consulting services to help you make the right technology decisions. We provide architecture consulting, technology assessments, team augmentation, and strategic planning for businesses at any stage.',
    metaTitle: 'Software Development Consulting | Tech Strategy & Architecture | Syntheco',
    metaDescription: 'Expert software development consulting services. Technology strategy, architecture design, team augmentation, and technical due diligence for growing businesses.',
    keywords: ['software development consulting', 'technology consulting', 'software architecture consulting', 'tech strategy', 'CTO consulting', 'technical advisory'],
    benefits: [
      'Unbiased technology recommendations',
      'Architecture design and review',
      'Vendor evaluation and selection',
      'Technical due diligence for investments',
      'Team assessment and hiring guidance',
      'Roadmap planning and prioritization',
    ],
    useCases: [
      { title: 'Technology Strategy', description: 'Define your technology roadmap aligned with business goals and budget constraints.' },
      { title: 'Architecture Consulting', description: 'Design scalable, maintainable system architectures or review existing ones for improvement.' },
      { title: 'Technical Due Diligence', description: 'Assess technology assets for M&A, investments, or internal audits.' },
      { title: 'Vendor Selection', description: 'Evaluate and select the right platforms, tools, and development partners.' },
      { title: 'Team Building', description: 'Help hiring, structuring, and managing internal development teams.' },
      { title: 'Fractional CTO Services', description: 'Part-time technology leadership for companies without a full-time CTO.' },
    ],
    integrations: ['Strategy Frameworks', 'Architecture Patterns', 'Cloud Platforms', 'Development Methodologies', 'Security Standards', 'Compliance Frameworks'],
    process: [
      { step: 'Discovery Session', description: 'Understand your business, current technology, and strategic objectives.' },
      { step: 'Assessment', description: 'Evaluate existing systems, processes, and team capabilities.' },
      { step: 'Analysis & Recommendations', description: 'Identify gaps, risks, and opportunities with prioritized recommendations.' },
      { step: 'Roadmap Development', description: 'Create actionable plans with timelines, budgets, and success metrics.' },
      { step: 'Implementation Support', description: 'Guide execution, review work, and ensure quality throughout delivery.' },
      { step: 'Ongoing Advisory', description: 'Continued strategic guidance as your technology evolves.' },
    ],
    faqs: [
      { question: 'Do I need consulting if I already have a development team?', answer: 'Yes, external perspective often identifies blind spots, validates decisions, and brings best practices from across industries.' },
      { question: 'What deliverables do I get from a consulting engagement?', answer: 'Typically: written assessments, architecture diagrams, roadmaps, vendor recommendations, and recorded strategy sessions.' },
      { question: 'How is consulting different from development services?', answer: 'Consulting is advisory -- we help you make decisions and plans. Development is execution -- we build the software. Many clients use both.' },
      { question: 'Can you help us hire developers?', answer: 'Yes, we can help define roles, screen candidates, conduct technical interviews, and structure your engineering organization.' },
      { question: 'How long is a typical consulting engagement?', answer: 'Engagements range from one-time assessments (2-4 weeks) to ongoing advisory relationships (monthly retainer).' },
    ],
    relatedServices: ['software-development-services', 'business-systems-engineering', 'support-scale'],
  },
  'odoo-integration-services': {
    icon: Plug,
    title: 'Odoo Integration Services',
    subtitle: 'Expert Odoo implementation, customization, and integration',
    description: 'Specialized Odoo ERP/CRM integration services for businesses looking to implement or optimize their Odoo systems. We handle implementation, customization, third-party integrations, and ongoing support.',
    metaTitle: 'Odoo Integration Services | Odoo Implementation & Customization | Syntheco',
    metaDescription: 'Professional Odoo integration and implementation services. Custom Odoo development, third-party integrations, migration, and ongoing support for businesses.',
    keywords: ['odoo integration', 'odoo implementation', 'odoo customization', 'odoo development', 'odoo consulting', 'odoo erp integration'],
    benefits: [
      'Certified Odoo implementation expertise',
      'Custom module development',
      'Third-party system integrations',
      'Data migration from legacy systems',
      'User training and documentation',
      'Ongoing support and optimization',
    ],
    useCases: [
      { title: 'Odoo Implementation', description: 'Full Odoo deployment including configuration, customization, and go-live support.' },
      { title: 'Odoo Customization', description: 'Custom modules, workflows, and reports tailored to your business processes.' },
      { title: 'E-Commerce Integration', description: 'Connect Odoo with Shopify, WooCommerce, or custom e-commerce platforms.' },
      { title: 'Payment Gateway Integration', description: 'Integrate Stripe, PayPal, or other payment systems with Odoo.' },
      { title: 'Third-Party Integrations', description: 'Connect Odoo to your CRM, marketing tools, shipping providers, and more.' },
      { title: 'Migration to Odoo', description: 'Migrate from legacy ERP systems or spreadsheets to Odoo with data integrity.' },
    ],
    integrations: ['Odoo ERP', 'Odoo CRM', 'Odoo Inventory', 'Odoo Accounting', 'Shopify', 'Stripe', 'QuickBooks', 'HubSpot', 'REST APIs'],
    process: [
      { step: 'Requirements Analysis', description: 'Map your business processes and Odoo configuration requirements.' },
      { step: 'Solution Design', description: 'Design the Odoo architecture, customizations, and integration points.' },
      { step: 'Configuration & Development', description: 'Configure Odoo modules and develop custom functionality.' },
      { step: 'Data Migration', description: 'Migrate data from existing systems with validation and cleanup.' },
      { step: 'Testing & Training', description: 'User acceptance testing and comprehensive staff training.' },
      { step: 'Go-Live & Support', description: 'Production deployment with monitoring and ongoing support.' },
    ],
    faqs: [
      { question: 'Why choose Odoo over other ERP systems?', answer: 'Odoo offers exceptional value with a modular approach, open-source flexibility, and lower total cost of ownership compared to SAP or NetSuite.' },
      { question: 'Can you customize Odoo for our specific industry?', answer: 'Yes, we build custom modules and workflows for manufacturing, retail, services, and other industries with unique requirements.' },
      { question: 'How long does an Odoo implementation take?', answer: 'Basic implementations take 4-8 weeks. Complex implementations with multiple modules and integrations typically take 3-6 months.' },
      { question: 'Can you integrate Odoo with our existing systems?', answer: 'Yes, we specialize in connecting Odoo to CRMs, e-commerce platforms, payment systems, shipping providers, and custom applications.' },
      { question: 'Do you provide Odoo support after implementation?', answer: 'Yes, we offer ongoing support packages including bug fixes, upgrades, user support, and continuous improvement.' },
    ],
    relatedServices: ['automation-integrations', 'business-systems-engineering', 'custom-software-development'],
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
