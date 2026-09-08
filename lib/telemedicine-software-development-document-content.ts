import {
  Activity,
  BarChart3,
  Brain,
  HeartPulse,
  Shield,
  Smartphone,
} from 'lucide-react'
import type { TelemedicineSoftwareDevelopmentPageConfig } from '@/components/telemedicine-software-development/telemedicine-software-development-page'

const commonTechStack = {
  title: 'Technologies and Platforms We Use',
  tabs: [
    { label: 'Backend', items: ['Node.js', 'Python', 'Java', '.NET', 'PostgreSQL'] },
    { label: 'Frontend / Mobile', items: ['React', 'Next.js', 'React Native', 'Swift/Kotlin', 'TypeScript'] },
    { label: 'Video & Communications', items: ['WebRTC', 'Twilio/Vonage-class video APIs', 'encrypted messaging', 'notifications'] },
    { label: 'Healthcare Integrations', items: ['HL7/FHIR', 'EHR/EMR interfaces (Epic/Cerner-class)', 'e-prescribing', 'labs'] },
    { label: 'Data / AI', items: ['Clinical data modeling', 'dashboards', 'RPM data pipelines', 'AI/ML'] },
    { label: 'Cloud / Security & Compliance', items: ['AWS/Azure/GCP (HIPAA-eligible services)', 'encryption at rest and in transit', 'audit logging', 'RBAC', 'BAA-ready', 'SOC 2-aware practices'] },
  ],
}

function cityServices(citySlug: string) {
  return [
    {
      title: 'Healthcare Software Development',
      description: 'Custom clinical, patient, and operational platforms for healthcare organizations.',
      href: `/healthcare-software-development/${citySlug}`,
      icon: HeartPulse,
    },
    {
      title: 'Mobile App Development',
      description: 'Patient, provider, and care-team apps for virtual care and remote monitoring.',
      href: `/mobile-app-development/${citySlug}`,
      icon: Smartphone,
    },
    {
      title: 'Web Development',
      description: 'Patient portals, provider dashboards, scheduling platforms, and care-team web tools.',
      href: `/web-development/${citySlug}`,
      icon: Activity,
    },
    {
      title: 'Data Analytics',
      description: 'Clinical, operational, remote monitoring, and population health reporting.',
      href: `/data-analytics/${citySlug}`,
      icon: BarChart3,
    },
    {
      title: 'AI Software Development',
      description: 'Triage, clinical decision support, patient engagement, and intelligent automation.',
      href: `/ai-software-development/${citySlug}`,
      icon: Brain,
    },
    {
      title: 'IT Security Services',
      description: 'Protect patient data, virtual care workflows, access controls, and compliance-sensitive systems.',
      href: `/it-security-services/${citySlug}`,
      icon: Shield,
    },
  ]
}

function buildCityPage(config: {
  citySlug: string
  cityName: string
  heading: string
  description: string
  bullets: string[]
  trustStats: { value: string; valueClassName: string }[]
  trustLine: string
  painDescription: string
  painItems: TelemedicineSoftwareDevelopmentPageConfig['painPoints']['items']
  painFooter: string
  servicesDescription: string
  differentiators: TelemedicineSoftwareDevelopmentPageConfig['differentiators']['items']
  process: TelemedicineSoftwareDevelopmentPageConfig['process']['steps']
  faq: TelemedicineSoftwareDevelopmentPageConfig['faq']['items']
  finalTitle: string
  finalDescription: string
}) {
  return {
    hero: {
      breadcrumbLabel: `Telemedicine Software Development ${config.cityName}`,
      badge: `Telemedicine Software Development in ${config.cityName}`,
      heading: config.heading,
      description: config.description,
      bullets: config.bullets,
      ctaLabel: 'Talk to Us About Your Platform',
      ctaMicrocopy: 'Healthcare IT engineers - HL7/FHIR-ready - Free scoping',
      trustStats: config.trustStats,
    },
    trustLine: config.trustLine,
    painPoints: {
      title: 'When White-Label Telehealth Stops Fitting',
      description: config.painDescription,
      items: config.painItems,
      footer: config.painFooter,
    },
    services: {
      title: `Our Telemedicine Technology Services in ${config.cityName}`,
      description: config.servicesDescription,
      items: cityServices(config.citySlug),
    },
    differentiators: {
      title: `Why ${config.cityName} Care Teams Choose Syntecho`,
      items: config.differentiators,
    },
    process: {
      title: 'How We Work',
      steps: config.process,
    },
    techStack: commonTechStack,
    caseStudy: {
      title: `Review Telehealth Platforms and Delivery Work for ${config.cityName} Care Teams`,
      description:
        `See how Syntecho supports ${config.cityName} healthcare organizations with custom platforms for virtual visits, remote monitoring, integrations, and clinical operations.`,
      href: '/work',
      ctaLabel: 'View Case Studies',
    },
    faq: {
      title: 'Frequently Asked Questions',
      items: config.faq,
    },
    finalCta: {
      title: config.finalTitle,
      description: config.finalDescription,
      ctaLabel: 'Talk to Us About Your Platform',
    },
  } satisfies TelemedicineSoftwareDevelopmentPageConfig
}

