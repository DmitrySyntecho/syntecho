import { BarChart3, Bot, Briefcase, Building2, Cloud, LifeBuoy, Shield } from 'lucide-react';
import type { ITSecurityServicesPageConfig } from '@/components/it-security-services/it-security-services-page';

const ctaLabel = 'Talk to Us About Your Security';
const ctaMicrocopy = 'Security assessments · Compliance-ready · Free scoping';

const commonQuestion1 =
  'What do IT security services include, and how are they different from your software development or AI work?';
const commonAnswer1 =
  'Security services reduce and manage risk: assessment, authorized testing, hardening, compliance readiness, and monitoring. Software development builds your application. AI work puts AI into a product or a process. Security here is not building your product, and it is not a general IT helpdesk.';

const commonQuestion4 = "Can you guarantee we won't be breached?";
const commonAnswer4 =
  'No, and treat any provider that does with caution. Nobody can honestly promise unhackable or one hundred percent secure. We reduce risk through layered controls, explain what each layer covers and what it does not, and leave invented percentages out of it.';

const commonQuestion7 = 'What are your security credentials?';
const commonAnswer7 =
  'We state only what can be verified. Our security work follows OWASP and NIST guidance where applicable, and any certifications, partnerships, or individual credentials are shared only when they can be confirmed.';

const commonQuestion8 = 'How do we start?';
const commonAnswer8 =
  'Start with a free scoping call, then a risk assessment. You receive prioritized findings and a remediation plan you can act on, whether or not the remediation work runs through us.';

const newYorkTechStack = {
  title: 'Tech Stack',
  tabs: [
    {
      label: 'Assessment / Testing',
      items: ['OWASP guidance', 'Burp Suite', 'Nessus and Qualys', 'scoped testing tooling'],
    },
    { label: 'Secure SDLC', items: ['SAST', 'DAST', 'dependency and secret scanning', 'SonarQube'] },
    { label: 'Cloud Security', items: ['AWS', 'Azure', 'and GCP security', 'CSPM', 'hardening baselines'] },
    { label: 'Identity & Access', items: ['IAM', 'SSO', 'MFA', 'least privilege', 'secrets management'] },
    { label: 'Monitoring / Detection', items: ['SIEM', 'EDR', 'log management', 'alerting'] },
    { label: 'Compliance / GRC', items: ['SOC 2', 'ISO 27001', 'HIPAA', 'NYDFS Part 500 mapping'] },
  ],
};

const chicagoTechStack = {
  title: 'Tech Stack',
  tabs: [
    {
      label: 'Assessment / Testing',
      items: ['OWASP guidance', 'Burp Suite', 'Nessus and Qualys', 'scoped testing tooling'],
    },
    { label: 'Secure SDLC', items: ['SAST', 'DAST', 'dependency and secret scanning', 'SonarQube'] },
    { label: 'Cloud Security', items: ['AWS', 'Azure', 'and GCP security', 'CSPM', 'hardening baselines'] },
    { label: 'Identity & Access', items: ['IAM', 'SSO', 'MFA', 'least privilege', 'secrets management'] },
    { label: 'Monitoring / Detection', items: ['SIEM', 'EDR', 'log management', 'alerting'] },
    { label: 'Compliance / GRC', items: ['SOC 2', 'ISO 27001', 'PCI', 'CMMC mapping'] },
  ],
};

const houstonTechStack = {
  title: 'Tech Stack',
  tabs: [
    {
      label: 'Assessment / Testing',
      items: ['OWASP guidance', 'Burp Suite', 'Nessus and Qualys', 'scoped testing tooling'],
    },
    { label: 'Secure SDLC', items: ['SAST', 'DAST', 'dependency and secret scanning', 'SonarQube'] },
    {
      label: 'Cloud & OT Security',
      items: ['AWS', 'Azure', 'and GCP security', 'CSPM', 'OT and ICS segmentation', 'hardening baselines'],
    },
    { label: 'Identity & Access', items: ['IAM', 'SSO', 'MFA', 'least privilege', 'secrets management'] },
    { label: 'Monitoring / Detection', items: ['SIEM', 'EDR', 'log management', 'alerting'] },
    { label: 'Compliance / GRC', items: ['SOC 2', 'ISO 27001', 'IEC 62443 for OT', 'NIST mapping'] },
  ],
};

const clevelandTechStack = {
  title: 'Tech Stack',
  tabs: [
    {
      label: 'Assessment / Testing',
      items: ['OWASP guidance', 'Burp Suite', 'Nessus and Qualys', 'scoped testing tooling'],
    },
    { label: 'Secure SDLC', items: ['SAST', 'DAST', 'dependency and secret scanning', 'SonarQube'] },
    { label: 'Cloud Security', items: ['AWS', 'Azure', 'and GCP security', 'CSPM', 'hardening baselines'] },
    { label: 'Identity & Access', items: ['IAM', 'SSO', 'MFA', 'least privilege', 'secrets management'] },
    { label: 'Monitoring / Detection', items: ['SIEM', 'EDR', 'log management', 'alerting'] },
    { label: 'Compliance / GRC', items: ['SOC 2', 'ISO 27001', 'customer security-review mapping'] },
  ],
};

const dallasTechStack = {
  title: 'Tech Stack',
  tabs: [
    {
      label: 'Assessment / Testing',
      items: ['OWASP guidance', 'Burp Suite', 'Nessus and Qualys', 'scoped testing tooling'],
    },
    { label: 'Secure SDLC', items: ['SAST', 'DAST', 'dependency and secret scanning', 'SonarQube'] },
    { label: 'Cloud Security', items: ['AWS', 'Azure', 'and GCP security', 'CSPM', 'hardening baselines'] },
    { label: 'Identity & Access', items: ['IAM', 'SSO', 'MFA', 'least privilege', 'secrets management'] },
    { label: 'Monitoring / Detection', items: ['SIEM', 'EDR', 'log management', 'alerting'] },
    { label: 'Compliance / GRC', items: ['SOC 2', 'ISO 27001', 'PCI mapping across entities'] },
  ],
};

const caseStudiesBlock = {
  title: 'See How We Help Teams Reduce Security Risk',
  description:
    'Explore Syntecho case studies to see how assessments, remediation, secure delivery, and compliance-ready engineering come together in real engagements.',
  href: '/work',
  ctaLabel: 'View Case Studies',
} satisfies NonNullable<ITSecurityServicesPageConfig['caseStudy']>;

const cityTrustStats = [
  { value: '50+  Projects Delivered', valueClassName: 'text-xl md:text-2xl' },
  { value: 'Monitoring & Incident Response', valueClassName: 'text-base md:text-lg' },
  { value: 'End-to-End  Monitoring · Endpoint · Pentest · IR', valueClassName: 'text-base md:text-lg' },
  { value: 'Compliance-Aware  SOC 2 · HIPAA · PCI DSS', valueClassName: 'text-base md:text-lg' },
];

function securityServices(citySlug: string, cityName: string) {
  return [
    {
      title: 'IT Consulting',
      description: 'Assess technology risks and define security priorities, infrastructure improvements, and a practical modernization roadmap.',
      href: `/it-consulting/${citySlug}`,
      icon: Briefcase,
    },
    {
      title: 'IT Services',
      description: 'Maintain secure infrastructure, business applications, integrations, monitoring, and everyday technology operations.',
      href: `/it-services/${citySlug}`,
      icon: LifeBuoy,
    },
    {
      title: 'Cloud Migration',
      description: 'Move applications and data to secure, scalable cloud environments with appropriate access and protection controls.',
      href: `/cloud-migration/${citySlug}`,
      icon: Cloud,
    },
    {
      title: 'Enterprise Software Development',
      description: 'Build organization-wide systems with security, reliability, and data protection integrated into their architecture.',
      href: `/enterprise-software-development/${citySlug}`,
      icon: Building2,
    },
    {
      title: 'Software Consulting',
      description: 'Plan secure application architecture, modernization initiatives, technical requirements, and implementation strategies.',
      href: `/software-consulting/${citySlug}`,
      icon: Briefcase,
    },
    {
      title: 'IT Outsourcing',
      description: `Extend internal teams with specialists who can maintain, monitor, and improve secure business technology systems for ${cityName.toLowerCase()} organizations.`,
      href: `/it-outsourcing/${citySlug}`,
      icon: Briefcase,
    },
  ];
}

function securityTechStack(config: {
  description: string;
  monitoring: string[];
  endpoint: string[];
  identity: string[];
  vuln: string[];
  incident: string[];
  compliance: string[];
}) {
  return {
    title: 'Tools and Practices',
    description: config.description,
    tabs: [
      { label: 'Monitoring', items: config.monitoring },
      { label: 'Endpoint / Network', items: config.endpoint },
      { label: 'Identity / Access', items: config.identity },
      { label: 'Vuln Mgmt / Pentest', items: config.vuln },
      { label: 'Incident Response', items: config.incident },
      { label: 'Compliance', items: config.compliance },
    ],
  };
}

function buildPage(config: ITSecurityServicesPageConfig): ITSecurityServicesPageConfig {
  return config;
}

