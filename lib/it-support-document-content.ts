import { BarChart3, Brain, Briefcase, Cloud, Shield, Users } from 'lucide-react'
import type { ITSupportPageConfig } from '@/components/it-support/it-support-page'

const caseStudy = {
  title: 'See How IT Support Works in Practice',
  description:
    'Explore Syntecho case studies to see how helpdesk operations, proactive maintenance, support coverage, and infrastructure improvements come together in real delivery work.',
  href: '/work',
  ctaLabel: 'View Case Studies',
} satisfies NonNullable<ITSupportPageConfig['caseStudy']>

function buildPage(config: ITSupportPageConfig): ITSupportPageConfig {
  return config
}

export const itSupportMainPageConfig = buildPage({
  hero: {
    breadcrumbLabel: 'IT Support Services in the USA',
    badge: 'IT Support Services in the USA',
    heading: 'IT Support Services in the USA',
    description:
      'Most companies do not want their IT replaced. They want the queue handled, the after-hours calls covered, and someone paying attention between the emergencies. Syntecho is an IT support company in the USA providing IT support services for businesses with no internal IT and for teams who have one and are stretched: a responsive helpdesk, remote support across the country, onsite help where it is needed, and proactive maintenance underneath.',
    bullets: [
      'Responsive helpdesk with remote support and onsite help where hardware needs hands',
      'Proactive monitoring, patching, and maintenance so problems get caught early',
      'User onboarding, offboarding, and security-aware upkeep',
    ],
    ctaLabel: 'Talk to Us About IT Support',
    ctaMicrocopy: 'Helpdesk · Remote & onsite · Monitoring & maintenance',
    trustStats: [
      { value: '50+ Businesses Supported', valueClassName: 'text-xl md:text-2xl' },
      { value: 'Helpdesk · Remote & Onsite Support', valueClassName: 'text-base md:text-lg' },
      { value: 'Proactive · Monitoring & Maintenance', valueClassName: 'text-base md:text-lg' },
      { value: 'Nationwide · Remote-First Coverage Across the US', valueClassName: 'text-base md:text-lg' },
    ],
  },
  trustLine:
    'Syntecho is an IT support company in the USA. Most issues are solved remotely, which is why location rarely matters, and we say plainly when something needs someone in the room.',
  painPoints: {
    title: 'Where IT Support Falls Short',
    description:
      'Support is invisible when it works, which is why the problems only get discussed after a bad week. Most of what businesses complain about with IT support companies in the USA comes down to four things.',
    items: [
      {
        title: 'Nothing comes back.',
        description:
          'A ticket goes in and the next update is the one you chase, so a small fix turns into lost time for someone who cannot work.',
      },
      {
        title: 'Nobody owns it.',
        description:
          'The laptop problem is the vendor’s, the vendor says it is the network, and between them the person who cannot print is still waiting.',
      },
      {
        title: 'Purely reactive.',
        description:
          'Support appears when something breaks and disappears after the issue is closed, so the same failure keeps returning and nobody is looking at why.',
      },
      {
        title: 'The gap in coverage.',
        description:
          'It works fine until someone needs help outside normal hours, or a second office opens, or a device dies and nobody local can touch it.',
      },
    ],
    footer: '',
  },
  services: {
    title: 'Our IT Operations Services',
    description:
      'Beyond IT support — the security, cloud, outsourcing, data, and consulting services that help businesses keep systems reliable and scalable.',
    items: [
      {
        title: 'IT Security Services',
        description: 'Protect applications, infrastructure, accounts, devices, and business data.',
        href: '/it-security-services',
        icon: Shield,
      },
      {
        title: 'Cloud Migration',
        description: 'Modernize infrastructure and move workloads to scalable, lower-maintenance cloud platforms.',
        href: '/cloud-migration',
        icon: Cloud,
      },
      {
        title: 'IT Outsourcing',
        description: 'Dedicated engineering and support teams to extend your technical capacity.',
        href: '/it-outsourcing',
        icon: Briefcase,
      },
      {
        title: 'Data Analytics',
        description: 'Turn operational, support, and business data into dashboards and decision-ready reporting.',
        href: '/data-analytics',
        icon: BarChart3,
      },
      {
        title: 'IT Consulting',
        description: 'Technology strategy, architecture, and planning for more reliable business systems.',
        href: '/it-consulting',
        icon: Users,
      },
      {
        title: 'AI Software Development',
        description: 'Automation for support workflows, monitoring, ticket routing, and operations.',
        href: '/ai-software-development',
        icon: Brain,
      },
    ],
  },
  differentiators: {
    title: 'Why Work With Syntecho',
    items: [
      {
        title: 'We Extend Your Team, or Cover It Entirely.',
        description:
          'If you have someone internal, they keep the strategy and the decisions and we take the queue, the after-hours calls, the patching, and the monitoring. If you have nobody, we are the department. Both work, and the second is not the only option on offer.',
      },
      {
        title: 'Responsive by Design.',
        description:
          'Intake, priority, ownership, and tracking are set up before anything goes live, so a ticket has a name against it. Response commitments are agreed with you in writing rather than advertised as a slogan.',
      },
      {
        title: 'Proactive, Not Just Reactive.',
        description:
          'Monitoring, patching, and recurring checks exist so the same failure stops coming back. The measure of good support is how few emergencies there are, not how quickly we arrive at them.',
      },
      {
        title: 'Among IT Support Providers in the USA, We Also Build Software.',
        description:
          'When a problem sits inside a business system rather than a laptop, we can look at it properly rather than logging it as out of scope, because building those systems is what the rest of the firm does.',
      },
    ],
  },
  process: {
    title: 'How We Work',
    steps: [
      { title: 'Step 1: Discovery & Assessment', number: '01', description: 'your systems, your team, what breaks most often, and what coverage you actually need. Deliverable: support scope plus an onboarding plan.' },
      { title: 'Step 2: Onboarding & Setup', number: '02', description: 'documenting the environment, setting up monitoring, agreeing the intake and escalation process, and writing down who owns what between us and your team. Deliverable: runbook plus monitoring.' },
      { title: 'Step 3: Day-to-Day Support', number: '03', description: 'helpdesk, remote fixes, and onsite where needed, with tickets tracked so you can see status without asking. Deliverable: handled issues plus clear status.' },
      { title: 'Step 4: Proactive Maintenance', number: '04', description: 'monitoring, patching, updates, and recurring checks, including confirming that backups restore rather than only that they ran. Deliverable: fewer recurring issues over time.' },
      { title: 'Step 5: Review & Improve', number: '05', description: 'regular reviews of what came in, what kept coming back, and where coverage needs to change as you grow. Deliverable: improvement plan plus roadmap.' },
    ],
  },
  techStack: {
    title: 'Tech Stack',
    tabs: [
      { label: 'Helpdesk', items: ['Ticketing and service desk', 'remote support tools', 'intake and tracking'] },
      { label: 'Endpoints', items: ['Windows and macOS', 'laptops and desktops', 'mobile', 'printers and peripherals'] },
      { label: 'Networks', items: ['Routers', 'switches', 'Wi-Fi', 'VPN', 'firewall configuration and upkeep'] },
      { label: 'Cloud & SaaS', items: ['Microsoft 365', 'Google Workspace', 'the business applications your team uses daily'] },
      { label: 'Monitoring', items: ['Endpoint and network monitoring', 'patching', 'backup verification'] },
      { label: 'Security-Aware', items: ['Updates', 'patching', 'multi-factor and account basics', 'Upkeep only, not the security service'] },
    ],
  },
  caseStudy,
  faq: {
    title: 'FAQ',
    items: [
      {
        question: 'What does your IT support in the USA include?',
        answer:
          'A helpdesk as the single place to raise anything, remote support for the large majority of issues, onsite help where hardware needs hands, proactive monitoring and maintenance, patching and updates, onboarding and offboarding for people and devices, and security-aware upkeep. It is support and maintenance rather than software development, and it is not a cybersecurity service.',
      },
      {
        question: 'Do you offer remote and onsite support?',
        answer:
          'Both, with remote as the default because it is faster and because most problems do not require anyone to travel. Onsite is arranged by region rather than promised everywhere: a provider claiming its own engineers in every state is usually describing a dispatch network, and we would rather tell you what your coverage looks like than let you find out during an outage.',
      },
      {
        question: 'What are your response times and support commitments?',
        answer:
          'Agreed with you and written into the contract, based on your hours, your volume, and what actually matters to your business. We do not advertise a number here, because a response time that is not matched to your environment is a marketing figure rather than a commitment. What we do commit to is a defined intake and priority process, so every ticket has an owner from the moment it arrives.',
      },
      {
        question: 'Is this the same as cybersecurity?',
        answer:
          'No, and the distinction is worth keeping. Support includes security-aware upkeep, meaning patches and updates applied, accounts closed properly, and basics like multi-factor kept in place. Threat defense, penetration testing, and security monitoring are a separate specialty with different work behind it, and mixing the two is how businesses end up assuming they are covered for something nobody is doing.',
      },
      {
        question: 'Do you support businesses across the US, and multiple locations?',
        answer:
          'Yes. Remote support reaches teams anywhere in the country, and multi-site businesses get one intake process and one view of monitoring rather than a different arrangement per office. Onsite for each location is confirmed individually rather than assumed.',
      },
      {
        question: 'Can you work alongside our existing IT person or team?',
        answer:
          'Yes, and this is often the better arrangement. Your team keeps the strategy, the vendor relationships, and the projects they want to own, while we take the ticket queue, after-hours coverage, patching, and monitoring. One person doing everything is a single point of failure, and holidays are when that becomes obvious.',
      },
      {
        question: 'How do we get started?',
        answer:
          'A short conversation about your systems, what breaks, and what coverage you need, then an assessment and an onboarding plan. Onboarding means documenting the environment, setting up monitoring, and agreeing the process before anyone raises a ticket, so the first week is not spent working out who does what.',
      },
      {
        question: 'Do you require a long contract?',
        answer:
          'Arrangements are flexible, whether that is co-managed alongside your team or full coverage. Terms are agreed to fit your size and needs rather than pushed into a single plan.',
      },
    ],
  },
  finalCta: {
    title: 'Get IT Support That Responds',
    description:
      'Tell us where IT slows you down: tickets nobody answers, no clear owner, the same problem repeatedly, or a gap in coverage you have been working around. We will scope support around how your business runs.',
    ctaLabel: 'Talk to Us About IT Support',
  },
})

