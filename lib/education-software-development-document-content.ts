import {
  Bot,
  Database,
  Globe,
  Layers3,
  Smartphone,
  Users,
} from 'lucide-react'
import type { EducationSoftwareDevelopmentPageConfig } from '@/components/education-software-development/education-software-development-page'

const mainTrustStats = [
  { value: '50+ Education Products Built', valueClassName: 'text-xl md:text-2xl' },
  { value: 'Custom: LMS / SIS / E-Learning / Assessment', valueClassName: 'text-base md:text-lg' },
  { value: 'Accessibility: Built to WCAG / Section 508', valueClassName: 'text-base md:text-lg' },
  { value: 'Integrated: SIS / Rostering / SSO', valueClassName: 'text-base md:text-lg' },
]

const cityTrustStats = [
  { value: '50+ Education Platforms Built', valueClassName: 'text-xl md:text-2xl' },
  { value: 'Custom — Fits How You Teach', valueClassName: 'text-base md:text-lg' },
  { value: 'Integrations — SIS / LMS / LTI / SSO', valueClassName: 'text-base md:text-lg' },
  { value: 'Accessible — WCAG-Aware', valueClassName: 'text-base md:text-lg' },
]

const mainPainPoints = [
  { title: "Off-the-shelf doesn't fit.", description: 'The platform cannot support your pedagogy, assessment model, or program structure.' },
  { title: 'Disconnected systems.', description: 'LMS, SIS, rostering, and content tools do not exchange data reliably.' },
  { title: 'Accessibility gaps.', description: 'Tools may exclude some learners or fail a WCAG or Section 508 review.' },
  { title: 'Student-data handling.', description: 'You need careful, appropriate handling of student information, not an afterthought.' },
]

const mainTechStack = {
  title: 'Technologies and Platforms We Use',
  tabs: [
    { label: 'Backend', items: ['Node.js', 'Python', 'Java', '.NET'] },
    { label: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'accessible UI'] },
    { label: 'Data', items: ['PostgreSQL', 'learning data', 'analytics', 'student and course models'] },
    { label: 'Ed-Tech Standards', items: ['LTI', 'SCORM/xAPI', 'OneRoster', 'QTI'] },
    { label: 'Auth / Rostering', items: ['SSO (SAML/OAuth)', 'Clever', 'ClassLink', 'SIS APIs'] },
    { label: 'Cloud / Security', items: ['AWS', 'Azure', 'GCP', 'encryption', 'role-based access', 'student-data handling'] },
  ],
}

const chicagoTechStack = {
  title: 'Technologies and Platforms We Use',
  tabs: [
    { label: 'Backend', items: ['Node.js', 'Python', 'Java', '.NET'] },
    { label: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'accessible UI'] },
    { label: 'Data', items: ['PostgreSQL', 'learning data', 'analytics'] },
    { label: 'Edtech Standards', items: ['LTI', 'SCORM', 'xAPI', 'SSO/SAML', 'OneRoster'] },
    { label: 'Integrations', items: ['SIS', 'LMS', 'HR', 'content', 'video', 'and payment APIs'] },
    { label: 'Cloud / Security', items: ['AWS', 'Azure', 'GCP', 'encryption', 'role-based access', 'learner-data privacy'] },
  ],
}

const newYorkTechStack = {
  title: 'Technologies and Platforms We Use',
  tabs: [
    { label: 'Backend', items: ['Node.js', 'Python', 'Java', '.NET'] },
    { label: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'accessible UI'] },
    { label: 'Data', items: ['PostgreSQL', 'learning data', 'analytics'] },
    { label: 'Edtech Standards', items: ['LTI', 'SCORM', 'xAPI', 'SSO/SAML', 'OneRoster'] },
    { label: 'Integrations', items: ['SIS', 'LMS', 'content', 'video', 'and payment APIs'] },
    { label: 'Cloud / Security', items: ['AWS', 'Azure', 'GCP', 'encryption', 'role-based access', 'student-data privacy'] },
  ],
}

const houstonTechStack = {
  title: 'Technologies and Platforms We Use',
  tabs: [
    { label: 'Backend', items: ['Node.js', 'Python', 'Java', '.NET'] },
    { label: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'accessible UI'] },
    { label: 'Data', items: ['PostgreSQL', 'learning data', 'analytics'] },
    { label: 'Edtech Standards', items: ['LTI', 'SCORM', 'xAPI', 'SSO/SAML', 'OneRoster'] },
    { label: 'Integrations', items: ['SIS', 'LMS', 'HR', 'content', 'video', 'payment', 'and reporting APIs'] },
    { label: 'Cloud / Security', items: ['AWS', 'Azure', 'GCP', 'encryption', 'role-based access', 'learner data privacy'] },
  ],
}

const clevelandTechStack = {
  title: 'Technologies and Platforms We Use',
  tabs: [
    { label: 'Backend', items: ['Node.js', 'Python', 'Java', '.NET'] },
    { label: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'accessible UI'] },
    { label: 'Data', items: ['PostgreSQL', 'learning data', 'analytics'] },
    { label: 'Edtech Standards', items: ['LTI', 'SCORM', 'xAPI', 'SSO/SAML', 'OneRoster'] },
    { label: 'Integrations', items: ['SIS', 'LMS', 'HR', 'content', 'video', 'payment', 'and reporting APIs'] },
    { label: 'Cloud / Security', items: ['AWS', 'Azure', 'GCP', 'encryption', 'role-based access', 'learner data privacy'] },
  ],
}

const dallasTechStack = {
  title: 'Technologies and Platforms We Use',
  tabs: [
    { label: 'Backend', items: ['Node.js', 'Python', 'Java', '.NET'] },
    { label: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'accessible UI'] },
    { label: 'Data', items: ['PostgreSQL', 'learning data', 'analytics'] },
    { label: 'Edtech Standards', items: ['LTI', 'SCORM', 'xAPI', 'SSO/SAML', 'OneRoster'] },
    { label: 'Integrations', items: ['SIS', 'LMS', 'HR', 'content', 'video', 'payment', 'and reporting APIs'] },
    { label: 'Cloud / Security', items: ['AWS', 'Azure', 'GCP', 'encryption', 'role-based access', 'learner data privacy'] },
  ],
}

function mainServices() {
  return [
    { title: 'Mobile App Development', description: 'Learning apps for students, instructors, parents, and administrators.', href: '/mobile-app-development/education-software', icon: Smartphone },
    { title: 'Web Development', description: 'Course portals, LMS front-ends, enrollment platforms, and institution websites.', href: '/web-development', icon: Globe },
    { title: 'Data Analytics', description: 'Learning outcomes, engagement, progress tracking, and institutional reporting.', href: '/data-analytics/education-software', icon: Database },
    { title: 'AI Software Development', description: 'Adaptive learning, tutoring assistants, intelligent grading, and student support automation.', href: '/ai-software-development', icon: Bot },
    { title: 'SaaS & Product Engineering', description: 'Multi-tenant edtech platforms built to scale across schools and institutions.', href: '/saas-development', icon: Layers3 },
    { title: 'Custom CRM Development', description: 'Student, admissions, donor, and enrollment relationship management.', href: '/custom-crm-development', icon: Users },
  ]
}

function cityServices(citySlug: string) {
  return [
    { title: 'Mobile App Development', description: 'Learning apps for students, instructors, parents, and administrators.', href: `/mobile-app-development/${citySlug}`, icon: Smartphone },
    { title: 'Web Development', description: 'Course portals, LMS front-ends, enrollment platforms, and institution websites.', href: `/web-development/${citySlug}`, icon: Globe },
    { title: 'Data Analytics', description: 'Learning outcomes, engagement, progress tracking, and institutional reporting.', href: `/data-analytics/${citySlug}`, icon: Database },
    { title: 'AI Software Development', description: 'Adaptive learning, tutoring assistants, intelligent grading, and student support automation.', href: `/ai-software-development/${citySlug}`, icon: Bot },
    { title: 'SaaS & Product Engineering', description: 'Multi-tenant edtech platforms built to scale across schools and institutions.', href: `/saas-development/${citySlug}`, icon: Layers3 },
    { title: 'Custom CRM Development', description: 'Student, admissions, donor, and enrollment relationship management.', href: '/custom-crm-development', icon: Users },
  ]
}

