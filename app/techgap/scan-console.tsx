'use client'

import { useEffect, useRef, useState } from 'react'
import { CONSOLE_LINES } from './data'

/* ──────────────────────────────────────────────────────────────────────────
   Scan console — a quiet, slim status strip that appears after the website is
   entered and stays for the rest of the form: a pulsing dot + target, one
   looping typewriter status line, and a checkpoint tally. Deliberately kept
   low-key so the current question stays the main focus; it signals that a scan
   is running in the background without ever revealing a finding.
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
        borderRadius: 10,
        border: '1px solid var(--tg-border)',
        background: 'var(--tg-surface)',
        padding: '0.5rem 0.7rem',
        fontSize: '0.75rem',
        lineHeight: 1.4,
      }}
      role="status"
      aria-live="polite"
    >
      {/* Top row: live target on the left, checkpoint tally on the right. */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.6rem',
        }}
      >
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            minWidth: 0,
            color: 'var(--tg-text)',
          }}
        >
          <span className="tg-dot" aria-hidden />
          <span style={{ color: 'var(--tg-muted)' }}>scanning</span>
          <span
            style={{
              color: 'var(--tg-accent)',
              fontWeight: 600,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {target || 'your business'}
          </span>
        </span>
        <span
          style={{
            color: 'var(--tg-faint)',
            whiteSpace: 'nowrap',
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          <span style={{ color: 'var(--tg-accent)', fontWeight: 700 }}>{checkpoints}</span> checkpoints
        </span>
      </div>

      {/* One quiet status line — shows the gap flash when present, otherwise the
          looping typewriter. Single line, ellipsis-clamped, so it never grows or
          wraps and never competes with the question. */}
      <div
        style={{
          marginTop: '0.25rem',
          minHeight: '1.35em',
          color: 'var(--tg-faint)',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
        }}
      >
        {flash ? (
          <span style={{ color: 'var(--tg-accent)', fontStyle: 'italic' }}>{flash}</span>
        ) : (
          <>
            <span style={current.isGap ? { color: 'var(--tg-accent)' } : undefined}>{typed}</span>
            <span className="tg-caret" aria-hidden />
          </>
        )}
      </div>
    </div>
  )
}
