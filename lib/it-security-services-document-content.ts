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

function buildPage(config: ITSecurityServicesPageConfig): ITSecurityServicesPageConfig {
  return config;
}

export const itSecurityServicesCityPages = {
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
