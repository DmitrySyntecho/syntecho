import type { Metadata } from 'next'
import { CheckCircle2, Shield, AlertTriangle, Lock, Users, BarChart3 } from 'lucide-react'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe, type AreaLocation } from '@/components/areas-we-serve'
import { Section, FeatureGrid, Split, CheckList, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/it-security-services',
  },
  title: 'IT Security Solutions & Services in USA| Syntecho',
  description: "Protect your business with Syntecho's IT security services in the USA, safeguarding your infrastructure and sensitive data from evolving cyber threats.",
  keywords: 'IT security services, cybersecurity, security consulting, penetration testing, security audit',
  openGraph: {
    images: ogImage('IT Security Solutions & Services in USA| Syntecho', '/it-security-services'),
    title: 'IT Security Solutions & Services in USA| Syntecho',
    description: "Protect your business with Syntecho's IT security services in the USA, safeguarding your infrastructure and sensitive data from evolving cyber threats.",
    type: 'website',
  },
}

const servicesOffered = [
  {
    icon: Shield,
    title: 'Security Architecture',
    description: 'We design layered security frameworks tailored to your infrastructure, ensuring every network segment, application, and endpoint is protected against modern threats.',
  },
  {
    icon: AlertTriangle,
    title: 'Threat Assessment',
    description: 'Our experts conduct in-depth vulnerability scans and risk analyses to identify weaknesses before attackers do, delivering a prioritized remediation roadmap.',
  },
  {
    icon: Lock,
    title: 'Penetration Testing',
    description: 'We simulate real-world cyberattacks against your systems to uncover exploitable vulnerabilities and validate the effectiveness of your existing defenses.',
  },
  {
    icon: Users,
    title: 'Access Management',
    description: 'We implement identity and access management solutions—including MFA and least-privilege policies—to ensure only authorized users can reach sensitive resources.',
  },
  {
    icon: BarChart3,
    title: 'Monitoring & Response',
    description: 'Our 24/7 security operations center continuously monitors your environment for anomalies and responds to incidents in real time to minimize damage and downtime.',
  },
  {
    icon: CheckCircle2,
    title: 'Compliance',
    description: 'We guide your organization through SOC 2, HIPAA, ISO 27001, and other regulatory frameworks, delivering the documentation and controls needed to pass audits.',
  },
]

const relatedServices: RelatedItem[] = [
  {
    title: 'IT Services',
    description: 'End-to-end managed IT services including infrastructure support, help desk, and proactive monitoring to keep your business running smoothly.',
    href: '/it-services/',
  },
  {
    title: 'Cloud Migration',
    description: 'Secure, structured migration of your on-premises workloads to AWS, Azure, or GCP with minimal disruption and built-in security controls.',
    href: '/cloud-migration/',
  },
  {
    title: 'IT Consulting',
    description: 'Strategic technology advisory services that align your IT investments with business goals and help you navigate complex infrastructure decisions.',
    href: '/it-consulting/',
  },
]

const securityLocations: AreaLocation[] = [
  { name: 'Chicago', href: '/it-security-services/chicago' },
  { name: 'Cleveland', href: '/it-security-services/cleveland' },
  { name: 'Dallas', href: '/it-security-services/dallas' },
  { name: 'Houston', href: '/it-security-services/houston' },
  { name: 'New York', href: '/it-security-services/new-york' },
  { name: 'Nashville', href: '/it-security-services/nashville' },
  { name: 'Orlando', href: '/it-security-services/orlando' },
  { name: 'Raleigh', href: '/it-security-services/raleigh' },
  { name: 'Tampa', href: '/it-security-services/tampa' },
  { name: 'West Palm Beach', href: '/it-security-services/west-palm-beach' },
]

export default function ITSecurityPage() {
  return (
    <main>
      <HeroWithAnimation
        title="IT Security Services Company in United States"
        description="Syntecho provides IT security services to protect your business from cyber threats. From security audits to threat monitoring, we deliver comprehensive security solutions."
        bullets={[
          'Vulnerability assessments and penetration testing',
          '24/7 security monitoring and incident response',
          'SOC 2, HIPAA, and ISO 27001 compliance support',
          'Endpoint protection and identity access management',
        ]}
        primaryCTA={{ text: 'Get a Quote', href: '/contact' }}
        secondaryCTA={{ text: 'Learn More', href: '#services' }}
        animationType="system"
      />

      <Section id="services" tone="white" kicker="Services" title="IT Security Services">
        <FeatureGrid items={servicesOffered.map((sv) => ({ title: sv.title, description: sv.description }))} />
      </Section>

      <Split tone="paper" title="Why Choose Our IT Security Services" scene="it-security">
        <CheckList
          cols={1}
          items={[
            "Comprehensive threat and vulnerability assessment",
            "Multi-layered security architecture",
            "Incident response and threat monitoring",
            "Compliance with security standards",
            "Secure software development practices",
            "Ongoing security consulting and updates",
          ]}
        />
      </Split>

      <CtaBand
        title="Ready to Secure Your IT Infrastructure?"
        text="Let's develop a comprehensive security strategy that protects your business and data."
        action={<CtaLink href="/contact">Start Your Security Assessment</CtaLink>}
      />

      <RelatedServices items={relatedServices} />
      <AreasWeServe locations={securityLocations} />
    </main>
  )
}
