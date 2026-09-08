import { BarChart3, Briefcase, Building2, Cloud, Shield, Users } from 'lucide-react'
import type { ITSecurityServicesPageConfig } from '@/components/it-security-services/it-security-services-page'

const caseStudy = {
  title: 'See How Security Programs Get Implemented',
  description:
    'Explore Syntecho case studies to see how assessments, remediation, secure delivery, and ongoing security operations come together in real engagements.',
  href: '/work',
  ctaLabel: 'View Case Studies',
} satisfies NonNullable<ITSecurityServicesPageConfig['caseStudy']>

function buildPage(config: ITSecurityServicesPageConfig): ITSecurityServicesPageConfig {
  return config
}

export const itSecuritySmallBusinessPageConfig = buildPage({
  hero: {
    breadcrumbLabel: 'IT Security',
    badge: 'IT Security Solutions for Small Business in the USA',
    heading: 'IT Security Solutions for Small Business in the USA',
    description:
      'At a company your size, security often stays on the list until an insurance renewal, a customer questionnaire, or an incident moves it to the top. Syntecho provides cybersecurity services for small businesses, designed for companies without security staff: a clear assessment of where you stand, the essential protections turned on and maintained, a written policy, and the evidence to answer what gets asked.',
    bullets: [
      'A right-sized security assessment that shows the risks that actually matter',
      'Managed essentials: devices, email, backups, multi-factor sign-in, and updates, handled for you',
      'A small-business IT security policy, plus readiness for cyber-insurance forms and compliance basics',
    ],
    ctaLabel: 'Talk to Us About Your Security',
    ctaMicrocopy: 'Security assessment · Policy template · Free scoping',
    trustStats: [
      { value: 'Small Businesses Supported', valueClassName: 'text-xl md:text-2xl' },
      { value: 'Right-Sized · Essentials, Not Enterprise Overhead', valueClassName: 'text-base md:text-lg' },
      { value: 'Policy Included · Small-Business Security Policy', valueClassName: 'text-base md:text-lg' },
      { value: 'Insurance-Ready · Cyber-Insurance & Compliance Basics', valueClassName: 'text-base md:text-lg' },
    ],
  },
  trustLine:
    'You do not need a security department. You need the basics working, someone keeping them that way, and a straight answer when a form asks. We will not tell you that anything is unhackable.',
  painPoints: {
    title: 'Where Small-Business Security Falls Behind',
    description:
      'In most companies this size, security falls to whoever last had time. That holds until an insurance form, a customer questionnaire, or an incident asks a question nobody can answer. Here is where the gap shows up, without the scare tactics.',
    items: [
      {
        title: 'Nobody owns it.',
        description:
          'Updates get postponed, backups run unchecked, and old accounts stay open long after people leave. None of that is negligence, it is what happens when security is nobody’s actual job.',
      },
      {
        title: 'No clear picture of the risk.',
        description:
          'Without an assessment everything looks equally urgent, so the budget goes to whatever came up most recently rather than to what would actually hurt.',
      },
      {
        title: 'The questions have changed.',
        description:
          'Insurers and customers used to accept a yes on a form. Now they ask how multi-factor sign-in is enforced, when a backup was last restore-tested, and whether the policy is written down. Answering takes evidence, not intent.',
      },
      {
        title: 'The basics are half-covered.',
        description:
          'Multi-factor sign-in on some accounts, backups that run but were never tested, updates applied when someone remembers. Half-covered is where most of the exposure lives, and it is also where most insurance questions land.',
      },
    ],
  },
  services: {
    title: 'Cybersecurity Services for Small Businesses',
    description:
      'Beyond cybersecurity — the support, cloud, data, consulting, and delivery services that help small businesses protect systems without enterprise overhead.',
    items: [
      {
        title: 'IT Support',
        description: 'Ongoing technical support to keep devices, accounts, systems, and users protected.',
        href: '/it-support/small-business',
        icon: Users,
      },
      {
        title: 'Cloud Migration',
        description: 'Move systems to secure, lower-maintenance cloud infrastructure with better access control.',
        href: '/cloud-migration/small-business',
        icon: Cloud,
      },
      {
        title: 'IT Consulting',
        description: 'Practical security planning, risk reduction, and technology strategy for small teams.',
        href: '/it-consulting/small-business',
        icon: Briefcase,
      },
      {
        title: 'IT Outsourcing',
        description: 'Dedicated engineers to maintain, monitor, and improve your technology environment.',
        href: '/it-outsourcing/small-business',
        icon: Building2,
      },
      {
        title: 'Data Analytics',
        description: 'Turn operational and security data into clear dashboards and decision-ready reporting.',
        href: '/data-analytics/small-business',
        icon: BarChart3,
      },
      {
        title: 'AI Consulting',
        description: 'Practical ways to use AI safely for automation, monitoring, and business workflows.',
        href: '/ai-consulting/small-business',
        icon: Shield,
      },
    ],
  },
  differentiators: {
    title: 'Why Run Security With Syntecho',
    items: [
      {
        title: 'Right-Sized for Small Business.',
        description:
          'The essentials and a clear policy, not a stack of tools nobody has time to run. If something does not make sense at your size, we say so instead of selling it.',
      },
      {
        title: 'Risk-Based.',
        description:
          'We rank exposures by practical risk rather than by the length of a checklist, so a modest budget goes where the risk actually is.',
      },
      {
        title: 'Built for the Questions You Get Asked.',
        description:
          'Insurance forms and customer questionnaires want evidence that a control is enforced and tested, not just a yes. We set things up so that evidence exists as a byproduct rather than as a scramble the week before renewal.',
      },
      {
        title: 'Managed for You.',
        description:
          'With no security staff of your own, someone still has to check that backups restore and that new laptops are covered. That routine work is ours.',
      },
    ],
  },
  process: {
    title: 'How We Work',
    steps: [
      {
        title: 'Step 1: Discovery & Risk Assessment',
        description:
          'your accounts, devices, data, and whatever protection is already in place. Deliverable: a right-sized risk assessment plus prioritized findings.',
      },
      {
        title: 'Step 2: Prioritize & Plan',
        description:
          'exposures ranked by practical risk and matched against what your insurer or customers ask for. Deliverable: remediation plan plus your security policy.',
      },
      {
        title: 'Step 3: Remediate & Harden',
        description:
          'close the gaps that matter most, turn the essentials on properly, and document how each one is set up. Deliverable: hardened essentials plus documented policy.',
      },
      {
        title: 'Step 4: Test & Validate',
        description:
          'confirm the fixes hold, including restoring from a backup rather than trusting the job report. Authorized, scoped testing where it is warranted. Deliverable: validated fixes plus a prioritized report.',
      },
      {
        title: 'Step 5: Monitor & Maintain',
        description:
          'ongoing monitoring, awareness training, and keeping the evidence current between renewals. Deliverable: monitoring plus insurance-ready documentation.',
      },
    ],
  },
  techStack: {
    title: 'Tech Stack',
    tabs: [
      { label: 'Assessment', items: ['Risk assessment', 'vulnerability scanning', 'OWASP baselines'] },
      { label: 'Endpoint & Email', items: ['Endpoint detection and response', 'email security', 'phishing protection'] },
      { label: 'Identity & Access', items: ['Multi-factor authentication', 'single sign-on', 'password management', 'least privilege'] },
      { label: 'Backup & Recovery', items: ['Managed backup', 'restore testing', 'ransomware resilience'] },
      { label: 'Monitoring', items: ['Light-touch logging', 'endpoint detection', 'alerting'] },
      { label: 'Policy & Compliance', items: ['Security policy', 'SOC 2 and HIPAA basics', 'cyber-insurance mapping'] },
    ],
  },
  caseStudy,
  faq: {
    title: 'FAQ',
    items: [
      {
        question: 'What do cybersecurity services for a small business include, and how are they different from your software development or AI work?',
        answer:
          'Security work reduces and manages risk: assessment, turning on and maintaining the essentials, training, policy, readiness, and monitoring. Software development builds your product. AI work puts AI into a product or a process. Security here is not building software for you, and it is not general IT support.',
      },
      {
        question: 'What is included for a small business?',
        answer:
          'A security assessment, managed essentials covering endpoint protection, email security, backups with restore testing, multi-factor sign-in and patching, security awareness training, a written security policy, readiness for cyber-insurance and for SOC 2 or HIPAA basics, and light-touch monitoring.',
      },
      {
        question: 'Do we need a written IT security policy, and can you provide a template?',
        answer:
          'Yes to both, and it is usually asked for sooner than people expect. We provide a small-business IT security policy template and tailor it to how you actually work, covering access and accounts, passwords and multi-factor sign-in, backups, and what happens in an incident. Insurance applications and customer security questionnaires ask for this document by name.',
      },
      {
        question: 'Can you guarantee we won\'t be breached?',
        answer:
          'No, and be wary of anyone who says otherwise. Nobody can honestly promise that anything is unhackable or 100% secure. We reduce risk with layers that work together, tell you plainly what each one covers and what it does not, and leave invented percentages out of it.',
      },
      {
        question: 'Will this help with our cyber-insurance renewal?',
        answer:
          'That is often the reason people call. Insurers have moved from asking whether you have a control to asking for proof it was switched on, enforced, and tested. We set the essentials up so that proof exists as part of normal operation, and we keep it current, which is the part that usually slips when nobody owns it.',
      },
      {
        question: 'Do you work with small businesses that have no IT or security staff?',
        answer:
          'Yes, and that is who this is designed for. You get the essentials, a policy, and monitoring, with us owning the routine parts. Nothing here assumes you have someone in-house to run tools or chase alerts.',
      },
      {
        question: 'Is your penetration testing safe and authorized?',
        answer:
          'Yes, where testing is warranted at all. It runs under written authorization and agreed rules of engagement, inside a defined scope, during approved windows. The result is a prioritized report with plain-language fixes, not a walkthrough of techniques. For many companies this size, an assessment answers more than a test would.',
      },
      {
        question: 'How do we start?',
        answer:
          'A scoping call, then an assessment. You end up with prioritized findings and a plan you can act on, whether or not the work runs through us.',
      },
    ],
  },
  finalCta: {
    title: 'Reduce Your Security Risk, Right-Sized for Small Business',
    description:
      'Tell us where you stand: an insurance form due, a customer questionnaire in your inbox, or gaps you already know about. We will scope a plan you can finish, starting with what matters most.',
  },
})

