'use client'

import * as React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight, Download, Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { ThemeToggle } from '@/components/theme-toggle'
import { SECTIONS, SECTION_GROUPS } from './sections'
import kit from '@/lib/brand/asset-manifest.json'

export function StyleguideShell() {
  const ids = React.useMemo(() => SECTIONS.map((s) => s.id), [])
  const active = useScrollSpy(ids)
  const [mobileOpen, setMobileOpen] = React.useState(false)

  React.useEffect(() => {
    if (!mobileOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [mobileOpen])

  return (
    // overflow-x-clip, not overflow-x-hidden: hidden creates a scroll container
    // on the ancestor chain and silently breaks position: sticky below.
    <div className="min-h-screen overflow-x-clip bg-background">
      <TopBar onMenu={() => setMobileOpen(true)} activeLabel={SECTIONS.find((s) => s.id === active)?.label} />

      <div className="mx-auto flex w-full max-w-[100rem] gap-0 px-0 lg:px-6">
        {/* Desktop sidebar — fixed to the viewport, scrolls independently */}
        <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-64 shrink-0 overflow-y-auto border-r border-border/60 py-8 pr-6 lg:block xl:w-72">
          <SidebarNav active={active} />
        </aside>

        <main className="min-w-0 flex-1 px-5 pb-32 sm:px-8 lg:px-12">
          {SECTIONS.map((s, i) => (
            <s.Component key={s.id} id={s.id} num={i + 1} />
          ))}
          <Colophon />
        </main>
      </div>

      {/* Mobile sheet */}
      <div
        className={cn(
          'fixed inset-0 z-50 lg:hidden',
          mobileOpen ? 'pointer-events-auto' : 'pointer-events-none'
        )}
        aria-hidden={!mobileOpen}
      >
        <div
          onClick={() => setMobileOpen(false)}
          className={cn(
            'absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300',
            mobileOpen ? 'opacity-100' : 'opacity-0'
          )}
        />
        <div
          className={cn(
            'absolute inset-y-0 left-0 w-[19rem] max-w-[85vw] overflow-y-auto border-r border-border bg-card p-6 transition-transform duration-300',
            mobileOpen ? 'translate-x-0' : '-translate-x-full'
          )}
        >
          <div className="mb-6 flex items-center justify-between">
            <span className="text-sm font-semibold text-foreground">Contents</span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close contents"
              className="rounded-lg p-1.5 text-foreground/70 hover:bg-secondary hover:text-foreground"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <SidebarNav active={active} onNavigate={() => setMobileOpen(false)} />
        </div>
      </div>
    </div>
  )
}

/* ── top bar ─────────────────────────────────────────────────────────────── */

function TopBar({ onMenu, activeLabel }: { onMenu: () => void; activeLabel?: string }) {
  return (
    <header className="glass sticky top-0 z-40 h-14 border-b border-border/60">
      <div className="mx-auto flex h-full w-full max-w-[100rem] items-center gap-3 px-5 sm:px-8 lg:px-6">
        <button
          type="button"
          onClick={onMenu}
          aria-label="Open contents"
          className="-ml-1.5 rounded-lg p-1.5 text-foreground/70 hover:bg-secondary hover:text-foreground lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>

        <Link href="/" className="flex shrink-0 items-center gap-2.5" title="Back to syntecho.com">
          <Image
            src="/brand/logo/syntecho-mark.svg"
            alt=""
            width={26}
            height={26}
            className="h-[26px] w-[26px]"
          />
          <span className="hidden text-sm font-semibold text-foreground sm:inline">Syntecho</span>
        </Link>

        <span className="hidden h-4 w-px bg-border sm:block" />

        <span className="truncate text-sm font-medium text-foreground/70">
          Brand &amp; UI Style Guide
        </span>

        {activeLabel && (
          <span className="hidden truncate text-xs text-muted-foreground xl:inline">
            / {activeLabel}
          </span>
        )}

        <div className="ml-auto flex items-center gap-2">
          <a
            href={kit.kit.src}
            download
            className="hidden items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25 sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" /> Brand kit
          </a>
          <Link
            href="/"
            className="hidden items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground md:inline-flex"
          >
            syntecho.com <ArrowUpRight className="h-3 w-3" />
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}

/* ── nav ─────────────────────────────────────────────────────────────────── */

function SidebarNav({ active, onNavigate }: { active: string | null; onNavigate?: () => void }) {
  const activeRef = React.useRef<HTMLAnchorElement | null>(null)

  // Keep the highlighted item in view as the reader scrolls the page.
  React.useEffect(() => {
    activeRef.current?.scrollIntoView({ block: 'nearest' })
  }, [active])

  return (
    <nav className="space-y-7">
      {SECTION_GROUPS.map((group) => (
        <div key={group.name}>
          <div className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground/70">
            {group.name}
          </div>
          <ul className="space-y-0.5">
            {SECTIONS.filter((s) => s.group === group.name).map((s) => {
              const isActive = active === s.id
              const num = SECTIONS.findIndex((x) => x.id === s.id) + 1
              return (
                <li key={s.id}>
                  <a
                    ref={isActive ? activeRef : undefined}
                    href={`#${s.id}`}
                    onClick={onNavigate}
                    className={cn(
                      'flex items-center gap-2.5 rounded-lg px-3 py-1.5 text-[13px] transition-colors',
                      isActive
                        ? 'bg-primary/10 font-semibold text-primary'
                        : 'text-foreground/65 hover:bg-secondary hover:text-foreground'
                    )}
                  >
                    <span
                      className={cn(
                        'w-4 shrink-0 font-mono text-[10px]',
                        isActive ? 'text-primary' : 'text-muted-foreground/50'
                      )}
                    >
                      {String(num).padStart(2, '0')}
                    </span>
                    <span className="truncate">{s.label}</span>
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </nav>
  )
}

/* ── scrollspy ───────────────────────────────────────────────────────────── */

/**
 * Highlights the section whose top edge last crossed the reading line just
 * below the sticky bar. Using a rootMargin band rather than "most visible"
 * keeps the highlight stable through tall sections that never fully fit.
 */
function useScrollSpy(ids: string[]) {
  const [active, setActive] = React.useState<string | null>(ids[0] ?? null)

  React.useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))
    if (!elements.length) return

    const pick = () => {
      const line = 96 // sticky bar height + breathing room
      let current = elements[0]
      for (const el of elements) {
        if (el.getBoundingClientRect().top - line <= 0) current = el
        else break
      }
      // At the very bottom, prefer the last section even if its top is off-screen.
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 80) {
        current = elements[elements.length - 1]
      }
      setActive(current.id)
    }

    let queued = false
    const onScroll = () => {
      if (queued) return
      queued = true
      requestAnimationFrame(() => {
        queued = false
        pick()
      })
    }

    pick()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [ids])

  return active
}

/* ── footer ──────────────────────────────────────────────────────────────── */

function Colophon() {
  return (
    <footer className="border-t border-border/60 py-12">
      <p className="mb-0 max-w-none text-xs leading-relaxed text-muted-foreground">
        Every value on this page is read out of the running site.{' '}
        <code className="rounded bg-secondary/60 px-1 py-0.5 font-mono text-[11px]">app/globals.css</code>{' '}
        is the source of truth for colour, radius, gradients and effects;{' '}
        <code className="rounded bg-secondary/60 px-1 py-0.5 font-mono text-[11px]">
          public/images/syntecho-logo.svg
        </code>{' '}
        for the mark; the spacing, radius, container and breakpoint scales are measured by scanning
        which utilities the app actually uses. Regenerate with{' '}
        <code className="rounded bg-secondary/60 px-1 py-0.5 font-mono text-[11px]">
          node scripts/generate-design-tokens.mjs
        </code>{' '}
        and{' '}
        <code className="rounded bg-secondary/60 px-1 py-0.5 font-mono text-[11px]">
          node scripts/generate-brand-assets.mjs
        </code>
        .
      </p>
      <p className="mb-0 mt-4 text-xs text-muted-foreground/70">
        © {new Date().getFullYear()} Syntecho. Internal reference — not indexed.
      </p>
    </footer>
  )
}
