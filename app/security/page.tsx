import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Shield, Lock, Eye, Server, FileCheck, RefreshCw } from 'lucide-react'

export const metadata: Metadata = {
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
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-20 lg:pt-44 lg:pb-28">
        <div className="pointer-events-none absolute inset-0">
          <div className="grid-pattern absolute inset-0" />
          <div className="absolute top-20 left-1/4 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-primary/20 blur-[160px]" />
          <div className="vignette absolute inset-0" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 text-center">
          <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Security & Compliance</span>
          <h1 className="mt-4 text-4xl font-bold leading-[1.1] tracking-tight text-foreground md:text-5xl lg:text-6xl text-balance">
            Enterprise-grade security by default
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-foreground/70">
            Every system we build follows security best practices from architecture through deployment.
            We protect your data, meet your compliance needs, and maintain transparency at every layer.
          </p>
        </div>
      </section>

      {/* Security Practices */}
      <section className="section-light py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">How We Protect Your Data</span>
            <h2 className="mt-4 text-3xl font-bold md:text-4xl text-balance" style={{ color: 'oklch(0.15 0.02 285)' }}>
              Security practices built into every project
            </h2>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {practices.map((practice) => (
              <div key={practice.title} className="card-light card-light-glow rounded-2xl border p-6" style={{ backgroundColor: 'oklch(1 0 0)', borderColor: 'oklch(0.9 0.01 285)' }}>
                <div
                  className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl"
                  style={{ backgroundColor: `${practice.color.replace(')', ' / 0.12)')}` }}
                >
                  <practice.icon className="h-5 w-5" style={{ color: practice.color }} />
                </div>
                <h3 className="text-base font-semibold" style={{ color: 'oklch(0.15 0.02 285)' }}>{practice.title}</h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: 'oklch(0.4 0.02 285)' }}>{practice.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance Frameworks */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Compliance</span>
            <h2 className="mt-4 text-3xl font-bold text-foreground md:text-4xl text-balance">
              Frameworks we build within
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-foreground/60">
              We have experience building systems that meet the requirements of these compliance
              frameworks. We tailor our approach to your specific regulatory environment.
            </p>
          </div>
          <div className="mx-auto mt-14 grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {compliance.map((item) => (
              <div key={item.name} className="card-glow flex flex-col items-center rounded-2xl border border-border/50 bg-card p-6 text-center">
                <h3 className="text-lg font-bold text-primary">{item.name}</h3>
                <p className="mt-1 text-sm text-foreground/60">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-light py-24">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="text-3xl font-bold md:text-4xl text-balance" style={{ color: 'oklch(0.15 0.02 285)' }}>
            Have compliance requirements?
          </h2>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed" style={{ color: 'oklch(0.4 0.02 285)' }}>
            Let&apos;s talk about your security and regulatory needs. We&apos;ll walk through
            our practices and show how we meet your specific requirements.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/tools/ai-readiness-assessment"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90"
            >
              Get an Assessment <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="text-sm font-medium underline decoration-primary/30 underline-offset-4 transition-colors hover:decoration-primary" style={{ color: 'oklch(0.3 0.02 285)' }}
            >
              Book a Call
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
