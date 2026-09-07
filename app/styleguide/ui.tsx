'use client'

import * as React from 'react'
import { Check, Copy as CopyIcon, Download, Code2, Eye } from 'lucide-react'
import { cn } from '@/lib/utils'

/* ────────────────────────────────────────────────────────────────────────────
   Copy to clipboard
   ──────────────────────────────────────────────────────────────────────────── */

function useCopy() {
  const [copied, setCopied] = React.useState(false)
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null)

  React.useEffect(() => () => { if (timer.current) clearTimeout(timer.current) }, [])

  const copy = React.useCallback(async (value: string) => {
    try {
      await navigator.clipboard.writeText(value)
    } catch {
      // Clipboard API needs a secure context; fall back to a throwaway textarea.
      const el = document.createElement('textarea')
      el.value = value
      el.style.position = 'fixed'
      el.style.opacity = '0'
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
    }
    setCopied(true)
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 1400)
  }, [])

  return { copied, copy }
}

/** Any element made copy-on-click, with a transient confirmation. */
export function Copy({
  value,
  children,
  className,
  title,
}: {
  value: string
  children: React.ReactNode
  className?: string
  title?: string
}) {
  const { copied, copy } = useCopy()
  return (
    <button
      type="button"
      onClick={() => copy(value)}
      title={title ?? `Copy ${value}`}
      aria-label={`Copy ${value}`}
      className={cn('group/copy relative text-left', className)}
    >
      {children}
      <span
        aria-hidden
        className={cn(
          'pointer-events-none absolute right-2 top-2 flex items-center gap-1 rounded-md bg-foreground px-2 py-1 text-[10px] font-semibold text-background transition-all duration-200',
          copied ? 'opacity-100' : 'opacity-0'
        )}
      >
        <Check className="h-3 w-3" /> Copied
      </span>
    </button>
  )
}

/** A mono value chip. Click copies. The workhorse of this page. */
export function CopyChip({
  value,
  label,
  className,
  tone = 'default',
}: {
  value: string
  label?: string
  className?: string
  tone?: 'default' | 'muted' | 'primary'
}) {
  const { copied, copy } = useCopy()
  return (
    <button
      type="button"
      onClick={() => copy(value)}
      title={`Copy ${value}`}
      className={cn(
        'group inline-flex max-w-full items-center gap-2 rounded-lg border px-2.5 py-1.5 font-mono text-xs transition-colors',
        tone === 'primary'
          ? 'border-primary/30 bg-primary/10 text-primary hover:border-primary/60'
          : tone === 'muted'
            ? 'border-border/60 bg-secondary/50 text-muted-foreground hover:border-primary/40 hover:text-foreground'
            : 'border-border bg-card text-foreground/80 hover:border-primary/50 hover:text-foreground',
        className
      )}
    >
      {label && <span className="shrink-0 text-[10px] uppercase tracking-wider opacity-50">{label}</span>}
      <span className="truncate">{value}</span>
      {copied ? (
        <Check className="h-3 w-3 shrink-0 text-primary" />
      ) : (
        <CopyIcon className="h-3 w-3 shrink-0 opacity-0 transition-opacity group-hover:opacity-60" />
      )}
    </button>
  )
}

/* ────────────────────────────────────────────────────────────────────────────
   Layout scaffolding
   ──────────────────────────────────────────────────────────────────────────── */

export function Section({
  id,
  num,
  title,
  lede,
  source,
  children,
}: {
  id: string
  num: number
  title: string
  lede?: React.ReactNode
  /** Where in the repo these values come from — this page documents, it doesn't invent. */
  source?: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-border/60 py-16 first:border-t-0 lg:py-24">
      <header className="mb-10 lg:mb-14">
        <div className="mb-4 flex items-center gap-3">
          <span className="font-mono text-xs font-semibold text-primary">
            {String(num).padStart(2, '0')}
          </span>
          <span className="h-px w-8 bg-primary/40" />
          {source && (
            <code className="rounded-md bg-secondary/60 px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
              {source}
            </code>
          )}
        </div>
        <h2 className="mb-0 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          {title}
        </h2>
        {lede && (
          <div className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {lede}
          </div>
        )}
      </header>
      {children}
    </section>
  )
}

export function SubHead({
  children,
  meta,
  className,
}: {
  children: React.ReactNode
  meta?: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn('mb-5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1', className)}>
      <h3 className="mb-0 text-sm font-semibold uppercase tracking-[0.14em] text-foreground/70">
        {children}
      </h3>
      {meta && <span className="text-xs text-muted-foreground">{meta}</span>}
    </div>
  )
}

/** The page's standard panel — the site's own card treatment. */
export function Panel({
  children,
  className,
  padded = true,
}: {
  children: React.ReactNode
  className?: string
  padded?: boolean
}) {
  return (
    <div
      className={cn(
        'card-light-glow overflow-hidden rounded-xl border border-border bg-card',
        padded && 'p-5',
        className
      )}
    >
      {children}
    </div>
  )
}

/** Neutral checkerboard-ish stage for previewing things with transparency. */
export function Stage({
  children,
  tone = 'card',
  className,
}: {
  children: React.ReactNode
  tone?: 'card' | 'ink' | 'brand' | 'paper'
  className?: string
}) {
  return (
    <div
      className={cn(
        'flex min-h-[9rem] items-center justify-center rounded-xl border p-8',
        tone === 'ink' && 'border-white/10 bg-[#0D0B1A]',
        tone === 'paper' && 'border-border bg-white',
        tone === 'brand' && 'border-primary/30 bg-primary',
        tone === 'card' && 'border-border bg-secondary/40',
        className
      )}
    >
      {children}
    </div>
  )
}

