'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { createPortal } from 'react-dom';
import { Award, ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { TeamCertificate } from '@/lib/team-members';

interface TeamCertificationsProps {
  certificates: TeamCertificate[];
  memberName: string;
}

export function TeamCertifications({ certificates, memberName }: TeamCertificationsProps) {
  const visibleCertificates = certificates.filter((certificate) => Boolean(certificate.image));
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomedImage, setZoomedImage] = useState<{ src: string; alt: string } | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isOpen && !zoomedImage) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;

      if (zoomedImage) {
        setZoomedImage(null);
        return;
      }

      setIsOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, zoomedImage]);

  if (!visibleCertificates.length) return null;

  const closeModal = () => {
    setZoomedImage(null);
    setIsOpen(false);
  };

  const openModal = () => {
    setActiveIndex(0);
    setZoomedImage(null);
    setIsOpen(true);
  };

  const showPrev = () => {
    setActiveIndex((current) => (current === 0 ? visibleCertificates.length - 1 : current - 1));
  };

  const showNext = () => {
    setActiveIndex((current) => (current === visibleCertificates.length - 1 ? 0 : current + 1));
  };

  return (
    <>
      <button
        type="button"
        onClick={openModal}
        className="mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-primary/8 px-3.5 py-2 text-sm font-semibold text-primary transition-colors hover:bg-primary/12"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/12">
          <Award className="h-4 w-4 text-primary" />
        </span>
        {visibleCertificates.length} {visibleCertificates.length === 1 ? 'Certification' : 'Certifications'}
      </button>

      <details className="mt-1.5 text-[10px] leading-relaxed text-foreground/45">
        <summary className="w-fit cursor-pointer list-none select-none transition-colors hover:text-foreground/65">
          Certificate files
        </summary>
        <div className="mt-1.5 flex flex-col items-start gap-1">
          {visibleCertificates.map((certificate) => (
            <a
              key={`${memberName}-file-${certificate.provider}-${certificate.name}`}
              href={certificate.image}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-border underline-offset-3 transition-colors hover:text-primary hover:decoration-primary/40"
            >
              {certificate.name}
            </a>
          ))}
        </div>
      </details>

      {mounted && isOpen
        ? createPortal(
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
              <div className="absolute inset-0 bg-[rgba(12,16,28,0.56)] backdrop-blur-sm" onClick={closeModal} />

              <div
                className="relative z-10 flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-[2rem] border border-border/60 bg-background/96 shadow-[0_38px_100px_-42px_rgba(15,23,42,0.65)] supports-[backdrop-filter]:backdrop-blur-xl"
                role="dialog"
                aria-modal="true"
                aria-labelledby={`team-certs-title-${memberName}`}
                onClick={(event) => event.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close certifications modal"
                  className="absolute right-5 top-5 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-secondary/80 text-foreground/55 transition-colors hover:bg-secondary hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>

                <div className="border-b border-border/60 px-6 py-6 md:px-8">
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

                <div className="flex-1 overflow-y-auto px-6 py-6 md:px-8">
                  <div className="overflow-hidden">
                    <div
                      className="flex transition-transform duration-300 ease-out"
                      style={{
                        width: `${visibleCertificates.length * 100}%`,
                        transform: `translateX(-${activeIndex * (100 / visibleCertificates.length)}%)`,
                      }}
                    >
                      {visibleCertificates.map((certificate) => {
                        const imageAlt = `${certificate.name} certificate for ${memberName}`;

                        return (
                          <div
                            key={`${memberName}-${certificate.provider}-${certificate.name}`}
                            className="shrink-0"
                            style={{ width: `${100 / visibleCertificates.length}%` }}
                          >
                            <article className="mx-auto max-w-2xl rounded-[1.5rem] border border-border/50 bg-card/92 p-4 shadow-[0_20px_45px_-30px_rgba(15,23,42,0.35)] md:p-5">
                              <button
                                type="button"
                                onClick={() => setZoomedImage({ src: certificate.image!, alt: imageAlt })}
                                aria-label={`Enlarge certificate image for ${certificate.name}`}
                                className="mb-4 block w-full"
                              >
                                <div className="relative aspect-[16/10] overflow-hidden rounded-[1rem] bg-background ring-1 ring-border/60 transition-transform hover:scale-[1.01]">
                                  <Image
                                    src={certificate.image!}
                                    alt={imageAlt}
                                    fill
                                    className="object-contain"
                                    sizes="(min-width: 1024px) 760px, 90vw"
                                  />
                                </div>
                              </button>

                              <div className="flex items-start justify-between gap-4">
                                <div className="min-w-0">
                                  <div className="flex flex-wrap items-center gap-2">
                                    <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">
                                      {certificate.tag ?? certificate.provider}
                                    </span>
                                  </div>
                                  <p className="mt-3 text-base font-medium leading-relaxed text-foreground">
                                    {certificate.name}
                                  </p>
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
                            </article>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {visibleCertificates.length > 1 ? (
                  <div className="border-t border-border/60 px-6 py-4 md:px-8">
                    <div className="mx-auto flex max-w-3xl items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={showPrev}
                        aria-label="Previous certificate"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground/60 transition-colors hover:text-foreground"
                      >
                        <ChevronLeft className="h-4 w-4" />
                        Prev
                      </button>

                      <div className="flex items-center justify-center gap-2">
                        {visibleCertificates.map((_, index) => (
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
                        onClick={showNext}
                        aria-label="Next certificate"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground/60 transition-colors hover:text-foreground"
                      >
                        Next
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ) : null}
              </div>
            </div>,
            document.body,
          )
        : null}

      {mounted && zoomedImage
        ? createPortal(
            <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6">
              <div
                className="absolute inset-0 bg-[rgba(8,10,18,0.82)] backdrop-blur-sm"
                onClick={() => setZoomedImage(null)}
              />

              <div className="relative z-10 w-full max-w-6xl" onClick={() => setZoomedImage(null)}>
                <div className="relative h-[88vh] overflow-hidden rounded-[1.5rem] border border-white/10 bg-background/10">
                  <Image src={zoomedImage.src} alt={zoomedImage.alt} fill className="object-contain" sizes="100vw" />
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
