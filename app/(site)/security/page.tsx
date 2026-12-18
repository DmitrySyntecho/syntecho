import type { Metadata } from 'next'
import { PageHero } from '@/components/redesign/kit/page-hero'
import { Section, FeatureGrid, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'
import { Reveal } from '@/components/redesign/motion'
import { Shield, Lock, Eye, Server, FileCheck, RefreshCw } from 'lucide-react'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  openGraph: {
    title: 'Security & Compliance | Syntecho',
    description: 'How Syntecho protects client data, ensures compliance, and maintains enterprise-grade security across all projects and platforms.',
    url: '/security',
    siteName: 'Syntecho',
    type: 'website',
    images: ogImage('Security & Compliance | Syntecho', '/security'),
  },
  alternates: {
    canonical: '/security',
  },
  title: 'Security & Compliance | Syntecho',
  description: 'How Syntecho protects client data, ensures compliance, and maintains enterprise-grade security across all projects and platforms.',
}

const practices = [
  {
    icon: Lock,
    title: 'Data Encryption',
    description: 'All data encrypted in transit (TLS 1.3) and at rest (AES-256). API keys, secrets, and credentials stored in vault-backed secret managers -- never in code.',
    color: 'oklch(0.72 0.15 195)',
  },
  {
    icon: Shield,
    title: 'Access Control',
    description: 'Role-based access with least-privilege principles. MFA enforced across all systems. Client environments fully isolated with dedicated infrastructure.',
    color: 'oklch(0.58 0.23 290)',
  },
  {
    icon: Eye,
    title: 'Monitoring & Logging',
    description: 'Real-time application monitoring, audit logging, and anomaly detection across production environments. Incident response within 1 hour SLA.',
    color: 'oklch(0.72 0.19 145)',
  },
  {
    icon: Server,
    title: 'Infrastructure Security',
    description: 'Hosted on SOC 2 compliant cloud providers (AWS, GCP, Azure). Network segmentation, firewall rules, and DDoS protection on all production systems.',
    color: 'oklch(0.75 0.18 60)',
  },
  {
    icon: FileCheck,
    title: 'Compliance Frameworks',
    description: 'Experience building within HIPAA, SOC 2, PCI-DSS, and GDPR requirements. We match our security posture to your industry and regulatory needs.',
    color: 'oklch(0.7 0.19 340)',
  },
  {
    icon: RefreshCw,
    title: 'Secure Development Lifecycle',
    description: 'Code reviews, automated SAST/DAST scanning, dependency auditing, and penetration testing integrated into our CI/CD pipeline.',
    color: 'oklch(0.7 0.18 250)',
  },
]

const compliance = [
  { name: 'HIPAA', description: 'Healthcare data handling' },
  { name: 'SOC 2 Type II', description: 'Service organization controls' },
  { name: 'PCI-DSS', description: 'Payment card security' },
  { name: 'GDPR', description: 'EU data protection' },
  { name: 'CCPA', description: 'California privacy act' },
  { name: 'ISO 27001', description: 'Information security management' },
]

export default function SecurityPage() {
  return (
    <>
      <PageHero
        kicker="Security & Compliance"
        title="Enterprise-grade security by default"
        description="Every system we build follows security best practices from architecture through deployment. We protect your data, meet your compliance needs, and maintain transparency at every layer."
      />

      <Section tone="white" kicker="How We Protect Your Data" title="Security practices built into every project">
        <FeatureGrid items={practices.map((practice) => ({ title: practice.title, description: practice.description }))} />
      </Section>

      <Section
        tone="paper"
        kicker="Compliance"
        title="Frameworks we build within"
        lead="We have experience building systems that meet the requirements of these compliance frameworks. We tailor our approach to your specific regulatory environment."
      >
        <Reveal from="up" stagger={0.06} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {compliance.map((item) => (
            <div key={item.name} data-reveal-item className="rd-card rd-card-light flex flex-col gap-2 p-6">
              <h3 className="rd-h3" style={{ color: 'var(--rd-accent)' }}>
                {item.name}
              </h3>
              <p className="rd-body" style={{ color: 'var(--rd-text-2)' }}>
                {item.description}
              </p>
            </div>
          ))}
        </Reveal>
      </Section>

      <CtaBand
        title="Have compliance requirements?"
        text="Let's talk about your security and regulatory needs. We'll walk through our practices and show how we meet your specific requirements."
        action={<CtaLink href="/tools/ai-readiness-assessment">Get an Assessment</CtaLink>}
        secondary={{ label: 'Book a Call', href: '/contact' }}
        scene="security"
      />
    </>
  )
}
