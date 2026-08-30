'use client'

import { useEffect, useRef, useState } from 'react'
import { CONSOLE_LINES } from './data'

/* The four analysis channels shown as live audit meters. */
const ANALYSIS_CHANNELS = ['Website', 'Reviews', 'Competitors', 'Pricing']

/* ──────────────────────────────────────────────────────────────────────────
   Scan console — the signature element. A slim terminal strip that appears
   after the website is entered and stays for the rest of the form:
   pulsing dot + target, typewriter status lines that loop, and a checkpoint
   counter that ticks up slowly. It never reveals a finding — only that
   findings exist.
   ────────────────────────────────────────────────────────────────────────── */

export function ScanConsole({
  target,
  checkpoints,
  extraLine,
}: {
  target: string
  checkpoints: number
  /** Transient accent line pushed in from the form (e.g. "Gap logged in Sales…"). */
  extraLine?: string | null
}) {
  const [lineIndex, setLineIndex] = useState(0)
  const [typed, setTyped] = useState('')
  const [flash, setFlash] = useState<string | null>(null)
  const flashTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Live audit meters — each channel random-walks upward then loops, so the
  // panel reads like a system actively computing four analyses in parallel.
  const [meters, setMeters] = useState<number[]>([14, 6, 22, 9])
  useEffect(() => {
    const id = setInterval(() => {
      setMeters((prev) =>
        prev.map((v) => {
          const next = v + 4 + Math.random() * 11
          return next >= 100 ? 6 + Math.random() * 12 : next
        }),
      )
    }, 720)
    return () => clearInterval(id)
  }, [])

  const current = CONSOLE_LINES[lineIndex]

  // Typewriter: type the current line, hold, then advance to the next (loop).
  useEffect(() => {
    let char = 0
    setTyped('')
    const full = current.text
    const typer = setInterval(() => {
      char++
      setTyped(full.slice(0, char))
      if (char >= full.length) {
        clearInterval(typer)
      }
    }, 34)

    const advance = setTimeout(() => {
      setLineIndex((i) => (i + 1) % CONSOLE_LINES.length)
    }, 2500)

    return () => {
      clearInterval(typer)
      clearTimeout(advance)
    }
  }, [lineIndex, current.text])

  // Surface a transient accent line when the form logs a gap.
  useEffect(() => {
    if (!extraLine) return
    setFlash(extraLine)
    if (flashTimer.current) clearTimeout(flashTimer.current)
    flashTimer.current = setTimeout(() => setFlash(null), 2600)
    return () => {
      if (flashTimer.current) clearTimeout(flashTimer.current)
    }
  }, [extraLine])

  return (
    <div
      className="tg-mono"
      style={{
        position: 'relative',
        overflow: 'hidden',
        borderRadius: 12,
        border: '1px solid var(--tg-border)',
        background: 'linear-gradient(180deg, var(--tg-surface), var(--tg-bg-2))',
        padding: '0.7rem 0.85rem',
        fontSize: '0.8125rem',
        lineHeight: 1.5,
      }}
      role="status"
      aria-live="polite"
    >
      {/* Sweeping violet scan beam (decorative) */}
      <div className="tg-scanbeam" aria-hidden />

      {/* Target line */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', color: 'var(--tg-text)' }}>
        <span className="tg-dot" aria-hidden />
        <span style={{ color: 'var(--tg-muted)' }}>scanning</span>
        <span style={{ color: 'var(--tg-accent)', fontWeight: 600, wordBreak: 'break-all' }}>
          {target || 'your business'}
        </span>
      </div>

      {/* Status line (typewriter) — reserve two lines so a line that wraps on a
          narrow phone can't grow the console and shove the question below it. */}
      <div style={{ marginTop: '0.4rem', minHeight: '2.9em', color: 'var(--tg-muted)' }}>
        <span
          style={
            current.isGap
              ? { color: 'var(--tg-accent)', fontStyle: 'italic' }
              : undefined
          }
        >
          {typed}
        </span>
        <span className="tg-caret" aria-hidden />
      </div>

      {/* Transient gap flash — slot is always present (fixed height) so it never
          reflows the layout when a gap flash appears or clears. */}
      <div
        aria-live="polite"
        style={{
          minHeight: '1.4em',
          color: 'var(--tg-accent)',
          fontStyle: 'italic',
          opacity: flash ? 1 : 0,
          transition: 'opacity 0.2s ease',
        }}
      >
        {flash || '\u00A0'}
      </div>

      {/* Live audit meters — four channels computing in parallel */}
      <div className="tg-analysis" aria-hidden>
        {ANALYSIS_CHANNELS.map((label, i) => (
          <div className="tg-metric" key={label}>
            <div className="tg-metric__head">
              <span className="tg-metric__label">{label}</span>
              <span className="tg-metric__val">{Math.round(meters[i])}%</span>
            </div>
            <div className="tg-meter">
              <span className="tg-meter__fill" style={{ width: `${meters[i]}%` }} />
            </div>
          </div>
        ))}
      </div>

      {/* Processing equalizer */}
      <div className="tg-eq" aria-hidden>
        {Array.from({ length: 14 }).map((_, i) => (
          <span key={i} style={{ animationDelay: `${i * 0.09}s` }} />
        ))}
      </div>

      {/* Checkpoint counter */}
      <div
        style={{
          marginTop: '0.5rem',
          paddingTop: '0.5rem',
          borderTop: '1px dashed var(--tg-border)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          color: 'var(--tg-faint)',
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        <span>
          <span style={{ color: 'var(--tg-accent)', fontWeight: 700 }}>{checkpoints}</span> checkpoints
          scanned
        </span>
        <span aria-hidden style={{ letterSpacing: '0.15em' }}>● ● ●</span>
      </div>
    </div>
  )
}
