export const mobileAppDevelopmentHealthcareFaqs = [
  {
    question: 'How do you approach HIPAA requirements for healthcare apps?',
    answer:
      'We assess whether the app handles PHI, how data moves through the system, and what role each party plays. Where HIPAA applies, the scope may include encryption, secure storage, access controls, audit logging, approved services, documentation, and BAA coordination. Compliance depends on the full operational environment, policies, vendors, and implementation, so requirements are confirmed during discovery rather than guaranteed by the app alone.',
  },
  {
    question: 'How do you prepare for App Store and Google Play review?',
    answer:
      'We plan for privacy disclosures, data handling, account requirements, medical or health claims, permissions, and submission materials from the start. We also coordinate submission and respond to review feedback. Final approval is controlled by Apple and Google, but early planning helps reduce avoidable delays.',
  },
  {
    question: 'Can you integrate with our EHR?',
    answer:
      'We can integrate with an existing EHR or clinical system through available APIs and interfaces, including FHIR or HL7 where supported. The implementation depends on system access, vendor documentation, authentication, data permissions, testing environments, and the agreed read or write workflows. We connect to the existing system rather than building or replacing the EHR.',
  },
  {
    question: 'What types of healthcare mobile apps can you build?',
    answer:
      'We develop patient apps, provider and clinician tools, telehealth products, and remote patient monitoring applications. Features may include scheduling, reminders, records access, communication, video visits, device integrations, and care-team workflows, with privacy, security, accessibility, and integration requirements defined for each project.',
  },
  {
    question: 'Can a Business Associate Agreement be arranged?',
    answer:
      'A BAA can be discussed when Syntecho’s contractual role, access to PHI, and service responsibilities make one applicable. The required structure depends on the parties, data flows, subcontractors, hosting, and scope, so it is confirmed during discovery and contract review.',
  },
  {
    question: 'Native or cross-platform for health apps?',
    answer:
      'It depends on the product requirements. Native development with Swift or Kotlin offers deep access to platform and device capabilities, while React Native or Flutter can support coordinated delivery across platforms from a shared codebase. The decision should consider health-framework access, device integrations, performance, security, maintenance, and rollout plans.',
  },
  {
    question: 'Is my app a regulated medical device (SaMD)?',
    answer:
      'Some software functions may fall under FDA oversight depending on their intended use, risk, and role in diagnosis, treatment, or clinical decision-making. This should be assessed early with qualified regulatory and legal specialists. We can identify product and technical questions during discovery, but we do not provide regulatory classification or approval assurances.',
  },
  {
    question: 'How do we start?',
    answer:
      'Start with a free healthcare app consultation. Tell us about the users, workflows, patient data, integrations, devices, and delivery requirements. Senior engineers will help define the initial architecture, security considerations, and implementation approach before we prepare a proposal. We respond within one business day.',
  },
]