export const itSupportMainFaqs = itSupportMainPageConfig.faq.items

export const itSupportSmallBusinessPageConfig = buildPage({
  hero: {
    breadcrumbLabel: 'IT Support Services for Small Businesses',
    badge: 'IT Support Services for Small Businesses',
    heading: 'IT Support Services for Small Businesses',
    description:
      'A small team feels an IT problem immediately, because the person who cannot work is a noticeable fraction of everyone. Syntecho provides IT support for small companies at a scale that fits: a responsive helpdesk, remote support with onsite help arranged when hardware needs hands, and proactive maintenance underneath, without the layers of program management a small business is not asking for.',
    bullets: [
      'Responsive helpdesk, right-sized for small teams',
      'Proactive monitoring, patching, and maintenance to catch issues early',
      'Predictable support that grows with your business',
    ],
    ctaLabel: 'Talk to Us About Small Business IT Support',
    ctaMicrocopy: 'Helpdesk · Remote & onsite · Monitoring & maintenance',
    trustStats: [
      { value: '50+ · Small Businesses Supported', valueClassName: 'text-xl md:text-2xl' },
      { value: 'Helpdesk · Remote & Onsite Support', valueClassName: 'text-base md:text-lg' },
      { value: 'Proactive · Monitoring & Maintenance', valueClassName: 'text-base md:text-lg' },
      { value: 'Right-Sized · Scoped to Small Teams', valueClassName: 'text-base md:text-lg' },
    ],
  },
  trustLine:
    'Syntecho is a small business IT support company. You should know what is covered before you sign, so scope is written down and separately billed items are named.',
  painPoints: {
    title: 'Where IT Support Falls Short for Small Teams',
    description:
      'Support is invisible when it works, which is why it only gets discussed after a bad week. Four complaints come up again and again about small business IT support companies.',
    items: [
      { title: 'Nothing comes back.', description: 'A ticket goes in and the next update is the one you chase, and when the team is small, one person stuck is a meaningful part of the company.' },
      { title: 'Nobody owns it.', description: 'The laptop problem belongs to the vendor, the vendor says it is the network, and the person who cannot print is still waiting.' },
      { title: 'Purely reactive.', description: 'Support appears when something breaks and disappears again, so the same failure returns repeatedly and nobody looks at why.' },
      { title: 'The quote was for a bigger company.', description: 'Program management, quarterly strategy sessions, and a platform stack sized for a much larger company, priced accordingly, when what you needed was for the printer to work and someone to answer the phone.' },
    ],
    footer: '',
  },
  services: {
    title: 'IT Operations Services for Small Businesses',
    description:
      'Beyond IT support — the security, cloud, outsourcing, data, and automation services that help small businesses keep systems reliable without extra overhead.',
    items: [
      { title: 'IT Security', description: 'Protect accounts, devices, applications, business data, and day-to-day systems.', href: '/it-security/small-business', icon: Shield },
      { title: 'Cloud Migration', description: 'Move systems to secure, scalable, lower-maintenance cloud infrastructure.', href: '/cloud-migration/small-business', icon: Cloud },
      { title: 'IT Outsourcing', description: 'Dedicated technical support and engineering capacity without expanding in-house headcount.', href: '/it-outsourcing/small-business', icon: Briefcase },
      { title: 'Data Analytics', description: 'Turn operational, sales, support, and business data into clear reporting.', href: '/data-analytics/small-business', icon: BarChart3 },
      { title: 'Odoo Integration', description: 'Connect CRM, inventory, accounting, sales, and operations on one affordable platform.', href: '/odoo-integration/small-business', icon: Users },
      { title: 'AI Consulting', description: 'Practical automation ideas for support, monitoring, reporting, and daily workflows.', href: '/ai-consulting/small-business', icon: Brain },
    ],
  },
  differentiators: {
    title: 'Why Work With Syntecho',
    items: [
      { title: 'Sized for Small Business.', description: 'A team that works as an extension of yours rather than a distant call center, and a scope that matches a small business rather than a scaled-down version of something built for a much larger team.' },
      { title: 'Responsive by Design.', description: 'Intake, priority, ownership, and tracking are set up before anything goes live, so every ticket has a name against it. Response commitments are agreed with you in writing rather than advertised as a slogan.' },
      { title: 'Proactive, Not Just Reactive.', description: 'Monitoring, patching, and recurring checks exist so the same failure stops coming back. For a small team, recurring issues matter because every unresolved problem pulls someone away from their real work.' },
      { title: 'Clear About What Is Included.', description: 'Support quotes are hard to compare because every one is built differently, and a low monthly figure often means more things billed separately. We write down what is covered and what is not, so you are comparing scope rather than headline numbers.' },
    ],
  },
  process: {
    title: 'How We Work',
    steps: [
      { title: 'Step 1 · Discovery & Assessment', number: '01', description: 'Your systems, your team, what breaks most often, and what coverage you actually need. Deliverable: support scope plus an onboarding plan.' },
      { title: 'Step 2 · Onboarding & Setup', number: '02', description: 'Documenting the environment, setting up monitoring, and agreeing the intake and response process. Deliverable: runbook plus monitoring.' },
      { title: 'Step 3 · Day-to-Day Support', number: '03', description: 'Helpdesk, remote fixes, and onsite where hands are needed, with tickets tracked so you can see status without asking. Deliverable: handled issues plus clear status.' },
      { title: 'Step 4 · Proactive Maintenance', number: '04', description: 'Monitoring, patching, updates, and recurring checks, including restoring a backup to confirm it works rather than trusting the job report. Deliverable: fewer recurring issues over time.' },
      { title: 'Step 5 · Review & Improve', number: '05', description: 'Regular reviews of what came in, what kept coming back, and what changes as you hire. Deliverable: improvement plan plus roadmap.' },
    ],
  },
  techStack: {
    title: 'Tech Stack',
    tabs: [
      { label: 'Helpdesk', items: ['Ticketing and service desk', 'remote support tools', 'intake and tracking'] },
      { label: 'Endpoints', items: ['Windows and macOS', 'laptops and desktops', 'mobile', 'printers and peripherals'] },
      { label: 'Networks', items: ['Routers', 'switches', 'Wi-Fi', 'VPN', 'firewall configuration and upkeep'] },
      { label: 'Cloud & SaaS', items: ['Microsoft 365', 'Google Workspace', 'the business applications your team uses daily'] },
      { label: 'Monitoring', items: ['Endpoint and network monitoring', 'patching', 'backup verification and restore testing'] },
      { label: 'Security-Aware', items: ['Updates', 'patching', 'multi-factor and account basics', 'Upkeep only, not the security service'] },
    ],
  },
  caseStudy,
  faq: {
    title: 'FAQ',
    items: [
      { question: 'What does small business IT support include?', answer: 'A helpdesk as the single place to raise anything, remote support for the large majority of issues, onsite help where hardware needs hands, proactive monitoring and maintenance, patching and updates, onboarding and offboarding for people and devices, and security-aware upkeep. It is support and maintenance rather than software development, and it is not a cybersecurity service.' },
      { question: 'Do you offer remote and onsite support?', answer: 'Both, with remote as the default because it is usually faster and resolves most things without anyone traveling. Onsite is arranged by region rather than promised everywhere, and we confirm what your coverage looks like rather than letting you find out during an outage.' },
      { question: 'What does it cost, and what are your response times?', answer: 'Both are agreed with you rather than advertised here, and it is worth knowing why. Support quotes are difficult to compare because every one is built differently: a low monthly figure often means more items billed separately, and in cheaper tiers things like security tooling are frequently an add-on. So when you compare providers, compare what is included and what is billed on top rather than the headline number. On response, we agree commitments in writing based on your hours and volume, and what we commit to regardless is a defined intake and priority process, so every ticket has an owner from the moment it arrives.' },
      { question: 'Is this the same as cybersecurity?', answer: 'No, and the distinction is worth keeping. Support includes security-aware upkeep, meaning patches and updates applied, accounts closed properly, and basics like multi-factor kept in place. Threat defense, penetration testing, and security monitoring are a separate specialty with different work behind them, and mixing the two is how businesses end up assuming they are covered for something nobody is doing.' },
      { question: 'Is this right for a very small team, and does it scale?', answer: 'Yes to both. A small team gets a scope that matches, rather than a cut-down version of something designed for a much larger company. As you hire, the same arrangement grows with you, which is the point of setting it up properly while the team is still small rather than rebuilding it after growth.' },
      { question: 'We have no IT person at all. Can you be our whole IT?', answer: 'Yes. For a small business with nobody internal we cover it entirely: helpdesk, monitoring, maintenance, and onboarding. If you later hire someone, we move to co-managed, where they keep the decisions and the projects they want to own while we keep the queue and the routine work. Neither arrangement requires starting over.' },
      { question: 'How do we get started?', answer: 'A short conversation about your systems, what breaks, and what coverage you need, then an assessment and an onboarding plan. Onboarding means documenting the environment, setting up monitoring, and agreeing the process before anyone raises a ticket, so the first week is not spent working out who does what.' },
      { question: 'Do you require a long contract?', answer: 'Arrangements are flexible, whether co-managed alongside someone internal or full coverage. Terms are agreed to fit your size and needs rather than pushed into a single plan, and the scope is written down so you know what is covered before you sign.' },
    ],
  },
  finalCta: {
    title: 'Get IT Support Built for Small Business',
    description:
      'Tell us where IT slows you down: tickets nobody answers, no clear owner, the same problem repeatedly, or a quote written for a much larger company. We will scope support that fits.',
    ctaLabel: 'Talk to Us About Small Business IT Support',
  },
})

