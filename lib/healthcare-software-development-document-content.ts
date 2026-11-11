import type {
  HealthcareServiceIconKey,
  HealthcareSoftwareDevelopmentPageConfig,
} from '@/components/healthcare-software-development/healthcare-software-development-page'

function serviceIcon(icon: HealthcareServiceIconKey) {
  return icon
}

const commonTrustStats = [
  { value: '50+ Projects Delivered', valueClassName: 'text-lg md:text-xl' },
  {
    value: 'HIPAA-Aware  Security & Privacy Requirements',
    valueClassName: 'text-base md:text-lg',
  },
  {
    value: 'Full-Stack  EHR · Telemedicine · Portals · HL7/FHIR',
    valueClassName: 'text-base md:text-lg',
  },
]

const commonTechStack = {
  title: 'Technology and Standards',
  tabs: [
    { label: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'accessible UI'] },
    { label: 'Backend', items: ['Node.js', 'Python', 'Java', '.NET', 'REST/GraphQL'] },
    { label: 'Health Standards', items: ['HL7 v2', 'FHIR', 'DICOM', 'CCD/CDA', 'X12'] },
    {
      label: 'EHR / Interop',
      items: ['Epic', 'Cerner (Oracle Health)', 'athenahealth via available APIs'],
    },
    {
      label: 'Data / Databases',
      items: ['PostgreSQL', 'SQL Server', 'data stores designed around HIPAA requirements'],
    },
    {
      label: 'Compliance / Security',
      items: ['PHI handling', 'encryption', 'access controls', 'audit logging'],
    },
  ],
}

function cityServices(citySlug: string, cityName: string) {
  return {
    title: `Healthcare Technology Services in ${cityName}`,
    description:
      `Beyond healthcare software development — the telemedicine, mobile, AI, data, security, and cloud services that help ${cityName} healthcare organizations deliver connected digital care.`,
    items: [
      {
        title: 'Telemedicine Software Development',
        description:
          'Build virtual care platforms with video consultations, appointment management, patient communication, and remote care workflows.',
        href: `/telemedicine-software-development/${citySlug}`,
        icon: serviceIcon('video'),
      },
      {
        title: 'Mobile App Development',
        description:
          'Create mobile applications for patients, clinicians, administrators, and healthcare service providers.',
        href: `/mobile-app-development/${citySlug}`,
        icon: serviceIcon('smartphone'),
      },
      {
        title: 'AI Software Development',
        description:
          'Add intelligent automation, clinical decision support, predictive capabilities, and AI-powered healthcare features.',
        href: `/ai-software-development/${citySlug}`,
        icon: serviceIcon('bot'),
      },
      {
        title: 'Data Analytics',
        description:
          'Transform clinical, patient, financial, and operational data into actionable healthcare insights.',
        href: `/data-analytics/${citySlug}`,
        icon: serviceIcon('bar-chart-3'),
      },
      {
        title: 'IT Security Services',
        description:
          'Protect healthcare applications, infrastructure, integrations, and sensitive patient information.',
        href: `/it-security-services/${citySlug}`,
        icon: serviceIcon('shield'),
      },
      {
        title: 'Cloud Migration',
        description:
          'Move healthcare platforms and data to secure, scalable, and resilient cloud infrastructure.',
        href: `/cloud-migration/${citySlug}`,
        icon: serviceIcon('cloud'),
      },
    ],
  }
}

