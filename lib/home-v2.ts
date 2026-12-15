/* ── Homepage v2 content ───────────────────────────────────────────────────
   Copy and links carried over from the previous homepage sections; only the
   presentation changed. Edit here, not in the JSX. */

export const HERO = {
  kicker: 'Custom software development company · USA',
  title: 'We build the machinery your business runs on',
  body: 'We design and implement systems that automate operations, connect your tools, and give you full control over your business.',
  primary: { label: 'Get a free consultation', href: '/contact' },
  secondary: { label: 'See how we work', href: '/how-we-work' },
  note: 'No credit card. 30-min call. Get a custom roadmap',
  video: { webm: '/video/home-machine.webm', mp4: '/video/home-machine.mp4' },
  poster: '/images/home-v2/hero-machine.webp',
}

export const STATS = [
  { value: 50, suffix: '+', label: 'Projects' },
  { value: 99, suffix: '%', label: 'Satisfaction' },
  { value: 24, suffix: '/7', label: 'Support' },
  { value: 3, suffix: 'x', label: 'Faster' },
]

/**
 * Video testimonials. `video` is null until the real files arrive (ask Illia or
 * Igor) — the card then renders as a clearly marked slot, never a fake quote.
 */
export const TESTIMONIALS: {
  name: string
  role: string
  video: string | null
  poster: string
}[] = [
  { name: 'Mark', role: 'Client testimonial', video: null, poster: '/images/home-v2/part-gears.webp' },
  { name: 'Isaac', role: 'Client testimonial', video: null, poster: '/images/home-v2/part-sorter.webp' },
]

export const PROBLEM = {
  title: 'Your business is running on broken systems',
  lead: 'If you’re like most companies we work with:',
  symptoms: [
    'Your data is spread across multiple tools',
    'Your team is doing manual work that should be automated',
    'Your reports are delayed, inaccurate, or incomplete',
    'Your sales and operations don’t connect',
    'You’re scaling… but your systems aren’t',
  ],
  close: 'This creates bottlenecks, missed opportunities, and constant operational friction.',
  fixes: [
    { title: 'Connected data infrastructure', body: 'CRM, billing, and operations unified into a single source of truth with automated data pipelines.' },
    { title: 'Integrated business workflows', body: 'Lead-to-cash, onboarding, fulfillment, and support workflows that run end-to-end without manual handoffs.' },
    { title: 'AI-powered automation', body: 'Intelligent routing, document processing, and decision automation that eliminate repetitive work.' },
    { title: 'Real-time visibility', body: 'Dashboards and portals that give your team and customers live access to the data that matters.' },
  ],
}

export const SOLUTION = {
  kicker: 'How we help',
  title: 'We build the systems that run your business',
  lead: 'We don’t sell software.',
  body: 'We design and implement the infrastructure behind your business — the systems that connect your operations, automate workflows, and give you full control.',
  points: [
    'Custom software tailored to your processes',
    'AI automation to eliminate repetitive work',
    'ERP systems to centralize operations',
    'API integrations to connect everything',
    'Dashboards for real-time visibility',
  ],
  close: 'Everything works together — as one system.',
  link: { label: 'See how we work', href: '/how-we-work' },
  image: '/images/home-v2/machine-heart.webp',
}

export const SERVICES = [
  { title: 'Web development', body: 'Scalable web applications built with modern technology', href: '/web-development', image: '/images/home-v2/part-window.webp' },
  { title: 'Mobile development', body: 'Native iOS and Android apps that users love', href: '/mobile-app-development', image: '/images/home-v2/part-module.webp' },
  { title: 'AI software development', body: 'Machine learning and AI-powered solutions', href: '/ai-software-development', image: '/images/home-v2/part-sorter.webp' },
  { title: 'Cloud solutions', body: 'AWS, Azure, and Google Cloud expertise', href: '/cloud-migration', image: '/images/home-v2/part-lift.webp' },
  { title: 'Custom software', body: 'Enterprise-grade custom software systems', href: '/services', image: '/images/home-v2/part-bespoke.webp' },
  { title: 'Data & analytics', body: 'Turn data into actionable business intelligence', href: '/data-analytics', image: '/images/home-v2/part-columns.webp' },
  { title: 'SaaS development', body: 'Build and scale multi-tenant platforms', href: '/saas-development', image: '/images/home-v2/part-modules.webp' },
  { title: 'IT consulting', body: 'Strategic technology guidance and support', href: '/it-consulting', image: '/images/home-v2/part-lever.webp' },
]

export const INDUSTRIES = [
  { title: 'Professional services', body: 'Project management, time tracking, client portals, and proposal-to-invoice workflows for firms that run on systems.', href: '/industries/professional-services-software-development' },
  { title: 'Marketing agencies', body: 'Client reporting, campaign automation, CRM pipelines, and multi-platform integrations for agencies at scale.', href: '/industries/marketing-agencies-software-development' },
  { title: 'Healthcare', body: 'HIPAA-compliant patient portals, EHR integrations, scheduling automation, and operations dashboards.', href: '/industries/healthcare-software-development' },
  { title: 'Finance & lending', body: 'Loan origination, compliance workflows, payment automation, and financial reporting dashboards.', href: '/industries/finance-lending-operations-software' },
  { title: 'Construction & trades', body: 'Job management, estimating, scheduling, dispatch, and field-to-office workflow automation.', href: '/industries/construction-trades-software' },
  { title: 'Events & operations', body: 'Venue management, event scheduling, vendor coordination, and attendee engagement platforms.', href: '/industries/events-operations-software' },
]

export const PROCESS = [
  { title: 'Discovery', body: 'We map your systems, workflows, and pain points to define a clear technical roadmap.' },
  { title: 'Architecture', body: 'We design the system architecture, data flows, and integration strategy before writing code.' },
  { title: 'Build & integrate', body: 'Agile sprints deliver working software with continuous feedback and iteration.' },
  { title: 'Test & launch', body: 'Rigorous QA, security audits, and performance testing before a smooth, monitored launch.' },
  { title: 'Support & improve', body: 'Ongoing monitoring, maintenance, and improvements to keep systems at peak performance.' },
]

export const FAQS = [
  { q: 'What does Syntecho do?', a: 'Syntecho helps growing businesses design, build, and improve custom software systems. We specialize in custom software development, internal business systems, client and vendor portals, workflow automation, CRM and ERP integrations, dashboards and reporting, and AI automation. We focus on systems that solve real operational problems, not generic software.' },
  { q: 'What types of businesses does Syntecho work with?', a: 'We work with growing companies ($5M-$50M+), professional services firms (law, consulting, accounting), and organizations in digital transition. Our clients typically have outgrown off-the-shelf platforms, need tight integrations across multiple systems, or require software specifically designed around their unique workflows.' },
  { q: 'Can Syntecho integrate with our current systems?', a: 'Yes. Integration is a core part of our approach. We build systems that connect with your CRM, ERP, accounting software, payment processing, and custom systems. Data flows cleanly across your entire tech stack without manual entry.' },
  { q: 'How long does a typical project take?', a: 'Discovery and planning typically takes 2-4 weeks. Development timelines vary based on scope: small integrations or automations can be delivered in 4-6 weeks, while full custom platforms typically take 3-6 months. We provide detailed timelines after discovery.' },
]

export const CTA = {
  kicker: 'Free assessment',
  title: 'Get a free systems assessment',
  body: 'Tell us about your current setup and we’ll identify what’s broken, what’s costing you, and what to fix first.',
  image: '/images/home-v2/cta-sphere.webp',
}