/* ────────────────────────────────────────────────────────────────────────────
   Code
   ──────────────────────────────────────────────────────────────────────────── */

export function CodeBlock({
  code,
  className,
  maxHeight,
}: {
  code: string
  className?: string
  maxHeight?: string
}) {
  const { copied, copy } = useCopy()
  return (
    <div className={cn('group relative overflow-hidden rounded-xl border border-border bg-secondary/40', className)}>
      <button
        type="button"
        onClick={() => copy(code)}
        className="absolute right-2 top-2 z-10 flex items-center gap-1.5 rounded-lg border border-border bg-card px-2.5 py-1.5 text-[11px] font-medium text-muted-foreground opacity-0 transition-all hover:border-primary/50 hover:text-foreground group-hover:opacity-100 focus-visible:opacity-100"
      >
        {copied ? <Check className="h-3 w-3 text-primary" /> : <CopyIcon className="h-3 w-3" />}
        {copied ? 'Copied' : 'Copy'}
      </button>
      <pre
        className="overflow-x-auto p-4 pr-24 font-mono text-[11.5px] leading-relaxed text-foreground/80 md:text-xs"
        style={maxHeight ? { maxHeight, overflowY: 'auto' } : undefined}
      >
        <code>{code}</code>
      </pre>
    </div>
  )
}

/** Preview / Code switch — the pattern a component library expects. */
export function PreviewCode({
  preview,
  code,
  stage = 'card',
  className,
}: {
  preview: React.ReactNode
  code: string
  stage?: 'card' | 'ink' | 'paper' | 'none'
  className?: string
}) {
  const [tab, setTab] = React.useState<'preview' | 'code'>('preview')
  return (
    <div className={cn('overflow-hidden rounded-xl border border-border bg-card', className)}>
      <div className="flex items-center gap-1 border-b border-border/60 bg-secondary/30 p-1.5">
        {(['preview', 'code'] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors',
              tab === t
                ? 'bg-card text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            )}
          >
            {t === 'preview' ? <Eye className="h-3.5 w-3.5" /> : <Code2 className="h-3.5 w-3.5" />}
            {t === 'preview' ? 'Preview' : 'Code'}
          </button>
        ))}
      </div>
      {tab === 'preview' ? (
        <div
          className={cn(
            'p-6 md:p-8',
            stage === 'ink' && 'bg-[#0D0B1A]',
            stage === 'paper' && 'bg-white',
            stage === 'card' && 'bg-secondary/20'
          )}
        >
          {preview}
        </div>
      ) : (
        <pre className="overflow-x-auto bg-secondary/40 p-4 font-mono text-[11.5px] leading-relaxed text-foreground/80 md:text-xs">
          <code>{code}</code>
        </pre>
      )}
    </div>
  )
}

/* ────────────────────────────────────────────────────────────────────────────
   Downloads
   ──────────────────────────────────────────────────────────────────────────── */

export function DownloadLink({
  href,
  label,
  meta,
  primary = false,
  className,
}: {
  href: string
  label: string
  meta?: string
  primary?: boolean
  className?: string
}) {
  return (
    <a
      href={href}
      download
      className={cn(
        'inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold transition-all',
        primary
          ? 'bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25'
          : 'border border-border bg-card text-foreground/80 hover:border-primary/50 hover:text-foreground',
        className
      )}
    >
      <Download className="h-3.5 w-3.5 shrink-0" />
      <span className="truncate">{label}</span>
      {meta && <span className="shrink-0 font-mono text-[10px] font-normal opacity-55">{meta}</span>}
    </a>
  )
}

export function formatBytes(bytes?: number) {
  if (!bytes) return ''
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`
}

/* ────────────────────────────────────────────────────────────────────────────
   Do / Don't
   ──────────────────────────────────────────────────────────────────────────── */

export function Verdict({
  ok,
  title,
  note,
  children,
}: {
  ok: boolean
  title: string
  note: string
  children: React.ReactNode
}) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-xl border',
        ok ? 'border-emerald-500/30 bg-emerald-500/[0.04]' : 'border-red-500/30 bg-red-500/[0.04]'
      )}
    >
      <div className="flex min-h-[8rem] items-center justify-center border-b border-inherit p-6">
        {children}
      </div>
      <div className="p-4">
        <div className="flex items-center gap-2">
          <span
            className={cn(
              'inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white',
              ok ? 'bg-emerald-600' : 'bg-red-600'
            )}
          >
            {ok ? '✓' : '✕'}
          </span>
          <span
            className={cn(
              'text-[11px] font-bold uppercase tracking-[0.14em]',
              ok ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'
            )}
          >
            {ok ? 'Do' : "Don't"}
          </span>
          <span className="text-sm font-semibold text-foreground">{title}</span>
        </div>
        <p className="mb-0 mt-1.5 max-w-none text-xs leading-relaxed text-muted-foreground">{note}</p>
      </div>
    </div>
  )
}

/* ────────────────────────────────────────────────────────────────────────────
   Misc
   ──────────────────────────────────────────────────────────────────────────── */

/** Small labelled stat, used for measured facts (usage counts, ratios). */
export function Fact({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-border bg-card px-3 py-2">
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="mt-0.5 font-mono text-sm font-semibold text-foreground">{value}</div>
    </div>
  )
}

/** "Used N× in the codebase" — the honesty badge on every measured scale. */
export function Uses({ n }: { n: number }) {
  if (!n) return null
  return (
    <span className="shrink-0 rounded-md bg-secondary/70 px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
      {n}×
    </span>
  )
}

export function Note({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-0 mt-3 max-w-none text-xs leading-relaxed text-muted-foreground">{children}</p>
  )
}