function buildHealthcareCityPage(config: {
  citySlug: string
  cityName: string
  heroDescription: string
  heroBullets: string[]
  trustStat4: string
  trustSummary: string
  trustLine: string
  painDescription: string
  painItems: HealthcareSoftwareDevelopmentPageConfig['painPoints']['items']
  painFooter: string
  differentiatorsTitle: string
  differentiators: HealthcareSoftwareDevelopmentPageConfig['differentiators']['items']
  processLead?: string
  processSteps: HealthcareSoftwareDevelopmentPageConfig['process']['steps']
  techLead?: string
  faqItems: HealthcareSoftwareDevelopmentPageConfig['faq']['items']
  finalTitle: string
  finalDescription: string
}) {
  return {
    hero: {
      breadcrumbLabel: `Healthcare Software · ${config.cityName}`,
      badge: `Healthcare Software · ${config.cityName}`,
      heading: `Healthcare Software Development in ${config.cityName}`,
      description: config.heroDescription,
      bullets: config.heroBullets,
      ctaLabel: 'Talk to Us About Your Healthcare Project',
      ctaMicrocopy: 'Healthcare software · HIPAA-aware',
      trustStats: [
        ...commonTrustStats,
        { value: config.trustStat4, valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary: config.trustSummary,
    },
    trustLine: config.trustLine,
    painPoints: {
      title: 'Where Healthcare Software Falls Short',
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
      steps: config.processSteps,
    },
    techStack: commonTechStack,
    caseStudy: {
      title: 'Review Healthcare Delivery Across Clinical Platforms and Patient Systems',
      description:
        'See how Syntecho supports healthcare teams with PHI-aware product engineering, interoperability, clinical workflows, and long-term delivery across patient-facing and operational systems.',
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
      ctaLabel: 'Talk to Us About Your Healthcare Project',
    },
  } satisfies HealthcareSoftwareDevelopmentPageConfig
}

export const healthcareSoftwareDevelopmentCityPages: Record<
  string,
  HealthcareSoftwareDevelopmentPageConfig
> = {
  orlando: buildHealthcareCityPage({
    citySlug: 'orlando',
    cityName: 'Orlando',
    heroDescription:
      'Healthcare software succeeds or fails on two questions: do clinicians actually use it, and does patient data stay protected? Syntecho is an Orlando healthcare software development company that builds patient portals and clinical tools around real clinical workflows, with HL7/FHIR integration and HIPAA-aware architecture from the start.',
    heroBullets: [
      'EHR extensions and patient portals shaped by clinical workflow',
      'HL7/FHIR integration with the EHR and systems you already use',
      'HIPAA-aware architecture with PHI protection built in',
    ],
    trustStat4: 'Standards-Aware  HL7 · FHIR · DICOM',
    trustSummary:
      'We provide custom healthcare software development services in Orlando, from patient-facing apps to the integrations behind them.',
    trustLine:
      "As a custom healthcare software development company in Orlando, we design for the clinic floor first and the feature list second.",
    painDescription:
      "Picture a specialty practice with several clinics across the metro. New patients fill out paper intake forms, referrals still arrive by fax, and front-desk staff retype both into the EHR before anyone sees a provider. The vendor's patient portal exists, but most patients give up on it after the first login. None of this is a clinical problem. It is a software problem clinicians end up absorbing.",
    painItems: [
      {
        title: 'Does not fit the workflow.',
        description:
          "Screens follow the vendor's logic instead of the clinic's, so staff build workarounds and adoption drops.",
      },
      {
        title: 'No EHR integration.',
        description:
          'Without HL7 or FHIR connections, patient data is re-keyed by hand and drifts out of sync.',
      },
      {
        title: 'HIPAA as an afterthought.',
        description:
          'PHI access rules and audit logs get added late, leaving gaps that a risk assessment will find.',
      },
      {
        title: 'Hard to change or scale.',
        description:
          'Adding a location or a new service line means rework, because the original build assumed one clinic.',
      },
    ],
    painFooter:
      'As an Orlando medical software development company, we address these problems at their source: the clinical workflow and data exchange, with privacy designed in from day one.',
    differentiatorsTitle: 'Why Build Healthcare Software With Syntecho',
    differentiators: [
      {
        title: 'A Healthcare Software Development Company in Orlando',
        description:
          'Workflow design, EHR integration, and privacy architecture are handled by one team, so a decision in one area does not undo another.',
      },
      {
        title: 'Workflow-First',
        description:
          'We map the work of clinicians and front-desk staff before designing screens. The software adapts to the clinic, not the other way around.',
      },
      {
        title: 'HIPAA-Aware by Design',
        description:
          'Encryption, role-based access, and audit trails are part of the first release. Your compliance team and BAA terms determine the final setup.',
      },
      {
        title: 'Interoperable',
        description:
          'HL7 and FHIR interfaces connect the software to your EHR and other systems, so data moves without re-keying.',
      },
    ],
    processSteps: [
      {
        number: '01',
        title: 'Discovery & Compliance',
        description:
          'We map clinical workflows and the HIPAA requirements that apply to them. Deliverable: scope and compliance requirements.',
      },
      {
        number: '02',
        title: 'Design & Secure Architecture',
        description:
          'We test screens with real users and define the integration and privacy architecture. Deliverable: designs and architecture.',
      },
      {
        number: '03',
        title: 'Build in Sprints',
        description:
          'Each sprint produces working software, demonstrated to clinical and technical stakeholders. Deliverable: tested increments.',
      },
      {
        number: '04',
        title: 'Integrate & Secure',
        description:
          'We connect HL7/FHIR interfaces and verify PHI controls, then test end to end. Deliverable: an integrated, tested platform.',
      },
      {
        number: '05',
        title: 'Launch & Support',
        description:
          'We roll out with monitoring in place, followed by continued development based on a shared roadmap. Deliverable: a live platform with support.',
      },
    ],
    faqItems: [
      {
        question: 'What makes healthcare software different from general software?',
        answer:
          'Healthcare software handles protected health information and has to fit clinical workflows, so it needs HIPAA-aware design and integration with EHRs through standards like HL7 and FHIR. General software development covers products without those requirements. Video visits and remote care are covered on our telemedicine page.',
      },
      {
        question: 'What can you build for a healthcare organization?',
        answer:
          'EHR and EMR modules or extensions, telemedicine and patient portals, practice management and billing tools, medical device software, HL7, FHIR, and DICOM integrations, and the privacy controls around them.',
      },
      {
        question: 'Do you integrate with our EHR, such as Epic or Cerner?',
        answer:
          "Yes, through HL7, FHIR, and the APIs your EHR vendor makes available. What is possible depends on your vendor's access terms and your organization's agreements with them.",
      },
      {
        question: 'Can you guarantee HIPAA compliance or better clinical outcomes?',
        answer:
          'No. HIPAA compliance depends on your policies, BAAs, operations, and audits, and clinical outcomes depend on your care teams. We build PHI protection, encryption, access controls, and audit logging into the design, account for HIPAA requirements from the start, and work alongside your compliance and legal teams.',
      },
      {
        question: 'Do we own the software, the code, and our patient data?',
        answer:
          'Ownership of the platform and the source code we write is defined in your contract, subject to EHR and third-party licenses. Patient data and PHI handling are governed by the contract and BAA.',
      },
      {
        question: 'Do you work with local healthcare organizations?',
        answer:
          'Yes. We work with clinics and practices, hospitals, digital health startups, and medtech companies across Central Florida. On-site sessions can be arranged when a project calls for them.',
      },
      {
        question: 'Can you start with an MVP or take over an existing build?',
        answer:
          'Yes. We can start with discovery and an MVP, or audit an existing platform and strengthen its integrations and privacy controls before extending it.',
      },
      {
        question: 'How do we start?',
        answer:
          'We start with a discovery call about your clinical workflow, systems, and HIPAA requirements. From there, we move into design and a sprint-based build with regular demos.',
      },
    ],
    finalTitle: 'Build Healthcare Software That Works in Orlando',
    finalDescription:
      'Tell us where you are in the process, whether you are shaping an idea or improving a platform clinicians avoid. We will scope the work around your clinical workflow.',
  }),
  tampa: buildHealthcareCityPage({
    citySlug: 'tampa',
    cityName: 'Tampa',
    heroDescription:
      'Most healthcare software problems are not about features. They are about data that does not move between systems and workflows the software ignores. Syntecho is a Tampa healthcare software development company that builds clinical and patient-facing tools around HL7/FHIR integration and HIPAA-aware architecture.',
    heroBullets: [
      'Clinical tools and patient portals built around real workflows',
      'HL7, FHIR, and X12 integrations with EHRs and health plans',
      'HIPAA-aware architecture with PHI protection built in from the first release',
    ],
    trustStat4: 'Standards-Aware  HL7 · FHIR · DICOM · X12',
    trustSummary:
      'From care management tools to EHR integrations, we build software that fits into the systems providers and health plans already use.',
    trustLine:
      'As a Tampa healthcare software development company, we treat privacy and data exchange as design decisions, not cleanup work.',
    painDescription:
      'Picture a value-based care group working with several health plans. Eligibility is checked one payer portal at a time, claims data arrives as monthly files in different formats, and care managers track high-risk patients in spreadsheets. The clinical work is sound. The software around it turns every outreach call into a research project.',
    painItems: [
      {
        title: 'Does not fit the workflow.',
        description:
          'Care teams switch between screens that were not designed around how they plan their day, so notes end up in separate documents.',
      },
      {
        title: 'No EHR integration.',
        description:
          'Without HL7, FHIR, or X12 connections, patient and claims data are re-keyed and fall out of sync.',
      },
      {
        title: 'HIPAA as an afterthought.',
        description:
          'Access controls and audit logs arrive late, and PHI spreads into exports and shared drives.',
      },
      {
        title: 'Hard to change or scale.',
        description:
          'Adding a health plan or a new program means custom rework, because the first build assumed only one.',
      },
    ],
    painFooter:
      'Good healthcare software starts with data exchange and care workflows, with privacy designed in from the start rather than added later.',
    differentiatorsTitle: 'What You Get With Syntecho',
    differentiators: [
      {
        title: 'A Custom Healthcare Software Development Company in Tampa',
        description:
          'Integration work, workflow design, and privacy controls are handled by one team, so they work together.',
      },
      {
        title: 'Workflow-First',
        description:
          'We start with how clinicians and care managers spend their day, then design screens that match it.',
      },
      {
        title: 'HIPAA-Aware by Design',
        description:
          'Encryption, role-based access, and audit logging are part of the first release. Your BAA and compliance team determine the final setup.',
      },
      {
        title: 'Interoperable',
        description:
          'HL7, FHIR, and X12 connections let the software exchange data with EHRs and health plans rather than remain isolated from them.',
      },
    ],
    processSteps: [
      {
        number: '01',
        title: 'Discovery & Compliance',
        description:
          'We map care workflows and the HIPAA requirements that apply to them. Deliverable: scope and compliance requirements.',
      },
      {
        number: '02',
        title: 'Design & Secure Architecture',
        description:
          'We review screens with clinical users and define the integration and privacy architecture. Deliverable: designs and architecture.',
      },
      {
        number: '03',
        title: 'Build in Sprints',
        description:
          'Each sprint produces working software, demonstrated to clinical and technical leads. Deliverable: tested increments.',
      },
      {
        number: '04',
        title: 'Integrate & Secure',
        description:
          'We connect and test interfaces to EHRs and payers while verifying PHI controls. Deliverable: an integrated, tested platform.',
      },
      {
        number: '05',
        title: 'Launch & Support',
        description:
          'We roll out in phases with monitoring in place, followed by continued development based on a shared roadmap. Deliverable: a live platform with support.',
      },
    ],
    faqItems: [
      {
        question: 'What makes healthcare software different from general software?',
        answer:
          'It handles protected health information and has to exchange data with EHRs and health plans, so it needs HIPAA-aware design and standards like HL7, FHIR, and X12. Products without those requirements are covered by general software development. Video visits and remote care are covered on our telemedicine page.',
      },
      {
        question: 'What can you build for a healthcare organization?',
        answer:
          'Care management and clinical tools, EHR and EMR extensions, telemedicine and patient portals, practice management and billing software, medical device software, and HL7, FHIR, DICOM, and X12 integrations.',
      },
      {
        question: 'Do you integrate with EHRs like Epic or Cerner, and with health plans?',
        answer:
          'Yes, through HL7, FHIR, X12, and the APIs vendors and plans make available. Scope depends on each vendor’s access terms and your agreements with them.',
      },
      {
        question: 'Will you guarantee HIPAA compliance or improved outcomes?',
        answer:
          'No. HIPAA compliance depends on your policies, BAAs, operations, and audits, and clinical outcomes depend on your care teams. We build PHI protection, encryption, access controls, and audit logging into the design, account for HIPAA requirements from the start, and work alongside your compliance and legal teams.',
      },
      {
        question: 'Do we own the software, the code, and our patient data?',
        answer:
          'Ownership of the platform and the source code we write is defined in your contract, subject to EHR and third-party licenses. Patient data and PHI handling are governed by the contract and BAA.',
      },
      {
        question: 'Do you work with local healthcare organizations?',
        answer:
          'Yes. We work with clinics and specialty groups, hospitals, health plans, digital health startups, and medtech companies across Tampa Bay. On-site sessions can be arranged when a project calls for them.',
      },
      {
        question: 'Can you start with an MVP or take over an existing build?',
        answer:
          'Yes. We can start with discovery and an MVP, or audit an existing platform and strengthen its integrations and privacy controls before extending it.',
      },
      {
        question: 'How do we start?',
        answer:
          'We start with a discovery call about your workflows, systems, and HIPAA requirements. From there, we move into design and a sprint-based build with regular demos.',
      },
    ],
    finalTitle: 'Build Healthcare Software That Works in Tampa',
    finalDescription:
      'Tell us where you are in the process, whether you are starting from scratch or improving a system your care teams work around. We will scope the work around your workflow.',
  }),
  raleigh: buildHealthcareCityPage({
    citySlug: 'raleigh',
    cityName: 'Raleigh',
    heroDescription:
      'In healthcare, a good interface means little if the underlying data cannot move safely between systems. Syntecho is a Raleigh healthcare software development company that builds clinical and research software around HL7/FHIR integration and HIPAA-aware architecture.',
    heroBullets: [
      'Clinical and research software shaped by how your teams work',
      'HL7/FHIR integration with your EHR and research systems',
      'HIPAA-aware architecture with PHI protection built in',
    ],
    trustStat4: 'Standards-Aware  HL7 · FHIR · DICOM',
    trustSummary:
      'Our custom healthcare software development services in Raleigh cover care delivery tools and the research workflows that sit next to them.',
    trustLine:
      'Privacy and interoperability determine whether healthcare software works in real clinical settings, so we design for both from the first sprint.',
    painDescription:
      'Picture a multi-specialty practice that also runs clinical trials. Visit notes live in the EHR, but study data is typed again into a separate research system, consent forms are scanned PDFs, and coordinators track enrollment in spreadsheets. Every study visit doubles the documentation, and audit preparation means pulling records from several places by hand.',
    painItems: [
      {
        title: 'Does not fit the workflow.',
        description:
          'Clinicians and coordinators use different screens for the same visit, so steps get skipped or repeated.',
      },
      {
        title: 'No EHR integration.',
        description:
          'Without HL7 or FHIR connections, data moves between the EHR and other systems through copy and paste.',
      },
      {
        title: 'HIPAA as an afterthought.',
        description:
          'Access rules and audit logs come late, and PHI ends up in spreadsheets and email.',
      },
      {
        title: 'Hard to change or scale.',
        description:
          'Each new study or site needs custom work, because the system was built for only one.',
      },
    ],
    painFooter:
      'Healthcare software development companies in Raleigh should meet that standard: software that fits the workflow, moves data cleanly, and has privacy designed in from the start.',
    differentiatorsTitle: 'Why Work With Syntecho on Healthcare Software',
    differentiators: [
      {
        title: 'A Healthcare Software Development Company in Raleigh',
        description:
          'Workflow design, integrations, and privacy controls are handled by one team, so they work together from day one.',
      },
      {
        title: 'Workflow-First',
        description:
          'We map the steps clinicians and coordinators actually take, then design the software around them.',
      },
      {
        title: 'HIPAA-Aware by Design',
        description:
          'Encryption, role-based access, and audit trails are part of the first release. Your BAA and compliance team determine the final controls.',
      },
      {
        title: 'Interoperable',
        description:
          'HL7 and FHIR interfaces let the software share data with your EHR and other systems instead of duplicating it.',
      },
    ],
    processSteps: [
      {
        number: '01',
        title: 'Discovery & Compliance',
        description:
          'We map clinical and research workflows and the HIPAA requirements that apply to them. Deliverable: scope and compliance requirements.',
      },
      {
        number: '02',
        title: 'Design & Secure Architecture',
        description:
          'We review screens with clinical users and define the integration and privacy architecture. Deliverable: designs and architecture.',
      },
      {
        number: '03',
        title: 'Build in Sprints',
        description:
          'Each sprint produces working software, demonstrated to clinical and technical stakeholders. Deliverable: tested increments.',
      },
      {
        number: '04',
        title: 'Integrate & Secure',
        description:
          'We connect and test EHR and system interfaces while verifying PHI controls. Deliverable: an integrated, tested platform.',
      },
      {
        number: '05',
        title: 'Launch & Support',
        description:
          'We roll out with monitoring in place, followed by ongoing development based on a shared roadmap. Deliverable: a live platform with support.',
      },
    ],
    faqItems: [
      {
        question: 'What makes healthcare software different from general software?',
        answer:
          'As a Raleigh medical software development company, we build software that handles protected health information and has to exchange data with EHRs, so HIPAA-aware design and standards like HL7 and FHIR are part of every project. Products without those requirements are covered by general software development, and video visits are covered on our telemedicine page.',
      },
      {
        question: 'What can you build for a healthcare organization?',
        answer:
          'Clinical and research tools, EHR and EMR extensions, telemedicine and patient portals, practice management software, medical device software, and HL7, FHIR, and DICOM integrations.',
      },
      {
        question: 'Do you integrate with our EHR, such as Epic or Cerner?',
        answer:
          'Yes, through HL7, FHIR, and the APIs your vendor makes available. What we can connect depends on your vendor’s access terms and your agreements with them.',
      },
      {
        question: 'Can you guarantee HIPAA compliance or clinical outcomes?',
        answer:
          'No. HIPAA compliance depends on your policies, BAAs, operations, and audits, and clinical outcomes depend on your care teams. We build PHI protection, encryption, access controls, and audit logging into the design, account for HIPAA requirements from the start, and work alongside your compliance and legal teams.',
      },
      {
        question: 'Do we own the software, the code, and our patient data?',
        answer:
          'Ownership of the platform and the code we write is defined in your contract, subject to EHR and third-party licenses. Patient data and PHI handling are governed by the contract and BAA.',
      },
      {
        question: 'Do you work with local healthcare organizations?',
        answer:
          'Yes. We work with practices and hospitals, research sites, digital health startups, and medtech companies across the Research Triangle. On-site sessions can be arranged when a project calls for them.',
      },
      {
        question: 'Can you start with an MVP or take over an existing build?',
        answer:
          'Yes. We can start with discovery and an MVP, or audit an existing system and strengthen its integrations and privacy controls first.',
      },
      {
        question: 'How do we start?',
        answer:
          'We start with a discovery call about your workflows, systems, and HIPAA requirements. From there, we move into design and a sprint-based build with regular demos.',
      },
    ],
    finalTitle: 'Build Healthcare Software That Works in Raleigh',
    finalDescription:
      'Tell us where you are in the process, whether you are planning something new or improving a system your staff works around. We will scope the work around your clinical workflow.',
  }),
  nashville: buildHealthcareCityPage({
    citySlug: 'nashville',
    cityName: 'Nashville',
    heroDescription:
      'When a care organization grows, its software rarely grows with it. New sites bring new EHRs, and reporting falls back to spreadsheets. Syntecho is a Nashville healthcare software development company that builds the tools and integrations that keep multi-site care organized, using HL7/FHIR integration and HIPAA-aware architecture.',
    heroBullets: [
      'Clinical and operational tools that work across sites',
      'HL7/FHIR integration across different EHRs and systems',
      'HIPAA-aware architecture with PHI protection built in',
    ],
    trustStat4: 'Standards-Aware  HL7 · FHIR · DICOM',
    trustSummary:
      'We build clinical and patient-facing software, plus the integrations that connect it to the systems you already use.',
    trustLine:
      'In healthcare, privacy and integration shortcuts do not stay hidden for long. We design both into the first release.',
    painDescription:
      'Picture a healthcare services company that has grown by acquiring outpatient centers. Each new site arrives with its own EHR and its own intake habits. Corporate reporting means exporting data from every system and reconciling it in spreadsheets, and staff who move between sites have to relearn the tools. Care quality depends on the people. The software makes their jobs harder than it needs to.',
    painItems: [
      {
        title: 'Does not fit the workflow.',
        description:
          "Each site's tools reflect a different way of working, so shared processes never fully take hold.",
      },
      {
        title: 'No EHR integration.',
        description:
          'Without HL7 or FHIR connections between systems, data moves by export and manual reconciliation.',
      },
      {
        title: 'HIPAA as an afterthought.',
        description:
          'PHI moves through exports and shared drives without the access controls and audit logging it requires.',
      },
      {
        title: 'Hard to change or scale.',
        description:
          'Every acquisition restarts the integration work, because nothing was built to absorb a new site.',
      },
    ],
    painFooter:
      'A custom healthcare software development company in Nashville should design for that growth with one integration layer, shared workflows, and privacy built in.',
    differentiatorsTitle: 'Why Choose Syntecho for Healthcare Software',
    differentiators: [
      {
        title: 'A Healthcare Software Development Company in Nashville',
        description:
          'Integration, workflow design, and privacy architecture are handled by one team, so each new site uses the same foundation.',
      },
      {
        title: 'Workflow-First',
        description:
          'We study how care teams and operations staff actually work before designing anything, then build screens around that reality.',
      },
      {
        title: 'HIPAA-Aware by Design',
        description:
          'Role-based access, record access logging, and PHI encryption are built into the first release. Your BAA and compliance team determine the final controls.',
      },
      {
        title: 'Interoperable',
        description:
          'HL7 and FHIR interfaces let the software read from and write to different EHRs, so data stays consistent across the organization.',
      },
    ],
    processSteps: [
      {
        number: '01',
        title: 'Discovery & Compliance',
        description:
          'We map workflows across your sites and the HIPAA requirements that apply. Deliverable: scope and compliance requirements.',
      },
      {
        number: '02',
        title: 'Design & Secure Architecture',
        description:
          'We test interface designs with staff from more than one site and define the integration and privacy architecture. Deliverable: designs and architecture.',
      },
      {
        number: '03',
        title: 'Build in Sprints',
        description:
          'Each sprint ends with working software your clinical and operations leads can test. Deliverable: tested increments.',
      },
      {
        number: '04',
        title: 'Integrate & Secure',
        description:
          'We connect and test interfaces to each EHR while verifying PHI controls. Deliverable: an integrated, tested platform.',
      },
      {
        number: '05',
        title: 'Launch & Support',
        description:
          'We roll out site by site with monitoring in place, followed by ongoing development. Deliverable: a live platform with support.',
      },
    ],
    faqItems: [
      {
        question: 'What makes healthcare software different from general software?',
        answer:
          'It handles protected health information and must exchange data with EHRs, so HIPAA-aware design and standards like HL7 and FHIR are part of every project. Products without those requirements are covered by general software development, and video visits are covered on our telemedicine page.',
      },
      {
        question: 'What can you build for a healthcare organization?',
        answer:
          'Clinical and operational tools, EHR and EMR extensions, telemedicine and patient portals, practice management and credentialing software, medical device software, and HL7, FHIR, and DICOM integrations.',
      },
      {
        question: 'Do you integrate with EHRs like Epic, Cerner, or athenahealth?',
        answer:
          'Yes, through HL7, FHIR, and the APIs each vendor makes available, including environments where different sites run different EHRs. Scope depends on vendor access terms and your agreements with them.',
      },
      {
        question: 'Can you guarantee HIPAA compliance or clinical outcomes?',
        answer:
          'No. HIPAA compliance depends on your policies, BAAs, operations, and audits, and clinical outcomes depend on your care teams. We build PHI protection, encryption, access controls, and audit logging into the design, account for HIPAA requirements from the start, and work alongside your compliance and legal teams.',
      },
      {
        question: 'Do we own the software, the code, and our patient data?',
        answer:
          'Ownership of the platform and the source code we write is defined in your contract, subject to EHR and other third-party licenses. Patient data and PHI handling are governed by the contract and BAA.',
      },
      {
        question: 'Do you work with local healthcare organizations?',
        answer:
          'Yes. As a Nashville medical software development company, we work with healthcare services companies, hospitals, practices, digital health startups, and medtech firms across Middle Tennessee. On-site sessions can be arranged when a project calls for them.',
      },
      {
        question: 'Can you start with an MVP or take over an existing build?',
        answer:
          'Yes. Some clients start with a focused MVP for one site, others bring us an existing platform to audit and stabilize before we extend it across locations.',
      },
      {
        question: 'How do we start?',
        answer:
          'We start with a discovery call about your workflows, sites, and HIPAA requirements. From there, we move into design and a sprint-based build with regular demos.',
      },
    ],
    finalTitle: 'Build Healthcare Software That Works in Nashville',
    finalDescription:
      'Tell us where you are in the process, whether you are adding a new site or replacing a tool your teams avoid. We will scope the work around your clinical workflow.',
  }),
  'west-palm-beach': buildHealthcareCityPage({
    citySlug: 'west-palm-beach',
    cityName: 'West Palm Beach',
    heroDescription:
      'The patients who struggle most with healthcare software are often the ones who need care most often. Syntecho is a custom healthcare software development company in West Palm Beach that builds patient-facing and clinical tools people of every age can use, using HL7/FHIR integration and HIPAA-aware architecture.',
    heroBullets: [
      'Patient portals and clinical tools designed for real people, including older patients',
      'HL7/FHIR integration with your EHR and other systems',
      'HIPAA-aware architecture with caregiver access built into the design',
    ],
    trustStat4: 'Standards-Aware  HL7 · FHIR · DICOM',
    trustSummary:
      'We design healthcare software around the people who use it every day, then connect it to the systems your practice already uses.',
    trustLine:
      'As a West Palm Beach healthcare software development company, we design for the patients and staff who use the software, not only for the people who commissioned it.',
    painDescription:
      "Picture a concierge medicine practice whose members are mostly in their seventies and eighties. Membership billing runs in a separate system from the EHR, adult children call the front desk for updates because there is no proper caregiver access, and the portal's small text and multi-step logins keep patients on the phone instead. The care is personal. The software around it is not.",
    painItems: [
      {
        title: 'Does not fit the workflow.',
        description:
          'Tools assume a high-volume clinic, so a small practice with long visits and close follow-up has to work around them.',
      },
      {
        title: 'No EHR integration.',
        description:
          'Billing and scheduling do not connect to the EHR, so staff re-enter the same details.',
      },
      {
        title: 'HIPAA as an afterthought.',
        description:
          'Family members get updates by phone and email, with no record of who was authorized to see what.',
      },
      {
        title: 'Hard to change or scale.',
        description:
          'Opening a second office or adding a service means rebuilding workflows that were never designed to grow.',
      },
    ],
    painFooter:
      'Healthcare software development companies in West Palm Beach should start with the people using the system, then give integration and privacy the same level of attention.',
    differentiatorsTitle: 'Why Practices Choose Syntecho',
    differentiators: [
      {
        title: 'A Healthcare Software Development Company in West Palm Beach',
        description:
          'Patient experience and privacy design come from the same team that builds the EHR integration, so the pieces work together.',
      },
      {
        title: 'Workflow-First',
        description:
          'We design around how your clinicians and front desk actually spend the day, and we review screens with people who resemble your patients.',
      },
      {
        title: 'HIPAA-Aware by Design',
        description:
          'Encryption, role-based access, and audit trails are part of the first release, including clear rules for caregiver access. Your BAA and compliance team determine the final controls.',
      },
      {
        title: 'Interoperable',
        description:
          'HL7 and FHIR interfaces connect the software to your EHR, so information is entered once.',
      },
    ],
    processSteps: [
      {
        number: '01',
        title: 'Discovery & Compliance',
        description:
          'We map how care and communication flow through your practice, along with the HIPAA rules that apply. Deliverable: scope and compliance requirements.',
      },
      {
        number: '02',
        title: 'Design & Secure Architecture',
        description:
          'We review screen designs for readability and ease of use and define the integration and privacy architecture. Deliverable: designs and architecture.',
      },
      {
        number: '03',
        title: 'Build in Sprints',
        description:
          'Each sprint ends with working software your staff can test themselves. Deliverable: tested increments.',
      },
      {
        number: '04',
        title: 'Integrate & Secure',
        description:
          'We connect EHR interfaces and verify access rules, including caregiver permissions. Deliverable: an integrated, tested platform.',
      },
      {
        number: '05',
        title: 'Launch & Support',
        description:
          'We roll out with patient onboarding support, followed by continued development. Deliverable: a live platform with support.',
      },
    ],
    faqItems: [
      {
        question: 'What makes healthcare software different from general software?',
        answer:
          'It handles protected health information and has to fit clinical workflows and EHR data exchange, so HIPAA-aware design and standards like HL7 and FHIR are part of every project. Products without those requirements are covered by general software development, and video visits are covered on our telemedicine page.',
      },
      {
        question: 'What can you build for a healthcare organization?',
        answer:
          'Patient portals and clinical tools, EHR and EMR extensions, telemedicine, practice management and membership billing, medical device software, and HL7, FHIR, and DICOM integrations.',
      },
      {
        question: 'Do you integrate with our EHR, such as Epic or Cerner?',
        answer:
          'Yes, through HL7, FHIR, and the APIs your EHR vendor offers. What is possible depends on your vendor’s access terms and your agreements with them.',
      },
      {
        question: 'Can you guarantee HIPAA compliance or clinical outcomes?',
        answer:
          'No. HIPAA compliance depends on your policies, BAAs, operations, and audits, and clinical outcomes depend on your care teams. We build PHI protection, encryption, access controls, and audit logging into the design, account for HIPAA requirements from the start, and work alongside your compliance and legal advisors.',
      },
      {
        question: 'Do we own the software, the code, and our patient data?',
        answer:
          'Ownership of the platform and the code we write is defined in your contract, subject to EHR and third-party licenses. Patient data and PHI handling are governed by the contract and BAA.',
      },
      {
        question: 'Do you work with West Palm Beach healthcare organizations?',
        answer:
          'Yes. We work with practices, hospitals, digital health companies, and medtech firms across South Florida. On-site sessions can be arranged when a project calls for them.',
      },
      {
        question: 'Can you start with an MVP or take over an existing build?',
        answer:
          'Yes. We can start with discovery and a focused MVP, or review an existing system and close its integration and privacy gaps before adding features.',
      },
      {
        question: 'How do we start?',
        answer:
          'We start with a discovery call about your patients, workflows, and HIPAA requirements. From there, we move into design and a sprint-based build with regular demos.',
      },
    ],
    finalTitle: 'Build Healthcare Software That Works in West Palm Beach',
    finalDescription:
      'Tell us where you are in the process, whether you are starting fresh or replacing a portal your patients avoid. We will scope the work around your clinical workflow.',
  }),
}