export const telemedicineCityPages = {
  'new-york': buildCityPage({
    citySlug: 'new-york',
    cityName: 'New York',
    heading: 'Telemedicine Software Development Company in New York',
    description:
      'White-label telehealth and generic video tools take New York healthcare organizations only so far: the platform decides how intake, visits, documentation, and follow-up work. Syntecho does custom telemedicine software development around your care model instead, from virtual visits to EHR write-back, on HIPAA-aligned architecture from the first sprint.',
    bullets: [
      'Video visits, scheduling, intake, and patient portals built around your care workflows',
      'EHR/EMR integration (HL7/FHIR) and e-prescribing designed in from day one',
      'HIPAA-aligned architecture: encryption, audit logging, access control, BAA-ready',
    ],
    trustStats: [
      { value: '50+ - Healthcare & Telehealth Systems Built', valueClassName: 'text-xl md:text-2xl' },
      { value: 'Custom-Fit - Your Care Model, Your Workflows', valueClassName: 'text-base md:text-lg' },
      { value: 'Integrations - EHR/EMR - HL7/FHIR - e-Rx', valueClassName: 'text-base md:text-lg' },
      { value: 'HIPAA-Aligned - Encryption - Audit Logs - BAA-Ready', valueClassName: 'text-base md:text-lg' },
    ],
    trustLine:
      'Healthcare here runs on workflows, integrations, security reviews, and procurement gates that many standard white-label telehealth products are not designed to address. We build platforms around those requirements.',
    painDescription:
      'Most healthcare organizations start with a white-label telehealth product or a generic video tool. It works until the care model, the documentation, the integrations, or the security review outgrows what the vendor allows. Here is where that ceiling costs you.',
    painItems: [
      { title: "The platform doesn't match your care model.", description: 'Intake, triage, visit types, and follow-up are fixed by the vendor, and clinicians work around the tool instead of in it.' },
      { title: 'Documentation lives outside the visit.', description: "Notes, orders, follow-ups, and billing codes are re-entered into the EHR by hand because the telehealth tool doesn't write back." },
      { title: "Scheduling, video, portal, and billing don't talk.", description: 'Patients juggle links and logins, and staff reconcile four systems by hand while no-shows slip through the gaps.' },
      { title: 'Security review stalls the rollout.', description: 'A generic tool without audit logging, access control, and a BAA path stops at procurement, especially at a New York health system.' },
    ],
    painFooter:
      'Custom telemedicine software removes the ceiling: the platform is built around the care model, the EHR, the security requirements, and the people using it, not the other way around.',
    servicesDescription:
      'Beyond telemedicine software - the healthcare platforms, mobile apps, data, AI, and security services that help New York care teams deliver virtual care.',
    differentiators: [
      { title: 'Healthcare IT Engineers', description: 'Teams that already know HL7/FHIR, PHI handling, clinical workflows, and consent flows, so discovery starts from industry context, not zero.' },
      { title: 'Integration-Ready', description: 'EHR/EMR (HL7/FHIR), e-prescribing, labs, payments, and identity (SSO) designed in from the start.' },
      { title: 'Security-Review-Ready', description: 'Encryption, audit logging, RBAC, and a BAA path prepared for health-system procurement from the first sprint.' },
      { title: 'Built for Your Care Model', description: 'Your visit types, your triage, your documentation, your consent flows; the platform adapts to clinical practice.' },
    ],
    process: [
      { number: '01', title: 'Discovery & Clinical Scope', description: 'Care model, visit types, PHI flows, systems, data, and applicable requirements audit. The engagement begins with a free scoping call. Deliverable: scope plus integration and compliance map.' },
      { number: '02', title: 'Design & Data Model', description: 'Patient, visit, and order data model plus UX for clinicians and patients. Deliverable: architecture plus prototype.' },
      { number: '03', title: 'Build in Sprints', description: 'Agile delivery with working increments. Deliverable: usable releases each sprint.' },
      { number: '04', title: 'Integrate & Test', description: 'EHR/EMR (HL7/FHIR), e-Rx, payments, and portals wired and validated with representative data and real operating scenarios, security testing included. Deliverable: tested integrations plus sign-off.' },
      { number: '05', title: 'Launch & Support', description: 'Final validation, data preservation during migration, cutover and fallback procedures, go-live, clinician onboarding, and ongoing evolution of the platform. Deliverable: monitoring under the agreed SLA plus roadmap.' },
    ],
    faq: [
      { question: 'What does telemedicine software development include, and how is it different from a white-label platform or a video tool?', answer: 'Telemedicine software development means building the platform around your care delivery: visit types, intake, documentation, and integrations. White-label products provide standardized workflows under your brand, while generic video tools focus mainly on communication rather than clinical operations. We develop custom telemedicine software when those options do not support the required care model, integrations, or workflows.' },
      { question: 'What kind of telemedicine software can you build?', answer: 'Video visit platforms, remote patient monitoring, patient and provider portals, scheduling, telehealth mobile apps, and EHR integrations. Most projects combine several modules into one platform.' },
      { question: 'Can you integrate with our EHR/EMR?', answer: 'Yes. We build HL7 and FHIR interfaces with visit write-back, so notes, orders, billing data, and documents land in the EHR instead of being re-entered by staff.' },
      { question: 'Is the software HIPAA compliant?', answer: 'There is no official HIPAA certification for software, so claims of HIPAA certification should be evaluated carefully. What we do: build on HIPAA-aligned architecture, encryption in transit and at rest, audit logging, role-based access control, and a BAA path on HIPAA-eligible cloud services, and support your compliance program. Final compliance responsibility stays with the covered entity; our job is to make sure the software never becomes the weak point.' },
      { question: 'Do you work with New York health systems and startups?', answer: 'Yes, across the full range: health systems and academic medical centers with formal security review and procurement, multi-site provider groups, behavioral health, and digital health startups. We prepare the architecture evidence and documentation that reviews ask for, so procurement is a step, not a wall.' },
      { question: 'How long does a telemedicine platform take to build?', answer: 'A first working release usually lands in 3 to 6 months, depending on scope and the depth of EHR integration. Interfaces and security testing are scheduled early because they carry the most risk. You get a milestone plan after scoping.' },
      { question: 'Can you take over or rebuild an existing telehealth product?', answer: 'Yes. We take over codebases, rebuild legacy telehealth products, and migrate off white-label platforms in stages, keeping the old system running until the new one is validated, so care delivery never pauses. The migration plan includes preserving data and documented cutover and fallback procedures.' },
      { question: 'How do we start?', answer: 'With a free scoping call. Our telemedicine software development services start from your care model: we map visit types, integrations, PHI flows, and security requirements, then send an estimate with a milestone plan before any development begins.' },
    ],
    finalTitle: 'Build a Telemedicine Platform Around Your Care Model, Here in New York',
    finalDescription:
      "Tell us what you want to build: virtual visits, remote monitoring, a patient portal, or a full platform. We'll scope it with engineers who know healthcare.",
  }),
  chicago: buildCityPage({
    citySlug: 'chicago',
    cityName: 'Chicago',
    heading: 'Telemedicine Software Development Company in Chicago',
    description:
      'For most Chicago clinic networks, virtual visits live in one tool and everything else lives in another. Syntecho does custom telemedicine software development that fits into your existing operations instead: scheduling, virtual visits, in-person visits, and EHR write-back in one workflow, on HIPAA-aligned architecture.',
    bullets: [
      'Video visits, scheduling, intake, and patient portals built around your care workflows',
      'EHR/EMR integration (HL7/FHIR) and e-prescribing designed in from day one',
      'Hybrid by design: virtual and in-person visits in one scheduling and EHR workflow',
    ],
    trustStats: [
      { value: '50+ - Healthcare & Telehealth Systems Built', valueClassName: 'text-xl md:text-2xl' },
      { value: 'Custom-Fit - Your Care Model, Your Workflows', valueClassName: 'text-base md:text-lg' },
      { value: 'Integrations - EHR/EMR - HL7/FHIR - e-Rx', valueClassName: 'text-base md:text-lg' },
      { value: 'HIPAA-Aligned - Encryption - Audit Logs - BAA-Ready', valueClassName: 'text-base md:text-lg' },
    ],
    trustLine:
      'Care networks here run across dozens of locations, and telehealth has to fit that operation, not sit beside it. We build platforms that fit.',
    painDescription:
      'Most healthcare organizations start with a white-label telehealth product or a generic video tool. It works until the network grows, the hybrid schedule gets messy, the reporting diverges, or the documentation load piles up. Here is where that ceiling costs you.',
    painItems: [
      { title: 'Virtual care sits outside daily operations.', description: 'Telehealth runs in its own tool with its own schedule, so hybrid days mean double booking systems and staff switching screens.' },
      { title: 'Documentation lives outside the visit.', description: "Notes, orders, follow-ups, and billing codes are re-entered into the EHR by hand because the telehealth tool doesn't write back." },
      { title: "Scheduling, video, portal, and billing don't talk.", description: 'Patients juggle links and logins, and staff reconcile four systems by hand while no-shows slip through the gaps.' },
      { title: 'Every location does it differently.', description: 'Across a multi-site network, each clinic improvises its own virtual visit process, and no two sites report the same numbers.' },
    ],
    painFooter:
      'Custom telemedicine software removes the ceiling: the platform is built around the care model, the EHR, the security requirements, and the people using it, not the other way around.',
    servicesDescription:
      'Beyond telemedicine software - the healthcare platforms, mobile apps, data, AI, and security services that help Chicago care teams deliver virtual care.',
    differentiators: [
      { title: 'Healthcare IT Engineers', description: 'Teams that already know HL7/FHIR, PHI handling, clinical workflows, and consent flows, so discovery starts from industry context, not zero.' },
      { title: 'Integration-Ready', description: 'EHR/EMR (HL7/FHIR), e-prescribing, labs, payments, and identity (SSO) designed in from the start.' },
      { title: 'Multi-Site Ready', description: 'Locations, providers, schedules, and reporting across Chicagoland in one system, with consistent workflows at every site.' },
      { title: 'Built for Your Care Model', description: 'Your visit types, your triage, your documentation, your intake; the platform adapts to clinical practice.' },
    ],
    process: [
      { number: '01', title: 'Discovery & Clinical Scope', description: 'Care model, visit types, PHI flows, systems, data, and applicable requirements audit. The engagement begins with a free scoping call. Deliverable: scope plus integration and compliance map.' },
      { number: '02', title: 'Design & Data Model', description: 'Patient, visit, and order data model plus UX for clinicians and patients. Deliverable: architecture plus prototype.' },
      { number: '03', title: 'Build in Sprints', description: 'Agile delivery with working increments. Deliverable: usable releases each sprint.' },
      { number: '04', title: 'Integrate & Test', description: 'EHR/EMR (HL7/FHIR), e-Rx, payments, and portals wired and validated with representative data and real operating scenarios, security testing included. Deliverable: tested integrations plus sign-off.' },
      { number: '05', title: 'Launch & Support', description: 'Final validation, data preservation during migration, cutover and fallback procedures, go-live, clinician onboarding, and ongoing evolution of the platform. Deliverable: monitoring under the agreed SLA plus roadmap.' },
    ],
    faq: [
      { question: 'What does telemedicine software development include, and how is it different from a white-label platform or a video tool?', answer: 'Telemedicine software development means building the platform around how you deliver care: visit types, intake, documentation, and integrations. White-label products provide standardized workflows under your brand, while generic video tools focus mainly on communication rather than clinical operations. We develop custom telemedicine software when those options do not support the required care model, integrations, or workflows.' },
      { question: 'What kind of telemedicine software can you build?', answer: 'Video visit platforms, remote patient monitoring, patient and provider portals, scheduling, telehealth mobile apps, and EHR integrations. Most projects combine several modules into one platform.' },
      { question: 'Can you integrate with our EHR/EMR?', answer: 'Yes. We build HL7 and FHIR interfaces with visit write-back, so notes, orders, billing data, and documents land in the EHR instead of being re-keyed at every site.' },
      { question: 'Is the software HIPAA compliant?', answer: 'There is no official HIPAA certification for software, so claims of HIPAA certification should be evaluated carefully. What we do: build on HIPAA-aligned architecture, encryption in transit and at rest, audit logging, role-based access control, and a BAA path on HIPAA-eligible cloud services, and support your compliance program. Final responsibility for compliance stays with the covered entity; we build so the software never becomes the weak point.' },
      { question: 'Can virtual and in-person visits run in one system?', answer: 'Yes, and for a multi-site network that is the point. One scheduling layer handles both visit types, both write back to the same EHR, and every location follows the same process. Hybrid days stop requiring two booking systems, and network-wide reporting finally adds up.' },
      { question: 'How long does a telemedicine platform take to build?', answer: 'A first working release usually lands in 3 to 6 months, depending on scope and the depth of EHR integration. Multi-site rollouts are staged: one location validates the platform, then the rest onboard on a schedule. You get a milestone plan after scoping.' },
      { question: 'Can you take over or rebuild an existing telehealth product?', answer: 'Yes. We take over codebases, rebuild legacy telehealth products, and migrate off white-label platforms in stages, keeping the old system running until the new one is validated, so care delivery never pauses. The migration plan includes preserving data and documented cutover and fallback procedures.' },
      { question: 'How do we start?', answer: 'With a free scoping call. Our telemedicine software development services in Chicago begin with your current operation: we map visit types, locations, integrations, and PHI flows, then send an estimate with a milestone plan.' },
    ],
    finalTitle: 'Build Telemedicine Into Your Operations in Chicago',
    finalDescription:
      "Tell us what you want to build: virtual visits, remote monitoring, a patient portal, or a full platform. We'll scope it with engineers who know healthcare.",
  }),
  houston: buildCityPage({
    citySlug: 'houston',
    cityName: 'Houston',
    heading: 'Telemedicine Software Development Company in Houston',
    description:
      'In a metro as large as Houston, distance can determine whether patients can access care. Syntecho develops custom telemedicine software that helps close that gap through virtual visits, remote monitoring, patient portals, and mobile apps built on HIPAA-aligned architecture.',
    bullets: [
      'Video visits, scheduling, intake, and patient portals built around your care workflows',
      'EHR/EMR integration (HL7/FHIR) and e-prescribing designed in from day one',
      'Built for reach: satellite locations, home-based patients, mobile teams, and distributed workforces in one platform',
    ],
    trustStats: [
      { value: '50+ - Healthcare & Telehealth Systems Built', valueClassName: 'text-xl md:text-2xl' },
      { value: 'Custom-Fit - Your Care Model, Your Workflows', valueClassName: 'text-base md:text-lg' },
      { value: 'Integrations - EHR/EMR - HL7/FHIR - e-Rx', valueClassName: 'text-base md:text-lg' },
      { value: 'HIPAA-Aligned - Encryption - Audit Logs - BAA-Ready', valueClassName: 'text-base md:text-lg' },
    ],
    trustLine:
      'Care in Houston spans one of the largest metro areas in the country. We build telemedicine platforms that extend care across it.',
    painDescription:
      'Most healthcare organizations start with a white-label telehealth product or a generic video tool. It works until distance, no-shows, dispersed locations, and limited staffing expose gaps that standard platforms may not be designed to address. Here is where that ceiling costs you.',
    painItems: [
      { title: 'Distance turns into no-shows.', description: 'Follow-up appointments across the metro can require hours of driving, so patients may skip them, while a generic tool may not provide the workflows needed to bring the visit to them.' },
      { title: 'Documentation lives outside the visit.', description: "Notes, orders, follow-ups, and billing codes are re-entered into the EHR by hand because the telehealth tool doesn't write back." },
      { title: "Scheduling, video, portal, and billing don't talk.", description: 'Patients juggle links and logins, and staff reconcile four systems by hand while no-shows slip through the gaps.' },
      { title: 'Distributed teams are harder to support consistently.', description: 'Satellite clinics and workforce health programs need virtual care that also handles intake, documentation, scheduling, and reporting - capabilities that a consumer video tool is not designed to provide.' },
    ],
    painFooter:
      'Custom telemedicine software removes the ceiling: the platform is built around the care model, the EHR, the security requirements, and the people using it, not the other way around.',
    servicesDescription:
      'Beyond telemedicine software - the healthcare platforms, mobile apps, data, AI, and security services that help Houston care teams deliver virtual care.',
    differentiators: [
      { title: 'Healthcare IT Engineers', description: 'Teams that already understand HL7/FHIR, PHI handling, clinical workflows, and consent flows, so discovery begins with industry context rather than from scratch.' },
      { title: 'Integration-Ready', description: 'EHR/EMR (HL7/FHIR), e-prescribing, labs, payments, and identity (SSO) designed in from the start.' },
      { title: 'Built for Reach', description: 'Satellite locations, home-based patients, mobile teams, and distributed workforces across Greater Houston in one platform with consistent workflows.' },
      { title: 'Built for Your Care Model', description: 'Your visit types, your triage, your documentation, your intake; the platform adapts to clinical practice.' },
    ],
    process: [
      { number: '01', title: 'Discovery & Clinical Scope', description: 'Care model, visit types, PHI flows, systems, data, and applicable requirements audit. The engagement begins with a free scoping call. Deliverable: scope plus integration and compliance map.' },
      { number: '02', title: 'Design & Data Model', description: 'Patient, visit, and order data model plus UX for clinicians and patients. Deliverable: architecture plus prototype.' },
      { number: '03', title: 'Build in Sprints', description: 'Agile delivery with working increments. Deliverable: usable releases each sprint.' },
      { number: '04', title: 'Integrate & Test', description: 'EHR/EMR (HL7/FHIR), e-Rx, payments, and portals wired and validated with representative data and real operating scenarios, with security testing included. Deliverable: tested integrations plus sign-off.' },
      { number: '05', title: 'Launch & Support', description: 'Final validation, data preservation during migration, cutover and fallback procedures, go-live, clinician onboarding, and ongoing platform development. Deliverable: monitoring under the agreed SLA plus roadmap.' },
    ],
    faq: [
      { question: 'What does telemedicine software development include, and how is it different from a white-label platform or a video tool?', answer: 'Telemedicine software development means building the platform around how you deliver care: visit types, intake, documentation, and integrations. White-label products provide standardized workflows under your brand, while generic video tools focus mainly on communication rather than clinical operations. We develop custom telemedicine software when those options do not support the required care model, integrations, or workflows.' },
      { question: 'What kind of telemedicine software can you build?', answer: 'Video visit platforms, remote patient monitoring, patient and provider portals, scheduling, telehealth mobile apps, and EHR integrations. Most projects combine several modules into one platform.' },
      { question: 'Can you integrate with our EHR/EMR?', answer: 'Yes. We build HL7 and FHIR interfaces with visit write-back, so notes, orders, billing data, and documents land in the EHR no matter where the visit happened.' },
      { question: 'Is the software HIPAA compliant?', answer: 'There is no official HIPAA certification for software. What we do instead is build on HIPAA-aligned architecture, with encryption in transit and at rest, audit logging, role-based access control, and a BAA path on HIPAA-eligible cloud services, while supporting your compliance program. Final responsibility remains with the covered entity; we build the software so it never becomes the weak point.' },
      { question: 'Can the platform serve patients and teams across a large metro area?', answer: 'Yes. That is exactly what the platform is designed to do. One platform can support clinic visits, satellite locations, home-based patients, and distributed workforces, with consistent intake, documentation, scheduling, and reporting across every setting. Occupational health programs can use the same infrastructure, giving distributed teams consistent access to virtual care without a separate tool.' },
      { question: 'How long does a telemedicine platform take to build?', answer: 'A first working release usually lands in 3 to 6 months, depending on scope and the depth of EHR integration. Access-focused features such as mobile apps and remote monitoring can be delivered in later phases once the core platform has been validated. You receive a milestone plan after scoping.' },
      { question: 'Can you take over or rebuild an existing telehealth product?', answer: 'Yes. We take over codebases, rebuild legacy telehealth products, and migrate away from white-label platforms in stages, keeping the existing system running until the new one is validated so care delivery never pauses. The migration plan includes data preservation and documented cutover and fallback procedures.' },
      { question: 'How do we start?', answer: 'With a free scoping call. Our telemedicine software development services in Houston start with the people and locations you need to reach: we map visit types, locations, integrations, and PHI flows, then send an estimate with a milestone plan.' },
    ],
    finalTitle: 'Build Telemedicine That Reaches Every Patient in Houston',
    finalDescription:
      "Tell us what you want to build: virtual visits, remote monitoring, a patient portal, or a full platform. We'll scope it with engineers who know healthcare.",
  }),
  cleveland: buildCityPage({
    citySlug: 'cleveland',
    cityName: 'Cleveland',
    heading: 'Telemedicine Software Development Company in Cleveland',
    description:
      'Cleveland care teams often operate with lean staffing, and every additional tool can create more coordination work instead of reducing it. Syntecho develops custom telemedicine software that earns its place by bringing virtual visits, scheduling, reminders, and EHR write-back into one platform your staff can use every day, built on HIPAA-aligned architecture.',
    bullets: [
      'Video visits, scheduling, intake, and patient portals built around your care workflows',
      'EHR/EMR integration (HL7/FHIR) and e-prescribing designed in from day one',
      'Scoped around payback: we start with the workflows that consume the most staff time',
    ],
    trustStats: [
      { value: '50+ - Healthcare & Telehealth Systems Built', valueClassName: 'text-xl md:text-2xl' },
      { value: 'Custom-Fit - Your Care Model, Your Workflows', valueClassName: 'text-base md:text-lg' },
      { value: 'Integrations - EHR/EMR - HL7/FHIR - e-Rx', valueClassName: 'text-base md:text-lg' },
      { value: 'HIPAA-Aligned - Encryption - Audit Logs - BAA-Ready', valueClassName: 'text-base md:text-lg' },
    ],
    trustLine:
      'In a city where healthcare sets the standard, care teams still run lean. We build telemedicine platforms that remove work instead of adding another tool to manage.',
    painDescription:
      'Most healthcare organizations start with a white-label telehealth product or a generic video tool. It works until subscriptions accumulate, workarounds multiply, reports no longer align, and staff still coordinate visits manually. Here is where those limitations begin to cost you.',
    painItems: [
      { title: 'You pay for tools that only partially fit.', description: 'Video, scheduling, reminders, and intake may each live in a separate subscription, leaving staff to bridge the gaps manually.' },
      { title: 'Documentation lives outside the visit.', description: "Notes, orders, follow-ups, and billing codes are re-entered into the EHR by hand because the telehealth tool doesn't write back." },
      { title: "Scheduling, video, portal, and billing don't talk.", description: 'Patients juggle links and logins, and staff reconcile four systems by hand while no-shows slip through the gaps.' },
      { title: 'Coordination reduces clinical capacity.', description: 'Front-desk staff and clinicians spend hours managing links, confirmations, rescheduling, and re-entering notes instead of supporting patient care.' },
    ],
    painFooter:
      'Custom telemedicine software removes the ceiling: the platform is built around the care model, the EHR, the security requirements, and the people using it, not the other way around.',
    servicesDescription:
      'Beyond telemedicine software - the healthcare platforms, mobile apps, data, AI, and security services that help Cleveland care teams deliver virtual care.',
    differentiators: [
      { title: 'Healthcare IT Engineers', description: 'Teams that already understand HL7/FHIR, PHI handling, clinical workflows, and consent flows, so discovery begins with industry context rather than from scratch.' },
      { title: 'Integration-Ready', description: 'EHR/EMR (HL7/FHIR), e-prescribing, labs, payments, and identity (SSO) designed in from the start.' },
      { title: 'Scoped Around Payback', description: 'Discovery ranks workflows by the staff time they consume, so development begins where the platform can deliver operational value first.' },
      { title: 'Built for Your Care Model', description: 'Your visit types, your triage, your documentation, your intake; the platform adapts to clinical practice.' },
    ],
    process: [
      { number: '01', title: 'Discovery & Clinical Scope', description: 'Care model, visit types, PHI flows, systems, data, and applicable requirements audit. The engagement begins with a free scoping call. Deliverable: scope plus integration and compliance map.' },
      { number: '02', title: 'Design & Data Model', description: 'Patient, visit, and order data model plus UX for clinicians and patients. Deliverable: architecture plus prototype.' },
      { number: '03', title: 'Build in Sprints', description: 'Agile delivery with working increments. Deliverable: usable releases each sprint.' },
      { number: '04', title: 'Integrate & Test', description: 'EHR/EMR (HL7/FHIR), e-Rx, payments, and portals wired and validated with representative data and real operating scenarios, with security testing included. Deliverable: tested integrations plus sign-off.' },
      { number: '05', title: 'Launch & Support', description: 'Final validation, data preservation during migration, cutover and fallback procedures, go-live, clinician onboarding, and ongoing platform development. Deliverable: monitoring under the agreed SLA plus roadmap.' },
    ],
    faq: [
      { question: 'What does telemedicine software development include, and how is it different from a white-label platform or a video tool?', answer: 'Telemedicine software development means building the platform around how you deliver care: visit types, intake, documentation, and integrations. White-label products provide standardized workflows under your brand, while video tools focus primarily on communication rather than clinical operations. We develop custom telemedicine software when those options do not support the required care model, integrations, or workflows. When an off-the-shelf solution meets the requirements, we will recommend keeping it.' },
      { question: 'What kind of telemedicine software can you build?', answer: 'Video visit platforms, remote patient monitoring, patient and provider portals, scheduling, telehealth mobile apps, and EHR integrations. Most projects combine several modules into one platform.' },
      { question: 'Can you integrate with our EHR/EMR?', answer: 'Yes. We build HL7 and FHIR interfaces with visit write-back, so notes, orders, billing data, and documents flow into the EHR instead of requiring staff to enter them twice.' },
      { question: 'Is the software HIPAA compliant?', answer: 'There is no official HIPAA certification for software. What we do is build on HIPAA-aligned architecture, with encryption in transit and at rest, audit logging, role-based access control, and a BAA path on HIPAA-eligible cloud services, while supporting your compliance program. Final responsibility remains with the covered entity; we build the software so it never becomes the weak point.' },
      { question: 'How do we know a custom telemedicine platform will pay off?', answer: 'We evaluate the business case using operational data rather than assumptions. Scoping begins with the time your staff spends coordinating visits and the telehealth subscriptions you already pay for. We then rank workflows by their operational cost and prioritize the areas where the platform can create value first. You receive an estimate alongside those figures before committing, without relying on invented savings percentages.' },
      { question: 'How long does a telemedicine platform take to build?', answer: 'A first working release usually lands in 3 to 6 months, depending on scope and the depth of EHR integration. We sequence development so the first release reduces real coordination work rather than delaying value until the full platform is complete. You receive a milestone plan after scoping.' },
      { question: 'Can you take over or rebuild an existing telehealth product?', answer: 'Yes. We take over codebases, rebuild legacy telehealth products, and migrate away from white-label platforms in stages. The existing system remains operational until the new one is validated, so care delivery never pauses. The migration plan includes data preservation and documented cutover and fallback procedures.' },
      { question: 'How do we start?', answer: "With a free scoping call. Our telemedicine software development services in Cleveland start from what the platform should take off your team's plate: we map visit types, integrations, PHI flows, and current tooling, then send an estimate with a milestone plan." },
    ],
    finalTitle: 'Build Telemedicine Software That Delivers Operational Value in Cleveland',
    finalDescription:
      'Tell us what you want to build and what it should replace: virtual visits, remote monitoring, a patient portal, or a full platform. We will scope the project around the areas with the clearest operational value.',
  }),
  dallas: buildCityPage({
    citySlug: 'dallas',
    cityName: 'Dallas',
    heading: 'Telemedicine Software Development Company in Dallas',
    description:
      'Dallas healthcare companies often expand beyond a single market, while many white-label telehealth platforms are designed around a fixed operating model. Syntecho develops custom telemedicine software for expansion: one platform for visits, workflows, integrations, and data that supports the next market and the next state, built on HIPAA-aligned architecture.',
    bullets: [
      'Video visits, scheduling, intake, and patient portals built around your care workflows',
      'EHR/EMR integration (HL7/FHIR) and e-prescribing designed in from day one',
      'Built to expand: new markets, states, service lines, and payer configurations on one platform and codebase',
    ],
    trustStats: [
      { value: '50+ - Healthcare & Telehealth Systems Built', valueClassName: 'text-xl md:text-2xl' },
      { value: 'Custom-Fit - Your Care Model, Your Workflows', valueClassName: 'text-base md:text-lg' },
      { value: 'Integrations - EHR/EMR - HL7/FHIR - e-Rx', valueClassName: 'text-base md:text-lg' },
      { value: 'Multi-State Ready - State-Specific Rules by Design - HIPAA-Aligned', valueClassName: 'text-base md:text-lg' },
    ],
    trustLine:
      'Expansion is common here: another market this year, another state the next. We build the telemedicine platform that supports that growth.',
    painDescription:
      'Most healthcare organizations start with a white-label telehealth product configured around a single market. It works until the second metro, the next state, a new service line, or a new payer contract. Here is where that ceiling begins to cost you.',
    painItems: [
      { title: 'Every new market can create new workarounds.', description: 'Each state has its own telehealth rules and payer landscape, and a standardized platform may not be designed to vary by state.' },
      { title: 'Documentation lives outside the visit.', description: "Notes, orders, follow-ups, and billing codes are re-entered into the EHR by hand because the telehealth tool doesn't write back." },
      { title: "Scheduling, video, portal, and billing don't talk.", description: 'Patients juggle links and logins, and staff reconcile four systems by hand while no-shows slip through the gaps.' },
      { title: 'New service lines may not fit a standardized template.', description: 'Behavioral health, urgent care, chronic care, and specialty programs each need their own intake and visit flows, while a standard product may provide only one.' },
    ],
    painFooter:
      'Custom telemedicine software removes the ceiling: the platform is built around the care model, the EHR, the security requirements, and the people using it, not the other way around.',
    servicesDescription:
      'Beyond telemedicine software - the healthcare platforms, mobile apps, data, AI, and security services that help Dallas care teams deliver virtual care.',
    differentiators: [
      { title: 'Healthcare IT Engineers', description: 'Teams that already understand HL7/FHIR, PHI handling, clinical workflows, and consent flows, so discovery begins with industry context rather than from scratch.' },
      { title: 'Integration-Ready', description: 'EHR/EMR (HL7/FHIR), e-prescribing, labs, payments, and identity (SSO) designed in from the start.' },
      { title: 'Built for Expansion', description: 'Markets, states, service lines, and payer configurations modeled in the architecture, so the next launch is configuration, not a rebuild.' },
      { title: 'Built for Your Care Model', description: 'Your visit types, your triage, your documentation, your intake; the platform adapts to clinical practice.' },
    ],
    process: [
      { number: '01', title: 'Discovery & Clinical Scope', description: 'Care model, visit types, PHI flows, systems, data, and applicable requirements audit. The engagement begins with a free scoping call. Deliverable: scope plus integration and compliance map.' },
      { number: '02', title: 'Design & Data Model', description: 'Patient, visit, and order data model plus UX for clinicians and patients. Deliverable: architecture plus prototype.' },
      { number: '03', title: 'Build in Sprints', description: 'Agile delivery with working increments. Deliverable: usable releases each sprint.' },
      { number: '04', title: 'Integrate & Test', description: 'EHR/EMR (HL7/FHIR), e-Rx, payments, and portals wired and validated with representative data and real operating scenarios, with security testing included. Deliverable: tested integrations plus sign-off.' },
      { number: '05', title: 'Launch & Support', description: 'Final validation, data preservation during migration, cutover and fallback procedures, go-live, clinician onboarding, and ongoing platform development. Deliverable: monitoring under the agreed SLA plus roadmap.' },
    ],
    faq: [
      { question: 'What does telemedicine software development include, and how is it different from a white-label platform or a video tool?', answer: 'Telemedicine software development means building the platform around how you deliver care: visit types, intake, documentation, and integrations. White-label products provide standardized workflows under your brand, while generic video tools focus mainly on communication rather than clinical operations. We develop custom telemedicine software when those options do not support the required care model, integrations, or workflows. When an off-the-shelf solution meets the requirements, we will recommend keeping it.' },
      { question: 'What kind of telemedicine software can you build?', answer: 'Video visit platforms, remote patient monitoring, patient and provider portals, scheduling, telehealth mobile apps, and EHR integrations. Most projects combine several modules into one platform.' },
      { question: 'Can you integrate with our EHR/EMR?', answer: 'Yes. We build HL7 and FHIR interfaces with visit write-back, so notes, orders, billing data, and documents land in the EHR in every market where you operate.' },
      { question: 'Is the software HIPAA compliant?', answer: 'There is no official HIPAA certification for software. What we do is build on HIPAA-aligned architecture, with encryption in transit and at rest, audit logging, role-based access control, and a BAA path on HIPAA-eligible cloud services, while supporting your compliance program. Final responsibility remains with the covered entity; we build the software so it never becomes the weak point.' },
      { question: 'Can the platform support multiple states and service lines?', answer: 'Yes, when multi-state support is built into the initial data model, which is how we approach development. State-specific telehealth rules, consent requirements, payer differences, and visit-type restrictions are handled through configuration, while new service lines receive their own intake and visit flows on the same codebase. Physician licensing across states remains your responsibility; the platform enforces the rules you operate under but does not replace legal review.' },
      { question: 'How long does a telemedicine platform take to build?', answer: 'A first working release is usually delivered within 3 to 6 months, depending on scope and the depth of EHR integration. Multi-state support is an architecture decision, so it goes into the data model in the first phase even if you launch in one market; adding a state later is then configuration, not surgery. You receive a milestone plan after scoping.' },
      { question: 'Can you take over or rebuild an existing telehealth product?', answer: 'Yes. We take over codebases, rebuild legacy telehealth products, and migrate away from white-label platforms in stages, keeping the existing system operational until the new one is validated so care delivery never pauses. The migration plan includes data preservation and documented cutover and fallback procedures.' },
      { question: 'How do we start?', answer: 'With a free scoping call. Our telemedicine software development services in Dallas begin with your expansion plans: we map visit types, markets, integrations, and PHI flows, then send an estimate with a milestone plan.' },
    ],
    finalTitle: 'Build a Telemedicine Platform for Your Next Market, Starting in Dallas',
    finalDescription:
      'Tell us what you want to build and where you plan to expand: virtual visits, remote monitoring, a patient portal, or a full platform. We will scope it to support your next market, not just the current one.',
  }),
} satisfies Record<string, TelemedicineSoftwareDevelopmentPageConfig>