const mainDifferentiators = [
  { title: 'Education-Domain Engineers', description: 'Engineers who understand teaching, assessment, and rostering, not just code.' },
  { title: 'Accessibility-Focused', description: 'Built to WCAG and Section 508 from the start.' },
  { title: 'Integrated & Interoperable', description: 'LTI, SIS, SSO, and rostering integrations connected to your stack.' },
  { title: 'Built for Your Program', description: 'Your pedagogy and workflows, not a generic template.' },
]

const mainProcess = [
  { number: '01', title: 'Discovery & Education Scope', description: 'We map your program, users, and integrations. Deliverable: scope and education requirements, including accessibility.' },
  { number: '02', title: 'Design & Accessibility', description: 'We design the UX and data model with accessibility built in. Deliverable: accessible design and architecture.' },
  { number: '03', title: 'Build in Sprints', description: 'We build with educators in the loop. Deliverable: working features every sprint.' },
  { number: '04', title: 'Integrate & Test', description: 'SIS, LTI, SSO, and rostering integrations plus accessibility testing. Deliverable: connected, tested system.' },
  { number: '05', title: 'Launch & Support', description: 'Rollout, training support, and iteration. Deliverable: a live product with accessibility checks and an agreed support SLA.' },
]

export const educationMainFaqs = [
  {
    question: "Custom education software vs. an off-the-shelf LMS: what's the difference?",
    answer:
      'Custom education software is built around how your program teaches, assesses, and manages students. Off-the-shelf platforms such as Canvas, Moodle, or Blackboard can serve general LMS needs, while custom development makes sense when a standard platform cannot support your pedagogy, assessment model, integrations, or SIS and rostering requirements. This service focuses on building software rather than configuring a third-party platform.',
  },
  {
    question: 'What do you build?',
    answer:
      'Custom LMS, student information systems and rostering, e-learning and interactive content, assessment and grading, and the integrations that tie them together. We build the products you need and connect them rather than forcing a one-size-fits-all platform on your program.',
  },
  {
    question: 'Is it accessible?',
    answer:
      'We build to WCAG and Section 508 requirements from the start, incorporating accessibility into both design and testing because education software must work for every learner. We treat accessibility as a requirement throughout development and will work to the conformance level you need rather than treating it as a final checklist item.',
  },
  {
    question: 'How do you handle student data, FERPA, and COPPA?',
    answer:
      'We use security practices appropriate for student data, including encryption, role-based access, and careful data handling, and we design with FERPA and COPPA requirements in mind. These are operating practices and requirements, not certifications: we do not claim to be "FERPA-certified," and compliance remains a shared responsibility with your institution and its legal counsel.',
  },
  {
    question: 'What can it integrate with?',
    answer:
      'SIS platforms, LMS and LTI tools, single sign-on through SAML or OAuth, rostering providers such as Clever and ClassLink, and content standards such as SCORM and xAPI. Custom development can connect these systems so staff no longer have to move data manually.',
  },
  {
    question: 'Can you modernize or replace a legacy education system?',
    answer:
      'Yes. We migrate or rebuild legacy LMS, SIS, or assessment systems, transferring data carefully and reconciling it against the source. The work can be completed in stages so instruction can continue while the new system is introduced.',
  },
  {
    question: 'Do you build for K-12, higher ed, or ed-tech companies?',
    answer:
      'All three. We work with districts and schools, colleges and universities, and ed-tech companies building products for the market. Requirements differ by segment: rostering and COPPA are especially important in K-12, while higher education often requires deeper LTI and SIS integration. The custom-development approach remains the same.',
  },
  {
    question: 'How do we start?',
    answer:
      'Start with a free scoping consultation. Tell us where off-the-shelf software falls short, and we will map your program, users, integrations, and accessibility requirements before proposing a plan and estimate. We respond within one business day.',
  },
]

export const educationMainPageConfig: EducationSoftwareDevelopmentPageConfig = {
  hero: {
    breadcrumbLabel: 'Education Software Development',
    badge: 'Education Software Development',
    heading: 'Education Software Development Company in United States',
    description:
      'When off-the-shelf platforms do not fit how you teach, assess, or manage students, you need software built around your program. Syntecho is an education software development company that builds custom LMS, SIS, e-learning, and assessment tools designed for accessibility, integration, and use in real classrooms and institutions.',
    bullets: [
      'Custom LMS, SIS, e-learning, and assessment software',
      'Built to WCAG and Section 508 accessibility requirements',
      'Integrated with your SIS, rostering, and existing tools',
    ],
    ctaLabel: 'Talk to Us About Your Build',
    ctaMicrocopy: 'Education-domain engineers  -  Accessibility-focused  -  Free scoping consultation',
    trustStats: mainTrustStats,
  },
  trustLine:
    'Education software has to work for every learner, so we build for accessibility and reliability first, not as an afterthought.',
  painPoints: {
    title: "When Off-the-Shelf Ed-Tech Isn't Enough",
    description:
      'Standard platforms cover the basics, but real programs outgrow them, and the workarounds get in the way of teaching.',
    items: mainPainPoints,
    footer:
      'Custom education software addresses these gaps with a system built around your program, integrated with your existing tools, designed for accessibility, and structured for careful student-data handling.',
  },
  services: {
    title: 'Our Education Technology Services',
    description:
      'Beyond education software - the mobile, web, data, AI, and product services that help learning organizations build better digital experiences.',
    items: mainServices(),
  },
  differentiators: {
    title: 'Why Institutions Choose Our Education Software',
    items: mainDifferentiators,
  },
  process: {
    title: 'How We Work',
    steps: mainProcess,
  },
  techStack: mainTechStack,
  caseStudy: {
    title: 'Review Education Platforms and Digital Learning Delivery Work',
    description:
      'See how Syntecho supports schools, universities, and edtech teams with custom learning platforms, integrations, and student-centered product delivery.',
    href: '/work',
    ctaLabel: 'View Case Studies',
  },
  faq: {
    title: 'Questions About Education Software Development',
    items: educationMainFaqs,
  },
  finalCta: {
    title: 'Build Education Software That Fits Your Program.',
    description:
      "Tell us where off-the-shelf falls short. We'll scope your program, integrations, and accessibility requirements, and build software that's accessible, integrated, and yours.",
    ctaLabel: 'Talk to Us About Your Build',
  },
}

function commonCityFaqIntro(cityName: string) {
  return `For organizations comparing education software development services in ${cityName}, the scoping consultation helps determine whether a custom build is the right fit.`
}