export const itSecuritySmallBusinessFaqs = itSecuritySmallBusinessPageConfig.faq.items

export const itSecurityEnterprisePageConfig = buildPage({
  hero: {
    breadcrumbLabel: 'IT Security',
    badge: 'IT Security Services for Enterprise in the USA',
    heading: 'IT Security Services for Enterprise in the USA',
    description:
      'At scale, exposure rarely comes from a single missing control. It comes from the seam between one business unit and the next, between two clouds, and between what the SOC watches and what a product team deployed last sprint. Syntecho provides enterprise IT security services that reduce risk across those seams, from assessments and authorized penetration testing to secure development, compliance and GRC, and managed detection, working with the security team you already have.',
    bullets: [
      'Security assessments and authorized, scoped penetration testing across environments',
      'Secure development, cloud, and identity security spanning your teams and environments',
      'Compliance and GRC across frameworks: SOC 2, ISO 27001, HIPAA, and PCI DSS mapped once',
    ],
    ctaLabel: 'Talk to Us About Enterprise Security',
    ctaMicrocopy: 'Security program · Compliance & GRC · Free scoping',
    trustStats: [
      { value: '50+ Enterprise Security Engagements', valueClassName: 'text-xl md:text-2xl' },
      { value: 'Program-Level · Governance, Not Point Fixes', valueClassName: 'text-base md:text-lg' },
      { value: 'Multi-Framework · SOC 2 · ISO 27001 · HIPAA · PCI DSS', valueClassName: 'text-base md:text-lg' },
      { value: 'Authorized & Scoped · Testing to Rules of Engagement', valueClassName: 'text-base md:text-lg' },
    ],
  },
  trustLine:
    'As an IT security company that works with enterprises, we reduce risk and build the evidence your assessors will ask for. We will not tell you that anything is unhackable, and we will not tell you that passing an audit means you are secure.',
  painPoints: {
    title: 'Where Enterprise Security Falls Behind',
    description:
      'At scale, security is spread across teams, tools, and frameworks, and risk collects in the gaps between them. It surfaces when an audit lands, when the board asks a question nobody can answer consistently, or when something real happens. Here is where the gap shows up, without the scare tactics.',
    items: [
      {
        title: 'Security does not scale across teams.',
        description:
          'What one group does well, the next one does differently, and between them nobody owns the risk end to end.',
      },
      {
        title: 'No single view of exposure.',
        description:
          'Different tools, owners, and reporting lines per environment mean the same question gets four answers and none of them is the whole picture.',
      },
      {
        title: 'Frameworks arrive together.',
        description:
          'SOC 2, ISO 27001, HIPAA, PCI DSS, and customer security reviews land in the same quarter with heavily overlapping requirements, and without control mapping each one is prepared for separately by the same overloaded people.',
      },
      {
        title: 'The team is at capacity.',
        description:
          'An existing security function cannot cover assessment, testing, cloud, identity, and monitoring across the whole organization at once, and the parts that slip are the ones nobody is measured on.',
      },
    ],
  },
  services: {
    title: 'Cybersecurity Services for Enterprises',
    description:
      'Beyond enterprise cybersecurity — the consulting, cloud, software, data, and infrastructure services that help large organizations protect systems at scale.',
    items: [
      {
        title: 'IT Consulting',
        description: 'Security strategy, architecture, risk reduction, and delivery advisory for complex organizations.',
        href: '/it-consulting/enterprise',
        icon: Briefcase,
      },
      {
        title: 'Enterprise Software Development',
        description: 'Build and modernize secure large-scale systems, integrations, and internal platforms.',
        href: '/enterprise-software-development',
        icon: Building2,
      },
      {
        title: 'Cloud Migration',
        description: 'Migrate and modernize workloads with enterprise-grade security, reliability, and governance.',
        href: '/cloud-migration',
        icon: Cloud,
      },
      {
        title: 'Data Analytics',
        description: 'Security, operations, and governance reporting for better enterprise decision-making.',
        href: '/data-analytics',
        icon: BarChart3,
      },
      {
        title: 'ERP Software Development',
        description: 'Secure and connect core business operations on a custom ERP platform.',
        href: '/erp-software-development',
        icon: Shield,
      },
      {
        title: 'IT Outsourcing',
        description: 'Dedicated engineering teams to execute security, infrastructure, and modernization roadmaps.',
        href: '/it-outsourcing',
        icon: Users,
      },
    ],
  },
  differentiators: {
    title: 'Why Run Security With Syntecho',
    items: [
      {
        title: 'An IT Security Services Company for Enterprises.',
        description:
          'Assessment, testing, secure development, compliance, and monitoring come from one team, so the next engagement starts from existing context rather than another discovery cycle.',
      },
      {
        title: 'Risk-Based and Program-Level.',
        description:
          'We build an enterprise IT cyber security program around the exposures that would actually cost you, not a checklist. Compliance and security are related, but they are not the same thing, and we will tell you when a control satisfies an auditor without meaningfully reducing risk.',
      },
      {
        title: 'Compliance and GRC-Aware.',
        description:
          'Frameworks share most of their requirements, so we map one control set against all of them. Multi-factor on privileged accounts answers to several standards at once, and treating each framework as a separate project is how programs end up duplicating their own evidence.',
      },
      {
        title: 'Works With Your Team.',
        description:
          'Advisory that stops at recommendations leaves the work where it was. We take the capacity your team lacks, whether that is testing across services, cloud and identity coverage, evidence collection, or monitoring, and we operate inside your stack and your reporting lines.',
      },
    ],
  },
  process: {
    title: 'How We Work',
    steps: [
      {
        title: 'Step 1: Discovery & Risk Assessment',
        description:
          'Assets, data, environments, and the controls in place across the organization today. Deliverable: risk assessment plus prioritized findings.',
      },
      {
        title: 'Step 2: Prioritize & Plan',
        description:
          'Exposures ranked by real risk and mapped once against every framework you carry. Deliverable: remediation plan plus program roadmap.',
      },
      {
        title: 'Step 3: Remediate & Harden',
        description:
          'Close gaps, harden configuration, and build security into pipelines and cloud environments. Deliverable: hardened controls plus secure SDLC practice.',
      },
      {
        title: 'Step 4: Test & Validate',
        description:
          'Authorized, scoped penetration testing, then re-testing of what was fixed. Deliverable: validated fixes plus prioritized report.',
      },
      {
        title: 'Step 5: Monitor & Maintain',
        description:
          'Monitoring, detection and response, and evidence that stays current between audits instead of being rebuilt for each one. Deliverable: monitoring plus audit-ready evidence.',
      },
    ],
  },
  techStack: {
    title: 'Tech Stack',
    tabs: [
      { label: 'Assessment / Testing', items: ['OWASP guidance', 'Burp Suite', 'Nessus and Qualys', 'scoped testing tooling'] },
      { label: 'Secure SDLC', items: ['SAST', 'DAST', 'dependency and secret scanning', 'SonarQube'] },
      { label: 'Cloud Security', items: ['AWS, Azure, and GCP', 'CSPM and CNAPP', 'hardening baselines'] },
      { label: 'Identity & Access', items: ['IAM and PAM', 'SSO', 'MFA', 'least privilege', 'secrets management'] },
      { label: 'Detection & Response', items: ['SIEM and SOAR', 'EDR and XDR', 'monitoring'] },
      { label: 'Compliance / GRC', items: ['SOC 2', 'ISO 27001', 'HIPAA', 'PCI DSS', 'GRC platforms'] },
    ],
  },
  caseStudy,
  faq: {
    title: 'FAQ',
    items: [
      {
        question: 'What do enterprise cybersecurity services include, and how are they different from your software development or AI work?',
        answer:
          'Security work reduces and manages risk: assessment, authorized testing, hardening, compliance and governance, and monitoring. Software development builds your product. AI work puts AI into a product or a process. Security here is not building software for you, and it is not general IT support.',
      },
      {
        question: 'What is included at enterprise scale?',
        answer:
          'Security assessments and audits, authorized penetration testing, application and secure-SDLC security across teams, compliance and GRC covering SOC 2, ISO 27001, HIPAA and PCI DSS, managed detection and response, and cloud and identity security across multi-cloud environments including privileged access.',
      },
      {
        question: 'Can you get us ready across multiple frameworks?',
        answer:
          'Yes, and the efficiency is in mapping rather than in repetition. Most frameworks overlap heavily, so we build one control set and map it against each requirement, collect evidence once, and govern it as a single program. It is worth being precise about what readiness means: ISO 27001 certification is issued by an accredited body, a SOC 2 report is an attestation produced by an auditor, and obligations like HIPAA and PCI DSS are assessed differently again. None of them are issued by us. Compliance is not the same as security, so we will say when a control satisfies an assessor without meaningfully reducing risk.',
      },
      {
        question: 'Can you guarantee we won\'t be breached?',
        answer:
          'No, and treat any page that does with caution. Nobody can honestly promise that anything is unhackable or 100% secure. We reduce risk through layered controls, explain what each layer covers and what it does not, and leave invented percentages out of it.',
      },
      {
        question: 'Do you work alongside our existing security team?',
        answer:
          'Yes, and the point is capacity rather than replacement. Most teams at this scale know what needs doing and cannot get to all of it. We take the parts that are slipping: testing across services, cloud and identity coverage, evidence collection, and monitoring. We work inside your stack and your reporting lines. Where an advisory engagement would hand you a plan, we can also do the work in it.',
      },
      {
        question: 'Is your penetration testing safe and authorized?',
        answer:
          'Yes. Testing runs under written authorization and agreed rules of engagement, inside a defined scope, during approved windows. The deliverable is a prioritized findings report with remediation guidance, not a walkthrough of techniques.',
      },
      {
        question: 'What are your security credentials?',
        answer:
          'We state only what can be verified. Practice follows OWASP and NIST guidance, and individual team credentials are listed by name rather than implied by a wall of logos. Ask for specifics and we will share what can be verified.',
      },
      {
        question: 'How do we start?',
        answer:
          'A scoping call, then a risk assessment. You end up with prioritized findings and a program roadmap you can act on, whether or not the remediation work runs through us.',
      },
    ],
  },
  finalCta: {
    title: 'Strengthen Your Enterprise Security Program',
    description:
      'Tell us where you stand: several frameworks at once, an audit on the calendar, or gaps across teams and environments. We will scope a risk-based program and start with what matters most.',
  },
})

export const itSecurityEnterpriseFaqs = itSecurityEnterprisePageConfig.faq.items
