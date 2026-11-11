import type {
  ITConsultingPageConfig,
  ITConsultingServiceIconKey,
} from '@/components/it-consulting/it-consulting-page'

function serviceIcon(icon: ITConsultingServiceIconKey) {
  return icon
}

const commonTrustStats = [
  { value: '50+ Projects Delivered', valueClassName: 'text-lg md:text-xl' },
  {
    value: 'Decision-First  Advice Scoped to Real Priorities',
    valueClassName: 'text-base md:text-lg',
  },
  {
    value: 'End-to-End  Strategy · Architecture · Transformation · Vendors',
    valueClassName: 'text-base md:text-lg',
  },
  {
    value: 'Vendor-Neutral  AWS · Azure · Google Cloud · Microsoft',
    valueClassName: 'text-base md:text-lg',
  },
]

const commonExpertiseTabs = [
  {
    label: 'Strategy / Advisory',
    items: ['IT strategy', 'roadmaps', 'operating model', 'total cost of ownership'],
  },
  {
    label: 'Architecture',
    items: ['Systems architecture', 'integration', 'modernization'],
  },
  {
    label: 'Cloud / Infra',
    items: ['AWS', 'Azure', 'GCP', 'migration and infrastructure strategy'],
  },
  {
    label: 'Vendor Selection',
    items: ['Evaluation frameworks', 'RFP support', 'independent selection'],
  },
  {
    label: 'Transformation',
    items: ['Change planning', 'adoption', 'process redesign'],
  },
  {
    label: 'Assessment / Audit',
    items: ['Current-state review', 'risk', 'cost', 'and control requirements'],
  },
] satisfies ITConsultingPageConfig['expertise']['tabs']

function cityServices(citySlug: string, cityName: string) {
  return {
    title: `Technology Strategy & IT Services in ${cityName}`,
    description:
      `Beyond IT consulting — the software advisory, managed services, outsourcing, security, cloud, and enterprise capabilities that help ${cityName} businesses turn technology strategy into measurable results.`,
    items: [
      {
        title: 'Software Consulting',
        description:
          'Define software architecture, modernization priorities, technical requirements, and a practical delivery roadmap.',
        href: `/software-consulting/${citySlug}`,
        icon: serviceIcon('lightbulb'),
      },
      {
        title: 'IT Services',
        description:
          'Support infrastructure, business applications, integrations, monitoring, and everyday technology operations.',
        href: `/it-services/${citySlug}`,
        icon: serviceIcon('briefcase'),
      },
      {
        title: 'IT Outsourcing',
        description:
          'Extend internal teams with experienced technology specialists who can implement, maintain, and improve business systems.',
        href: `/it-outsourcing/${citySlug}`,
        icon: serviceIcon('users'),
      },
      {
        title: 'IT Security Services',
        description:
          'Assess risks and protect applications, infrastructure, integrations, and sensitive business data.',
        href: `/it-security-services/${citySlug}`,
        icon: serviceIcon('shield'),
      },
      {
        title: 'Cloud Migration',
        description:
          'Plan and execute the transition of applications, infrastructure, and data to scalable cloud environments.',
        href: `/cloud-migration/${citySlug}`,
        icon: serviceIcon('cloud'),
      },
      {
        title: 'Enterprise Software Development',
        description:
          'Build organization-wide systems that connect departments, workflows, applications, and operational data.',
        href: `/enterprise-software-development/${citySlug}`,
        icon: serviceIcon('building-2'),
      },
    ],
  }
}