function cityFaqs(cityName: string) {
  const commonFirst = {
    question: "What's the difference between custom education software, an off-the-shelf LMS, and general software development?",
    answer:
      'Custom education software is built around an organization\'s pedagogy, workflows, integrations, and accessibility requirements. Platforms such as Canvas, Moodle, and Blackboard can support standard course delivery, while custom development is appropriate when a standard LMS cannot fit the program. General software development covers a broader range of products, while education software requires knowledge of LTI, SIS data, accessibility, and learner privacy.',
  }

  const cityFaqMap: Record<string, EducationSoftwareDevelopmentPageConfig['faq']['items']> = {
    chicago: [
      commonFirst,
      {
        question: 'When does custom education software make sense?',
        answer:
          "It makes sense when the platform is shaping the program rather than supporting it. Typical triggers include a teaching or training model the LMS cannot represent, certification workflows it cannot support, integrations that fail repeatedly, declining adoption, or a program scaling beyond the platform's capabilities. When a standard LMS still fits, we'll tell you so, because a custom build should solve a real problem rather than replace a working system.",
      },
      {
        question: 'What exactly do you build?',
        answer:
          'We build LMS and e-learning platforms, student information systems, assessment and analytics tools, virtual classrooms, courseware, and workforce-training systems. Engagements can cover a complete platform or specific components of an existing education technology stack.',
      },
      {
        question: 'What can you integrate with?',
        answer:
          'We integrate SIS and LMS platforms, HR systems, content and video tools, and the standards commonly used across education technology: LTI, SSO/SAML, SCORM, xAPI, and OneRoster. For Chicago schools, reliable SIS integration often supports adoption and daily administration. For manufacturers and logistics operators training frontline teams, HR-system integration helps keep rosters and completion records synchronized.',
      },
      {
        question: 'Is the software accessible?',
        answer:
          'We design and test against WCAG guidelines and Section 508 requirements from the first sprint rather than treating accessibility as a retrofit. Formal conformance depends on evaluation of the finished product, so accessibility is handled as an engineering requirement rather than a marketing claim.',
      },
      {
        question: 'Can you modernize a legacy LMS or SIS?',
        answer:
          'Yes. We migrate or rebuild legacy systems while preserving courses, records, and integrations through the transition. The migration approach and validation requirements are defined during discovery.',
      },
      {
        question: 'How do you handle learner-data privacy?',
        answer:
          "We use encryption, role-based access, and data-handling practices designed around FERPA and COPPA obligations. For Illinois schools and districts, we also incorporate applicable SOPPA requirements into project scoping. Compliance depends on the complete implementation and the institution's policies, so these requirements are treated as design constraints rather than certifications.",
      },
      {
        question: 'How do we start?',
        answer:
          `Start with a free scoping consultation. We map your teaching or training model, users, integrations, accessibility requirements, certification needs, and privacy considerations, translate them into education software requirements, and provide an estimate. ${commonCityFaqIntro('Chicago')}`,
      },
    ],
    cleveland: [
      commonFirst,
      {
        question: 'When does custom education software make sense?',
        answer:
          "It makes sense when the cost of workarounds, recurring licenses, manual administration, or low adoption is greater than the value the current platform provides. Typical triggers include a teaching or training model the LMS cannot represent, integrations that fail repeatedly, or a program scaling beyond the platform's capabilities. If a standard LMS still fits, we'll tell you. A custom build should solve a real problem rather than replace a working system.",
      },
      {
        question: 'What exactly do you build?',
        answer:
          'We build LMS and e-learning platforms, student information systems, assessment and analytics tools, virtual classrooms, courseware, and workforce training systems. Engagements can cover a complete platform or specific components of an existing education technology stack.',
      },
      {
        question: 'What can you integrate with?',
        answer:
          'We integrate SIS and LMS platforms, HR systems, content and video tools, and the standards commonly used across education technology: LTI, SSO/SAML, SCORM, xAPI, and OneRoster. For Cleveland schools, reliable SIS integration often supports adoption and daily administration. For health systems and manufacturers, HR-system integration helps keep rosters, clinical training records, certification records, and completion data synchronized.',
      },
      {
        question: 'Is the software accessible?',
        answer:
          'We design and test against WCAG guidelines and Section 508 requirements from the first sprint rather than treating accessibility as a retrofit. Formal conformance depends on an evaluation of the finished product, so accessibility is handled as an engineering requirement rather than a marketing claim.',
      },
      {
        question: 'Can you modernize a legacy LMS or SIS?',
        answer:
          'Yes. We migrate or rebuild legacy systems while preserving courses, records, and integrations through the transition. The migration approach and validation requirements are defined during discovery.',
      },
      {
        question: 'How do you handle learner data privacy?',
        answer:
          "We use encryption, role-based access, and data-handling practices designed around FERPA and COPPA obligations. For Ohio schools and districts, we also incorporate applicable state student data and privacy requirements into project scoping. Compliance depends on the complete implementation and the institution's policies, so these requirements are treated as design constraints rather than certifications.",
      },
      {
        question: 'How do we start?',
        answer:
          `Start with a free scoping consultation. We map your teaching or training model, users, integrations, accessibility requirements, reporting needs, and privacy considerations, translate them into education software requirements, and provide a clear scope and estimate. ${commonCityFaqIntro('Cleveland')}`,
      },
    ],
    dallas: [
      commonFirst,
      {
        question: 'When does custom education software make sense?',
        answer:
          "It makes sense when growth is outpacing the platform. Typical triggers include enrollment levels the LMS cannot support comfortably, semester-start demand that affects performance, a rollout across campuses the system was not designed for, or integrations that fail as more systems are added. If a standard LMS still fits your plans, we'll tell you. A custom build should solve a real problem rather than replace a working system.",
      },
      {
        question: 'What exactly do you build?',
        answer:
          'We build LMS and e-learning platforms, student information systems, assessment and analytics tools, virtual classrooms, courseware, and corporate learning systems. Engagements can cover a complete platform or specific components of an existing education technology stack.',
      },
      {
        question: 'What can you integrate with?',
        answer:
          'We integrate SIS and LMS platforms, HR systems, content and video tools, and the standards commonly used across education technology: LTI, SSO/SAML, SCORM, xAPI, and OneRoster. For Dallas districts and universities, reliable SIS integration helps keep rosters, grades, records, and reporting workflows synchronized across campuses.',
      },
      {
        question: 'Is the software accessible?',
        answer:
          'We design and test against WCAG guidelines and Section 508 requirements from the first sprint rather than treating accessibility as a retrofit. Formal conformance depends on an evaluation of the finished product, so accessibility is handled as an engineering requirement rather than a marketing claim.',
      },
      {
        question: 'Can you modernize a legacy LMS or SIS?',
        answer:
          'Yes. We migrate or rebuild legacy systems while preserving courses, records, and integrations through the transition. The migration approach and validation requirements are defined during discovery.',
      },
      {
        question: 'How do you handle learner data privacy and Texas reporting requirements?',
        answer:
          "We use encryption, role-based access, and data-handling practices designed around FERPA and COPPA obligations. For Texas districts, we also incorporate applicable state student data and reporting requirements into project scoping. Compliance depends on the complete implementation and the institution's policies, so these requirements are treated as design constraints rather than certifications.",
      },
      {
        question: 'How do we start?',
        answer:
          `Start with a free scoping consultation. We map your teaching or training model, users, enrollment patterns, integrations, accessibility requirements, reporting needs, and privacy considerations, translate them into education software requirements, and provide a clear scope and estimate. ${commonCityFaqIntro('Dallas')}`,
      },
    ],
    houston: [
      commonFirst,
      {
        question: 'When does custom education software make sense?',
        answer:
          "It makes sense when the platform is shaping the program rather than supporting it. Typical triggers include a teaching or training model the LMS cannot represent, safety certification or clinical training workflows it cannot support, integrations that fail repeatedly, declining adoption, or a program scaling beyond the platform's capabilities. When a standard LMS still fits, we'll tell you. A custom build should solve a real problem rather than replace a working system.",
      },
      {
        question: 'What exactly do you build?',
        answer:
          'We build LMS and e-learning platforms, student information systems, assessment and analytics tools, virtual classrooms, courseware, and workforce training systems. Engagements can cover a complete platform or specific components of an existing education technology stack.',
      },
      {
        question: 'What can you integrate with?',
        answer:
          'We integrate SIS and LMS platforms, HR systems, content and video tools, and the standards commonly used across education technology: LTI, SSO/SAML, SCORM, xAPI, and OneRoster. For Houston schools, reliable SIS integration often supports adoption and daily administration. For energy, industrial, and healthcare teams, HR-system integration helps keep rosters, safety training records, and completion data synchronized.',
      },
      {
        question: 'Is the software accessible?',
        answer:
          'We design and test against WCAG guidelines and Section 508 requirements from the first sprint rather than treating accessibility as a retrofit. Formal conformance depends on an evaluation of the finished product, so accessibility is handled as an engineering requirement rather than a marketing claim.',
      },
      {
        question: 'Can you modernize a legacy LMS or SIS?',
        answer:
          'Yes. We migrate or rebuild legacy systems while preserving courses, records, and integrations through the transition. The migration approach and validation requirements are defined during discovery.',
      },
      {
        question: 'How do you handle learner data privacy and Texas reporting requirements?',
        answer:
          "We use encryption, role-based access, and data-handling practices designed around FERPA and COPPA obligations. For Texas districts, we also incorporate applicable state student data requirements and TEA reporting needs, including PEIMS and TSDS, into project scoping. Compliance depends on the complete implementation and the institution's policies, so these requirements are treated as design constraints rather than certifications.",
      },
      {
        question: 'How do we start?',
        answer:
          `Start with a free scoping consultation. We map your teaching or training model, users, integrations, accessibility requirements, certification needs, reporting requirements, and privacy considerations, translate them into education software requirements, and provide an estimate. ${commonCityFaqIntro('Houston')}`,
      },
    ],
    'new-york': [
      commonFirst,
      {
        question: 'When does custom education software make sense?',
        answer:
          "It makes sense when the platform is shaping the program rather than supporting it. Typical triggers include a teaching model the LMS cannot represent, integrations that fail repeatedly, declining adoption, or a program scaling beyond the platform's capabilities. When a standard LMS still fits the requirements, it may remain the appropriate option.",
      },
      {
        question: 'What exactly do you build?',
        answer:
          'We build LMS and e-learning platforms, student information systems, assessment and analytics tools, virtual classrooms, and courseware. Engagements can cover a complete platform or specific components of an existing education technology stack.',
      },
      {
        question: 'What can you integrate with?',
        answer:
          'We integrate SIS and LMS platforms, along with the standards commonly used across education technology: LTI, SSO/SAML, SCORM, xAPI, and OneRoster. For New York schools and universities, reliable SIS integration often plays an important role in platform adoption and daily administration.',
      },
      {
        question: 'Is the software accessible?',
        answer:
          'We design and test against WCAG guidelines and Section 508 requirements from the first sprint rather than treating accessibility as a retrofit. Formal conformance depends on evaluation of the finished product, so accessibility is handled as an engineering requirement rather than a marketing claim.',
      },
      {
        question: 'Can you modernize a legacy LMS or SIS?',
        answer:
          'Yes. We migrate or rebuild legacy systems while preserving courses, records, and integrations through the transition. The migration approach and validation requirements are defined during discovery.',
      },
      {
        question: 'How do you handle student-data privacy?',
        answer:
          "We use encryption, role-based access, and data-handling practices designed around FERPA and COPPA obligations. For New York districts, we also incorporate applicable NY Education Law 2-d requirements into project scoping. Compliance depends on the complete implementation and the institution's policies, so these requirements are treated as design constraints rather than certifications.",
      },
      {
        question: 'How do we start?',
        answer:
          `Start with a free scoping consultation. We map your pedagogy, users, integrations, accessibility requirements, and privacy considerations, translate them into education software requirements, and provide an estimate. ${commonCityFaqIntro('New York')}`,
      },
    ],
  }

  return cityFaqMap[cityName.toLowerCase().replace(/\s+/g, '-')]
}

