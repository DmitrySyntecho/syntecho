export const mobileAppDevelopmentFintechFaqs = [
  {
    question: 'How do you approach security for a fintech app?',
    answer:
      'Security requirements are defined from the app’s money flows, data flows, user roles, integrations, and risk profile. Depending on the scope, controls may include encryption in transit and at rest, biometrics, MFA, secure storage, certificate pinning, device checks, audit logging, and fraud-detection integrations. The final control set is confirmed during architecture, threat modeling, and security planning.',
  },
  {
    question: 'How do you support PCI DSS, SOC 2, and KYC/AML requirements?',
    answer:
      'We can plan and implement application-level controls, data flows, integrations, logging, documentation, and operational requirements that support the applicable PCI DSS, SOC 2, and KYC/AML scope. Certification or compliance status depends on the wider organization, infrastructure, vendors, policies, and audit process, so responsibilities are confirmed during discovery and contract review.',
  },
  {
    question: 'How do you prepare for App Store and Google Play financial app review?',
    answer:
      'We plan for privacy disclosures, data handling, account requirements, permissions, financial claims, licensing information, and submission materials from the start. We also coordinate submission and respond to review feedback. Final approval is controlled by Apple and Google, but early planning helps reduce avoidable delays.',
  },
  {
    question: 'What fintech apps do you build?',
    answer:
      'We develop banking and neobank apps, payment and wallet products, trading and investment apps, and lending or personal-finance applications. Features may include account management, onboarding, transfers, payments, portfolios, market data, budgeting, and lending workflows, with security, integration, and applicable compliance requirements defined for each project.',
  },
  {
    question: 'Can you integrate payments and banking (Plaid, Stripe, BaaS)?',
    answer:
      'We can integrate with payment and banking providers such as Plaid, Stripe, banking-as-a-service platforms, card networks, and ACH services through available APIs. The implementation depends on provider access, geography, account structure, authentication, compliance responsibilities, and supported workflows. Syntecho builds the application and integrations rather than operating a bank or holding customer funds.',
  },
  {
    question: 'Native or cross-platform for fintech?',
    answer:
      'It depends on the app and its security requirements. Native development with Swift or Kotlin provides the deepest access to platform security features, while React Native or Flutter can support both platforms from a shared codebase. For fintech products, the decision often balances security depth, performance, delivery speed, maintenance, and budget, so we recommend the approach that best fits the product.',
  },
  {
    question: 'How do you plan for transaction volume and peak load?',
    answer:
      'We define expected transaction patterns, concurrency, provider limits, latency targets, failure scenarios, and recovery requirements during architecture. Load testing, monitoring, idempotency, retries, queueing, and capacity planning are applied where appropriate. Actual production capacity still depends on the broader backend architecture, external providers, infrastructure, and agreed operating model.',
  },
  {
    question: 'How do we start?',
    answer:
      'Start with a free consultation, with an NDA available on request. Tell us about your users, financial workflows, how money and data move through the product, required integrations, target markets, and delivery requirements. Senior engineers will help define the initial architecture, security considerations, applicable compliance responsibilities, and implementation approach before we prepare a proposal. We respond within one business day.',
  },
]