function buildITConsultingCityPage(config: {
  citySlug: string
  cityName: string
  heroDescription: string
  heroBullets: string[]
  trustSummary: string
  trustLine: string
  painDescription: string
  painItems: ITConsultingPageConfig['painPoints']['items']
  painFooter: string
  differentiatorsTitle: string
  differentiators: ITConsultingPageConfig['differentiators']['items']
  processDescription: string
  processSteps: ITConsultingPageConfig['process']['steps']
  expertiseDescription: string
  expertiseTabs?: ITConsultingPageConfig['expertise']['tabs']
  faqItems: ITConsultingPageConfig['faq']['items']
  finalTitle: string
  finalDescription: string
}) {
  return {
    hero: {
      breadcrumbLabel: `IT Consulting in ${config.cityName}`,
      badge: `IT Consulting · ${config.cityName}`,
      heading: `IT Consulting in ${config.cityName}`,
      description: config.heroDescription,
      bullets: config.heroBullets,
      ctaLabel: 'Talk to Us About Your IT Strategy',
      ctaMicrocopy: 'IT consulting · Vendor-neutral',
      trustStats: commonTrustStats,
      trustSummary: config.trustSummary,
    },
    trustLine: config.trustLine,
    painPoints: {
      title: 'Why Your IT Holds the Business Back',
      description: config.painDescription,
      items: config.painItems,
      footer: config.painFooter,
    },
    services: cityServices(config.citySlug, config.cityName),
    differentiators: {
      title: config.differentiatorsTitle,
      items: config.differentiators,
    },
    process: {
      title: 'How We Work',
      description: config.processDescription,
      steps: config.processSteps,
    },
    expertise: {
      title: 'Areas We Advise On',
      description: config.expertiseDescription,
      tabs: config.expertiseTabs ?? commonExpertiseTabs,
    },
    caseStudy: {
      title: 'Review IT Consulting Work Across Strategy, Architecture, and Transformation',
      description:
        'See how Syntecho helps organizations evaluate technology decisions, define practical roadmaps, and move from scattered systems to clearer architecture and execution plans.',
      href: '/work',
      ctaLabel: 'View Case Studies',
    },
    faq: {
      title: 'Frequently Asked Questions',
      items: config.faqItems,
    },
    finalCta: {
      title: config.finalTitle,
      description: config.finalDescription,
      ctaLabel: 'Talk to Us About Your IT Strategy',
    },
  } satisfies ITConsultingPageConfig
}

