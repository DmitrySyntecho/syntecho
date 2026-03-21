'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { StickyCTA } from '@/components/sticky-cta'

interface TOCItem {
  id: string
  text: string
  level: number
}

interface ArticleLayoutProps {
  children: React.ReactNode
  title: string
  subtitle?: string
  badge?: string
  toc?: TOCItem[]
  showSidebar?: boolean
}

export function ArticleLayout({
  children,
  title,
  subtitle,
  badge,
  toc = [],
  showSidebar = true,
}: ArticleLayoutProps) {
  const [activeId, setActiveId] = useState<string>('')
  const observerRef = useRef<IntersectionObserver | null>(null)

  useEffect(() => {
    if (toc.length === 0) return

    observerRef.current = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        }
      },
      { rootMargin: '-80px 0px -60% 0px', threshold: 0.1 }
    )

    for (const item of toc) {
      const el = document.getElementById(item.id)
      if (el) observerRef.current.observe(el)
    }

    return () => observerRef.current?.disconnect()
  }, [toc])

  return (
    <>
      <section className="relative overflow-hidden pt-32 pb-12 lg:pt-40 lg:pb-16">
        <div className="pointer-events-none absolute inset-0">
          <div className="grid-pattern absolute inset-0" />
          <div className="absolute top-20 left-1/4 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-primary/15 blur-[140px]" />
          <div className="vignette absolute inset-0" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6">
          {badge && (
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5">
              <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
              <span className="text-sm font-medium text-primary">{badge}</span>
            </div>
          )}
          <h1 className="max-w-4xl text-balance text-3xl font-bold leading-[1.15] tracking-tight text-foreground md:text-4xl lg:text-5xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-foreground/60">
              {subtitle}
            </p>
          )}
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className={cn('flex gap-12', showSidebar && toc.length > 0 ? 'lg:flex-row' : '')}>
            {/* Main Content */}
            <article className="prose-custom min-w-0 flex-1">
              {children}
            </article>

            {/* Sidebar TOC */}
            {showSidebar && toc.length > 0 && (
              <aside className="hidden w-64 shrink-0 lg:block">
                <nav className="sticky top-28">
                  <p className="mb-4 text-xs font-semibold uppercase tracking-[0.15em] text-foreground/40">
                    On this page
                  </p>
                  <ul className="space-y-1">
                    {toc.map((item) => (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className={cn(
                            'block rounded-md py-1.5 text-sm leading-snug transition-colors',
                            item.level === 2 ? 'pl-3' : 'pl-6',
                            activeId === item.id
                              ? 'border-l-2 border-primary font-medium text-primary'
                              : 'border-l-2 border-transparent text-foreground/50 hover:text-foreground/80'
                          )}
                        >
                          {item.text}
                        </a>
                      </li>
                    ))}
                  </ul>

                  {/* Sidebar CTA */}
                  <div className="mt-8 rounded-xl border border-border/50 bg-card p-5">
                    <p className="text-sm font-semibold text-foreground">Need help with this?</p>
                    <p className="mt-1 text-xs leading-relaxed text-foreground/50">
                      Get a free assessment from our engineering team.
                    </p>
                    <Link
                      href="/tools/ai-readiness-assessment"
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-primary/80"
                    >
                      Get an Assessment <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </nav>
              </aside>
            )}
          </div>
        </div>
      </section>

      <StickyCTA />
    </>
  )
}
