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
    <details className="group relative mt-4 w-fit">
      <summary className="flex w-fit cursor-pointer list-none items-center gap-2 rounded-full bg-primary/8 px-3.5 py-2 text-sm font-semibold text-primary transition-colors hover:bg-primary/12 focus:bg-primary/12 focus:outline-none">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/12">
          <Award className="h-4 w-4 text-primary" />
        </span>
        <span>
          {visibleCertificates.length} {visibleCertificates.length === 1 ? 'Certification' : 'Certifications'}
        </span>
        <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
      </summary>

      <div className="pointer-events-none absolute left-full top-1/2 z-30 ml-3 w-[min(18rem,calc(100vw-6rem))] -translate-y-1/2 translate-x-2 opacity-0 transition-all duration-150 group-open:pointer-events-auto group-open:translate-x-0 group-open:opacity-100">
        <div className="max-h-72 space-y-2 overflow-y-auto rounded-[1.1rem] bg-card/94 p-2 shadow-[0_24px_50px_-32px_rgba(15,23,42,0.45)] supports-[backdrop-filter]:backdrop-blur-md">
          {visibleCertificates.map((certificate) => (
            <a
              key={`${memberName}-${certificate.provider}-${certificate.name}`}
              href={certificate.image}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start justify-between gap-3 rounded-[0.9rem] bg-background/88 px-3 py-2.5 text-left shadow-[0_10px_24px_-20px_rgba(15,23,42,0.35)] transition-colors hover:bg-primary/5"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-primary">
                    {certificate.tag ?? certificate.provider}
                  </span>
                </div>
                <p className="mt-2 text-sm font-medium leading-relaxed text-foreground">
                  {certificate.name}
                </p>
              </div>
              <ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-foreground/35 transition-colors" />
            </a>
          ))}
        </div>
      </div>
    </details>
  )
}