export const itConsultingCityPages: Record<string, ITConsultingPageConfig> = {
  orlando: buildITConsultingCityPage({
    citySlug: 'orlando',
    cityName: 'Orlando',
    heroDescription:
      'Most growing companies buy technology one urgent problem at a time, and a few years later no one can explain why the stack looks the way it does. Syntecho is an Orlando IT consulting company that helps you make deliberate technology decisions, with vendor-neutral advice on strategy and architecture before you commit budget.',
    heroBullets: [
      'IT strategy and roadmaps tied to business priorities',
      'Architecture and cloud advice, plus independent vendor selection',
      'IT consulting services in Orlando scoped to the decisions you actually face',
    ],
    trustSummary:
      'We help leadership teams decide what to change in their technology, and in what order, with vendor-neutral advice from an Orlando IT consulting firm.',
    trustLine:
      'We will tell you when the right answer is to buy less or change nothing at all.',
    painDescription:
      'Picture a 150-person professional services firm. After an acquisition it runs two accounting systems, sales has stopped updating the CRM, and nobody wants to touch the old file shares. The office manager owns IT on top of a full-time job, and every renewal notice turns into a rushed decision. Nothing is broken enough to force a plan, so the costs keep piling up.',
    painItems: [
      {
        title: 'No IT strategy.',
        description:
          'Decisions are made one tool at a time, so the stack grows without an agreed direction.',
      },
      {
        title: 'Systems do not fit together.',
        description:
          'Tools chosen in isolation do not share data, so staff bridge the gaps manually.',
      },
      {
        title: 'Decisions under pressure.',
        description:
          'Renewals and vendor pitches arrive with deadlines, and choices get made without independent advice.',
      },
      {
        title: 'IT spend with no plan.',
        description:
          'Budget goes to licenses and projects that no one can tie back to a business goal.',
      },
    ],
    painFooter:
      'What is missing is rarely another tool. It is a plan that connects your current IT environment to where the business needs it to go.',
    differentiatorsTitle: 'Why Work With Syntecho',
    differentiators: [
      {
        title: 'An IT Consulting Company in Orlando',
        description:
          'Strategy and architecture advice come from one team, so the roadmap and system design stay aligned.',
      },
      {
        title: 'Decision-Focused',
        description:
          'Every engagement starts with the decisions you actually face, not a generic checklist audit.',
      },
      {
        title: 'Independent',
        description:
          'We evaluate options against your requirements and show the trade-offs, including when the right answer is to change nothing.',
      },
      {
        title: 'Vendor-Neutral',
        description:
          'AWS, Azure, Google Cloud, or the Microsoft stack: we compare options based on fit and total cost, not brand preference.',
      },
    ],
    processDescription:
      'Our IT consulting process in Orlando follows five stages, each ending with a defined deliverable.',
    processSteps: [
      {
        number: '01',
        title: 'Discovery & IT Assessment',
        description:
          'We review your current systems and business goals with the people closest to them. Deliverable: assessment and findings.',
      },
      {
        number: '02',
        title: 'Strategy & Roadmap',
        description:
          'We define the target architecture and a sequenced roadmap tied to priorities. Deliverable: strategy and roadmap.',
      },
      {
        number: '03',
        title: 'Plan & Select',
        description:
          'We evaluate vendors and create an execution plan with clear owners. Deliverable: selection and plan.',
      },
      {
        number: '04',
        title: 'Guide Execution',
        description:
          'We stay involved while teams deliver, so decisions hold up in practice. Deliverable: oversight and course correction.',
      },
      {
        number: '05',
        title: 'Review & Evolve',
        description:
          'We review what changed and update the roadmap. Deliverable: review and an updated roadmap.',
      },
    ],
    expertiseDescription:
      'We cover the technology decisions most growing companies face, from overall strategy to cloud and vendor choices.',
    faqItems: [
      {
        question:
          'What is IT consulting, and how is it different from IT support, IT security, or software development?',
        answer:
          'IT consulting is advisory work: strategy, roadmaps, architecture, and vendor selection. IT support covers day-to-day operations and helpdesk, IT security focuses on protecting systems, and software development is about building products. Domain consulting, such as AI or ERP, has its own pages.',
      },
      {
        question: 'What IT consulting work can you do?',
        answer:
          'IT strategy and roadmaps, architecture and systems advice, digital transformation planning, cloud and infrastructure strategy, independent vendor selection, and IT assessments.',
      },
      {
        question: 'Are you tied to specific vendors?',
        answer:
          'No. We compare AWS, Azure, Google Cloud, Microsoft, and other options against your requirements and total cost, without steering you toward one provider.',
      },
      {
        question: 'Do you guarantee specific results or ROI?',
        answer:
          'No. Consulting gives you a strategy, a roadmap, and independent advice, but results depend on how decisions are carried out. We are clear about trade-offs and risks so you can make informed decisions.',
      },
      {
        question: 'Do you only advise, or also help execute?',
        answer:
          'Advice is the core of the engagement. We can guide execution as part of the consulting work or handle implementation through our delivery teams as a separate project.',
      },
      {
        question: 'Do you work with local companies?',
        answer:
          'Yes. We provide IT consulting in Orlando and across Central Florida for SMB and mid-market companies in SaaS, healthcare, hospitality, and professional services. On-site sessions can be arranged when needed.',
      },
      {
        question: 'How long does an engagement take?',
        answer:
          'Engagements range from a short assessment and roadmap to ongoing advisory. The scope and current state of your IT environment determine the timeline, which we agree on before starting.',
      },
      {
        question: 'How do we start?',
        answer:
          'We start with a short discovery call and IT assessment. From there, we develop the strategy and roadmap.',
      },
    ],
    finalTitle: 'Get Your IT Strategy Right in Orlando',
    finalDescription:
      'Tell us where you are in the process, whether you have no roadmap or a major technology decision ahead. We will provide vendor-neutral advice scoped to your priorities.',
  }),
  tampa: buildITConsultingCityPage({
    citySlug: 'tampa',
    cityName: 'Tampa',
    heroDescription:
      'Running IT without a plan works until the business needs to change direction. Then every decision feels urgent, and no one can see the full picture. Syntecho is a Tampa IT consulting firm that helps you set direction with vendor-neutral advice on strategy and architecture before the next major technology purchase.',
    heroBullets: [
      'A technology roadmap your leadership team can actually follow',
      'Architecture and cloud planning, plus independent vendor evaluation',
      'Advice scoped to the decisions in front of you, not a generic audit',
    ],
    trustSummary:
      'We help companies decide what to change in their technology and in what order.',
    trustLine:
      'As a Tampa IT consulting company, we judge success by the decisions you can make with confidence afterward, not by the size of the report.',
    painDescription:
      'Picture a regional distributor with branches around the bay. Its accounting system is due for renewal, the server closet at headquarters is a decade old, and an MSP is pitching a cloud move while a software vendor pitches an ERP upgrade. Each proposal makes sense on its own. No one has asked which comes first or whether they fit together.',
    painItems: [
      {
        title: 'No IT strategy.',
        description:
          'Technology decisions follow whichever renewal or pitch arrives first, so the stack drifts without a clear direction.',
      },
      {
        title: 'Systems do not fit together.',
        description:
          "Each tool solves one department's problem, and staff fill the gaps with spreadsheets.",
      },
      {
        title: 'Decisions under pressure.',
        description:
          'Contracts are signed under deadline pressure before anyone has compared alternatives.',
      },
      {
        title: 'IT spend with no plan.',
        description:
          'Spending rises every year, but no one can say which investments moved the business forward.',
      },
    ],
    painFooter:
      'IT consulting in Tampa should start with sequencing: which decisions come first and how each one sets up the next.',
    differentiatorsTitle: 'What Working With Syntecho Looks Like',
    differentiators: [
      {
        title: 'An IT Consulting Company in Tampa',
        description:
          'One team covers strategy and architecture, so the roadmap and target design stay aligned.',
      },
      {
        title: 'Decision-Focused',
        description:
          'We scope each engagement around the decisions you need to make next and leave out work that does not inform those decisions.',
      },
      {
        title: 'Independent',
        description:
          'We lay out the options, trade-offs, and costs, and we will say when the best move is to wait.',
      },
      {
        title: 'Vendor-Neutral',
        description:
          'Whether the answer is AWS, Azure, Google Cloud, or staying with what you have, the recommendation follows your requirements.',
      },
    ],
    processDescription:
      'Each of the five stages ends with a deliverable you can use even if you stop there.',
    processSteps: [
      {
        number: '01',
        title: 'Discovery & IT Assessment',
        description:
          'We interview leadership and key staff and review current systems. Deliverable: assessment and findings.',
      },
      {
        number: '02',
        title: 'Strategy & Roadmap',
        description:
          'We define the target architecture and a roadmap ranked by business priority. Deliverable: strategy and roadmap.',
      },
      {
        number: '03',
        title: 'Plan & Select',
        description:
          'We compare vendors and create an execution plan with owners and milestones. Deliverable: selection and plan.',
      },
      {
        number: '04',
        title: 'Guide Execution',
        description:
          'Regular check-ins while projects run, so decisions stay consistent with the roadmap. Deliverable: oversight and course correction.',
      },
      {
        number: '05',
        title: 'Review & Evolve',
        description:
          'We review what changed and update the roadmap for the next period. Deliverable: review and updated roadmap.',
      },
    ],
    expertiseDescription:
      'IT consulting in Tampa often touches several of these areas at once, so we plan them together.',
    faqItems: [
      {
        question:
          'What is IT consulting, and how is it different from IT support, IT security, or software development?',
        answer:
          'IT consulting is advice and planning: strategy, roadmaps, architecture, and vendor choices. IT support runs and maintains systems day to day, IT security protects them, and software development builds new products. Domain-specific consulting, such as AI or ERP, has separate pages.',
      },
      {
        question: 'What IT consulting work can you do?',
        answer:
          'Our IT consulting services in Tampa cover strategy and roadmaps, architecture advice, transformation planning, cloud and infrastructure strategy, vendor selection, and IT assessments.',
      },
      {
        question: 'Are you tied to specific vendors?',
        answer:
          'No. We compare AWS, Azure, Google Cloud, Microsoft, and other options against your requirements and total cost, and we do not steer clients toward a single provider.',
      },
      {
        question: 'Do you guarantee specific results or ROI?',
        answer:
          'No. We provide strategy, a roadmap, and independent advice, but outcomes depend on execution and the decisions you make along the way. We are direct about risks and trade-offs.',
      },
      {
        question: 'Do you only advise, or also help execute?',
        answer:
          'Advisory is the core of the work. We can stay involved during execution or handle implementation through our delivery teams as a separate engagement.',
      },
      {
        question: 'Do you work with local companies?',
        answer:
          'Yes. We work with SMBs and mid-market companies across Tampa Bay in distribution, healthcare, professional services, and SaaS. On-site sessions can be arranged when needed.',
      },
      {
        question: 'How long does an engagement take?',
        answer:
          'Some engagements are a short assessment and roadmap. Others become ongoing advisory that functions like part-time technology leadership. We agree on scope and length before starting.',
      },
      {
        question: 'How do we start?',
        answer:
          'We start with a short discovery call, followed by an IT assessment and then the strategy and roadmap.',
      },
    ],
    finalTitle: 'Get Your IT Strategy Right in Tampa',
    finalDescription:
      'Tell us where you are in the process, whether you are facing a major technology decision or have no roadmap at all. We will provide vendor-neutral advice built around your priorities.',
  }),
  raleigh: buildITConsultingCityPage({
    citySlug: 'raleigh',
    cityName: 'Raleigh',
    heroDescription:
      'Fast growth tends to outrun IT. Headcount doubles, every team adds its own tools, and suddenly customers and partners are asking questions about systems no one has documented. Syntecho is a Raleigh IT consulting company that helps you catch up deliberately with vendor-neutral advice on strategy and architecture.',
    heroBullets: [
      'An IT roadmap that keeps pace with your growth',
      'Architecture and cloud planning, plus independent vendor evaluation',
      'Vendor-neutral advice scoped to the decisions in front of you',
    ],
    trustSummary:
      'We help growing organizations put structure around technology decisions before the next round of growth makes them harder.',
    trustLine:
      'As a Raleigh IT consulting company, we aim for recommendations your team can defend to a board or an auditor without us in the room.',
    painDescription:
      'Picture a contract research organization that doubled its headcount in two years. Each team picked its own SaaS tools, sponsors send vendor qualification questionnaires about systems no one has written down, and a single IT manager has to choose between a cloud migration and a new lab information system. Both matter. Neither has a plan behind it.',
    painItems: [
      {
        title: 'No IT strategy.',
        description:
          'Tools arrive team by team, and no one owns the overall picture of how they should fit together.',
      },
      {
        title: 'Systems do not fit together.',
        description:
          'Data lives in disconnected systems, so reporting and audits depend on manual exports.',
      },
      {
        title: 'Decisions under pressure.',
        description:
          'Major platform choices are made on vendor timelines without an independent comparison.',
      },
      {
        title: 'IT spend with no plan.',
        description:
          'Licenses and projects pile up faster than anyone can measure their return.',
      },
    ],
    painFooter:
      'IT consulting in Raleigh should give a growing organization what it lacks most: a shared plan that prioritizes these decisions and connects them.',
    differentiatorsTitle: 'Why Teams Work With Syntecho',
    differentiators: [
      {
        title: 'An IT Consulting Firm in Raleigh',
        description:
          'Strategy and architecture advice come from the same team, so the approved plan aligns with the system design.',
      },
      {
        title: 'Decision-Focused',
        description:
          'We start with the decisions you need to make this quarter and size the engagement around them.',
      },
      {
        title: 'Independent',
        description:
          'Each recommendation includes the alternatives considered and the reasons they were not selected, so you can evaluate the decision.',
      },
      {
        title: 'Vendor-Neutral',
        description:
          'AWS, Azure, Google Cloud, Microsoft, or a mix: we compare the options against your requirements and total cost.',
      },
    ],
    processDescription:
      'Each of the five stages ends with a deliverable your team can use on its own.',
    processSteps: [
      {
        number: '01',
        title: 'Discovery & IT Assessment',
        description:
          'We speak with leadership and the people who run your systems day to day. Deliverable: assessment and findings.',
      },
      {
        number: '02',
        title: 'Strategy & Roadmap',
        description:
          'We define the target architecture and a roadmap ordered by business impact. Deliverable: strategy and roadmap.',
      },
      {
        number: '03',
        title: 'Plan & Select',
        description:
          'We create vendor shortlists, score options against your requirements, and build an execution plan. Deliverable: selection and plan.',
      },
      {
        number: '04',
        title: 'Guide Execution',
        description:
          'We stay close while projects run and flag decisions that drift from the plan. Deliverable: oversight and course correction.',
      },
      {
        number: '05',
        title: 'Review & Evolve',
        description:
          'We review what changed and refresh the roadmap. Deliverable: review and updated roadmap.',
      },
    ],
    expertiseDescription:
      'Most engagements touch several of these areas at once, so we plan them together rather than one at a time.',
    faqItems: [
      {
        question:
          'What is IT consulting, and how is it different from IT support, IT security, or software development?',
        answer:
          'IT consulting is the planning side of technology: strategy, roadmaps, architecture, and vendor decisions. IT support keeps systems running, IT security protects them, and software development builds new products. Consulting focused on one domain, such as AI or ERP, has its own pages.',
      },
      {
        question: 'What IT consulting work can you do?',
        answer:
          'Our IT consulting services in Raleigh include strategy and roadmaps, architecture advice, transformation planning, cloud and infrastructure strategy, independent vendor selection, and IT assessments.',
      },
      {
        question: 'Are you tied to specific vendors?',
        answer:
          'No. We evaluate AWS, Azure, Google Cloud, Microsoft, and other options against your requirements and total cost, and we document the reasoning so you can review it.',
      },
      {
        question: 'Do you guarantee specific results or ROI?',
        answer:
          'No. Advisory work gives you a strategy, a roadmap, and independent recommendations, while results depend on how they are carried out. We are upfront about risks and trade-offs from the start.',
      },
      {
        question: 'Do you only advise, or also help execute?',
        answer:
          'The core of the work is advisory. We can stay involved through execution or handle implementation through our delivery teams as a separate engagement.',
      },
      {
        question: 'Do you work with local companies?',
        answer:
          'Yes. We work with growing companies across the Research Triangle in life sciences, SaaS, healthcare, and professional services. On-site sessions can be arranged when needed.',
      },
      {
        question: 'How long does an engagement take?',
        answer:
          'A focused assessment and roadmap is the shortest form. Ongoing advisory can continue as long as it remains useful. We agree on scope and duration before work begins.',
      },
      {
        question: 'How do we start?',
        answer:
          'We start with a short discovery call and an IT assessment, followed by the strategy and roadmap.',
      },
    ],
    finalTitle: 'Get Your IT Strategy Right in Raleigh',
    finalDescription:
      'Tell us where you are in the process, whether growth has outpaced your IT or a major technology decision is approaching. We will provide vendor-neutral advice built around your priorities.',
  }),
  nashville: buildITConsultingCityPage({
    citySlug: 'nashville',
    cityName: 'Nashville',
    heroDescription:
      'Companies moving to or growing in the region often inherit two versions of everything, from email tenants to separate ways of running IT. Syntecho is a Nashville IT consulting company that helps you decide what stays and what changes first, with vendor-neutral advice behind each decision.',
    heroBullets: [
      'A consolidation plan and IT roadmap your leadership can sign off on',
      'IT consulting services in Nashville for architecture, cloud, and vendor choices',
      'Advice scoped to the decisions you face, from one assessment to ongoing guidance',
    ],
    trustSummary:
      'We focus on the decisions that shape your technology for the next few years, not on day-to-day tickets.',
    trustLine:
      'Good advice should still make sense after we leave. Every recommendation includes the reasoning your team needs to evaluate it independently.',
    painDescription:
      'Picture a mid-sized company that moved its headquarters to town and merged with a local team. It now runs two Microsoft tenants, a cloud phone system in one office and an aging PBX in the other, and separate file servers that each hold part of the data. Leadership wants one platform. No one has mapped what that would cost or what should move first.',
    painItems: [
      {
        title: 'No IT strategy.',
        description:
          'Each office kept its own tools and habits, and there is no shared view of where IT should end up.',
      },
      {
        title: 'Systems do not fit together.',
        description:
          'Duplicate systems hold overlapping data, and staff cannot tell which version is current.',
      },
      {
        title: 'Decisions under pressure.',
        description:
          'Contract renewals force choices before anyone has compared the options side by side.',
      },
      {
        title: 'IT spend with no plan.',
        description:
          'You pay twice for the same capabilities while the budget for real improvements stays thin.',
      },
    ],
    painFooter:
      'The answer is rarely a bigger IT budget. It is a sequence of decisions that removes duplication first and funds improvements second.',
    differentiatorsTitle: 'How Syntecho Works With You',
    differentiators: [
      {
        title: 'An IT Consulting Company in Nashville',
        description:
          'Strategy and architecture advice come from the same team, so the roadmap and system design stay aligned as decisions are made.',
      },
      {
        title: 'Decision-Focused',
        description:
          'Engagements are scoped around the specific choices ahead of you, keeping the work focused on those decisions.',
      },
      {
        title: 'Independent',
        description:
          'Recommendations come with the trade-offs spelled out, including the cost of doing nothing.',
      },
      {
        title: 'Vendor-Neutral',
        description:
          'AWS, Azure, Google Cloud, Microsoft, or the tools you already have: we compare options against your requirements and total cost.',
      },
    ],
    processDescription:
      'As a Nashville IT consulting firm, we keep the process simple: five stages, each ending with a deliverable your team can act on.',
    processSteps: [
      {
        number: '01',
        title: 'Discovery & IT Assessment',
        description:
          'We interview people across offices and teams and inventory current systems. Deliverable: assessment and findings.',
      },
      {
        number: '02',
        title: 'Strategy & Roadmap',
        description:
          'We define the target state and a roadmap ordered by impact and dependency. Deliverable: strategy and roadmap.',
      },
      {
        number: '03',
        title: 'Plan & Select',
        description:
          'We compare vendors and create an execution plan with clear owners. Deliverable: selection and plan.',
      },
      {
        number: '04',
        title: 'Guide Execution',
        description:
          'We check in periodically while projects run so execution stays aligned with the plan. Deliverable: oversight and course correction.',
      },
      {
        number: '05',
        title: 'Review & Evolve',
        description:
          'We review results and update the roadmap for what comes next. Deliverable: review and updated roadmap.',
      },
    ],
    expertiseDescription:
      'Our IT consulting services in Nashville usually span several of these areas because consolidation touches them at the same time.',
    faqItems: [
      {
        question:
          'What is IT consulting, and how is it different from IT support, IT security, or software development?',
        answer:
          'IT consulting covers decisions and planning: strategy, roadmaps, architecture, and vendor selection. IT support handles day-to-day operations, IT security protects systems and data, and software development builds new products. AI and ERP strategy each have their own consulting pages.',
      },
      {
        question: 'What IT consulting work can you do?',
        answer:
          'IT strategy and roadmaps, architecture and consolidation advice, transformation planning, cloud and infrastructure strategy, independent vendor selection, and IT assessments.',
      },
      {
        question: 'Are you tied to specific vendors?',
        answer:
          'No. We compare AWS, Azure, Google Cloud, Microsoft, and other options against your requirements and total cost, and we may recommend keeping tools you already pay for when they fit those requirements.',
      },
      {
        question: 'Do you guarantee specific results or ROI?',
        answer:
          'No. We provide strategy, a roadmap, and independent advice, while results depend on execution and the choices made along the way. We are open about risks and trade-offs before you commit.',
      },
      {
        question: 'Do you only advise, or also help execute?',
        answer:
          'Advice is the core of the engagement. We can stay involved during execution or handle implementation through our delivery teams as a separate engagement.',
      },
      {
        question: 'Do you work with local companies?',
        answer:
          'Yes. We work with SMBs and mid-market companies across Middle Tennessee in healthcare, music and media technology, logistics, and professional services. On-site sessions can be arranged when needed.',
      },
      {
        question: 'How long does an engagement take?',
        answer:
          'It can be a single assessment with a roadmap or ongoing advisory. We agree on scope and duration before starting.',
      },
      {
        question: 'How do we start?',
        answer:
          'We start with a short discovery call and an assessment of your current environment. From there, we develop the strategy and roadmap.',
      },
    ],
    finalTitle: 'Get Your IT Strategy Right in Nashville',
    finalDescription:
      'Tell us where you are in the process, whether you are consolidating after a move or facing a major technology decision. We will provide vendor-neutral advice built around your priorities.',
  }),
  'west-palm-beach': buildITConsultingCityPage({
    citySlug: 'west-palm-beach',
    cityName: 'West Palm Beach',
    heroDescription:
      "Many firms here run IT through an outside provider that also sells the licenses and the next project. Syntecho is a West Palm Beach IT consulting firm that gives you an independent view first, so your roadmap and vendor choices follow your priorities rather than a provider's sales plan.",
    heroBullets: [
      'An IT roadmap built around where the business is going, not the next renewal date',
      'An independent second opinion before you sign a major IT contract',
      'Continuity planning for hurricane season, defined before a storm rather than during one',
    ],
    trustSummary:
      'As a West Palm Beach IT consulting company, we focus on the decisions that shape your technology for years and leave day-to-day support to the team that runs your IT.',
    trustLine:
      'You see the reasoning behind every recommendation, including the times the right answer is to keep what you already have.',
    painDescription:
      'Picture a 60-person wealth management firm that opened an office here after leaving New York. Its managed service provider set everything up and now proposes a three-year renewal bundled with a move to a different cloud platform. Both may be sensible. No one inside the firm can tell because the only advice on the table comes from the company sending the invoice. Hurricane season adds a harder question: if the office loses power for a week, which systems keep working?',
    painItems: [
      {
        title: 'No IT strategy.',
        description:
          "The provider's plan is the only plan, and it is shaped around what they deliver rather than where the firm is headed.",
      },
      {
        title: 'Systems do not fit together.',
        description:
          'Client-facing tools were added one request at a time and still share data through manual exports.',
      },
      {
        title: 'Decisions under pressure.',
        description:
          'Renewal deadlines and storm forecasts set the schedule, so major choices may be made within a week.',
      },
      {
        title: 'IT spend with no plan.',
        description:
          'Licenses renew automatically for tools no one has reviewed since they were purchased.',
      },
    ],
    painFooter:
      'What is missing is an independent review of each proposal against your goals before you sign rather than after.',
    differentiatorsTitle: 'Why Work With Syntecho',
    differentiators: [
      {
        title: 'An IT Consulting Company in West Palm Beach',
        description:
          'Strategy and architecture advice come from one team, so vendor decisions are evaluated against an established view of your current environment.',
      },
      {
        title: 'Decision-Focused',
        description:
          'We start with the decision on your calendar, such as a contract renewal or migration, and scope the work around it.',
      },
      {
        title: 'Independent',
        description:
          'Keeping what you have is always an option, and every recommendation explains the trade-offs behind it.',
      },
      {
        title: 'Vendor-Neutral',
        description:
          'AWS, Azure, Google Cloud, Microsoft 365, or a mix: we compare options against your requirements and lay out the total cost over several years.',
      },
    ],
    processDescription:
      'Our IT consulting process in West Palm Beach follows five stages, each ending with a deliverable your team can act on.',
    processSteps: [
      {
        number: '01',
        title: 'Discovery & IT Assessment',
        description:
          'We speak with leadership and review current systems and open provider proposals. Deliverable: assessment and findings.',
      },
      {
        number: '02',
        title: 'Strategy & Roadmap',
        description:
          'We define the target state and a sequence of moves ranked by business impact. Deliverable: strategy and roadmap.',
      },
      {
        number: '03',
        title: 'Plan & Select',
        description:
          'We score vendor options and create an execution plan with clear owners. Deliverable: selection and plan.',
      },
      {
        number: '04',
        title: 'Guide Execution',
        description:
          'Regular reviews while providers deliver, so the work stays aligned with the plan. Deliverable: oversight and course correction.',
      },
      {
        number: '05',
        title: 'Review & Evolve',
        description:
          'We review results and refresh the roadmap for the next cycle. Deliverable: review and updated roadmap.',
      },
    ],
    expertiseDescription:
      'IT consulting in West Palm Beach rarely stays in one area, so most engagements draw on several of these capabilities.',
    expertiseTabs: [
      {
        label: 'Strategy / Advisory',
        items: ['IT strategy', 'roadmaps', 'operating model', 'total cost of ownership'],
      },
      {
        label: 'Architecture',
        items: ['Systems architecture', 'integration', 'modernization'],
      },
      {
        label: 'Cloud / Infra',
        items: ['AWS', 'Azure', 'GCP', 'migration', 'continuity and failover planning'],
      },
      {
        label: 'Vendor Selection',
        items: ['Evaluation frameworks', 'RFP support', 'independent selection'],
      },
      {
        label: 'Transformation',
        items: ['Digital transformation', 'change planning', 'adoption'],
      },
      {
        label: 'Assessment / Audit',
        items: ['Current-state review', 'risk', 'cost', 'and control requirements'],
      },
    ],
    faqItems: [
      {
        question:
          'What is IT consulting, and how is it different from IT support, IT security, or software development?',
        answer:
          'IT consulting is advice and planning: strategy, roadmaps, architecture, and vendor selection. IT support runs systems day to day, IT security protects them, and software development builds new products. AI, data, and ERP strategy are covered on their own consulting pages.',
      },
      {
        question: 'What IT consulting work can you do?',
        answer:
          'Strategy and roadmaps, architecture advice, transformation planning, cloud and infrastructure strategy including storm-season continuity, independent vendor selection, and IT assessments. We also review proposals from your current provider.',
      },
      {
        question: 'Are you tied to specific vendors?',
        answer:
          'No. We compare AWS, Azure, Google Cloud, Microsoft, and other options against your requirements and multi-year cost.',
      },
      {
        question: 'Do you guarantee specific results or ROI?',
        answer:
          'No. We deliver strategy, a roadmap, and independent advice. Outcomes depend on execution and on decisions made along the way, so we name the risks and trade-offs before you commit.',
      },
      {
        question: 'Do you only advise, or also help execute?',
        answer:
          'Advice is the core of this service. We can stay involved during execution as your independent reviewer or handle implementation through our delivery teams as a separate engagement.',
      },
      {
        question: 'Do you work with West Palm Beach companies?',
        answer:
          'Yes. We work with SMBs and mid-market companies across South Florida in financial services and wealth management, healthcare, real estate, and professional services. In-person sessions can be arranged.',
      },
      {
        question: 'How long does an engagement take?',
        answer:
          'Engagements range from a short review of one proposal to ongoing advisory. Scope and duration are agreed before starting, and ownership of roadmaps and documents is defined in your contract.',
      },
      {
        question: 'How do we start?',
        answer:
          'We start with a short discovery call. If a renewal or migration deadline is close, tell us the date and we will scope the first review around it.',
      },
    ],
    finalTitle: 'Get Your IT Strategy Right in West Palm Beach',
    finalDescription:
      'Tell us where you are in the process, whether a major IT contract is up for renewal or you have no roadmap at all. We will provide a vendor-neutral view before you commit.',
  }),
}