export const itSupportSmallBusinessFaqs = itSupportSmallBusinessPageConfig.faq.items

function cityServices(citySlug: string, title: string, description: string) {
  return {
    title,
    description,
    items: [
      { title: 'IT Security Services', description: 'Protect applications, infrastructure, accounts, devices, and business data.', href: `/it-security-services/${citySlug}`, icon: Shield },
      { title: 'Cloud Migration', description: 'Modernize infrastructure and move workloads to scalable, lower-maintenance cloud platforms.', href: `/cloud-migration/${citySlug}`, icon: Cloud },
      { title: 'IT Outsourcing', description: 'Dedicated engineering and support teams to extend your technical capacity.', href: `/it-outsourcing/${citySlug}`, icon: Briefcase },
      { title: 'Data Analytics', description: 'Turn operational, support, and business data into dashboards and decision-ready reporting.', href: `/data-analytics/${citySlug}`, icon: BarChart3 },
      { title: 'IT Consulting', description: 'Technology strategy, architecture, and planning for more reliable business systems.', href: `/it-consulting/${citySlug}`, icon: Users },
      { title: 'AI Software Development', description: 'Automation for support workflows, monitoring, ticket routing, and operations.', href: `/ai-software-development/${citySlug}`, icon: Brain },
    ],
  } satisfies ITSupportPageConfig['services']
}

const commonTechStack = {
  title: 'Tech Stack',
  tabs: [
    { label: 'Helpdesk', items: ['Ticketing and service desk', 'remote support tools', 'intake and tracking'] },
    { label: 'Endpoints', items: ['Windows and macOS', 'laptops and desktops', 'mobile', 'printers and peripherals'] },
    { label: 'Networks', items: ['Routers', 'switches', 'Wi-Fi', 'VPN', 'firewall configuration and upkeep'] },
    { label: 'Cloud & SaaS', items: ['Microsoft 365', 'Google Workspace', 'the business applications your team uses daily'] },
    { label: 'Monitoring', items: ['Endpoint and network monitoring', 'patching', 'backup verification'] },
    { label: 'Security-Aware', items: ['Updates', 'patching', 'multi-factor and account basics', 'Upkeep only, not the security service'] },
  ],
} satisfies ITSupportPageConfig['techStack']