const cityContent = {
  chicago: {
    description:
      'For Chicago schools, universities, edtech companies, and workforce-training teams, off-the-shelf LMS platforms can become restrictive as programs grow. Syntecho provides education software development in Chicago, building custom LMS, SIS, e-learning, assessment, and courseware systems around how organizations teach, train, certify, and manage learners. Each platform is designed for accessibility, integration, engagement, and scale.',
    bullets: [
      'Custom LMS, e-learning, and student information systems',
      'Integrated with your SIS, HR systems, and learning tools through LTI, SSO, and APIs',
      'Accessible under WCAG guidelines and built for engagement',
    ],
    painDescription:
      'Standard LMS products may cover basic requirements, but real programs can outgrow their workflows, integrations, and user experience. That applies in classrooms, across campuses, and on plant floors, where workarounds can reduce learner engagement and consume instructor or administrator time.',
    painItems: [
      { title: 'The platform does not fit your program.', description: 'Your pedagogy, certification tracks, cohort model, or training workflows may not align with how the LMS is structured, forcing teams to work around the tool.' },
      { title: 'Weak engagement.', description: 'A cumbersome user experience can lead students to disengage and frontline trainees to avoid the platform, while instructors return to email and spreadsheets.' },
      { title: 'Disconnected systems.', description: 'SIS, LMS, HR, content, and video systems may not exchange data reliably, leading to manual roster entry and inconsistent completion records.' },
      { title: 'Accessibility and privacy gaps.', description: 'The platform may not support required WCAG and Section 508 practices or the FERPA, COPPA, and applicable SOPPA obligations relevant to the program.' },
    ],
    painFooter:
      'Custom education software addresses these gaps with a system built around your model, connected to your existing tools, designed for accessibility, and structured to support learner, educator, and workforce adoption.',
    differentiators: [
      { title: 'Edtech Engineers', description: 'Engineers who understand learning workflows, education and training systems, and the technical standards behind them.' },
      { title: 'Engaging User Experience', description: 'Tools designed for students, educators, instructors, and frontline trainees to use consistently, with adoption considered throughout the product experience.' },
      { title: 'Integrated by Default', description: 'Connections to SIS, LMS, HR, content, and identity systems through LTI, SSO, and APIs are included in the implementation scope.' },
      { title: 'Accessibility & Privacy', description: 'WCAG-aware interfaces and learner-data handling designed with FERPA, COPPA, and applicable SOPPA obligations in mind from the start.' },
    ],
    process: [
      { number: '01', title: 'Discovery & Learning Scope', description: 'We map your pedagogy or training model, users, workflows, accessibility requirements, certification needs, and integration points. Deliverable: a scope document with education software requirements.' },
      { number: '02', title: 'UX & Architecture', description: 'We design the learner and instructor experience and define an accessible technical architecture. Deliverable: product designs and technical architecture.' },
      { number: '03', title: 'Build in Sprints', description: 'We build features in short review cycles with educators, administrators, or training stakeholders involved throughout development. Deliverable: working modules at the end of each sprint.' },
      { number: '04', title: 'Integrate & Test', description: 'SIS, LMS, HR, LTI, and SSO integrations are implemented alongside accessibility and functional testing. Deliverable: a connected, tested system.' },
      { number: '05', title: 'Launch & Support', description: 'QA, launch, and ongoing support. Deliverable: a live platform with monitoring and an agreed SLA.' },
    ],
    finalTitle: 'Build Education Software That Fits How You Teach and Train in Chicago.',
    finalDescription:
      "Tell us where off-the-shelf software falls short. We'll scope your teaching or training model, users, integrations, accessibility requirements, certification needs, and privacy considerations, then build a platform designed for engagement, integration, and long-term ownership.",
  },
  cleveland: {
    description:
      'For Cleveland schools, colleges, edtech companies, health systems, and workforce training teams, off-the-shelf LMS platforms can become costly when they force programs into rigid workflows. Syntecho provides education software development in Cleveland, building custom LMS, SIS, e-learning, assessment, and courseware systems around the way organizations teach, train, certify, and manage learners. Each platform is designed for accessibility, integration, adoption, and long-term value.',
    bullets: [
      'Custom LMS, e-learning, and student information systems',
      'Integrated with your SIS, HR systems, and learning tools through LTI, SSO, and APIs',
      'Accessible under WCAG guidelines and designed for engagement',
    ],
    painDescription:
      'Standard LMS products may cover the basics, but real programs often outgrow their workflows, integrations, and user experience. Whether the setting is a classroom, campus, hospital, or shop floor, every workaround has a cost in learner engagement, staff time, recurring fees, or administrative overhead.',
    painItems: [
      { title: 'The platform does not fit your program.', description: 'Your teaching model, clinical training workflows, certification tracks, or cohort structure may not align with the way the LMS is built, forcing instructors and administrators to work around the system.' },
      { title: 'Adoption is too low.', description: 'A cumbersome experience can cause students to disengage and frontline trainees to avoid the platform, while instructors return to email, spreadsheets, and manual follow-up.' },
      { title: 'Systems remain disconnected.', description: 'SIS, LMS, HR, content, and video systems may not exchange data reliably, leading to duplicate roster entry, inconsistent records, and time-consuming reconciliation.' },
      { title: 'Accessibility and privacy gaps remain.', description: 'The platform may not support the WCAG and Section 508 requirements the program must address or the data-handling controls needed for FERPA, COPPA, and applicable state requirements.' },
    ],
    painFooter:
      'Custom education software addresses these gaps with a system built around your program, connected to your existing tools, designed for accessibility, and structured to deliver enough operational value to justify the investment.',
    differentiators: [
      { title: 'Edtech Engineers', description: 'Engineers who understand learning workflows, education systems, workforce training, and the technical standards behind them.' },
      { title: 'Engaging User Experience', description: 'Tools designed for students, educators, clinicians, and frontline trainees to use consistently, with adoption considered throughout the product experience.' },
      { title: 'Integrated by Default', description: 'Connections to SIS, LMS, HR, content, and identity systems through LTI, SSO, and APIs are included in the implementation scope.' },
      { title: 'Accessibility & Privacy', description: 'WCAG-aware interfaces and learner data handling designed with FERPA, COPPA, and applicable state requirements in mind from the start.' },
    ],
    process: [
      { number: '01', title: 'Discovery & Learning Scope', description: 'We map your teaching or training model, users, workflows, accessibility requirements, reporting needs, and integration points. Deliverable: a scope document with education software requirements.' },
      { number: '02', title: 'UX & Architecture', description: 'We design the learner and instructor experience and define an accessible technical architecture. Deliverable: product designs and technical architecture.' },
      { number: '03', title: 'Build in Sprints', description: 'We build features in short review cycles with educators, administrators, clinical stakeholders, or training teams involved throughout development. Deliverable: working modules at the end of each sprint.' },
      { number: '04', title: 'Integrate & Test', description: 'SIS, LMS, HR, LTI, and SSO integrations are implemented alongside accessibility and functional testing. Deliverable: a connected, tested system.' },
      { number: '05', title: 'Launch & Support', description: 'QA, launch, and ongoing support. Deliverable: a live platform with monitoring and an agreed SLA.' },
    ],
    finalTitle: 'Build Education Software That Fits How You Teach and Train in Cleveland.',
    finalDescription:
      "Tell us where off-the-shelf software falls short. We'll scope your teaching or training model, users, integrations, accessibility requirements, reporting needs, and privacy considerations, then build a platform designed for engagement, integration, operational value, and long-term ownership.",
  },
  dallas: {
    description:
      'For Dallas school districts, colleges, edtech companies, and corporate learning teams, off-the-shelf LMS platforms can become restrictive as enrollment grows, programs expand across campuses, and integrations multiply. Syntecho provides education software development in Dallas, building custom LMS, SIS, e-learning, assessment, and courseware systems around the way organizations teach, train, enroll, and support learners. Each platform is designed to support accessibility, integration, adoption, and long-term growth.',
    bullets: [
      'Custom LMS, e-learning, and student information systems',
      'Integrated with your SIS, HR systems, and learning tools through LTI, SSO, and APIs',
      'Accessible under WCAG guidelines and designed for engagement',
    ],
    painDescription:
      'Standard LMS products may cover the basics, but fast-growing programs can outgrow their workflows, integrations, and capacity. Whether the challenge is a semester-start traffic spike, a multi-campus rollout, or a larger learner population, every workaround adds administrative effort and puts engagement at risk.',
    painItems: [
      { title: 'The platform does not fit your program.', description: 'Your teaching model, program structure, or rollout plan may not align with the way the LMS is built, forcing educators and administrators to work around the system.' },
      { title: 'Adoption is too low.', description: 'A cumbersome experience can cause learners to disengage just as enrollment increases, while instructors return to email, spreadsheets, and manual follow-up.' },
      { title: 'Systems remain disconnected.', description: 'SIS, LMS, HR, content, and video systems may not exchange data reliably, leading to duplicate roster entry, inconsistent records, and repeated work across campuses.' },
      { title: 'Growth exposes new gaps.', description: 'The platform may struggle with larger enrollments, semester-start demand, accessibility requirements, or the FERPA, COPPA, and applicable Texas data requirements the program must address.' },
    ],
    painFooter:
      'Custom education software addresses these gaps with a system built around your program, connected to your existing tools, designed for accessibility, and structured to support growth without forcing another round of workarounds.',
    differentiators: [
      { title: 'Edtech Engineers', description: 'Engineers who understand learning workflows, education systems, district operations, and the technical standards behind them.' },
      { title: 'Engaging User Experience', description: 'Tools designed for students, educators, administrators, and corporate learners to use consistently, with adoption considered throughout the product experience.' },
      { title: 'Integrated by Default', description: 'Connections to SIS, LMS, HR, content, and identity systems through LTI, SSO, and APIs are included in the implementation scope.' },
      { title: 'Accessibility & Privacy', description: 'WCAG-aware interfaces and learner data handling designed with FERPA, COPPA, and applicable Texas requirements in mind from the start.' },
    ],
    process: [
      { number: '01', title: 'Discovery & Learning Scope', description: 'We map your teaching or training model, users, enrollment patterns, workflows, accessibility requirements, reporting needs, and integration points. Deliverable: a scope document with education software requirements.' },
      { number: '02', title: 'UX & Architecture', description: 'We design the learner and instructor experience and define an accessible technical architecture. Deliverable: product designs and technical architecture.' },
      { number: '03', title: 'Build in Sprints', description: 'We build features in short review cycles with educators, administrators, or training teams involved throughout development. Deliverable: working modules at the end of each sprint.' },
      { number: '04', title: 'Integrate & Test', description: 'SIS, LMS, HR, LTI, and SSO integrations are implemented alongside accessibility, functional, and load testing. Deliverable: a connected, tested system.' },
      { number: '05', title: 'Launch & Support', description: 'QA, launch, and ongoing support. Deliverable: a live platform with monitoring and an agreed SLA.' },
    ],
    finalTitle: 'Build Education Software That Fits How You Teach, Train, and Scale in Dallas.',
    finalDescription:
      "Tell us where off-the-shelf software falls short. We'll scope your teaching or training model, users, enrollment patterns, integrations, accessibility requirements, reporting needs, and privacy considerations, then build a platform designed for engagement, integration, growth, and long-term ownership.",
  },
  houston: {
    description:
      'For Houston schools, universities, edtech companies, and workforce training teams in energy, industrial, and healthcare organizations, off-the-shelf LMS platforms can become restrictive as programs grow. Syntecho provides education software development in Houston, building custom LMS, SIS, e-learning, assessment, and courseware systems around how organizations teach, train, certify, and manage learners. Each platform is designed for accessibility, integration, engagement, and scale.',
    bullets: [
      'Custom LMS, e-learning, and student information systems',
      'Integrated with your SIS, HR systems, and learning tools through LTI, SSO, and APIs',
      'Accessible under WCAG guidelines and built for engagement',
    ],
    painDescription:
      'Standard LMS products may cover basic requirements, but real programs can outgrow their workflows, integrations, and user experience. That applies in classrooms, across campuses, in clinics, and on job sites, where workarounds can reduce learner engagement and consume instructor or administrator time.',
    painItems: [
      { title: 'The platform does not fit your program.', description: 'Your pedagogy, safety certification tracks, clinical training workflows, or cohort model may not align with how the LMS is structured, forcing teams to work around the tool.' },
      { title: 'Weak engagement.', description: 'A cumbersome user experience can lead students to disengage and field crews to avoid the platform, while instructors return to email and spreadsheets.' },
      { title: 'Disconnected systems.', description: 'SIS, LMS, HR, content, and video systems may not exchange data reliably, leading to manual roster entry and inconsistent completion or compliance records.' },
      { title: 'Accessibility and privacy gaps.', description: 'The platform may not support required WCAG and Section 508 practices or the FERPA, COPPA, and applicable Texas student data requirements relevant to the program.' },
    ],
    painFooter:
      'Custom education software addresses these gaps with a system built around your model, connected to your existing tools, designed for accessibility, and structured to support adoption among learners, educators, clinicians, and workforce trainees.',
    differentiators: [
      { title: 'Edtech Engineers', description: 'Engineers who understand learning workflows, education and workforce training systems, and the technical standards behind them.' },
      { title: 'Engaging User Experience', description: 'Tools designed for students, educators, instructors, clinicians, and field crews to use consistently, with adoption considered throughout the product experience.' },
      { title: 'Integrated by Default', description: 'Connections to SIS, LMS, HR, content, and identity systems through LTI, SSO, and APIs are included in the implementation scope.' },
      { title: 'Accessibility & Privacy', description: 'WCAG-aware interfaces and learner data handling designed with FERPA, COPPA, and applicable Texas requirements in mind from the start.' },
    ],
    process: [
      { number: '01', title: 'Discovery & Learning Scope', description: 'We map your pedagogy or training model, users, workflows, accessibility requirements, certification and reporting needs, and integration points. Deliverable: a scope document with education software requirements.' },
      { number: '02', title: 'UX & Architecture', description: 'We design the learner and instructor experience and define an accessible technical architecture. Deliverable: product designs and technical architecture.' },
      { number: '03', title: 'Build in Sprints', description: 'We build features in short review cycles with educators, administrators, clinical training stakeholders, or training teams involved throughout development. Deliverable: working modules at the end of each sprint.' },
      { number: '04', title: 'Integrate & Test', description: 'SIS, LMS, HR, LTI, and SSO integrations are implemented alongside accessibility and functional testing. Deliverable: a connected, tested system.' },
      { number: '05', title: 'Launch & Support', description: 'QA, launch, and ongoing support. Deliverable: a live platform with monitoring and an agreed SLA.' },
    ],
    finalTitle: 'Build Education Software That Fits How You Teach and Train in Houston.',
    finalDescription:
      "Tell us where off-the-shelf software falls short. We'll scope your teaching or training model, users, integrations, accessibility requirements, certification and reporting needs, and privacy considerations, then build a platform designed for engagement, integration, and long-term ownership.",
  },
  'new-york': {
    description:
      'For New York schools, universities, edtech teams, and corporate learning organizations, off-the-shelf LMS platforms can become restrictive as programs grow. Syntecho provides education software development in New York, building custom LMS, SIS, e-learning, assessment, and courseware systems around how organizations teach, train, and manage learners. Each platform is designed for accessibility, integration, engagement, and scale.',
    bullets: [
      'Custom LMS, e-learning, and student information systems',
      'Integrated with your SIS and tools through LTI, SSO, and APIs',
      'Accessible under WCAG guidelines and built for engagement',
    ],
    painDescription:
      'Standard LMS products may cover basic requirements, but real programs can outgrow their workflows, integrations, and user experience. The resulting workarounds can reduce learner engagement and consume educator time.',
    painItems: [
      { title: 'The platform does not fit your program.', description: 'Your pedagogy, cohort model, or operational workflows may not align with how the LMS is structured, forcing educators to work around the tool.' },
      { title: 'Weak engagement.', description: 'A cumbersome user experience can lead learners to disengage and educators to return to email and spreadsheets.' },
      { title: 'Disconnected systems.', description: 'SIS, LMS, content, and video tools may not exchange data reliably, leading to manual roster entry and inconsistent grade records.' },
      { title: 'Accessibility and privacy gaps.', description: 'The platform may not support required WCAG and Section 508 practices or the FERPA and COPPA obligations relevant to the program.' },
    ],
    painFooter:
      'Custom education software addresses these gaps with a system built around your model, connected to your existing tools, designed for accessibility, and structured to support learner and educator adoption.',
    differentiators: [
      { title: 'Edtech Engineers', description: 'Engineers who understand learning workflows, education systems, and the technical standards behind them.' },
      { title: 'Engaging User Experience', description: 'Tools designed for learners and educators to use consistently, with adoption considered throughout the product experience.' },
      { title: 'Integrated by Default', description: 'Connections to SIS, LMS, content, and identity systems through LTI, SSO, and APIs are included in the implementation scope.' },
      { title: 'Accessibility & Privacy', description: 'WCAG-aware interfaces and student-data handling designed with FERPA and COPPA obligations in mind from the start.' },
    ],
    process: [
      { number: '01', title: 'Discovery & Learning Scope', description: 'We map your pedagogy, users, workflows, accessibility requirements, and integration points. Deliverable: a scope document with education software requirements.' },
      { number: '02', title: 'UX & Architecture', description: 'We design the learner and educator experience and define an accessible technical architecture. Deliverable: product designs and technical architecture.' },
      { number: '03', title: 'Build in Sprints', description: 'We build features in short review cycles with stakeholders involved throughout development. Deliverable: working modules at the end of each sprint.' },
      { number: '04', title: 'Integrate & Test', description: 'SIS, LMS, LTI, and SSO integrations are implemented alongside accessibility and functional testing. Deliverable: a connected, tested system.' },
      { number: '05', title: 'Launch & Support', description: 'QA, launch, and ongoing support. Deliverable: a live platform with monitoring and an agreed SLA.' },
    ],
    finalTitle: 'Build Education Software That Fits How You Teach in New York.',
    finalDescription:
      "Tell us where off-the-shelf software falls short. We'll scope your pedagogy, users, integrations, accessibility requirements, and privacy considerations, then build a platform designed for engagement, integration, and long-term ownership.",
  },
}