export const itSecurityServicesCityPages = {
  orlando: buildPage({
    hero: {
      breadcrumbLabel: 'IT Security Services in Orlando',
      badge: 'IT Security Services · Orlando',
      heading: 'IT Security Services in Orlando',
      description:
        'Most small IT teams can keep systems running. Monitoring them and answering a customer\'s security questionnaire is a different job. Syntecho is an Orlando IT security company that runs monitoring and responds to incidents, so your security program does not depend on a stretched team.',
      bullets: [
        'Managed security and monitoring, with coverage and escalation defined in the SLA',
        'Endpoint and network protection, plus vulnerability management that tracks known gaps through remediation',
        'Incident response and compliance support',
      ],
      ctaLabel,
      ctaMicrocopy: 'IT security',
      trustStats: cityTrustStats,
      trustSummary:
        'Security is risk reduction, not a promise. We aim to find problems early, contain them quickly, and provide evidence you can review.',
    },
    trustLine:
      'Access to your systems and data is defined in the contract, with a DPA or BAA where required.',
    painPoints: {
      title: 'Where Security Gaps Open Up',
      description:
        'Picture a 90-person software firm whose customer asks for evidence of security controls and ongoing monitoring before renewal. The firm\'s two-person IT team runs antivirus and backups well, but no one consistently reviews alerts outside normal hours. A phishing incident last year took two days to understand. The work is good. The firm cannot yet prove its security posture.',
      items: [
        {
          title: 'Limited monitoring coverage.',
          description: 'Attacks do not keep business hours, so gaps in coverage can leave suspicious activity unreviewed.',
        },
        {
          title: 'Vulnerabilities go unpatched.',
          description: 'Scans find issues, but without a managed process the same findings show up again next quarter.',
        },
        {
          title: 'No incident response plan.',
          description: 'When something happens, people improvise, so containment is slow and the facts get lost.',
        },
        {
          title: 'Compliance is unproven.',
          description: 'A customer or auditor asks for evidence, and the answers live in a few people\'s memory rather than in documented controls.',
        },
      ],
      footer:
        'IT security in Orlando works best as a routine: defined monitoring coverage and a response plan people have practiced.',
    },
    services: {
      title: 'Cybersecurity & Technology Services in Orlando',
      description:
        'Beyond IT security services — the consulting, managed support, cloud, enterprise, software, and outsourcing capabilities that help Orlando businesses protect and modernize their technology environments.',
      items: securityServices('orlando', 'Orlando'),
    },
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'An Orlando IT Security Company',
          description:
            'Monitoring and remediation sit with one team, so findings can be tracked through remediation by the same delivery process.',
        },
        {
          title: 'Monitoring Coverage',
          description: 'Monitoring coverage and escalation rules are agreed in advance.',
        },
        {
          title: 'Compliance-Aware',
          description:
            'Controls and evidence are organized for SOC 2, HIPAA, or PCI DSS reviews. Your auditor makes the final call.',
        },
        {
          title: 'Incident Support',
          description: 'On-site help during an incident can be arranged when it is included in the contract.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'Our IT security process in Orlando has five stages, each ending with a deliverable you can review.',
      steps: [
        {
          number: '01',
          title: 'Security Assessment',
          description: 'We review current controls and the risks that matter most to your business. Deliverable: assessment and prioritized findings.',
        },
        {
          number: '02',
          title: 'Plan & Prioritize',
          description: 'We rank fixes and monitoring needs by risk and define owners and dates. Deliverable: security plan and roadmap.',
        },
        {
          number: '03',
          title: 'Deploy & Harden',
          description: 'We deploy monitoring and address prioritized gaps. Deliverable: deployed controls.',
        },
        {
          number: '04',
          title: 'Monitor & Respond',
          description: 'Monitoring and incident response run under the agreed SLA. Deliverable: monitoring with regular reports.',
        },
        {
          number: '05',
          title: 'Review & Improve',
          description: 'We periodically re-test and update controls as threats and systems change. Deliverable: review and updated posture.',
        },
      ],
    },
    techStack: securityTechStack({
      description: 'These are the security tools and practices we work with, selected to fit your environment.',
      monitoring: ['SIEM', 'EDR/XDR', 'alert triage'],
      endpoint: ['EDR such as CrowdStrike or SentinelOne', 'firewalls', 'NDR'],
      identity: ['SSO', 'MFA', 'IAM with Okta or Microsoft Entra', 'zero-trust access'],
      vuln: ['Scanning', 'penetration testing', 'patch management', 'remediation tracking'],
      incident: ['Containment', 'forensics', 'recovery', 'written playbooks'],
      compliance: ['SOC 2', 'HIPAA', 'PCI DSS assessments', 'evidence and audit support'],
    }),
    caseStudy: caseStudiesBlock,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        {
          question: 'What does security work include, and how is it different from IT support or outsourcing?',
          answer:
            'Security work focuses only on protection: managed security, monitoring, endpoint and network security, vulnerability management, incident response, and compliance assessments. IT support covers general IT and help desk, IT outsourcing is a way to hand over IT functions, and IT consulting is advice and planning.',
        },
        {
          question: 'What security services do you offer?',
          answer:
            'Managed security, monitoring, endpoint and network protection, vulnerability management and penetration testing, incident response, and security and compliance assessments. You can take the full set or start with one.',
        },
        {
          question: 'Do you guarantee we will not be breached?',
          answer:
            'No. No provider can guarantee that. Security reduces risk and improves how quickly issues can be identified and addressed. We monitor systems and respond according to the agreed coverage and response process.',
        },
        {
          question: 'Can you make us SOC 2, HIPAA, or PCI compliant?',
          answer:
            'We cannot promise compliance because it depends on your own processes and your auditor\'s judgment. We help implement controls, organize evidence, and work with your legal and audit contacts as you prepare for review.',
        },
        {
          question: 'Do you offer managed monitoring and incident response?',
          answer:
            'Yes. Monitoring coverage and incident response follow the agreed SLA and written playbooks for containment and recovery. Coverage and response times are defined in the SLA.',
        },
        {
          question: 'Do you work with local companies?',
          answer:
            'Yes. We work with SMBs and mid-market companies across Central Florida in healthcare, financial services, professional services, and other industries. On-site help during an incident can be arranged.',
        },
        {
          question: 'Can you take over security from our current provider or IT team?',
          answer:
            'Yes. We start with an assessment, then take over monitoring and controls in stages with your current team so responsibilities remain clear throughout the handover.',
        },
        {
          question: 'How do we start?',
          answer:
            'We start with a security assessment of your current environment. We then rank the findings, agree on a remediation plan, and deploy monitoring according to the agreed scope.',
        },
      ],
    },
    finalCta: {
      title: 'Secure Your Business in Orlando',
      description:
        'Tell us where you stand, whether you have no monitoring yet or a customer is asking for evidence. We will start with an assessment.',
      ctaLabel,
    },
  }),
  tampa: buildPage({
    hero: {
      breadcrumbLabel: 'IT Security Services in Tampa',
      badge: 'IT Security Services · Tampa',
      heading: 'IT Security Services in Tampa',
      description:
        'Many companies only learn how their security works when something goes wrong or when an insurer\'s renewal questionnaire asks for evidence. Syntecho provides monitoring and incident response for businesses that need answers before either happens, not after.',
      bullets: [
        'Managed security and monitoring, with coverage and escalation defined in the SLA',
        'Endpoint protection and email security designed around common attack paths',
        'Incident response and evidence for insurer or auditor reviews',
      ],
      ctaLabel,
      ctaMicrocopy: 'IT security',
      trustStats: cityTrustStats,
      trustSummary:
        'Our IT security services in Tampa cover monitoring and incident response first, because those are what most companies are missing.',
    },
    trustLine:
      'As a Tampa IT security company, we focus on reducing risk and improving response time, not on promises that breaches will not happen.',
    painPoints: {
      title: 'Where Security Gaps Open Up',
      description:
        'Picture a 70-person insurance agency. An attacker gets into one producer\'s mailbox and sends a client altered payment instructions. A phone call catches the issue before money moves. Then the harder questions arrive: how long was the attacker inside, and what else did they read? Mailbox logs only go back a week. Two months later, the carrier\'s cyber insurance renewal asks whether MFA and monitoring are in place, and the honest answer is only partly.',
      items: [
        {
          title: 'Limited monitoring coverage.',
          description: 'Suspicious sign-ins can go unreviewed when monitoring coverage is not clearly defined.',
        },
        {
          title: 'Vulnerabilities go unpatched.',
          description: 'Known issues stay open because patching competes with every other IT task.',
        },
        {
          title: 'No incident response plan.',
          description: 'When an incident occurs, the team improvises, and evidence needed later can be lost early.',
        },
        {
          title: 'Compliance is unproven.',
          description: 'Questionnaires from insurers or auditors get answered from memory instead of records.',
        },
      ],
      footer:
        'Most of these gaps are addressed through consistent routine work: defined monitoring coverage and a response plan that has been tested.',
    },
    services: {
      title: 'Cybersecurity & Technology Services in Tampa',
      description:
        'Beyond IT security services — the consulting, managed support, cloud, enterprise, software, and outsourcing capabilities that help Tampa businesses protect and modernize their technology environments.',
      items: securityServices('tampa', 'Tampa'),
    },
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'A Tampa IT Security Company',
          description:
            'Monitoring and incident response sit with one team, so alerts and follow-up actions can be handled through the same delivery process.',
        },
        { title: 'Monitoring Coverage', description: 'Monitoring coverage and escalation rules are agreed in advance.' },
        {
          title: 'Compliance-Aware',
          description:
            'Controls and records are organized for SOC 2, HIPAA, or PCI DSS reviews. The auditor makes the final call.',
        },
        {
          title: 'Incident Support',
          description: 'On-site help during an incident can be arranged when it is included in the contract.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'The process has five stages, each ending with a deliverable you can review and share with leadership.',
      steps: [
        {
          number: '01',
          title: 'Security Assessment',
          description: 'We review current controls and the gaps that matter most to your business. Deliverable: assessment and prioritized findings.',
        },
        {
          number: '02',
          title: 'Plan & Prioritize',
          description: 'We rank fixes by risk and define owners and target dates. Deliverable: security plan and roadmap.',
        },
        {
          number: '03',
          title: 'Deploy & Harden',
          description: 'We deploy monitoring and address the most urgent gaps first. Deliverable: deployed controls.',
        },
        {
          number: '04',
          title: 'Monitor & Respond',
          description: 'Monitoring and incident response run under the agreed SLA. Deliverable: monitoring with regular reports.',
        },
        {
          number: '05',
          title: 'Review & Improve',
          description: 'We re-test on a schedule and update controls as your systems change. Deliverable: review and updated posture.',
        },
      ],
    },
    techStack: securityTechStack({
      description: 'We select tools to fit your environment and keep what already works.',
      monitoring: ['SIEM', 'EDR/XDR', 'alert triage'],
      endpoint: ['EDR such as CrowdStrike or SentinelOne', 'firewalls', 'NDR'],
      identity: ['SSO', 'MFA', 'conditional access with Okta or Microsoft Entra'],
      vuln: ['Scanning', 'penetration testing', 'patch management', 'remediation tracking'],
      incident: ['Containment', 'forensics', 'log retention', 'written playbooks'],
      compliance: ['SOC 2', 'HIPAA', 'PCI DSS assessments', 'evidence and audit support'],
    }),
    caseStudy: caseStudiesBlock,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        {
          question: 'What does a security provider do, and how is it different from IT support or outsourcing?',
          answer:
            'A security provider focuses on protection: managed security, monitoring, endpoint and network security, vulnerability management, incident response, and compliance assessments. IT support handles general IT and help desk, IT outsourcing is a way to hand over IT functions, and IT consulting is advice and planning.',
        },
        {
          question: 'What security services do you offer?',
          answer:
            'Managed security, monitoring, endpoint and network protection, vulnerability management and penetration testing, incident response, and security and compliance assessments. Many clients start with monitoring and add other services over time.',
        },
        {
          question: 'Do you guarantee we will not be breached?',
          answer:
            'No. No provider can guarantee that. Security reduces risk and improves how quickly issues can be identified and addressed. We monitor systems and respond according to the agreed coverage and response process.',
        },
        {
          question: 'Can you make us SOC 2, HIPAA, or PCI compliant?',
          answer:
            'Compliance depends on your own processes and your auditor\'s judgment, so we cannot promise it. We help implement controls, organize evidence, and work with your legal and audit contacts as you prepare for review.',
        },
        {
          question: 'Do you offer managed monitoring and incident response?',
          answer:
            'Yes. Monitoring coverage and incident response follow the agreed SLA and written playbooks for containment and recovery. Coverage and response times are defined in the SLA.',
        },
        {
          question: 'Do you work with local companies?',
          answer:
            'Yes. We work with SMB and mid-market companies across Tampa Bay in insurance and financial services, healthcare, real estate and title, and professional services. On-site help during an incident can be arranged.',
        },
        {
          question: 'Can you take over security from our current provider or IT team?',
          answer:
            'Yes. We start with an assessment and take over monitoring and controls in stages alongside your current team so responsibilities remain clear throughout the transition.',
        },
        {
          question: 'How do we start?',
          answer:
            'We start with a security assessment of your current environment. We then rank the findings, agree on a remediation plan, and deploy monitoring according to the agreed scope.',
        },
      ],
    },
    finalCta: {
      title: 'Secure Your Business in Tampa',
      description:
        'Tell us where you stand, whether you are recovering from an incident or facing a renewal questionnaire. We will start with an assessment and define the next steps from there.',
      ctaLabel,
    },
  }),
  raleigh: buildPage({
    hero: {
      breadcrumbLabel: 'IT Security Services in Raleigh',
      badge: 'IT Security Services · Raleigh',
      heading: 'IT Security Services in Raleigh',
      description:
        'For a growing software company, the first serious security question often comes from a customer asking for a SOC 2 report. Syntecho is a Raleigh IT security company that sets up monitoring and incident response so you can answer security reviews with records instead of promises.',
      bullets: [
        'Managed security and monitoring across your cloud accounts and devices, with coverage defined in the SLA',
        'Penetration testing and vulnerability management with findings tracked through remediation',
        'Incident response and SOC 2 readiness support',
      ],
      ctaLabel,
      ctaMicrocopy: 'IT security',
      trustStats: cityTrustStats,
      trustSummary:
        'IT security in Raleigh for teams that ship software quickly and cannot stop to build a security department.',
    },
    trustLine:
      'We focus on reducing risk and improving response time. No provider can guarantee that a breach will never happen.',
    painPoints: {
      title: 'Where Security Gaps Open Up',
      description:
        'Picture a 45-person SaaS company selling to hospitals and pharmaceutical companies. An enterprise prospect sends a 300-question security review and asks for a SOC 2 Type II report. The engineers run AWS well, but no one clearly owns security. There has never been a penetration test, and cloud alerts land in a channel people have muted. The deal stalls for a quarter while the team pieces together answers.',
      items: [
        {
          title: 'Limited monitoring coverage.',
          description: 'Cloud and identity alerts can pile up unread, making real warnings harder to distinguish from routine alerts.',
        },
        {
          title: 'Vulnerabilities go unpatched.',
          description: 'Dependency and infrastructure findings sit in a backlog behind feature work.',
        },
        {
          title: 'No incident response plan.',
          description: 'If an access key leaks, no one has documented who rotates what or in which order.',
        },
        {
          title: 'Compliance is unproven.',
          description: 'Security reviews from customers get answered by whoever has time, and the answers change each time.',
        },
      ],
      footer:
        'Enterprise buyers want evidence that security is being handled systematically. That comes from routine security work with records to support it.',
    },
    services: {
      title: 'Cybersecurity & Technology Services in Raleigh',
      description:
        'Beyond IT security services — the consulting, managed support, cloud, enterprise, software, and outsourcing capabilities that help Raleigh businesses protect and modernize their technology environments.',
      items: securityServices('raleigh', 'Raleigh'),
    },
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'A Raleigh IT Security Company',
          description:
            'Testing and monitoring sit with one team, so findings from a penetration test can inform monitoring and remediation.',
        },
        {
          title: 'Monitoring Coverage',
          description: 'Monitoring coverage and escalation paths are agreed with your engineering lead.',
        },
        {
          title: 'Compliance-Aware',
          description:
            'Controls and evidence are organized for SOC 2 audits and HIPAA or PCI DSS reviews. The auditor makes the final determination.',
        },
        {
          title: 'Built for Engineering Teams',
          description:
            'We work in your cloud consoles and ticketing tools, and findings are documented as issues your developers can act on.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'The process has five stages, each ending with a deliverable your leadership and customer reviewers can read.',
      steps: [
        {
          number: '01',
          title: 'Security Assessment',
          description: 'We review cloud accounts and identity setup, starting with the gaps a customer review would identify first. Deliverable: assessment and prioritized findings.',
        },
        {
          number: '02',
          title: 'Plan & Prioritize',
          description: 'We rank fixes by risk and by upcoming audit requirements. Deliverable: security plan and roadmap.',
        },
        {
          number: '03',
          title: 'Deploy & Harden',
          description: 'We connect monitoring and address the most urgent findings. Deliverable: deployed controls.',
        },
        {
          number: '04',
          title: 'Monitor & Respond',
          description: 'Monitoring and incident response run under the agreed SLA. Deliverable: monitoring with regular reports.',
        },
        {
          number: '05',
          title: 'Review & Improve',
          description: 'We periodically retest and update controls as your product and infrastructure change. Deliverable: review and updated posture.',
        },
      ],
    },
    techStack: securityTechStack({
      description: 'Our IT security services in Raleigh work with the cloud platforms and tools your team already uses.',
      monitoring: ['SIEM', 'cloud security posture monitoring', 'alert triage'],
      endpoint: ['EDR such as CrowdStrike or SentinelOne', 'firewalls', 'network monitoring'],
      identity: ['SSO', 'MFA', 'least-privilege access with Okta or Microsoft Entra'],
      vuln: ['Application and cloud pentesting', 'dependency scanning', 'remediation tracking'],
      incident: ['Containment', 'forensics', 'key rotation', 'written playbooks'],
      compliance: ['SOC 2', 'HIPAA', 'PCI DSS readiness', 'evidence collection', 'audit support'],
    }),
    caseStudy: caseStudiesBlock,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        {
          question: 'What does a managed security provider cover, and how is that different from IT support or outsourcing?',
          answer:
            'It covers protection only: managed security, monitoring, endpoint and network security, vulnerability management, incident response, and compliance assessments. IT support handles general IT and help desk, IT outsourcing hands over IT functions as a whole, and IT consulting covers advice and planning.',
        },
        {
          question: 'What security services do you offer?',
          answer:
            'Managed security, monitoring, endpoint and network protection, vulnerability management and penetration testing, incident response, and security and compliance assessments. Software companies often start with a pen test and SOC 2 readiness.',
        },
        {
          question: 'Do you guarantee we will not be breached?',
          answer:
            'No. No provider can guarantee that. Security reduces risk and improves how quickly issues can be identified and contained. We monitor systems and respond according to the agreed coverage and response process.',
        },
        {
          question: 'Can you make us SOC 2, HIPAA, or PCI compliant?',
          answer:
            'We cannot promise compliance because it depends on your processes and the auditor\'s findings. We help implement controls, organize evidence, and work with your audit firm and legal counsel as you prepare for review.',
        },
        {
          question: 'Do you offer managed monitoring and incident response?',
          answer:
            'Yes. Monitoring coverage and incident response follow the agreed SLA and written playbooks for containment and recovery. Coverage and response times are defined in the SLA.',
        },
        {
          question: 'Do you work with local companies?',
          answer:
            'Yes. We work with startups and mid-market companies across the Research Triangle in SaaS and tech, life sciences, healthcare, and financial services. On-site help during an incident can be arranged.',
        },
        {
          question: 'Can you take over security from our current provider or IT team?',
          answer:
            'Yes. We start with an assessment, then take over monitoring and controls in stages with your current team so responsibilities remain clear throughout the transition.',
        },
        {
          question: 'How do we start?',
          answer:
            'We start with a security assessment of your current environment, followed by a prioritized remediation plan.',
        },
      ],
    },
    finalCta: {
      title: 'Secure Your Business in Raleigh',
      description:
        'Tell us where you stand, whether a customer review is waiting or you have never had a penetration test. We will start with an assessment.',
      ctaLabel,
    },
  }),
  nashville: buildPage({
    hero: {
      breadcrumbLabel: 'IT Security Services in Nashville',
      badge: 'IT Security Services · Nashville',
      heading: 'IT Security Services in Nashville',
      description:
        'Most growing companies do not have anyone watching their systems overnight, and few have tested whether their backups actually restore. Syntecho is a Nashville IT security company that provides monitoring and incident response, so your security program does not depend on a stretched IT team.',
      bullets: [
        'Managed security and monitoring, with coverage and escalation defined in the SLA',
        'Endpoint and network protection, plus vulnerability management that tracks known gaps through remediation',
        'Incident response and HIPAA compliance support',
      ],
      ctaLabel,
      ctaMicrocopy: 'IT security',
      trustStats: cityTrustStats,
      trustSummary:
        'Monitoring and recovery are addressed early in the engagement because clients and auditors often ask about them first.',
    },
    trustLine:
      'Monitoring coverage and response expectations are defined in the SLA, with escalation handled according to the agreed process.',
    painPoints: {
      title: 'Where Security Gaps Open Up',
      description:
        'Picture a medical billing company that processes claims for 40 physician practices. A ransomware attack on a similar firm in the region makes the news, and within a week three clients send vendor risk questionnaires. The company\'s HIPAA risk analysis is three years old. Backups run every night, but no one has tried a full restore. Those are among the first questions on every form.',
      items: [
        {
          title: 'No one watching after hours.',
          description: 'Server and firewall alerts land in an inbox that only gets read during business hours.',
        },
        {
          title: 'Vulnerabilities go unpatched.',
          description: 'Older billing servers wait for a maintenance window that keeps getting pushed back.',
        },
        {
          title: 'No incident response plan.',
          description: 'A backup exists, but no one has documented who restores what or how long it would take.',
        },
        {
          title: 'Compliance is unproven.',
          description: 'Policies and risk analyses describe a setup that changed two upgrades ago.',
        },
      ],
      footer:
        'IT security in Nashville comes down to routine work done on schedule, from defined monitoring coverage to restores tested before anyone needs them.',
    },
    services: {
      title: 'Cybersecurity & Technology Services in Nashville',
      description:
        'Beyond IT security services — the consulting, managed support, cloud, enterprise, software, and outsourcing capabilities that help Nashville businesses protect and modernize their technology environments.',
      items: securityServices('nashville', 'Nashville'),
    },
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'An IT Security Company in Nashville',
          description:
            'Monitoring and incident response sit with one team, so alerts, containment, and recovery can be handled through the same delivery process.',
        },
        { title: 'Monitoring Coverage', description: 'Monitoring coverage and escalation rules are agreed in advance.' },
        {
          title: 'Compliance-Aware',
          description:
            'Controls and records are organized for HIPAA reviews and SOC 2 audits. The auditor makes the final determination.',
        },
        {
          title: 'Incident Support',
          description: 'On-site help during an incident can be arranged when it is included in the contract.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'Our IT security process in Nashville has five stages, each ending with a deliverable you can share.',
      steps: [
        {
          number: '01',
          title: 'Security Assessment',
          description: 'We review current controls and the gaps that matter most to your business. Deliverable: assessment and prioritized findings.',
        },
        {
          number: '02',
          title: 'Plan & Prioritize',
          description: 'We rank remediation and monitoring needs by risk and define owners and dates. Deliverable: security plan and roadmap.',
        },
        {
          number: '03',
          title: 'Deploy & Harden',
          description: 'We connect monitoring and address the most urgent gaps first. Deliverable: deployed controls.',
        },
        {
          number: '04',
          title: 'Monitor & Respond',
          description: 'Monitoring and incident response run under the agreed SLA. Deliverable: monitoring with regular reports.',
        },
        {
          number: '05',
          title: 'Review & Improve',
          description: 'We periodically retest and update the risk analysis as your systems change. Deliverable: review and updated posture.',
        },
      ],
    },
    techStack: securityTechStack({
      description: 'These are the security tools and practices we work with, selected to fit your environment.',
      monitoring: ['SIEM', 'EDR/XDR', 'alert triage'],
      endpoint: ['EDR such as CrowdStrike or SentinelOne', 'firewalls', 'NDR'],
      identity: ['SSO', 'MFA', 'IAM with Okta or Microsoft Entra', 'zero-trust access'],
      vuln: ['Scanning', 'penetration testing', 'patch management', 'remediation tracking'],
      incident: ['Containment', 'forensics', 'immutable backups', 'restore testing', 'playbooks'],
      compliance: ['HIPAA risk analysis', 'SOC 2', 'PCI DSS assessments', 'evidence and audit support'],
    }),
    caseStudy: caseStudiesBlock,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        {
          question: 'What does managed security include, and how is it different from IT support or outsourcing?',
          answer:
            'Managed security covers protection only: monitoring, endpoint and network security, vulnerability management, incident response, and compliance assessments. IT support handles general IT and help desk, IT outsourcing hands over IT functions as a whole, and IT consulting covers advice and planning. Security reduces risk; it cannot eliminate it.',
        },
        {
          question: 'What security services do you offer?',
          answer:
            'Managed security, monitoring, endpoint and network protection, vulnerability management and penetration testing, incident response, and security and compliance assessments. You can take the full set or start with one.',
        },
        {
          question: 'Do you guarantee we will not be breached?',
          answer:
            'No. No provider can guarantee that. Security reduces risk and improves how quickly issues can be identified and contained. We monitor systems and respond according to the agreed coverage and response process.',
        },
        {
          question: 'Can you make us SOC 2, HIPAA, or PCI compliant?',
          answer:
            'We cannot guarantee compliance because it depends on your processes and your auditor\'s judgment. We help implement controls, organize evidence, and work with your legal and audit contacts as you prepare for review.',
        },
        {
          question: 'Do you offer managed monitoring and incident response?',
          answer:
            'Yes. Monitoring coverage and incident response follow the agreed SLA and written playbooks for containment and recovery. Coverage and response times are defined in the SLA.',
        },
        {
          question: 'Do you work with Nashville companies?',
          answer:
            'Yes. We work with SMB and mid-market companies across Middle Tennessee in healthcare and health tech, financial services, logistics, and professional services. On-site help during an incident can be arranged.',
        },
        {
          question: 'Can you take over security from our current provider or IT team?',
          answer:
            'Yes. We start with an assessment, then take over monitoring and controls in stages with your current team so responsibilities remain clear throughout the transition.',
        },
        {
          question: 'How do we start?',
          answer:
            'We start with a security assessment of your current environment. We then rank the findings, agree on a remediation plan, and deploy monitoring according to the agreed scope.',
        },
      ],
    },
    finalCta: {
      title: 'Secure Your Business in Nashville',
      description:
        'Tell us where you stand, whether you have no monitoring yet or a client\'s questionnaire is waiting. We will start with an assessment.',
      ctaLabel,
    },
  }),
  'west-palm-beach': buildPage({
    hero: {
      breadcrumbLabel: 'IT Security Services in West Palm Beach',
      badge: 'IT Security Services · West Palm Beach',
      heading: 'IT Security Services in West Palm Beach',
      description:
        'In a small firm that manages large sums, the weak point is rarely the server. It is the laptop on a hotel network or the account a former employee still holds. Syntecho monitors those risks and responds according to the agreed coverage and response process.',
      bullets: [
        'Managed security and monitoring of accounts and sign-ins, with coverage defined in the SLA',
        'Endpoint protection for laptops and phones wherever your people work',
        'Incident response and compliance support from our downtown West Palm Beach office',
      ],
      ctaLabel,
      ctaMicrocopy: 'IT security',
      trustStats: cityTrustStats,
      trustSummary:
        'We focus on identity and devices first because that is where attacks on small, high-value firms often begin.',
    },
    trustLine:
      'As a West Palm Beach IT security company, we focus on reducing risk and improving response time. We do not promise that nothing will ever get through.',
    painPoints: {
      title: 'Where Security Gaps Open Up',
      description:
        'Picture a family office with a dozen staff who split the year between Palm Beach and New York. Accounts at three custodians are accessed from laptops and phones, sometimes over hotel Wi-Fi. The outside accountant sends statements from a personal email address. During a routine review, the office finds that an assistant who left six months ago can still sign in to the shared drive. Nothing has gone wrong yet, but no one can say for sure.',
      items: [
        {
          title: 'No one watching after hours.',
          description: 'Sign-ins from new countries or devices go unnoticed until someone happens to check.',
        },
        {
          title: 'Vulnerabilities go unpatched.',
          description: 'Laptops and phones miss updates for weeks when people are traveling.',
        },
        {
          title: 'No incident response plan.',
          description: 'If a principal\'s email is compromised, there is no agreed first call or first step.',
        },
        {
          title: 'Compliance is unproven.',
          description: 'Access reviews and offboarding records exist mostly as intentions.',
        },
      ],
      footer:
        'The fix is consistent security discipline: accounts reviewed on schedule and a response plan the whole office knows.',
    },
    services: {
      title: 'Cybersecurity & Technology Services in West Palm Beach',
      description:
        'Beyond IT security services — the consulting, managed support, cloud, enterprise, software, and outsourcing capabilities that help West Palm Beach businesses protect and modernize their technology environments.',
      items: securityServices('west-palm-beach', 'West Palm Beach'),
    },
    differentiators: {
      title: 'Why Work With Syntecho',
      items: [
        {
          title: 'A West Palm Beach IT Security Company',
          description:
            'Monitoring and incident response sit with one team, so unusual sign-ins and follow-up actions can be handled through the same delivery process.',
        },
        {
          title: 'Monitoring Coverage',
          description: 'Monitoring coverage and escalation rules are agreed in advance, including coverage outside normal business hours when included in the SLA.',
        },
        {
          title: 'Compliance-Aware',
          description:
            'Access reviews and records are organized in a form auditors and clients can review. The final determination remains with them.',
        },
        {
          title: 'A Local Partner',
          description: 'Our office is downtown, and in-person help during an incident can be written into the contract.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'Our IT security process in West Palm Beach has five stages, each ending with a deliverable you can review.',
      steps: [
        {
          number: '01',
          title: 'Security Assessment',
          description: 'We review who has access to what and from which devices. Deliverable: assessment and prioritized findings.',
        },
        {
          number: '02',
          title: 'Plan & Prioritize',
          description: 'We rank fixes by risk and define owners and target dates. Deliverable: security plan and roadmap.',
        },
        {
          number: '03',
          title: 'Deploy & Harden',
          description: 'We connect monitoring and address stale accounts. Deliverable: deployed controls.',
        },
        {
          number: '04',
          title: 'Monitor & Respond',
          description: 'Monitoring and incident response run under the agreed SLA. Deliverable: monitoring with regular reports.',
        },
        {
          number: '05',
          title: 'Review & Improve',
          description: 'We perform scheduled access reviews and periodic retests as staff and vendors change. Deliverable: review and updated posture.',
        },
      ],
    },
    techStack: securityTechStack({
      description: 'We select tools to fit how your office works, including travel and personal devices.',
      monitoring: ['SIEM', 'EDR/XDR', 'alert triage'],
      endpoint: ['EDR such as CrowdStrike or SentinelOne', 'mobile device management', 'firewalls'],
      identity: ['SSO', 'phishing-resistant MFA', 'conditional access with Okta or Microsoft Entra'],
      vuln: ['Scanning', 'penetration testing', 'patch management', 'access reviews'],
      incident: ['Account lockdown', 'forensics', 'recovery', 'written playbooks'],
      compliance: ['SOC 2', 'HIPAA', 'PCI DSS assessments', 'evidence and audit support'],
    }),
    caseStudy: caseStudiesBlock,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        {
          question: 'What does a security provider cover, and how is it different from IT support or outsourcing?',
          answer:
            'A security provider covers protection only: managed security, monitoring, endpoint and network security, vulnerability management, incident response, and compliance assessments. IT support handles general IT and help desk, IT outsourcing hands over IT functions as a whole, and IT consulting is advice and planning.',
        },
        {
          question: 'What security services do you offer?',
          answer:
            'Managed security, monitoring, endpoint and network protection, vulnerability management and penetration testing, incident response, and security and compliance assessments. Small firms often start with monitoring and an access review.',
        },
        {
          question: 'Do you guarantee we will not be breached?',
          answer:
            'No. No provider can guarantee that. Security reduces risk and improves how quickly issues can be identified and addressed. We monitor accounts and devices and respond according to the agreed coverage and response process.',
        },
        {
          question: 'Can you make us SOC 2, HIPAA, or PCI compliant?',
          answer:
            'We cannot promise compliance because it depends on your processes and your auditor\'s judgment. We help implement controls, organize records, and work with your compliance and legal contacts as you prepare for review.',
        },
        {
          question: 'Do you offer managed monitoring and incident response?',
          answer:
            'Yes. Monitoring coverage and incident response follow the agreed SLA and written playbooks for containment and recovery. Coverage and response times are defined in the SLA.',
        },
        {
          question: 'Do you work with local companies?',
          answer:
            'Yes. Our office is in downtown West Palm Beach, and we work with firms across South Florida in wealth management and family offices, financial services, healthcare, and professional services. In-person help can be arranged.',
        },
        {
          question: 'Can you take over security from our current provider or IT team?',
          answer:
            'Yes. We start with an assessment and take over monitoring and controls in stages alongside your current team so responsibilities remain clear throughout the transition.',
        },
        {
          question: 'How do we start?',
          answer:
            'We start with an assessment of who has access to what. We then rank the findings, agree on a remediation plan, and deploy monitoring according to the agreed scope.',
        },
      ],
    },
    finalCta: {
      title: 'Secure Your Business in West Palm Beach',
      description:
        'Tell us where you stand, whether you have never reviewed who has access or a client is asking for evidence. Our IT security services in West Palm Beach start with an assessment.',
      ctaLabel,
    },
  }),
  'new-york': buildPage({
    hero: {
      breadcrumbLabel: 'IT Security Services in New York',
      badge: 'IT Security Services in New York',
      heading: 'IT Security Services Company in New York',
      description:
        'Most teams ship first and think about security when an audit lands or a customer sends a questionnaire. By that point, fixes are expensive and rushed. Syntecho provides IT security services that reduce practical risk and help New York companies prepare for assessments, authorized penetration testing, secure development, compliance readiness, and monitoring.',
      bullets: [
        'Security assessments and authorized, scoped penetration testing',
        'Secure development, cloud security, and identity controls built into how you ship',
        'Compliance readiness for NYDFS Part 500, SOC 2, and HIPAA',
      ],
      ctaLabel,
      ctaMicrocopy,
      trustStats: [
        { value: '50+ Security Assessments & Tests Delivered', valueClassName: 'text-xl md:text-2xl' },
        { value: 'Risk-Based · Findings Prioritized for Remediation', valueClassName: 'text-base md:text-lg' },
        { value: 'Compliance-Ready · SOC 2 · NYDFS Part 500 · HIPAA', valueClassName: 'text-base md:text-lg' },
        { value: 'Authorized & Scoped · Testing to Rules of Engagement', valueClassName: 'text-base md:text-lg' },
      ],
    },
    trustLine:
      'The audit and compliance bar here is real, and so is the limit of what any provider can honestly promise. We reduce and manage risk, but we will not tell you that anything is unhackable.',
    painPoints: {
      title: 'Where Security Falls Behind',
      description:
        'Most teams treat security as a step near the end. That works until an audit lands, a customer sends a security questionnaire, or a real exposure surfaces in production. This is where the gap starts to cost you, without the scare tactics.',
      items: [
        {
          title: 'Security bolted on at the end.',
          description:
            'When it is not part of how you build and ship, small gaps accumulate quietly, and the fixes arrive late, expensive, and under time pressure.',
        },
        {
          title: 'No clear picture of real risk.',
          description:
            'Without an assessment everything looks equally urgent, so effort goes to whatever was raised most recently instead of what actually exposes you.',
        },
        {
          title: 'An audit or questionnaire is already on the calendar.',
          description:
            'SOC 2, a customer security review, or NYDFS Part 500 arrives, and there is no evidence, no control mapping, and nobody who owns the answer.',
        },
        {
          title: 'No security team in-house.',
          description:
            'Engineering ships faster than anyone can review it, and risk, testing, and monitoring quietly belong to nobody between releases.',
        },
      ],
    },
    services: {
      title: 'Our IT & Security Services in New York',
      description: 'Beyond security — the infrastructure, support, and strategy that keep systems protected.',
      items: [
        {
          title: 'Cloud Migration',
          description: 'Secure cloud migration and hardened, modern infrastructure.',
          href: '/cloud-migration/new-york',
          icon: Cloud,
        },
        {
          title: 'IT Support',
          description: 'Ongoing monitoring and support to keep systems secure and running.',
          href: '/it-support/new-york',
          icon: LifeBuoy,
        },
        {
          title: 'IT Outsourcing',
          description: 'Dedicated security and engineering teams that extend your capacity.',
          href: '/it-outsourcing/new-york',
          icon: Briefcase,
        },
        {
          title: 'IT Consulting',
          description: 'Security strategy, architecture, and compliance advisory.',
          href: '/it-consulting/new-york',
          icon: Briefcase,
        },
        {
          title: 'Enterprise Software Development',
          description: 'Secure, large-scale systems and integrations built to protect data.',
          href: '/enterprise-software-development/new-york',
          icon: Building2,
        },
        {
          title: 'Data Analytics',
          description: 'Monitoring, threat, and security posture reporting.',
          href: '/data-analytics/new-york',
          icon: BarChart3,
        },
      ],
    },
    differentiators: {
      title: 'Why Run Security With Syntecho',
      items: [
        {
          title: 'Security Practitioners Under One Team.',
          description:
            'Assessment, testing, secure development, and compliance advisory stay connected, so the work starts from context instead of a fresh discovery each time.',
        },
        {
          title: 'Risk-Based.',
          description:
            'We rank exposures by business impact and exploitability rather than by a generic checklist, so remediation effort lands where the risk is.',
        },
        {
          title: 'Compliance-Aware.',
          description:
            'SOC 2, HIPAA, and NYDFS Part 500 mapping is part of the work as it happens, so readiness builds over time instead of becoming a scramble later.',
        },
        {
          title: 'Built Into Your SDLC.',
          description:
            "Security fits into how you develop and ship, drawing on Syntecho's software engineering background rather than arriving only as a review at the end.",
        },
      ],
    },
    process: {
      title: 'How We Work',
      steps: [
        {
          number: '01',
          title: 'Discovery & Risk Assessment',
          description:
            'assets, data, threats, current controls, compliance obligations, and business context. The engagement begins with a free scoping call. Deliverable: risk assessment plus prioritized findings.',
        },
        {
          number: '02',
          title: 'Prioritize & Plan',
          description:
            'exposures ranked by real risk and mapped against the compliance obligations you carry. Deliverable: remediation plan plus backlog.',
        },
        {
          number: '03',
          title: 'Remediate & Harden',
          description:
            'gaps closed, configurations hardened, and security built into the delivery pipeline. Deliverable: hardened controls plus secure SDLC practice.',
        },
        {
          number: '04',
          title: 'Test & Validate',
          description:
            'authorized, scoped penetration testing and re-testing of remediated findings. Deliverable: validated fixes plus prioritized report.',
        },
        {
          number: '05',
          title: 'Monitor & Maintain',
          description:
            'logging, monitoring, evidence updates, and readiness work that stays current between audits. Deliverable: monitoring under the agreed SLA plus audit-ready evidence.',
        },
      ],
    },
    techStack: newYorkTechStack,
    caseStudy: caseStudiesBlock,
    faq: {
      title: 'FAQ',
      items: [
        { question: commonQuestion1, answer: commonAnswer1 },
        {
          question: 'What security services do you offer?',
          answer:
            'Security assessments and audits, authorized penetration testing, application and secure-SDLC security, compliance readiness for SOC 2, ISO 27001, HIPAA and NYDFS Part 500, managed detection and monitoring, and cloud and identity security.',
        },
        {
          question: 'Can you help us pass a SOC 2, HIPAA, or NYDFS Part 500 audit?',
          answer:
            'We handle readiness and advisory: gap assessment, remediation, control mapping, and evidence preparation. The certificate or attestation itself comes from an independent auditor or assessor, never from us. Any provider suggesting they can issue your SOC 2 is describing something other than an audit.',
        },
        { question: commonQuestion4, answer: commonAnswer4 },
        {
          question: 'Do you work with New York companies?',
          answer:
            'Yes. We work with New York companies preparing for security reviews, including finance and fintech teams dealing with NYDFS Part 500, SaaS companies preparing for SOC 2, and healthcare organizations working under HIPAA. The audit bar here is high, which is often what starts the conversation.',
        },
        {
          question: 'Is your penetration testing safe and authorized?',
          answer:
            'Yes. Testing runs under written authorization and agreed rules of engagement, inside a defined scope, at times you approve. The deliverable is a prioritized findings report with remediation guidance, not a walkthrough of techniques.',
        },
        { question: commonQuestion7, answer: commonAnswer7 },
        { question: commonQuestion8, answer: commonAnswer8 },
      ],
    },
    finalCta: {
      title: 'Reduce Your Security Risk in New York',
      description:
        'Tell us where you stand: an audit on the calendar, a security questionnaire from a customer, or gaps you already know about. We will scope a risk-based plan and start with what matters most.',
      ctaLabel,
    },
  }),
  chicago: buildPage({
    hero: {
      breadcrumbLabel: 'IT Security Services in Chicago',
      badge: 'IT Security Services in Chicago',
      heading: 'IT Security Services Company in Chicago',
      description:
        'Your business runs on systems that cannot be taken offline for an afternoon: the ERP, the WMS, and the equipment on the floor. Security is often added around them at the end, once everything is already in production. Syntecho provides IT security services that reduce practical risk to those operations, from assessments and authorized penetration testing through secure development, monitoring, and compliance readiness.',
      bullets: [
        'Security assessments and authorized, scoped penetration testing',
        'Secure development, cloud security, and identity controls built into how you ship',
        'Built for Chicago operations: security for the ERP, WMS, and floor systems the business runs on',
      ],
      ctaLabel,
      ctaMicrocopy,
      trustStats: [
        { value: '50+  Security Assessments & Tests Delivered', valueClassName: 'text-xl md:text-2xl' },
        { value: 'Risk-Based · Findings Prioritized for Remediation', valueClassName: 'text-base md:text-lg' },
        { value: 'Compliance-Ready · SOC 2 · ISO 27001 · PCI · CMMC', valueClassName: 'text-base md:text-lg' },
        { value: 'Authorized & Scoped · Testing to Rules of Engagement', valueClassName: 'text-base md:text-lg' },
      ],
    },
    trustLine:
      'When a line stops or a warehouse goes dark, the cost gets measured in hours. We work to reduce that risk and schedule security work around production windows, but we will not tell you that anything is unhackable.',
    painPoints: {
      title: 'Where Security Falls Behind',
      description:
        'Most teams treat security as a step near the end. That works until a customer sends a security questionnaire, an insurer asks for a control list, or something surfaces in an environment nobody has looked at closely in years. This is where the gap starts to cost a Chicago operation, without the scare tactics.',
      items: [
        {
          title: 'Security is added at the end.',
          description:
            'When it is not part of how you build and ship, small gaps accumulate quietly, and fixes come late, cost more, and usually land during a week you had planned for something else.',
        },
        {
          title: 'No clear picture of real risk.',
          description:
            'Without an assessment, everything looks equally urgent, so effort follows whatever was raised most recently rather than what actually exposes the business.',
        },
        {
          title: 'A customer or an insurer sends a requirement.',
          description:
            'A security questionnaire, a SOC 2 request, or a control list attached to a cyber policy arrives, and there is no evidence, no mapping, and nobody who owns the answer.',
        },
        {
          title: 'Operations carry the exposure.',
          description:
            'ERP, WMS, and floor systems were built for uptime rather than for segmentation and monitoring, and between releases nobody owns risk or testing for them.',
        },
      ],
    },
    services: {
      title: 'Our IT & Security Services in Chicago',
      description: 'Beyond security — the infrastructure, support, and strategy that keep systems protected.',
      items: [
        {
          title: 'Cloud Migration',
          description: 'Secure cloud migration and hardened, modern infrastructure.',
          href: '/cloud-migration/chicago',
          icon: Cloud,
        },
        {
          title: 'IT Support',
          description: 'Ongoing monitoring and support to keep systems secure and running.',
          href: '/it-support/chicago',
          icon: LifeBuoy,
        },
        {
          title: 'IT Outsourcing',
          description: 'Dedicated security and engineering teams that extend your capacity.',
          href: '/it-outsourcing/chicago',
          icon: Briefcase,
        },
        {
          title: 'IT Consulting',
          description: 'Security strategy, architecture, and compliance advisory.',
          href: '/it-consulting/chicago',
          icon: Briefcase,
        },
        {
          title: 'Enterprise Software Development',
          description: 'Secure, large-scale systems and integrations built to protect data.',
          href: '/enterprise-software-development/chicago',
          icon: Building2,
        },
        {
          title: 'Data Analytics',
          description: 'Monitoring, threat, and security posture reporting.',
          href: '/data-analytics/chicago',
          icon: BarChart3,
        },
      ],
    },
    differentiators: {
      title: 'Why Run Security With Syntecho',
      items: [
        {
          title: 'Security Practitioners Under One Team.',
          description:
            'Assessment, testing, secure development, and compliance advisory stay connected, so each engagement builds on the same context.',
        },
        {
          title: 'Risk-Based.',
          description:
            'Exposures are ranked by what they would cost you in downtime and recovery, not by the length of a generic checklist, so remediation lands where the risk is.',
        },
        {
          title: 'Operations-Aware.',
          description:
            'We scope around the ERP, WMS, and floor systems you cannot pause, so testing and monitoring fit your maintenance windows instead of fighting them.',
        },
        {
          title: 'Built Into Your SDLC.',
          description:
            "Security fits into how you develop and ship, drawing on Syntecho's software engineering background rather than arriving only as a review at the end.",
        },
      ],
    },
    process: {
      title: 'How We Work',
      steps: [
        {
          number: '01',
          title: 'Discovery & Risk Assessment',
          description:
            'assets, data, threats, current controls, compliance obligations, operational systems, and business context. The engagement begins with a free scoping call. Deliverable: risk assessment plus prioritized findings.',
        },
        {
          number: '02',
          title: 'Prioritize & Plan',
          description:
            'exposures ranked by real risk and mapped against the obligations and customer requirements you carry. Deliverable: remediation plan plus backlog.',
        },
        {
          number: '03',
          title: 'Remediate & Harden',
          description:
            'gaps closed, configurations and segmentation hardened, and security built into the delivery pipeline. Deliverable: hardened controls plus secure SDLC practice.',
        },
        {
          number: '04',
          title: 'Test & Validate',
          description:
            'authorized, scoped penetration testing in agreed windows, then re-testing of remediated findings. Deliverable: validated fixes plus prioritized report.',
        },
        {
          number: '05',
          title: 'Monitor & Maintain',
          description:
            'logging, monitoring, evidence updates, and readiness work that stays current between reviews. Deliverable: monitoring under the agreed SLA plus audit-ready evidence.',
        },
      ],
    },
    techStack: chicagoTechStack,
    caseStudy: caseStudiesBlock,
    faq: {
      title: 'FAQ',
      items: [
        { question: commonQuestion1, answer: commonAnswer1 },
        {
          question: 'What security services do you offer?',
          answer:
            'Security assessments and audits, authorized penetration testing, application and secure-SDLC security, compliance readiness for SOC 2, ISO 27001, PCI, and CMMC, managed detection and monitoring, and cloud and identity security.',
        },
        {
          question: 'Can you help us pass a SOC 2, PCI, or CMMC audit?',
          answer:
            'We handle readiness and advisory: gap assessment, remediation, control mapping, and evidence preparation. The certificate or attestation itself comes from an independent auditor or assessor, never from us. A provider who offers to issue your SOC 2 is describing something other than an audit.',
        },
        {
          question: commonQuestion4,
          answer:
            'No, and treat any provider that does with caution. Nobody can honestly promise unhackable or one hundred percent secure. We reduce risk through layered controls, explain what each layer covers and what it does not, and leave invented percentages out of it.',
        },
        {
          question: 'Do you work with Chicago companies?',
          answer:
            'Yes. We typically work with manufacturing and industrial firms, distribution and wholesale companies, logistics teams, and operational B2B companies. The systems in question are usually the ERP, the WMS, and equipment on the floor, and the risk that matters most is ransomware and the downtime that follows it.',
        },
        {
          question: 'Is your penetration testing safe and authorized?',
          answer:
            'Yes. Testing runs under written authorization and agreed rules of engagement, inside a defined scope, during approved windows. For operational systems, that means scheduling around production rather than through it. The deliverable is a prioritized findings report with remediation guidance, not a walkthrough of techniques.',
        },
        { question: commonQuestion7, answer: commonAnswer7 },
        { question: commonQuestion8, answer: commonAnswer8 },
      ],
    },
    finalCta: {
      title: 'Reduce Your Security Risk in Chicago',
      description:
        'Tell us where you stand: an audit on the calendar, a questionnaire from a customer, or gaps you already know about. We will scope a risk-based plan and start with what matters most, scheduled around your production windows.',
      ctaLabel,
    },
  }),
  houston: buildPage({
    hero: {
      breadcrumbLabel: 'IT Security Services in Houston',
      badge: 'IT Security Services in Houston',
      heading: 'IT Security Services Company in Houston',
      description:
        'Your operation runs on asset, field, and control systems that were designed for uptime and safety, long before anyone asked them to be defensible. Security is often added around those systems later. Syntecho provides IT security services in Houston that reduce practical risk across that environment, from assessments and authorized penetration testing through OT and cloud security, monitoring, and compliance readiness.',
      bullets: [
        'Security assessments and authorized, scoped penetration testing',
        'Secure development, cloud security, and identity controls built into how you ship',
        'Built for Houston operations: security for the asset, field, OT, and control systems the business runs on',
      ],
      ctaLabel,
      ctaMicrocopy,
      trustStats: [
        { value: '50+ Security Assessments & Tests Delivered', valueClassName: 'text-xl md:text-2xl' },
        { value: 'Risk-Based · Findings Prioritized for Remediation', valueClassName: 'text-base md:text-lg' },
        { value: 'Compliance-Ready · SOC 2 · ISO 27001 · IEC 62443 · NIST', valueClassName: 'text-base md:text-lg' },
        { value: 'Authorized & Scoped · Testing to Rules of Engagement', valueClassName: 'text-base md:text-lg' },
      ],
    },
    trustLine:
      'On an asset-intensive site, a poorly planned security exercise can cost production hours and create safety concerns. We plan around that reality, and we will not tell you that anything is unhackable.',
    painPoints: {
      title: 'Where Security Falls Behind',
      description:
        'Most teams treat security as a step near the end. That works until an audit lands, a customer sends a questionnaire, or something surfaces in an environment that has not been examined closely since it was commissioned. This is where the gap starts to cost a Houston operation, without the scare tactics.',
      items: [
        {
          title: 'Security is added at the end.',
          description:
            'When it is not part of how you build and ship, small gaps accumulate quietly, and fixes come late, cost more, and usually land during a window you had reserved for something else.',
        },
        {
          title: 'No clear picture of real risk.',
          description:
            'Without an assessment, everything looks equally urgent, so effort follows whatever was raised most recently rather than what actually exposes the business.',
        },
        {
          title: 'A customer, insurer, or standard creates a requirement.',
          description:
            'A security questionnaire, a control list attached to a policy, or an OT standard arrives, and there is no evidence, no mapping, and nobody who owns the answer.',
        },
        {
          title: 'Asset and field systems carry the exposure.',
          description:
            'Control systems and remote sites were built for availability rather than segmentation, some equipment cannot take modern controls at all, and between turnarounds no one owns risk or testing for the environment.',
        },
      ],
    },
    services: {
      title: 'Our Cybersecurity Services in Houston',
      description:
        'Beyond security — the consulting, cloud, software, data, and delivery services that help Houston companies protect and modernize systems.',
      items: [
        {
          title: 'IT Consulting',
          description:
            'Security strategy, risk reduction, architecture, and technology planning for Houston businesses.',
          href: '/it-consulting/houston',
          icon: Briefcase,
        },
        {
          title: 'Cloud Migration',
          description: 'Migrate and modernize workloads with stronger security, reliability, and access control.',
          href: '/cloud-migration/houston',
          icon: Cloud,
        },
        {
          title: 'Enterprise Software Development',
          description: 'Build secure large-scale systems, integrations, and internal platforms.',
          href: '/enterprise-software-development/houston',
          icon: Building2,
        },
        {
          title: 'Data Analytics',
          description: 'Security, operations, and governance reporting for better decision-making.',
          href: '/data-analytics/houston',
          icon: BarChart3,
        },
        {
          title: 'IT Outsourcing',
          description: 'Dedicated engineers to maintain, monitor, and improve secure systems.',
          href: '/it-outsourcing/houston',
          icon: Briefcase,
        },
        {
          title: 'AI Software Development',
          description: 'Intelligent monitoring, anomaly detection, and automation for security workflows.',
          href: '/ai-software-development/houston',
          icon: Bot,
        },
      ],
    },
    differentiators: {
      title: 'Why Run Security With Syntecho',
      items: [
        {
          title: 'Security Practitioners Under One Team.',
          description:
            'Assessment, testing, secure development, and compliance advisory stay connected, so each engagement builds on the same context.',
        },
        {
          title: 'Risk-Based.',
          description:
            'Exposures are ranked by what they would cost you in downtime and recovery, not by the length of a generic checklist, so remediation lands where the risk is.',
        },
        {
          title: 'OT and Field-Aware.',
          description:
            'We scope around control and field systems rather than through them. Where equipment cannot take a modern agent or an active scan, the answer is segmentation, monitoring, and access control, not testing that risks production or safety.',
        },
        {
          title: 'Built Into Your SDLC.',
          description:
            "Security fits into how you develop and ship, drawing on Syntecho's software engineering background so applications that touch operational data get the same attention as the network underneath them.",
        },
      ],
    },
    process: {
      title: 'How We Work',
      steps: [
        {
          number: '01',
          title: 'Discovery & Risk Assessment',
          description:
            'assets, data, threats, current controls, compliance obligations, operational environments, and business context. The engagement begins with a free scoping call. Deliverable: risk assessment plus prioritized findings.',
        },
        {
          number: '02',
          title: 'Prioritize & Plan',
          description:
            'exposures ranked by real risk and mapped against the standards and customer requirements you carry. Deliverable: remediation plan plus backlog.',
        },
        {
          number: '03',
          title: 'Remediate & Harden',
          description:
            'gaps closed, configurations and segmentation hardened, and security built into the delivery pipeline. Deliverable: hardened controls plus secure SDLC practice.',
        },
        {
          number: '04',
          title: 'Test & Validate',
          description:
            'authorized, scoped penetration testing in agreed windows, then re-testing of remediated findings. Deliverable: validated fixes plus prioritized report.',
        },
        {
          number: '05',
          title: 'Monitor & Maintain',
          description:
            'logging, monitoring, evidence updates, and readiness work that stays current between reviews. Deliverable: monitoring under the agreed SLA plus audit-ready evidence.',
        },
      ],
    },
    techStack: houstonTechStack,
    caseStudy: caseStudiesBlock,
    faq: {
      title: 'FAQ',
      items: [
        { question: commonQuestion1, answer: commonAnswer1 },
        {
          question: 'What security services do you offer?',
          answer:
            'Security assessments and audits, authorized penetration testing, application and secure-SDLC security, compliance readiness for SOC 2, ISO 27001, IEC 62443, and NIST, managed detection and monitoring, and cloud, OT, and identity security.',
        },
        {
          question: 'Can you help us with SOC 2, IEC 62443, or a NIST-based assessment?',
          answer:
            'We handle readiness and advisory: gap assessment, remediation, control mapping, and evidence preparation, including the OT side against IEC 62443\\. The certificate or attestation itself comes from an independent auditor or assessor, never from us. A provider offering to issue your certification is describing something other than an audit.',
        },
        { question: commonQuestion4, answer: commonAnswer4 },
        {
          question: 'Do you work with Houston companies?',
          answer:
            'Yes. We typically work with asset-intensive and field operations across Texas, including industrial and energy businesses, EPC and field services, and manufacturers. The systems in question are usually control and asset systems plus remote sites, and the risk that matters most is ransomware and the downtime that follows it.',
        },
        {
          question: 'Is your penetration testing safe and authorized?',
          answer:
            'Yes. Testing runs under written authorization and agreed rules of engagement, inside a defined scope, during approved windows. On operational networks, that often means passive assessment and configuration review rather than active testing against live control systems. The deliverable is a prioritized findings report with remediation guidance, not a walkthrough of techniques.',
        },
        { question: commonQuestion7, answer: commonAnswer7 },
        { question: commonQuestion8, answer: commonAnswer8 },
      ],
    },
    finalCta: {
      title: 'Reduce Your Security Risk in Houston',
      description:
        'Tell us where you stand: an audit on the calendar, a questionnaire from a customer, or gaps you already know about. We will scope a risk-based plan and start with what matters most, scheduled around your operating windows.',
      ctaLabel,
    },
  }),
  cleveland: buildPage({
    hero: {
      breadcrumbLabel: 'IT Security Services in Cleveland',
      badge: 'IT Security Services in Cleveland, OH',
      heading: 'IT Security Services Company in Cleveland',
      description:
        'A small team may run IT, nobody owns security full time, and the security budget goes to whichever tool was recommended most recently. Syntecho provides IT security services sized for a team like that: assessments and authorized penetration testing, secure development, monitoring, and compliance readiness, prioritized so the work that reduces the most practical risk comes first.',
      bullets: [
        'Security assessments and authorized, scoped penetration testing',
        'Secure development, cloud security, and identity controls built into how you ship',
        'Right-sized for lean teams: scoped to the risks that matter most, not a program you cannot staff',
      ],
      ctaLabel,
      ctaMicrocopy,
      trustStats: [
        { value: '50+ Security Assessments & Tests Delivered', valueClassName: 'text-xl md:text-2xl' },
        { value: 'Right-Sized · Scoped to a Lean Team and Real Risk', valueClassName: 'text-base md:text-lg' },
        { value: 'Compliance-Ready · SOC 2 · ISO 27001 · Customer Reviews', valueClassName: 'text-base md:text-lg' },
        { value: 'Authorized & Scoped · Testing to Rules of Engagement', valueClassName: 'text-base md:text-lg' },
      ],
    },
    trustLine:
      'A program nobody has time to run is not protection. We would rather close the highest-risk exposures first than hand you a roadmap that stalls after kickoff, and we will not tell you that anything is unhackable.',
    painPoints: {
      title: 'Where Security Falls Behind',
      description:
        'Most teams treat security as a step near the end. That works until an audit lands, a customer sends a questionnaire, or an insurer asks what controls are actually in place. This is where the gap starts to cost a mid-market business in Northeast Ohio, without the scare tactics.',
      items: [
        {
          title: 'Security is added at the end.',
          description:
            'When it is not part of how you build and ship, small gaps accumulate quietly, and fixes come late, cost more, and usually land during a week you had planned for something else.',
        },
        {
          title: 'No clear picture of real risk.',
          description:
            'Without an assessment, everything looks equally urgent, so a small team works through whatever was raised most recently rather than what actually exposes the business.',
        },
        {
          title: 'A customer or an insurer sends a requirement.',
          description:
            'A security questionnaire, a SOC 2 request, or a control list attached to a policy renewal arrives, and there is no evidence, no mapping, and nobody who owns the answer.',
        },
        {
          title: 'Budget goes to the wrong place.',
          description:
            'A tool gets bought because it was on a checklist, the license renews every year, and the exposure that would actually hurt the business is still open a year later.',
        },
      ],
    },
    services: {
      title: 'Our Cybersecurity Services in Cleveland',
      description:
        'Beyond security — the consulting, cloud, software, data, and delivery services that help Cleveland companies protect and modernize systems.',
      items: [
        {
          title: 'IT Consulting',
          description:
            'Security strategy, risk reduction, architecture, and technology planning for Cleveland businesses.',
          href: '/it-consulting/cleveland',
          icon: Briefcase,
        },
        {
          title: 'Cloud Migration',
          description: 'Migrate and modernize workloads with stronger security, reliability, and access control.',
          href: '/cloud-migration/cleveland',
          icon: Cloud,
        },
        {
          title: 'Enterprise Software Development',
          description: 'Build secure large-scale systems, integrations, and internal platforms.',
          href: '/enterprise-software-development/cleveland',
          icon: Building2,
        },
        {
          title: 'Data Analytics',
          description: 'Security, operations, and governance reporting for better decision-making.',
          href: '/data-analytics/cleveland',
          icon: BarChart3,
        },
        {
          title: 'IT Outsourcing',
          description: 'Dedicated engineers to maintain, monitor, and improve secure systems.',
          href: '/it-outsourcing/cleveland',
          icon: Briefcase,
        },
        {
          title: 'AI Software Development',
          description: 'Intelligent monitoring, anomaly detection, and automation for security workflows.',
          href: '/ai-software-development/cleveland',
          icon: Bot,
        },
      ],
    },
    differentiators: {
      title: 'Why Run Security With Syntecho',
      items: [
        {
          title: 'Security Practitioners Under One Team.',
          description:
            'Assessment, testing, secure development, and compliance advisory stay connected, so each engagement builds on the same context.',
        },
        {
          title: 'Risk-Based.',
          description:
            'Exposures are ranked by what they would cost you, not by the length of a generic checklist, so remediation effort lands where the risk is.',
        },
        {
          title: 'Right-Sized.',
          description:
            'We scope to the team you actually have. That usually means a shorter list built to be finished, rather than a security program that quietly stops moving once the initial push fades.',
        },
        {
          title: 'Built Into Your SDLC.',
          description:
            "Security fits into how you develop and ship, drawing on Syntecho's software engineering background rather than arriving only as a review at the end.",
        },
      ],
    },
    process: {
      title: 'How We Work',
      steps: [
        {
          number: '01',
          title: 'Discovery & Risk Assessment',
          description:
            'assets, data, threats, current controls, compliance obligations, and business context. The engagement begins with a free scoping call. Deliverable: risk assessment plus prioritized findings.',
        },
        {
          number: '02',
          title: 'Prioritize & Plan',
          description:
            'exposures ranked by real risk and mapped against the obligations and customer requirements you carry. Deliverable: remediation plan plus backlog.',
        },
        {
          number: '03',
          title: 'Remediate & Harden',
          description:
            'highest-risk gaps closed first, configurations hardened, and security built into the delivery pipeline. Deliverable: hardened controls plus secure SDLC practice.',
        },
        {
          number: '04',
          title: 'Test & Validate',
          description:
            'authorized, scoped penetration testing in agreed windows, then re-testing of remediated findings. Deliverable: validated fixes plus prioritized report.',
        },
        {
          number: '05',
          title: 'Monitor & Maintain',
          description:
            'logging, monitoring, evidence updates, and readiness work that stays current between reviews. Deliverable: monitoring under the agreed SLA plus audit-ready evidence.',
        },
      ],
    },
    techStack: clevelandTechStack,
    caseStudy: caseStudiesBlock,
    faq: {
      title: 'FAQ',
      items: [
        { question: commonQuestion1, answer: commonAnswer1 },
        {
          question: 'What security services do you offer?',
          answer:
            'Security assessments and audits, authorized penetration testing, application and secure-SDLC security, compliance readiness for SOC 2 and ISO 27001, managed detection and monitoring, and cloud and identity security.',
        },
        {
          question: 'Can you help us with SOC 2 or ISO 27001 readiness?',
          answer:
            'We handle readiness and advisory: gap assessment, remediation, control mapping, and evidence preparation. That work also covers the customer questionnaires and insurer control lists that tend to arrive first. The certificate or attestation itself comes from an independent auditor or assessor, never from us.',
        },
        { question: commonQuestion4, answer: commonAnswer4 },
        {
          question: 'Do you work with Cleveland companies?',
          answer:
            'Yes. We typically work with mid-market manufacturers, healthcare providers, distributors, and B2B services firms across Cleveland, Ohio. Most run a small IT team with no dedicated security staff, and we scope around that constraint instead of pretending it is not there.',
        },
        {
          question: 'Is your penetration testing safe and authorized?',
          answer:
            'Yes. Testing runs under written authorization and agreed rules of engagement, inside a defined scope, during approved windows. The deliverable is a prioritized findings report with remediation guidance, not a walkthrough of techniques.',
        },
        { question: commonQuestion7, answer: commonAnswer7 },
        { question: commonQuestion8, answer: commonAnswer8 },
      ],
    },
    finalCta: {
      title: 'Reduce Your Security Risk in Cleveland, OH',
      description:
        'Tell us where you stand: an audit on the calendar, a questionnaire from a customer, or gaps you already know about. We will scope a risk-based plan your team can finish, starting with what matters most.',
      ctaLabel,
    },
  }),
  dallas: buildPage({
    hero: {
      breadcrumbLabel: 'IT Security Services in Dallas',
      badge: 'IT Security Services in Dallas',
      heading: 'IT Security Services Company in Dallas',
      description:
        'Growth often moves faster than governance. A site opens, an entity gets acquired, each one handles security with whatever was available at the time, and now no two locations are protected to the same standard. Syntecho provides IT security services in Dallas that establish one baseline across it all, from assessments and authorized penetration testing through secure development, monitoring, and compliance readiness.',
      bullets: [
        'Security assessments and authorized, scoped penetration testing',
        'Secure development, cloud security, and identity controls built into how you ship',
        'Built to scale: one security baseline and standardized controls across locations and entities',
      ],
      ctaLabel,
      ctaMicrocopy,
      trustStats: [
        { value: '50+  Security Assessments & Tests Delivered', valueClassName: 'text-xl md:text-2xl' },
        { value: 'Built to Scale · One Baseline Across Locations', valueClassName: 'text-base md:text-lg' },
        { value: 'Compliance-Ready · SOC 2 · ISO 27001 · PCI', valueClassName: 'text-base md:text-lg' },
        { value: 'Authorized & Scoped · Testing to Rules of Engagement', valueClassName: 'text-base md:text-lg' },
      ],
    },
    trustLine:
      'A business is only as defensible as its weakest site. We build one baseline for every location and entity to follow, and we will not tell you that anything is unhackable.',
    painPoints: {
      title: 'Where Security Falls Behind',
      description:
        'Most teams treat security as a step near the end. That works until an audit lands, a customer sends a questionnaire, or an exposure surfaces at a site nobody has reviewed since it opened. For a Dallas-Fort Worth business adding locations faster than it adds security staff, the gap widens every quarter. This is where it starts to cost the business, without the scare tactics.',
      items: [
        {
          title: 'Security is added at the end.',
          description:
            'When it is not part of how you build and ship, small gaps accumulate quietly, and fixes come late, cost more, and usually land during a week you had planned for something else.',
        },
        {
          title: 'No clear picture of real risk.',
          description:
            'Without an assessment, everything looks equally urgent, so effort follows whatever was raised most recently rather than what actually exposes the business.',
        },
        {
          title: 'A customer or an insurer sends a requirement.',
          description:
            'A security questionnaire, a SOC 2 request, or a control list attached to a policy arrives, and the answer differs depending on which entity is being asked about.',
        },
        {
          title: 'Every location secures itself.',
          description:
            'Each site inherits its own tools, its own admin accounts, and its own idea of what good security looks like, so there is no baseline to audit against and no clear way to see how the business as a whole is doing.',
        },
      ],
    },
    services: {
      title: 'Our Cybersecurity Services in Dallas',
      description:
        'Beyond security — the consulting, cloud, software, data, and delivery services that help Dallas companies protect and modernize systems.',
      items: [
        {
          title: 'IT Consulting',
          description:
            'Security strategy, risk reduction, architecture, and technology planning for Dallas businesses.',
          href: '/it-consulting/dallas',
          icon: Briefcase,
        },
        {
          title: 'Cloud Migration',
          description: 'Migrate and modernize workloads with stronger security, reliability, and access control.',
          href: '/cloud-migration/dallas',
          icon: Cloud,
        },
        {
          title: 'Enterprise Software Development',
          description: 'Build secure large-scale systems, integrations, and internal platforms.',
          href: '/enterprise-software-development/dallas',
          icon: Building2,
        },
        {
          title: 'Data Analytics',
          description: 'Security, operations, and governance reporting for better decision-making.',
          href: '/data-analytics/dallas',
          icon: BarChart3,
        },
        {
          title: 'IT Outsourcing',
          description: 'Dedicated engineers to maintain, monitor, and improve secure systems.',
          href: '/it-outsourcing/dallas',
          icon: Briefcase,
        },
        {
          title: 'AI Software Development',
          description: 'Intelligent monitoring, anomaly detection, and automation for security workflows.',
          href: '/ai-software-development/dallas',
          icon: Bot,
        },
      ],
    },
    differentiators: {
      title: 'Why Run Security With Syntecho',
      items: [
        {
          title: 'Security Practitioners Under One Team.',
          description:
            'Assessment, testing, secure development, and compliance advisory stay connected, so every site builds on the same security context.',
        },
        {
          title: 'Risk-Based.',
          description:
            'Exposures are ranked by what they would cost you, not by the length of a generic checklist, so remediation effort lands where the risk is.',
        },
        {
          title: 'Built to Scale.',
          description:
            'One baseline, written down, with standardized controls and a repeatable rollout. A location you open next year starts from the same standard as the one you opened last year, without a fresh project to decide what that means.',
        },
        {
          title: 'Built Into Your SDLC.',
          description:
            "Security fits into how you develop and ship, drawing on Syntecho's software engineering background rather than arriving only as a review at the end.",
        },
      ],
    },
    process: {
      title: 'How We Work',
      steps: [
        {
          number: '01',
          title: 'Discovery & Risk Assessment',
          description:
            'assets, data, threats, current controls, compliance obligations, locations, entities, and business context. The engagement begins with a free scoping call. Deliverable: risk assessment plus prioritized findings.',
        },
        {
          number: '02',
          title: 'Prioritize & Plan',
          description:
            'exposures ranked by real risk, one baseline agreed, and controls mapped against the obligations each entity carries. Deliverable: remediation plan plus backlog.',
        },
        {
          number: '03',
          title: 'Remediate & Harden',
          description:
            'gaps closed, configurations hardened to the baseline, and security built into the delivery pipeline. Deliverable: hardened controls plus secure SDLC practice.',
        },
        {
          number: '04',
          title: 'Test & Validate',
          description:
            'authorized, scoped penetration testing in agreed windows, then re-testing of remediated findings. Deliverable: validated fixes plus prioritized report.',
        },
        {
          number: '05',
          title: 'Monitor & Maintain',
          description:
            'logging, monitoring, evidence updates, and readiness work that stays current as sites and entities are added. Deliverable: monitoring under the agreed SLA plus audit-ready evidence.',
        },
      ],
    },
    techStack: dallasTechStack,
    caseStudy: caseStudiesBlock,
    faq: {
      title: 'FAQ',
      items: [
        { question: commonQuestion1, answer: commonAnswer1 },
        {
          question: 'What security services do you offer?',
          answer:
            'Security assessments and audits, authorized penetration testing, application and secure-SDLC security, compliance readiness for SOC 2, ISO 27001, and PCI, managed detection and monitoring, and cloud and identity security.',
        },
        {
          question: 'Can you help us with SOC 2, ISO 27001, or PCI readiness across our entities?',
          answer:
            'Yes, and the multi-entity part is usually the harder half. We run gap assessment, remediation, control mapping, and evidence preparation so the same control structure can support each entity instead of preparing each one separately. The certificate or attestation itself comes from an independent auditor or assessor, not from us.',
        },
        { question: commonQuestion4, answer: commonAnswer4 },
        {
          question: 'Do you work with Dallas companies?',
          answer:
            'Yes. Growing companies that run several sites, entities, or brands: retail and distribution, franchise groups, multi-entity services firms, and healthcare groups. The conversation usually starts because one location was reviewed and the results did not match the assumptions everyone had about the rest of the business.',
        },
        {
          question: 'Is your penetration testing safe and authorized?',
          answer:
            'Yes. Testing runs under written authorization and agreed rules of engagement, inside a defined scope, during approved windows. The deliverable is a prioritized findings report with remediation guidance, not a walkthrough of techniques.',
        },
        { question: commonQuestion7, answer: commonAnswer7 },
        { question: commonQuestion8, answer: commonAnswer8 },
      ],
    },
    finalCta: {
      title: 'Reduce Your Security Risk in Dallas',
      description:
        'Tell us where you stand: an audit on the calendar, a questionnaire from a customer, or sites you suspect are not protected the same way. We will scope a risk-based plan and start with what matters most.',
      ctaLabel,
    },
  }),
};
