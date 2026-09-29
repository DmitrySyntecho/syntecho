'use client'

import { useState } from 'react'
import { Award, ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { TeamCertificate } from '@/lib/team-members'

interface TeamCertificationsProps {
  certificates: TeamCertificate[]
  memberName: string
}

function getCertificateMeta(certificate: TeamCertificate) {
  return [certificate.issuer, certificate.year].filter(Boolean).join(', ')
}

export function TeamCertifications({ certificates, memberName }: TeamCertificationsProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)

  if (certificates.length === 0) {
    return null
  }

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setActiveIndex(0)
          setIsOpen(true)
        }}
        className="mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-primary/8 px-3.5 py-2 text-sm font-semibold text-primary transition-colors hover:bg-primary/12"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/12">
          <Award className="h-4 w-4 text-primary" />
        </span>
        {certificates.length} {certificates.length === 1 ? 'Certification' : 'Certifications'}
      </button>

      {isOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby={`team-certs-title-${memberName}`}
        >
          <div
            className="absolute inset-0 bg-[rgba(12,16,28,0.58)] backdrop-blur-md"
            onClick={() => setIsOpen(false)}
          />

          <div className="relative w-full max-w-xl overflow-hidden rounded-[1.9rem] border border-white/12 bg-[linear-gradient(180deg,rgba(255,255,255,0.94),rgba(249,247,255,0.92))] shadow-[0_32px_90px_-34px_rgba(15,23,42,0.65)]">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close certifications modal"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/4 text-foreground/55 transition-colors hover:bg-black/7 hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="px-6 pt-6 md:px-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary/80">
                Certifications
              </p>
              <h3
                id={`team-certs-title-${memberName}`}
                className="mt-2 pr-12 text-[1.7rem] font-semibold tracking-tight text-foreground"
              >
                {memberName}
              </h3>
            </div>

            <div className="px-6 pb-6 pt-5 md:px-7">
              <div className="overflow-hidden">
                <div
                  className="flex transition-transform duration-300 ease-out"
                  style={{
                    width: `${certificates.length * 100}%`,
                    transform: `translateX(-${activeIndex * (100 / certificates.length)}%)`,
                  }}
                >
                  {certificates.map((certificate) => {
                    const itemMeta = getCertificateMeta(certificate)

                    return (
                      <div
                        key={`${memberName}-${certificate.provider}-${certificate.name}`}
                        className="shrink-0"
                        style={{ width: `${100 / certificates.length}%` }}
                      >
                        <div className="rounded-[1.45rem] bg-white/80 p-5 shadow-[0_20px_45px_-30px_rgba(15,23,42,0.35)] ring-1 ring-black/4">
                          <div className="flex items-start justify-between gap-4">
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">
                                  {certificate.provider}
                                </span>
                              </div>
                              <p className="mt-4 text-[1.02rem] font-medium leading-relaxed text-foreground">
                                {certificate.name}
                              </p>
                              {itemMeta ? (
                                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                                  {itemMeta}
                                </p>
                              ) : null}
                            </div>

                            {certificate.credentialUrl ? (
                              <a
                                href={certificate.credentialUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="shrink-0 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
                              >
                                View
                              </a>
                            ) : null}
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setActiveIndex((current) => (current === 0 ? certificates.length - 1 : current - 1))}
                  aria-label="Previous certificate"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground/60 transition-colors hover:text-foreground"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Prev
                </button>

                <div className="flex items-center justify-center gap-2">
                  {certificates.map((_, index) => (
                    <button
                      key={`${memberName}-cert-dot-${index}`}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      aria-label={`Go to certificate ${index + 1}`}
                      className={`h-2.5 rounded-full transition-all ${
                        index === activeIndex ? 'w-8 bg-primary' : 'w-2.5 bg-foreground/15 hover:bg-foreground/25'
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setActiveIndex((current) => (current === certificates.length - 1 ? 0 : current + 1))}
                  aria-label="Next certificate"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground/60 transition-colors hover:text-foreground"
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-3 text-center text-xs text-muted-foreground">
                {activeIndex + 1} / {certificates.length}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  )
}
