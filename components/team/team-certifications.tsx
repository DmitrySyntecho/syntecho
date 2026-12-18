import { Award, ChevronDown, ExternalLink } from 'lucide-react'
import type { TeamCertificate } from '@/lib/team-members'

interface TeamCertificationsProps {
  certificates: TeamCertificate[]
  memberName: string
}

export function TeamCertifications({ certificates, memberName }: TeamCertificationsProps) {
  const visibleCertificates = certificates.filter((certificate) => Boolean(certificate.image))

  if (!visibleCertificates.length) return null

  return (
    <details className="group relative mt-1 w-full md:w-fit">
      <summary
        className="flex w-fit cursor-pointer list-none items-center gap-2 rounded-full py-1.5 pl-1.5 pr-3.5 text-[14px] font-medium transition-colors hover:bg-[#f1ecff] focus:outline-none focus-visible:bg-[#f1ecff]"
        style={{ background: 'var(--rd-paper)', color: 'var(--rd-text)' }}
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full" style={{ background: 'var(--rd-ink)' }}>
          <Award className="h-3.5 w-3.5" style={{ color: 'var(--rd-accent-soft)' }} />
        </span>
        <span>
          {visibleCertificates.length} {visibleCertificates.length === 1 ? 'Certification' : 'Certifications'}
        </span>
        <ChevronDown className="h-4 w-4 transition-transform duration-300 group-open:rotate-180" style={{ color: 'var(--rd-text-3)' }} />
      </summary>

      <div className="mt-2 hidden w-full group-open:block md:pointer-events-none md:absolute md:left-0 md:top-full md:z-30 md:block md:w-[min(18rem,calc(100vw-5rem))] md:translate-y-1 md:opacity-0 md:transition-all md:duration-200 md:group-open:pointer-events-auto md:group-open:translate-y-0 md:group-open:opacity-100">
        <div
          className="max-h-72 space-y-1.5 overflow-y-auto rounded-[16px] bg-white p-2"
          style={{ boxShadow: '0 0 0 1px var(--rd-line), 0 24px 50px -28px rgba(45,22,110,0.4)' }}
        >
          {visibleCertificates.map((certificate) => (
            <a
              key={`${memberName}-${certificate.provider}-${certificate.name}`}
              href={certificate.image}
              target="_blank"
              rel="noopener noreferrer"
              className="group/cert flex items-start justify-between gap-3 rounded-[12px] px-3 py-2.5 text-left transition-colors hover:bg-[#f7f4ff]"
            >
              <div className="min-w-0">
                <span className="font-mono text-[11px]" style={{ color: 'var(--rd-accent)' }}>
                  {certificate.tag ?? certificate.provider}
                </span>
                <p className="mt-1 text-[14px] leading-relaxed" style={{ color: 'var(--rd-text)' }}>
                  {certificate.name}
                </p>
              </div>
              <ExternalLink className="mt-0.5 h-4 w-4 shrink-0 transition-colors group-hover/cert:text-[color:var(--rd-accent)]" style={{ color: 'var(--rd-text-3)' }} />
            </a>
          ))}
        </div>
      </div>
    </details>
  )
}