function buildCityPage(config: {
  citySlug: string
  cityName: string
  description: string
  bullets: string[]
  painDescription: string
  painItems: EducationSoftwareDevelopmentPageConfig['painPoints']['items']
  painFooter: string
  differentiators: EducationSoftwareDevelopmentPageConfig['differentiators']['items']
  process: EducationSoftwareDevelopmentPageConfig['process']['steps']
  techStack: EducationSoftwareDevelopmentPageConfig['techStack']
  finalTitle: string
  finalDescription: string
}) {
  return {
    hero: {
      breadcrumbLabel: `Education Software Development · ${config.cityName}`,
      badge: `Education Software Development · ${config.cityName}`,
      heading: `Education Software Development Company in ${config.cityName}`,
      description: config.description,
      bullets: config.bullets,
      ctaLabel: 'Talk to Us About Your Build',
      ctaMicrocopy: 'Edtech engineers · Accessibility-aware · Free scoping consultation',
      trustStats: cityTrustStats,
    },
    trustLine:
      'Education software only works if learners and educators actually use it. So we build for engagement and accessibility first.',
    painPoints: {
      title: "When an Off-the-Shelf LMS Isn't Enough",
      description: config.painDescription,
      items: config.painItems,
      footer: config.painFooter,
    },
    services: {
      title: `Our Education Technology Services in ${config.cityName}`,
      description: `Beyond education software — the mobile, web, data, AI, and product services that help ${config.cityName} learning organizations build better digital experiences.`,
      items: cityServices(config.citySlug),
    },
    differentiators: {
      title: 'Why Institutions Choose Our Education Software',
      items: config.differentiators,
    },
    process: {
      title: 'How We Work',
      steps: config.process,
    },
    techStack: config.techStack,
    caseStudy: {
      title: `Review Education Platform and Learning Delivery Work for ${config.cityName}`,
      description:
        'See how Syntecho supports learning organizations with custom LMS, SIS, integrations, and learner-first product delivery.',
      href: '/work',
      ctaLabel: 'View Case Studies',
    },
    faq: {
      title: `Questions About Education Software Development in ${config.cityName}`,
      items: cityFaqs(config.cityName),
    },
    finalCta: {
      title: config.finalTitle,
      description: config.finalDescription,
      ctaLabel: 'Talk to Us About Your Build',
    },
  } satisfies EducationSoftwareDevelopmentPageConfig
}