export const itSupportCityPages = {
  'new-york': buildPage({
    hero: {
      breadcrumbLabel: 'IT Support Services in New York City',
      badge: 'IT Support Services in New York City',
      heading: 'IT Support Services in New York City',
      description:
        'In this city, getting help onsite is rarely about distance. It is about the certificate of insurance the building wants on file, the visitor pass, and the freight elevator that is not available when you need it. Syntecho provides IT support in New York City that plans for that: a responsive helpdesk, remote support that resolves most issues without anyone traveling, and onsite visits arranged properly when hardware needs hands.',
      bullets: [
        'Responsive helpdesk with remote support and onsite help by arrangement in NYC',
        'Proactive monitoring, patching, and maintenance so problems get caught early',
        'User onboarding, offboarding, and security-aware upkeep',
      ],
      ctaLabel: 'Talk to Us About IT Support in NYC',
      ctaMicrocopy: 'Helpdesk · Remote & onsite · Monitoring & maintenance',
      trustStats: [
        { value: '50+ · Businesses Supported', valueClassName: 'text-xl md:text-2xl' },
        { value: 'Helpdesk · Remote & Onsite Support', valueClassName: 'text-base md:text-lg' },
        { value: 'Proactive · Monitoring & Maintenance', valueClassName: 'text-base md:text-lg' },
        { value: 'New York City · Onsite by Arrangement', valueClassName: 'text-base md:text-lg' },
      ],
    },
    trustLine:
      'Syntecho is a New York City IT support company. Most issues never need a visit, and when one does, we handle the building paperwork rather than discovering it at the loading dock.',
    painPoints: {
      title: 'Where IT Support Falls Short',
      description: 'Support is invisible when it works, which is why it only gets discussed after a bad week. Four complaints come up again and again about NY IT support arrangements.',
      items: [
        { title: 'Nothing comes back.', description: 'A ticket goes in and the next update is the one you chase, so a small fix turns into lost time for someone who cannot work.' },
        { title: 'Nobody owns it.', description: 'The laptop problem belongs to the vendor, the vendor says it is the network, and the person who cannot print is still waiting.' },
        { title: 'Purely reactive.', description: 'Support appears when something breaks and disappears again, so the same failure keeps returning and nobody looks at why.' },
        { title: 'Onsite that stalls at the lobby.', description: 'A visit is agreed, then the building wants an insurance certificate nobody filed, the freight elevator is booked, and cabling turns out to be union-only work. The engineer was never the bottleneck.' },
      ],
      footer: '',
    },
    services: cityServices('new-york', 'Our IT Operations Services in New York', 'Beyond IT support — the security, cloud, outsourcing, data, and consulting services that help New York businesses keep systems reliable and scalable.'),
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        { title: 'Among IT Support Providers in NYC, We Extend Your Team.', description: 'If you have someone internal, they keep the strategy and the decisions while we take the queue, the after-hours calls, the patching, and the monitoring. If you have nobody, we are the department. Both arrangements work here.' },
        { title: 'Responsive by Design.', description: 'Intake, priority, ownership, and tracking are set up before anything goes live, so every ticket has a name against it. Response commitments are agreed with you in writing rather than advertised as a slogan.' },
        { title: 'Proactive, Not Just Reactive.', description: 'Monitoring, patching, and recurring checks exist so the same failure stops coming back. Good support is measured by how few emergencies there are, not by how fast we reach them.' },
        { title: 'Built Around Your Setup.', description: 'Your tools, systems, and the way your offices actually work, including hybrid teams split between a Manhattan floor and several home setups. Support adapts to that rather than the other way around.' },
      ],
    },
    process: {
      title: 'How We Work',
      steps: [
        { title: 'Step 1: Discovery & Assessment', number: '01', description: 'your systems, your team, what breaks most often, and what coverage you actually need across your offices. Deliverable: support scope plus an onboarding plan.' },
        { title: 'Step 2: Onboarding & Setup', number: '02', description: 'documenting the environment, setting up monitoring, agreeing intake and escalation, and getting building access requirements on file before the first visit is needed rather than during one. Deliverable: runbook plus monitoring.' },
        { title: 'Step 3: Day-to-Day Support', number: '03', description: 'helpdesk, remote fixes, and onsite where hands are needed, with tickets tracked so you can see status without asking. Deliverable: handled issues plus clear status.' },
        { title: 'Step 4: Proactive Maintenance', number: '04', description: 'monitoring, patching, updates, and recurring checks, including confirming backups restore rather than only that they ran. Deliverable: fewer recurring issues over time.' },
        { title: 'Step 5: Review & Improve', number: '05', description: 'regular reviews of what came in, what kept coming back, and where coverage needs to change as you grow or add a floor. Deliverable: improvement plan plus roadmap.' },
      ],
    },
    techStack: commonTechStack,
    caseStudy,
    faq: {
      title: 'FAQ',
      items: [
        { question: 'What does your IT support in New York City include?', answer: 'A helpdesk as the single place to raise anything, remote support for the large majority of issues, onsite help by arrangement where hardware needs hands, proactive monitoring and maintenance, patching and updates, onboarding and offboarding for people and devices, and security-aware upkeep. It is support and maintenance rather than software development, and it is not a cybersecurity service.' },
        { question: 'Do you offer onsite support in NYC?', answer: 'Yes, arranged rather than assumed. Remote comes first because it is faster and resolves most things without anyone traveling. When a visit is needed, we confirm the location, timing, and access requirements before it is promised: certificate of insurance on file, visitor access, freight elevator booking, and any union rules on cabling in your building. Specific zones and timing are confirmed with you rather than assumed, because in this city the access is usually the constraint, not the travel.' },
        { question: 'What are your response times and support commitments?', answer: 'Agreed with you and written into the contract, based on your hours, your volume, and what actually matters to your business. We do not advertise a number here, because a response time not matched to your environment is a marketing figure rather than a commitment. What we do commit to is a defined intake and priority process, so every ticket has an owner from the moment it arrives.' },
        { question: 'Is this the same as cybersecurity?', answer: 'No, and the distinction is worth keeping. Support includes security-aware upkeep, meaning patches and updates applied, accounts closed properly, and basics like multi-factor kept in place. Threat defense, penetration testing, and security monitoring are a separate specialty with different work behind them, and mixing the two is how businesses end up assuming they are covered for something nobody is doing.' },
        { question: 'Do you support businesses across NYC, and multiple offices?', answer: 'Yes. Multi-office businesses get one intake process and one view of monitoring rather than a separate arrangement per location, which matters when a company has a Midtown floor, a Brooklyn workshop, and half the team at home. Onsite for each address is confirmed individually.' },
        { question: 'Can you work alongside our existing IT person or team?', answer: 'Yes, and it is often the better arrangement. Your team keeps the strategy, the vendor relationships, and the projects they want to own, while we take the ticket queue, after-hours coverage, patching, and monitoring. One person covering everything is a single point of failure, and holidays are when that becomes obvious.' },
        { question: 'How do we get started?', answer: 'A short conversation about your systems, what breaks, and what coverage you need, then an assessment and an onboarding plan. Onboarding means documenting the environment, setting up monitoring, agreeing the process, and getting building access requirements filed, so the first week is not spent working out who does what.' },
        { question: 'Do you require a long contract?', answer: 'Arrangements are flexible, whether co-managed alongside your team or full coverage. Terms are agreed to fit your size and needs rather than pushed into a single plan.' },
      ],
    },
    finalCta: {
      title: 'Get IT Support in NYC That Responds',
      description:
        'Tell us where IT slows you down: tickets nobody answers, no clear owner, the same problem repeatedly, or onsite help that never quite arrives. We will scope support around how your New York City business runs.',
      ctaLabel: 'Talk to Us About IT Support in NYC',
    },
  }),
  chicago: buildPage({
    hero: {
      breadcrumbLabel: 'IT Support Company in Chicago, Illinois',
      badge: 'IT Support Company in Chicago, Illinois',
      heading: 'IT Support Company in Chicago, Illinois',
      description:
        'Business here is not confined to the Loop. A company with an office downtown, a warehouse site, and people working from home has one IT problem with several logistics patterns behind it. Syntecho provides IT support in Chicago built for that shape: a responsive helpdesk, remote support that resolves most issues without a site visit, and onsite help arranged when hardware needs hands.',
      bullets: [
        'Responsive helpdesk with remote support and onsite help by arrangement in Chicago',
        'Proactive monitoring, patching, and maintenance so problems get caught early',
        'User onboarding, offboarding, and security-aware upkeep',
      ],
      ctaLabel: 'Talk to Us About IT Support in Chicago',
      ctaMicrocopy: 'Helpdesk · Remote & onsite · Monitoring & maintenance',
      trustStats: [
        { value: '50+ · Businesses Supported', valueClassName: 'text-xl md:text-2xl' },
        { value: 'Helpdesk · Remote & Onsite Support', valueClassName: 'text-base md:text-lg' },
        { value: 'Proactive · Monitoring & Maintenance', valueClassName: 'text-base md:text-lg' },
        { value: 'Chicago · Onsite by Arrangement', valueClassName: 'text-base md:text-lg' },
      ],
    },
    trustLine:
      'Syntecho is a Chicago IT support company. Most issues never need a visit, and when one does, a warehouse in the western suburbs and a floor in the Loop get scheduled differently rather than identically.',
    painPoints: {
      title: 'Where IT Support Falls Short',
      description:
        'Support is invisible when it works, which is why it only gets discussed after a bad week. Four complaints come up again and again about IT support companies in Chicago.',
      items: [
        { title: 'Nothing comes back.', description: 'A ticket goes in and the next update is the one you chase, so a small fix turns into lost time for someone who cannot work.' },
        { title: 'Nobody owns it.', description: 'The laptop problem belongs to the vendor, the vendor says it is the network, and the person who cannot print is still waiting.' },
        { title: 'Purely reactive.', description: 'Support appears when something breaks and disappears again, so the same failure keeps returning and nobody looks at why.' },
        { title: 'Coverage stops at the city limit.', description: 'Downtown gets attention and the site in the suburbs waits, or the reverse, and whichever location is not the main one learns to work around IT rather than call it.' },
      ],
      footer: '',
    },
    services: cityServices('chicago', 'Our IT Operations Services in Chicago', 'Beyond IT support — the security, cloud, outsourcing, data, and consulting services that help Chicago businesses keep systems reliable and scalable.'),
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        { title: 'Among IT Support Companies in Chicago, We Extend Your Team.', description: 'If you have someone internal, they keep the strategy and the decisions while we take the queue, the after-hours calls, the patching, and the monitoring. If you have nobody, we are the department. Both arrangements work here.' },
        { title: 'Responsive by Design.', description: 'Intake, priority, ownership, and tracking are set up before anything goes live, so every ticket has a name against it. Response commitments are agreed with you in writing rather than advertised as a slogan.' },
        { title: 'Proactive, Not Just Reactive.', description: 'Monitoring, patching, and recurring checks exist so the same failure stops coming back. Good support is measured by how few emergencies there are, not by how fast we reach them.' },
        { title: 'Built Around Your Sites.', description: 'Different sites need different support patterns. An office, a plant, a warehouse, and a hybrid team cannot be treated as the same environment, so we plan maintenance windows and onsite work around how each site operates.' },
      ],
    },
    process: {
      title: 'How We Work',
      steps: [
        { title: 'Step 1: Discovery & Assessment', number: '01', description: 'your systems, your team, what breaks most often, and what coverage each of your locations actually needs. Deliverable: support scope plus an onboarding plan.' },
        { title: 'Step 2: Onboarding & Setup', number: '02', description: 'documenting the environment, setting up monitoring, agreeing intake and escalation, and establishing site access and maintenance windows per location before they are needed. Deliverable: runbook plus monitoring.' },
        { title: 'Step 3: Day-to-Day Support', number: '03', description: 'helpdesk, remote fixes, and onsite where hands are needed, with tickets tracked so you can see status without asking. Deliverable: handled issues plus clear status.' },
        { title: 'Step 4: Proactive Maintenance', number: '04', description: 'monitoring, patching, updates, and recurring checks, including confirming backups restore rather than only that they ran, scheduled around each site’s working hours. Deliverable: fewer recurring issues over time.' },
        { title: 'Step 5: Review & Improve', number: '05', description: 'regular reviews of what came in, what kept coming back, and where coverage needs to change as you add people or sites. Deliverable: improvement plan plus roadmap.' },
      ],
    },
    techStack: commonTechStack,
    caseStudy,
    faq: {
      title: 'FAQ',
      items: [
        { question: 'What does your IT support in Chicago include?', answer: 'A helpdesk as the single place to raise anything, remote support for the large majority of issues, onsite help by arrangement where hardware needs hands, proactive monitoring and maintenance, patching and updates, onboarding and offboarding for people and devices, and security-aware upkeep. It is support and maintenance rather than software development, and it is not a cybersecurity service.' },
        { question: 'Do you offer onsite support in Chicago?', answer: 'Yes, arranged rather than assumed. Remote comes first because it is faster and resolves most things without anyone traveling. When a visit is needed, we confirm the site, timing, and access requirements before it is promised. A downtown office, a warehouse, and an industrial site may need different scheduling, maintenance windows, and access planning, so specific areas and timing are confirmed with you rather than assumed.' },
        { question: 'What are your response times and support commitments?', answer: 'Agreed with you and written into the contract, based on your hours, your volume, and what actually matters to your business. We do not advertise a number here, because a response time not matched to your environment is a marketing figure rather than a commitment. What we do commit to is a defined intake and priority process, so every ticket has an owner from the moment it arrives.' },
        { question: 'Is this the same as cybersecurity?', answer: 'No, and the distinction is worth keeping. Support includes security-aware upkeep, meaning patches and updates applied, accounts closed properly, and basics like multi-factor kept in place. Threat defense, penetration testing, and security monitoring are a separate specialty with different work behind them, and mixing the two is how businesses end up assuming they are covered for something nobody is doing.' },
        { question: 'Do you support businesses across Chicago, and multiple sites?', answer: 'Yes. Multi-site businesses get one intake process and one view of monitoring rather than a separate arrangement per location, which matters when a company runs an office downtown, a facility in the suburbs, and part of the team from home. Onsite for each address is confirmed individually, and maintenance windows are set per site rather than centrally.' },
        { question: 'Can you work alongside our existing IT person or team?', answer: 'Yes, and it is often the better arrangement. Your team keeps the strategy, the vendor relationships, and the projects they want to own, while we take the ticket queue, after-hours coverage, patching, and monitoring. One person covering several sites is a single point of failure, and holidays are when that becomes obvious.' },
        { question: 'How do we get started?', answer: 'A short conversation about your systems, what breaks, and what coverage each site needs, then an assessment and an onboarding plan. Onboarding means documenting the environment, setting up monitoring, and agreeing the process before anyone raises a ticket, so the first week is not spent working out who does what.' },
        { question: 'Do you require a long contract?', answer: 'Arrangements are flexible, whether co-managed alongside your team or full coverage. Terms are agreed to fit your size and needs rather than pushed into a single plan.' },
      ],
    },
    finalCta: {
      title: 'Get Chicago IT Support That Responds',
      description:
        'Tell us where IT slows you down: tickets nobody answers, no clear owner, the same problem repeatedly, or a secondary site that always waits longest. We will scope support around how your business runs.',
      ctaLabel: 'Talk to Us About IT Support in Chicago',
    },
  }),
  houston: buildPage({
    hero: {
      breadcrumbLabel: 'IT Support Services in Houston, TX',
      badge: 'IT Support Services in Houston, TX',
      heading: 'IT Support Services in Houston, TX',
      description:
        'This is a large, spread-out metro, and IT support here has to account for it: a main office, a secondary site, and people logging in from home. Syntecho provides IT support in Houston that fits that shape, with a responsive helpdesk, remote support that resolves most issues without a site visit, onsite help arranged when hardware needs hands, and maintenance that includes backup checks and remote-access readiness.',
      bullets: [
        'Responsive helpdesk with remote support and onsite help by arrangement in Houston',
        'Proactive monitoring, patching, and maintenance so problems get caught early',
        'User onboarding, offboarding, and security-aware upkeep',
      ],
      ctaLabel: 'Talk to Us About IT Support in Houston',
      ctaMicrocopy: 'Helpdesk · Remote & onsite · Monitoring & maintenance',
      trustStats: [
        { value: '50+ · Businesses Supported', valueClassName: 'text-xl md:text-2xl' },
        { value: 'Helpdesk · Remote & Onsite Support', valueClassName: 'text-base md:text-lg' },
        { value: 'Proactive · Monitoring & Maintenance', valueClassName: 'text-base md:text-lg' },
        { value: 'Houston · Onsite by Arrangement', valueClassName: 'text-base md:text-lg' },
      ],
    },
    trustLine:
      'Syntecho is a Houston IT support company. Most issues never need a visit, and the ones that do get scheduled around your site rather than around our route.',
    painPoints: {
      title: 'Where IT Support Falls Short',
      description: 'Support is invisible when it works, which is why it only gets discussed after a bad week. Four complaints come up again and again here.',
      items: [
        { title: 'Nothing comes back.', description: 'A ticket goes in and the next update is the one you chase, so a small fix turns into lost time for someone who cannot work.' },
        { title: 'Nobody owns it.', description: 'The laptop problem belongs to the vendor, the vendor says it is the network, and the person who cannot print is still waiting.' },
        { title: 'Purely reactive.', description: 'Support appears when something breaks and disappears again, so the same failure returns repeatedly and nobody looks at why.' },
        { title: 'The plan only exists on a normal week.', description: 'Then severe weather makes an office unreachable and it turns out nobody had tested whether the backups restore or whether people can work from home at short notice.' },
      ],
      footer: '',
    },
    services: cityServices('houston', 'Our IT Operations Services in Houston', 'Beyond IT support — the security, cloud, outsourcing, data, and consulting services that help Houston businesses keep systems reliable and scalable.'),
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        { title: 'Among IT Support Companies in Houston, We Extend Your Team.', description: 'If you have someone internal, they keep the strategy and the decisions while we take the queue, the after-hours calls, the patching, and the monitoring. If you have nobody, we are the department. Both arrangements work here.' },
        { title: 'Responsive by Design.', description: 'Intake, priority, ownership, and tracking are set up before anything goes live, so every ticket has a name against it. Response commitments are agreed with you in writing rather than advertised as a slogan.' },
        { title: 'Proactive, Not Just Reactive.', description: 'Monitoring, patching, and recurring checks exist so the same failure stops coming back. Good support is measured by how few emergencies there are, not by how fast we reach them.' },
        { title: 'Continuity as Maintenance.', description: 'Backup restore checks, written recovery steps, and remote access that works when an office cannot be reached. This is ordinary IT support upkeep, not a cybersecurity service or a promise that storms will not disrupt operations.' },
      ],
    },
    process: {
      title: 'How We Work',
      steps: [
        { title: 'Step 1: Discovery & Assessment', number: '01', description: 'your systems, your team, what breaks most often, where your sites are, and what coverage each of them needs. Deliverable: support scope plus an onboarding plan.' },
        { title: 'Step 2: Onboarding & Setup', number: '02', description: 'documenting the environment, setting up monitoring, agreeing intake and escalation, and establishing site access and maintenance windows per location. Deliverable: runbook plus monitoring.' },
        { title: 'Step 3: Day-to-Day Support', number: '03', description: 'helpdesk, remote fixes, and onsite where hands are needed, with tickets tracked so you can see status without asking. Deliverable: handled issues plus clear status.' },
        { title: 'Step 4: Proactive Maintenance', number: '04', description: 'monitoring, patching, updates, and recurring checks, including restoring a backup to confirm it works rather than trusting the job report, and checking that people can work remotely if a site closes. Deliverable: fewer recurring issues over time.' },
        { title: 'Step 5: Review & Improve', number: '05', description: 'regular reviews of what came in, what kept coming back, and where coverage needs to change as you grow or add a site. Deliverable: improvement plan plus roadmap.' },
      ],
    },
    techStack: {
      title: 'Tech Stack',
      tabs: [
        { label: 'Helpdesk', items: ['Ticketing and service desk', 'remote support tools', 'intake and tracking'] },
        { label: 'Endpoints', items: ['Windows and macOS', 'laptops and desktops', 'mobile', 'printers and peripherals'] },
        { label: 'Networks', items: ['Routers', 'switches', 'Wi-Fi', 'VPN', 'firewall configuration and upkeep'] },
        { label: 'Cloud & SaaS', items: ['Microsoft 365', 'Google Workspace', 'the business applications your team uses daily'] },
        { label: 'Monitoring', items: ['Endpoint and network monitoring', 'patching', 'backup verification and restore testing'] },
        { label: 'Security-Aware', items: ['Updates', 'patching', 'multi-factor and account basics', 'Upkeep only, not the security service'] },
      ],
    },
    caseStudy,
    faq: {
      title: 'FAQ',
      items: [
        { question: 'What does your IT support in Houston include?', answer: 'A helpdesk as the single place to raise anything, remote support for the large majority of issues, onsite help where hardware needs hands, proactive monitoring and maintenance, patching and updates, onboarding and offboarding for people and devices, and security-aware upkeep. It is support and maintenance rather than software development, and it is not a cybersecurity service.' },
        { question: 'Do you offer onsite support in Houston?', answer: 'Yes, arranged rather than assumed. Remote comes first because it is faster and resolves most things without anyone traveling across the metro. When a visit is needed, we confirm the site, timing, and access requirements before it is promised. A central office, a facility farther out, and a team working from home may need different scheduling, maintenance windows, and access planning, so specific areas and timing are confirmed with you rather than assumed.' },
        { question: 'What are your response times and support commitments?', answer: 'Agreed with you and written into the contract, based on your hours, your volume, and what actually matters to your business. We do not advertise a number here, because a response time not matched to your environment is a marketing figure rather than a commitment. What we do commit to is a defined intake and priority process, so every ticket has an owner from the moment it arrives.' },
        { question: 'Is this the same as cybersecurity?', answer: 'No, and the distinction is worth keeping. Support includes security-aware upkeep, meaning patches and updates applied, accounts closed properly, and basics like multi-factor kept in place. Threat defense, penetration testing, and security monitoring are a separate specialty with different work behind them, and mixing the two is how businesses end up assuming they are covered for something nobody is doing.' },
        { question: 'Do you support businesses across Houston, and multiple sites?', answer: 'Yes. Multi-site businesses get one intake process and one view of monitoring rather than a separate arrangement per location, which matters when a company runs an office inside the loop, a facility further out, and part of the team from home. Onsite for each address is confirmed individually, and maintenance windows are set per site.' },
        { question: 'What happens when a storm closes our office?', answer: 'This is a support question here rather than an unusual one. The work that matters happens beforehand: backups tested by restoring them rather than trusted because the job reported success, recovery steps written down where someone other than us can follow them, remote access confirmed for the people who will need it, and a plan for how devices and sites come back after disruption. We cannot promise a week without disruption, but we can make sure the answer to “what now?” already exists.' },
        { question: 'Can you work alongside our existing IT person or team?', answer: 'Yes, and it is often the better arrangement. Your team keeps the strategy, the vendor relationships, and the projects they want to own, while we take the ticket queue, after-hours coverage, patching, and monitoring. One person covering several sites is a single point of failure, and holidays are when that becomes obvious.' },
        { question: 'How do we get started?', answer: 'A short conversation about your systems, what breaks, and what coverage each site needs, then an assessment and an onboarding plan. Onboarding means documenting the environment, setting up monitoring, and agreeing the process before anyone raises a ticket.' },
      ],
    },
    finalCta: {
      title: 'Get Houston IT Support That Responds',
      description:
        'Tell us where IT slows you down: tickets nobody answers, no clear owner, the same problem repeatedly, or a site across the metro that always waits longest. We will scope support around how your business runs.',
      ctaLabel: 'Talk to Us About IT Support in Houston',
    },
  }),
  cleveland: buildPage({
    hero: {
      breadcrumbLabel: 'IT Support Company in Cleveland, Ohio',
      badge: 'IT Support Company in Cleveland, Ohio',
      heading: 'IT Support Company in Cleveland, Ohio',
      description:
        'Good support here is judged on predictability rather than drama. Syntecho provides IT support in Cleveland built that way: a responsive helpdesk, remote support that resolves most issues without anyone driving anywhere, onsite help arranged when hardware needs hands, and maintenance that quietly removes the problems you would otherwise pay to have fixed twice.',
      bullets: [
        'Responsive helpdesk with remote and onsite support in Cleveland',
        'Proactive monitoring, patching, and maintenance so problems get caught early',
        'User onboarding, offboarding, and security-aware upkeep',
      ],
      ctaLabel: 'Talk to Us About IT Support in Cleveland',
      ctaMicrocopy: 'Helpdesk · Remote & onsite · Monitoring & maintenance',
      trustStats: [
        { value: '50+ · Businesses Supported', valueClassName: 'text-xl md:text-2xl' },
        { value: 'Helpdesk · Remote & Onsite Support', valueClassName: 'text-base md:text-lg' },
        { value: 'Proactive · Monitoring & Maintenance', valueClassName: 'text-base md:text-lg' },
        { value: 'Cleveland · Onsite by Arrangement', valueClassName: 'text-base md:text-lg' },
      ],
    },
    trustLine:
      'Syntecho is a Cleveland IT support company. Most issues never need a visit, and the value of good support shows up as a quieter month rather than a faster rescue.',
    painPoints: {
      title: 'Where IT Support Falls Short',
      description: 'Support is invisible when it works, which is why it only gets discussed after a bad week. Four complaints come up again and again.',
      items: [
        { title: 'Nothing comes back.', description: 'A ticket goes in and the next update is the one you chase, so a small fix turns into lost time for someone who cannot work.' },
        { title: 'Nobody owns it.', description: 'The laptop problem belongs to the vendor, the vendor says it is the network, and the person who cannot print is still waiting.' },
        { title: 'Purely reactive.', description: 'Support appears when something breaks and disappears again, so the same failure returns repeatedly and nobody looks at why.' },
        { title: 'The bill is a surprise.', description: 'Break-fix means the worst months cost the most, which is the opposite of how anyone would choose to budget for something this predictable.' },
      ],
      footer: '',
    },
    services: cityServices('cleveland', 'Our IT Operations Services in Cleveland', 'Beyond IT support — the security, cloud, outsourcing, data, and consulting services that help Cleveland businesses keep systems reliable and scalable.'),
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        { title: 'Extension of Your Team.', description: 'If you have someone internal, they keep the strategy and the decisions while we take the queue, the after-hours calls, the patching, and the monitoring. If you have nobody, we are the department.' },
        { title: 'Responsive by Design.', description: 'Intake, priority, ownership, and tracking are set up before anything goes live, so every ticket has a name against it. Response commitments are agreed with you in writing rather than advertised as a slogan.' },
        { title: 'Proactive, Not Just Reactive.', description: 'Monitoring, patching, and recurring checks exist so the same failure stops coming back. Good support is measured by how few emergencies there are, not by how fast we reach them.' },
        { title: 'Predictable Rather Than Dramatic.', description: 'You should be able to plan for IT the way you plan for anything else. That means scope agreed up front, no surprises in what is covered, and a support arrangement sized to what your business actually needs.' },
      ],
    },
    process: {
      title: 'How We Work',
      steps: [
        { title: 'Step 1: Discovery & Assessment', number: '01', description: 'your systems, your team, what breaks most often, and what coverage you actually need. Deliverable: support scope plus an onboarding plan.' },
        { title: 'Step 2: Onboarding & Setup', number: '02', description: 'documenting the environment, setting up monitoring, agreeing intake and escalation, and writing down who owns what between us and your team. Deliverable: runbook plus monitoring.' },
        { title: 'Step 3: Day-to-Day Support', number: '03', description: 'helpdesk, remote fixes, and onsite where hands are needed, with tickets tracked so you can see status without asking. Deliverable: handled issues plus clear status.' },
        { title: 'Step 4: Proactive Maintenance', number: '04', description: 'monitoring, patching, updates, and recurring checks, including restoring a backup to confirm it works rather than trusting the job report. Deliverable: fewer recurring issues over time.' },
        { title: 'Step 5: Review & Improve', number: '05', description: 'regular reviews of what came in, what kept coming back, and where coverage needs to change as you grow. Deliverable: improvement plan plus roadmap.' },
      ],
    },
    techStack: {
      title: 'Tech Stack',
      tabs: [
        { label: 'Helpdesk', items: ['Ticketing and service desk', 'remote support tools', 'intake and tracking'] },
        { label: 'Endpoints', items: ['Windows and macOS', 'laptops and desktops', 'mobile', 'printers and peripherals'] },
        { label: 'Networks', items: ['Routers', 'switches', 'Wi-Fi', 'VPN', 'firewall configuration and upkeep'] },
        { label: 'Cloud & SaaS', items: ['Microsoft 365', 'Google Workspace', 'the business applications your team uses daily'] },
        { label: 'Monitoring', items: ['Endpoint and network monitoring', 'patching', 'backup verification and restore testing'] },
        { label: 'Security-Aware', items: ['Updates', 'patching', 'multi-factor and account basics', 'Upkeep only, not the security service'] },
      ],
    },
    caseStudy,
    faq: {
      title: 'FAQ',
      items: [
        { question: 'What does your IT support in Cleveland include?', answer: 'A helpdesk as the single place to raise anything, remote support for the large majority of issues, onsite help where hardware needs hands, proactive monitoring and maintenance, patching and updates, onboarding and offboarding for people and devices, and security-aware upkeep. It is support and maintenance rather than software development, and it is not a cybersecurity service.' },
        { question: 'Do you offer onsite support in Cleveland?', answer: 'Yes, arranged rather than assumed. Remote comes first because it is faster and resolves most things without a drive. When a visit is needed, we confirm the site, timing, and access requirements before it is promised. A central office, a facility farther out, and a team working from home may need different scheduling, maintenance windows, and access planning, so specific areas and timing are confirmed with you rather than assumed.' },
        { question: 'What are your response times and support commitments?', answer: 'Agreed with you and written into the contract, based on your hours, your volume, and what actually matters to your business. We do not advertise a number here, because a response time not matched to your environment is a marketing figure rather than a commitment. What we do commit to is a defined intake and priority process, so every ticket has an owner from the moment it arrives.' },
        { question: 'Is this the same as cybersecurity?', answer: 'No, and the distinction is worth keeping. Support includes security-aware upkeep, meaning patches and updates applied, accounts closed properly, and basics like multi-factor kept in place. Threat defense, penetration testing, and security monitoring are a separate specialty with different work behind them, and mixing the two is how businesses end up assuming they are covered for something nobody is doing.' },
        { question: 'Do you support businesses with multiple offices?', answer: 'Yes. Multi-office businesses get one intake process and one view of monitoring rather than a separate arrangement per location. Onsite for each address is confirmed individually.' },
        { question: 'Can you work alongside our existing IT person or team?', answer: 'Yes, and it is often the better arrangement. Your team keeps the strategy, the vendor relationships, and the projects they want to own, while we take the ticket queue, after-hours coverage, patching, and monitoring. One person covering everything is a single point of failure, and holidays are when that becomes obvious.' },
        { question: 'How do we get started?', answer: 'A short conversation about your systems, what breaks, and what coverage you need, then an assessment and an onboarding plan. Onboarding means documenting the environment, setting up monitoring, and agreeing the process before anyone raises a ticket.' },
        { question: 'Do you require a long contract?', answer: 'Arrangements are flexible, whether co-managed alongside your team or full coverage. Terms are agreed to fit your size and needs rather than pushed into a single plan, and the scope is written down so you know what is covered before you sign rather than after.' },
      ],
    },
    finalCta: {
      title: 'Get IT Support in Cleveland That Responds',
      description:
        'Tell us where IT slows you down: tickets nobody answers, no clear owner, the same problem repeatedly, or a bill that swings with whatever went wrong. We will scope support around how your business runs.',
      ctaLabel: 'Talk to Us About IT Support in Cleveland',
    },
  }),
  dallas: buildPage({
    hero: {
      breadcrumbLabel: 'IT Support Company in Dallas, Texas',
      badge: 'IT Support Company in Dallas, Texas',
      heading: 'IT Support Company in Dallas, Texas',
      description:
        'Companies here tend to add locations faster than they add IT people, and support that worked for one office often does not survive the third. Syntecho provides IT support in Dallas built to scale sideways: a responsive helpdesk, remote support that resolves most issues without a drive across the metroplex, onsite help arranged where hardware needs hands, and one standard applied to every site rather than a new arrangement each time.',
      bullets: [
        'Responsive helpdesk with remote and onsite support in Dallas',
        'Proactive monitoring, patching, and maintenance so problems get caught early',
        'User onboarding, offboarding, and security-aware upkeep',
      ],
      ctaLabel: 'Talk to Us About IT Support in Dallas',
      ctaMicrocopy: 'Helpdesk · Remote & onsite · Monitoring & maintenance',
      trustStats: [
        { value: '50+ · Businesses Supported', valueClassName: 'text-xl md:text-2xl' },
        { value: 'Helpdesk · Remote & Onsite Support', valueClassName: 'text-base md:text-lg' },
        { value: 'Proactive · Monitoring & Maintenance', valueClassName: 'text-base md:text-lg' },
        { value: 'Dallas · Onsite by Arrangement', valueClassName: 'text-base md:text-lg' },
      ],
    },
    trustLine:
      'Syntecho is a Dallas IT support company. Most issues never need a visit, and the office you open next year should join an existing setup rather than start its own.',
    painPoints: {
      title: 'Where IT Support Falls Short',
      description:
        'Support is invisible when it works, which is why it only gets discussed after a bad week. Four complaints come up again and again about IT support companies in Dallas.',
      items: [
        { title: 'Nothing comes back.', description: 'A ticket goes in and the next update is the one you chase, so a small fix turns into lost time for someone who cannot work.' },
        { title: 'Nobody owns it.', description: 'The laptop problem belongs to the vendor, the vendor says it is the network, and the person who cannot print is still waiting.' },
        { title: 'Purely reactive.', description: 'Support appears when something breaks and disappears again, so the same failure returns repeatedly and nobody looks at why.' },
        { title: 'Every office does it differently.', description: 'A second location gets set up by whoever was there that week, so devices, accounts, and coverage all diverge, and nobody can say how the business as a whole is doing.' },
      ],
      footer: '',
    },
    services: {
      title: 'Our IT Operations Services in Dallas',
      description:
        'Beyond IT support — the security, cloud, outsourcing, data, and consulting services that help Dallas businesses keep systems reliable and scalable.',
      items: [
        {
          title: 'IT Security Services',
          description:
            'Protect applications, infrastructure, accounts, devices, and business data.',
          href: '/it-security-services/dallas',
          icon: Shield,
        },
        {
          title: 'Cloud Migration',
          description:
            'Modernize infrastructure and move workloads to scalable, lower-maintenance cloud platforms.',
          href: '/cloud-migration/dallas',
          icon: Cloud,
        },
        {
          title: 'IT Outsourcing',
          description:
            'Dedicated engineering and support teams to extend your technical capacity.',
          href: '/it-outsourcing/dallas',
          icon: Briefcase,
        },
        {
          title: 'Data Analytics',
          description:
            'Turn operational, support, and business data into dashboards and decision-ready reporting.',
          href: '/data-analytics/dallas',
          icon: BarChart3,
        },
        {
          title: 'IT Consulting',
          description:
            'Technology strategy, architecture, and planning for more reliable business systems.',
          href: '/it-consulting/dallas',
          icon: Users,
        },
        {
          title: 'AI Software Development',
          description:
            'Automation for support workflows, monitoring, ticket routing, and operations.',
          href: '/ai-software-development/dallas',
          icon: Brain,
        },
      ],
    },
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        { title: 'Extension of Your Team.', description: 'If you have someone internal, they keep the strategy and the decisions while we take the queue, the after-hours calls, the patching, and the monitoring. If you have nobody, we are the department.' },
        { title: 'Responsive by Design.', description: 'Intake, priority, ownership, and tracking are set up before anything goes live, so every ticket has a name against it. Response commitments are agreed with you in writing rather than advertised as a slogan.' },
        { title: 'Proactive, Not Just Reactive.', description: 'Monitoring, patching, and recurring checks exist so the same failure stops coming back. Good support is measured by how few emergencies there are, not by how fast we reach them.' },
        { title: 'Built to Add the Next Site.', description: 'One intake process, one monitoring view, and one device standard, written down so a new office is a rollout rather than a project. Growth is what breaks support arrangements here, and it is worth planning for while you still have two locations.' },
      ],
    },
    process: {
      title: 'How We Work',
      steps: [
        { title: 'Step 1: Discovery & Assessment', number: '01', description: 'your systems, your team, what breaks most often, where your sites are, and what coverage each of them needs. Deliverable: support scope plus an onboarding plan.' },
        { title: 'Step 2: Onboarding & Setup', number: '02', description: 'documenting the environment, setting up monitoring, agreeing intake and escalation, and writing down the standard a new site would be built to. Deliverable: runbook plus monitoring.' },
        { title: 'Step 3: Day-to-Day Support', number: '03', description: 'helpdesk, remote fixes, and onsite where hands are needed, with tickets tracked so you can see status without asking. Deliverable: handled issues plus clear status.' },
        { title: 'Step 4: Proactive Maintenance', number: '04', description: 'monitoring, patching, updates, and recurring checks, including restoring a backup to confirm it works rather than trusting the job report. Deliverable: fewer recurring issues over time.' },
        { title: 'Step 5: Review & Improve', number: '05', description: 'regular reviews of what came in, what kept coming back, and what changes as you add people or open a site. Deliverable: improvement plan plus roadmap.' },
      ],
    },
    techStack: {
      title: 'Tech Stack',
      tabs: [
        { label: 'Helpdesk', items: ['Ticketing and service desk', 'remote support tools', 'intake and tracking'] },
        { label: 'Endpoints', items: ['Windows and macOS', 'laptops and desktops', 'mobile', 'printers and peripherals'] },
        { label: 'Networks', items: ['Routers', 'switches', 'Wi-Fi', 'VPN', 'firewall configuration and upkeep'] },
        { label: 'Cloud & SaaS', items: ['Microsoft 365', 'Google Workspace', 'the business applications your team uses daily'] },
        { label: 'Monitoring', items: ['Endpoint and network monitoring', 'patching', 'backup verification and restore testing'] },
        { label: 'Security-Aware', items: ['Updates', 'patching', 'multi-factor and account basics', 'Upkeep only, not the security service'] },
      ],
    },
    caseStudy,
    faq: {
      title: 'FAQ',
      items: [
        { question: 'What does your IT support in Dallas include?', answer: 'A helpdesk as the single place to raise anything, remote support for the large majority of issues, onsite help where hardware needs hands, proactive monitoring and maintenance, patching and updates, onboarding and offboarding for people and devices, and security-aware upkeep. It is support and maintenance rather than software development, and it is not a cybersecurity service.' },
        { question: 'Do you offer onsite support in Dallas?', answer: 'Yes, arranged rather than assumed. Remote comes first because it is faster and resolves most things without anyone crossing the metroplex. When a visit is needed, we confirm the site, timing, and access requirements before it is promised. A central office, a facility farther out, and a team working from home may need different scheduling, maintenance windows, and access planning, so specific areas and timing are confirmed with you rather than assumed.' },
        { question: 'What are your response times and support commitments?', answer: 'Agreed with you and written into the contract, based on your hours, your volume, and what actually matters to your business. Worth knowing when you compare: some providers here publish response times as contractual commitments with credits attached. That is a real offer and worth asking about. What we will not do is advertise a number we have not agreed with you, because a response time not matched to your environment is a marketing figure. What we do commit to is a defined intake and priority process, so every ticket has an owner from the moment it arrives.' },
        { question: 'Is this the same as cybersecurity?', answer: 'No, and the distinction is worth keeping. Support includes security-aware upkeep, meaning patches and updates applied, accounts closed properly, and basics like multi-factor kept in place. Threat defense, penetration testing, and security monitoring are a separate specialty with different work behind them, and mixing the two is how businesses end up assuming they are covered for something nobody is doing.' },
        { question: 'Do you support businesses with multiple sites?', answer: 'Yes, and this is usually why companies here call. Multi-site businesses get one intake process, one monitoring view, and one device standard rather than a separate arrangement per location, so the fourth office looks like the first. Onsite for each address is confirmed individually.' },
        { question: 'Can you work alongside our existing IT person or team?', answer: 'Yes, and it is often the better arrangement. Your team keeps the strategy, the vendor relationships, and the projects they want to own, while we take the ticket queue, after-hours coverage, patching, and monitoring. One person covering several sites is a single point of failure, and holidays are when that becomes obvious.' },
        { question: 'How do we get started?', answer: 'A short conversation about your systems, what breaks, and what coverage each site needs, then an assessment and an onboarding plan. Onboarding means documenting the environment, setting up monitoring, and agreeing the process before anyone raises a ticket.' },
        { question: 'Do you require a long contract?', answer: 'Arrangements are flexible, whether co-managed alongside your team or full coverage. Terms are agreed to fit your size and needs rather than pushed into a single plan.' },
      ],
    },
    finalCta: {
      title: 'Get IT Support in Dallas That Responds',
      description:
        'Tell us where IT slows you down: tickets nobody answers, no clear owner, the same problem repeatedly, or a second office that runs on its own rules. We will scope support around how your business runs.',
      ctaLabel: 'Talk to Us About IT Support in Dallas',
    },
  }),
} satisfies Record<string, ITSupportPageConfig>

export const itSupportCityFaqs = {
  'new-york': itSupportCityPages['new-york'].faq.items,
  chicago: itSupportCityPages.chicago.faq.items,
  houston: itSupportCityPages.houston.faq.items,
  cleveland: itSupportCityPages.cleveland.faq.items,
  dallas: itSupportCityPages.dallas.faq.items,
}