function buildNextEdtechPage(config: {
  citySlug: string
  cityName: string
  heroDescription: string
  trustSummary: string
  trustLine: string
  finalTitle: string
  workWithAnswer: string
}) {
  return {
    hero: {
      breadcrumbLabel: `EdTech Software Development · ${config.cityName}`,
      badge: `EdTech Software · ${config.cityName}`,
      heading: `Education Software Development in ${config.cityName}`,
      description: config.heroDescription,
      bullets: [
        'Custom LMS and learning platforms built around your program',
        'SIS, LTI/SCORM, and payment integrations that fit your flow',
        'From build to launch and support',
      ],
      ctaLabel: 'Talk to Us About Your EdTech Project',
      ctaMicrocopy: 'EdTech engineers',
      trustStats: [
        { value: '50+ EdTech Builds Delivered', valueClassName: 'text-xl md:text-2xl' },
        { value: 'Program-First · Platform Shaped Around How You Teach', valueClassName: 'text-base md:text-lg' },
        { value: 'Full-Stack · LMS · Courses · SIS · Integrations', valueClassName: 'text-base md:text-lg' },
        { value: 'Standards-Aware · LTI · SCORM · xAPI · FERPA-Aware', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary: config.trustSummary,
    },
    trustLine: config.trustLine,
    painPoints: {
      title: 'Where Generic LMS Platforms Fall Short',
      description:
        'A generic LMS is fast to start and hard to grow. It breaks when your program does not fit the tool, the SIS will not connect, and the one change you need is not possible. Here is where generic platforms fall short.',
      items: [
        { title: 'The LMS is the ceiling:', description: 'Your program does not fit the template, so staff work around the tool instead of in it.' },
        { title: 'No SIS/LTI integration:', description: 'The student system and content tools are not connected, so data is re-keyed by hand.' },
        { title: "Can't customize:", description: 'The workflow or assessment you need is not supported, so you bend the program to the tool.' },
        { title: 'Student data at risk:', description: 'FERPA and privacy are not handled properly, and no one owns fixing it safely.' },
      ],
      footer:
        'Custom education software development closes the gap: a platform built around your program, integrated with your SIS and content.',
    },
    services: {
      title: `Education Technology Services in ${config.cityName}`,
      description:
        'Beyond EdTech software development — the web, mobile, AI, data, enterprise, and cloud services that support connected learning experiences and education operations.',
      items: [
        { title: 'Web Development', description: 'Build learning platforms, student portals, course-management systems, and accessible educational web applications.', href: `/web-development/${config.citySlug}`, icon: Globe },
        { title: 'Mobile App Development', description: 'Create mobile learning applications for students, teachers, administrators, and education providers.', href: `/mobile-app-development/${config.citySlug}`, icon: Smartphone },
        { title: 'AI Software Development', description: 'Add personalized learning, intelligent assistance, content recommendations, and workflow automation to education platforms.', href: `/ai-software-development/${config.citySlug}`, icon: Bot },
        { title: 'Data Analytics', description: 'Analyze learner progress, engagement, outcomes, and operational performance across education systems.', href: `/data-analytics/${config.citySlug}`, icon: Database },
        { title: 'Enterprise Software Development', description: 'Connect learning platforms with administration, enrollment, finance, and organization-wide education workflows.', href: `/enterprise-software-development/${config.citySlug}`, icon: Layers3 },
        { title: 'Cloud Migration', description: 'Move education platforms, applications, and data to secure, scalable cloud infrastructure.', href: `/cloud-migration/${config.citySlug}`, icon: Users },
      ],
    },
    differentiators: {
      title: 'Why Teams Build Their Platform With Syntecho',
      items: [
        { title: `Among Education Software Development Companies in ${config.cityName}:`, description: 'LMS, courses, SIS, and integrations under one team, so work starts from context, not zero.' },
        { title: 'Program-First:', description: 'We build around your curriculum, roles, and assessment, not a fixed template.' },
        { title: 'Standards & Privacy:', description: 'LTI, SCORM, and xAPI support and FERPA-aware handling of student data, built in.' },
        { title: 'Ownership Terms:', description: 'Ownership of the platform and code we build is defined in your contract.' },
      ],
    },
    process: {
      title: 'How We Work',
      steps: [
        { number: '01', title: 'Discovery', description: 'Your program, roles, systems (SIS/LMS), and goals. Deliverable: scope and requirements.' },
        { number: '02', title: 'Design & Architecture', description: 'Learner and instructor UX, platform architecture, and standards (LTI/SCORM). Deliverable: designs and architecture.' },
        { number: '03', title: 'Build in Sprints', description: 'The software built in sprints with regular demos. Deliverable: working increments each sprint.' },
        { number: '04', title: 'Integrate', description: 'Connect SIS, LTI/SCORM, and payments, then migrate courses and records. Deliverable: integrated platform and data.' },
        { number: '05', title: 'Launch & Support', description: 'Deploy, monitor, and iterate. Deliverable: live platform, support, and roadmap.' },
      ],
    },
    techStack: {
      title: 'Technologies and Platforms We Use',
      tabs: [
        { label: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'accessible UI (WCAG)'] },
        { label: 'Backend', items: ['Node.js', 'Python', '.NET', 'REST/GraphQL', 'PostgreSQL'] },
        { label: 'Mobile / Learning', items: ['React Native', 'Flutter', 'offline learning', 'video'] },
        { label: 'EdTech Standards', items: ['LTI', 'SCORM', 'xAPI/Tin Can', 'QTI', 'SIS APIs'] },
        { label: 'Integrations', items: ['SIS', 'LMS', 'payment', 'video', 'SSO (SAML/OAuth)', 'webhooks'] },
        { label: 'Cloud / Security', items: ['AWS/Azure/GCP', 'FERPA-aware', 'student-data privacy', 'access controls', 'audit logging'] },
      ],
    },
    caseStudy: {
      title: `Review Education Platform and Learning Delivery Work for ${config.cityName}`,
      description:
        'See how Syntecho supports schools, universities, and edtech teams with custom learning platforms, integrations, and student-centered product delivery.',
      href: '/work',
      ctaLabel: 'View Case Studies',
    },
    faq: {
      title: `Questions About Education Software Development in ${config.cityName}`,
      items: [
        {
          question: 'What is education software development, and how is it different from a generic LMS?',
          answer:
            'We build custom education software around your program: LMS and courses, student systems, assessment, and LTI/SCORM integrations. A generic LMS is a ready-made product with limits. Custom is worth it when the ready-made option does not fit your program, SIS, or assessment. EdTech is our vertical under general software development, which has its own page you can link up to.',
        },
        {
          question: 'What can you build for an education or EdTech business?',
          answer:
            'Custom LMS and learning platforms, e-learning and course software with authoring, student information systems and enrollment, assessment and virtual classroom, LTI, SCORM, xAPI, and SIS integrations, and mobile learning.',
        },
        {
          question: 'Do you support LTI/SCORM and integrate with our SIS?',
          answer:
            'Yes. We are standards-aware (LTI, SCORM, xAPI, QTI) and integrate with SIS, LMS, and SSO. The specific integrations depend on your systems. Named platforms like Moodle or Canvas are targets.',
        },
        {
          question: 'Do you guarantee better learning outcomes or completion?',
          answer:
            'No. Outcomes depend on your program, teaching, and audience. We build a fast, flexible, integrated platform without “every student passes” claims.',
        },
        {
          question: 'Do we own the platform, the code, and the student data?',
          answer:
            'Ownership of the platform and code we build, and the terms governing student data, are defined in the contract, subject to third-party service licenses. FERPA and privacy requirements are also set in the contract.',
        },
        {
          question: `Do you work with ${config.cityName} education and EdTech organizations?`,
          answer: config.workWithAnswer,
        },
        {
          question: 'Can you start with an MVP or take over an existing platform?',
          answer:
            'Yes. We often start with an MVP or discovery, then move into sprints toward release. We can also migrate or take over an existing LMS or platform, audit it, and take it forward.',
        },
        {
          question: 'How do we start?',
          answer:
            'We start with discovery on your program and systems, then move into design and sprint-based build with demos.',
        },
      ],
    },
    finalCta: {
      title: config.finalTitle,
      description:
        'Tell us where you are: outgrowing a generic LMS, missing SIS/LTI integrations, or planning a custom platform. We will scope it around your program.',
      ctaLabel: 'Talk to Us About Your EdTech Project',
    },
  } satisfies EducationSoftwareDevelopmentPageConfig
}

export const educationCityPages: Record<string, EducationSoftwareDevelopmentPageConfig> = {
  chicago: buildCityPage({
    citySlug: 'chicago',
    cityName: 'Chicago',
    techStack: chicagoTechStack,
    ...cityContent.chicago,
  }),
  cleveland: buildCityPage({
    citySlug: 'cleveland',
    cityName: 'Cleveland',
    techStack: clevelandTechStack,
    ...cityContent.cleveland,
  }),
  dallas: buildCityPage({
    citySlug: 'dallas',
    cityName: 'Dallas',
    techStack: dallasTechStack,
    ...cityContent.dallas,
  }),
  houston: buildCityPage({
    citySlug: 'houston',
    cityName: 'Houston',
    techStack: houstonTechStack,
    ...cityContent.houston,
  }),
  'new-york': buildCityPage({
    citySlug: 'new-york',
    cityName: 'New York',
    techStack: newYorkTechStack,
    ...cityContent['new-york'],
  }),
  orlando: buildNextEdtechPage({
    citySlug: 'orlando',
    cityName: 'Orlando',
    heroDescription:
      'A generic LMS takes you only so far before it fights your program. Syntecho is an Orlando education software development company that builds custom learning platforms: LMS, courses, student systems, and the integrations behind them, scoped around how you teach.',
    trustSummary:
      'Education software development services in Orlando: custom LMS, course and e-learning software, student systems, and LTI, SCORM, and SIS integrations. An Orlando education software development company that builds around your program and the systems you run on.',
    trustLine:
      'A generic LMS becomes the ceiling. As an Orlando education software development company, we build custom so the platform fits your program, not the reverse.',
    finalTitle: 'Build Education Software That Fits, in Orlando',
    workWithAnswer:
      'Yes. As one of the educational software development services in Orlando, we work with edtech startups, universities and colleges, training providers, and corporate L&D, with onsite time by arrangement.',
  }),
  tampa: buildNextEdtechPage({
    citySlug: 'tampa',
    cityName: 'Tampa',
    heroDescription:
      'A generic LMS takes you only so far before it fights your program. Syntecho is a Tampa education software development company that builds custom learning platforms: LMS, courses, student systems, and the integrations behind them, scoped around how you teach.',
    trustSummary:
      'Education software development services in Tampa: custom LMS, course and e-learning software, student systems, and LTI, SCORM, and SIS integrations. A Tampa education software development company that builds around your program and the systems you run on.',
    trustLine:
      'A generic LMS becomes the ceiling. As a Tampa education software development company, we build custom so the platform fits your program, not the reverse.',
    finalTitle: 'Build Education Software That Fits, in Tampa',
    workWithAnswer:
      'Yes. As one of the educational software development services in Tampa, we work with edtech startups, universities and colleges, training providers, and corporate L&D, with onsite time by arrangement.',
  }),
  raleigh: buildNextEdtechPage({
    citySlug: 'raleigh',
    cityName: 'Raleigh',
    heroDescription:
      'A generic LMS takes you only so far before it fights your program. Syntecho is a Raleigh education software development company that builds custom learning platforms: LMS, courses, student systems, and the integrations behind them, scoped around how you teach.',
    trustSummary:
      'Education software development services in Raleigh: custom LMS, course and e-learning software, student systems, and LTI, SCORM, and SIS integrations. A Raleigh education software development company that builds around your program and the systems you run on.',
    trustLine:
      'A generic LMS becomes the ceiling. As a Raleigh education software development company, we build custom so the platform fits your program, not the reverse.',
    finalTitle: 'Build Education Software That Fits, in Raleigh',
    workWithAnswer:
      'Yes. As one of the educational software development services in Raleigh, we work with edtech startups, universities and colleges, training providers, and corporate L&D, with onsite time by arrangement.',
  }),
  nashville: buildNextEdtechPage({
    citySlug: 'nashville',
    cityName: 'Nashville',
    heroDescription:
      'A generic LMS takes you only so far before it fights your program. Syntecho is a Nashville education software development company that builds custom learning platforms: LMS, courses, student systems, and the integrations behind them, scoped around how you teach.',
    trustSummary:
      'Education software development services in Nashville: custom LMS, course and e-learning software, student systems, and LTI, SCORM, and SIS integrations. A Nashville education software development company that builds around your program and the systems you run on.',
    trustLine:
      'A generic LMS becomes the ceiling. As a Nashville education software development company, we build custom so the platform fits your program, not the reverse.',
    finalTitle: 'Build Education Software That Fits, in Nashville',
    workWithAnswer:
      'Yes. As one of the educational software development services in Nashville, we work with edtech startups, universities and colleges, training providers, and corporate L&D, with onsite time by arrangement.',
  }),
  'west-palm-beach': buildNextEdtechPage({
    citySlug: 'west-palm-beach',
    cityName: 'West Palm Beach',
    heroDescription:
      'A generic LMS takes you only so far before it fights your program. Syntecho is a West Palm Beach education software development company that builds custom learning platforms: LMS, courses, student systems, and the integrations behind them, scoped around how you teach.',
    trustSummary:
      'Education software development services in West Palm Beach: custom LMS, course and e-learning software, student systems, and LTI, SCORM, and SIS integrations. A West Palm Beach education software development company that builds around your program and the systems you run on.',
    trustLine:
      'A generic LMS becomes the ceiling. As a West Palm Beach education software development company, we build custom so the platform fits your program, not the reverse.',
    finalTitle: 'Build Education Software That Fits, in West Palm Beach',
    workWithAnswer:
      'Yes. As one of the educational software development services in West Palm Beach, we work with edtech startups, universities and colleges, training providers, and corporate L&D, with onsite time by arrangement.',
  }),
}
