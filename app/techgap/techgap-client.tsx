'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Search,
  Radar,
  Building2,
  Blocks,
  Phone,
  BarChart3,
  Target,
  Bot,
  Calculator,
  type LucideIcon,
} from 'lucide-react'
import {
  Answers,
  emptyAnswers,
  STORAGE_KEY,
  STORAGE_TTL_MS,
  INDUSTRY_GROUPS,
  ALL_INDUSTRIES,
  TEAM_SIZES,
  crmListForIndustry,
  ACCOUNTING,
  LEAD_SOURCES,
  CONTACT_HANDLING,
  VISIBILITY,
  AI_STATUS,
  MONTHLY_VOLUME,
  JOB_VALUE,
  OTHER_OPTION,
  buildIntakePayload,
} from './data'
import { ScanConsole } from './scan-console'
import { FinalScreen } from './final-screen'

/* ── Linear 13-screen flow (Copy v2). No confirm/results screens. ── */
const SCREENS = [
  'hero', // 1  website (required)
  'contact', // 2  contacts (required) — lead complete after this
  'industry', // 3  industry (required, NO skip)
  'teamSize', // 4
  'crm', // 5
  'accounting', // 6
  'leadSources', // 7
  'contactHandling', // 8
  'manualWork', // 9
  'visibility', // 10
  'priority', // 11
  'aiStatus', // 11a
  'scale', // 12
] as const

const NO_SKIP = new Set(['hero', 'contact', 'industry'])

/** Set once the lead has been handed over at the contact step. */
const CAPTURED_KEY = 'techgap_captured'
/** Token behind the "finish it any time" link in the receipt email. */
const RESUME_KEY = 'techgap_resume_token'

export function TechGapClient() {
  const [answers, setAnswers] = useState<Answers>(emptyAnswers)
  const [index, setIndex] = useState(0)
  const [hydrated, setHydrated] = useState(false)
  const [consoleFlash, setConsoleFlash] = useState<string | null>(null)
  const [analyzing, setAnalyzing] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [checkpoints, setCheckpoints] = useState(14)
  const secondsFloor = useRef(45)
  const submittedRef = useRef(false)
  // The lead is handed over as soon as contacts exist, so an abandoned
  // questionnaire is still a lead the receipt job can follow up on.
  const capturedRef = useRef(false)

  const current = SCREENS[Math.min(index, SCREENS.length - 1)]

  const set = useCallback((patch: Partial<Answers>) => {
    setAnswers((prev) => ({ ...prev, ...patch }))
  }, [])

  const captureContacts = useCallback((a: Answers) => {
    if (capturedRef.current) return
    if (!a.email.trim() || a.phone.replace(/\D/g, '').length < 10) return
    capturedRef.current = true
    const payload = { ...buildIntakePayload(a), stage: 'contact' as const }
    fetch('/api/techgap-intake', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      keepalive: true,
    })
      .then((r) => r.json())
      .then((r) => {
        if (r?.ok) {
          try {
            localStorage.setItem(CAPTURED_KEY, '1')
            if (r.resumeToken) localStorage.setItem(RESUME_KEY, String(r.resumeToken))
          } catch {}
        } else {
          // Let the finishing call create the lead and post to CTM instead.
          capturedRef.current = false
        }
      })
      .catch(() => {
        capturedRef.current = false
      })
  }, [])

  // Leaving the contact screen is the moment we first have a reachable lead.
  const next = useCallback(() => {
    if (current === 'contact') captureContacts(answers)
    setIndex((i) => Math.min(i + 1, SCREENS.length - 1))
  }, [current, answers, captureContacts])
  const back = useCallback(() => setIndex((i) => Math.max(0, i - 1)), [])

  const skip = useCallback(() => {
    setAnswers((prev) =>
      prev.screensSkipped.includes(current)
        ? prev
        : { ...prev, screensSkipped: [...prev.screensSkipped, current] },
    )
    next()
  }, [current, next])

  /* ── Resume from the emailed link (?r=token), any device ── */
  useEffect(() => {
    const token = new URLSearchParams(window.location.search).get('r')
    if (!token) return
    let cancelled = false
    fetch(`/api/techgap-resume?token=${encodeURIComponent(token)}`)
      .then((r) => r.json())
      .then((r) => {
        if (cancelled || !r?.ok) return
        const a = r.answers ?? {}
        const restored: Partial<Answers> = {
          ...(a.business ?? {}),
          ...(a.assessment ?? {}),
          ...(a.contact ?? {}),
          email: r.email ?? (a.contact?.email ?? ''),
        }
        setAnswers((prev) => ({ ...prev, ...restored }))
        // Contacts are already with us — this lead is captured.
        capturedRef.current = true
        try {
          localStorage.setItem(CAPTURED_KEY, '1')
          localStorage.setItem(RESUME_KEY, token)
        } catch {}
        // Straight past the screens they already answered.
        setIndex(SCREENS.indexOf('industry'))
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [])

  /* ── Resume from localStorage (24h) ── */
  useEffect(() => {
    try {
      if (localStorage.getItem(CAPTURED_KEY) === '1') capturedRef.current = true
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        if (parsed?.ts && Date.now() - parsed.ts < STORAGE_TTL_MS && parsed.answers) {
          setAnswers({ ...emptyAnswers, ...parsed.answers })
          if (typeof parsed.index === 'number') setIndex(parsed.index)
          if (typeof parsed.checkpoints === 'number') setCheckpoints(parsed.checkpoints)
        } else {
          localStorage.removeItem(STORAGE_KEY)
        }
      }
    } catch {
      /* ignore */
    }
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (!hydrated) return
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ ts: Date.now(), answers, index, checkpoints }),
      )
    } catch {
      /* ignore */
    }
  }, [answers, index, checkpoints, hydrated])

  /* ── Checkpoints tick up slowly once the scan is running (after hero) ── */
  const scanning = current !== 'hero' && !submitted
  useEffect(() => {
    if (!scanning) return
    const id = setInterval(() => setCheckpoints((c) => Math.min(c + 1, 240)), 2600)
    return () => clearInterval(id)
  }, [scanning])

  /* ── Progress: gap-closing, front-loaded (S1=15%, S2=40%) ── */
  const progress = useMemo(() => {
    if (submitted) return 100
    if (current === 'hero') return 15
    if (current === 'contact') return 40
    const last = SCREENS.length - 1
    const t = Math.min(1, Math.max(0, (index - 2) / Math.max(1, last - 2)))
    return Math.round(45 + t * 52) // 45 → 97
  }, [current, index, submitted])

  /* ── Seconds counter: derived from index, never increases ── */
  const seconds = useMemo(() => {
    const computed = Math.max(5, 45 - Math.max(0, index - 1) * 4)
    secondsFloor.current = Math.min(secondsFloor.current, computed)
    return secondsFloor.current
  }, [index])

  const target = answers.hasWebsite
    ? answers.website
    : [answers.businessName, answers.city].filter(Boolean).join(' · ')

  const flashGap = useCallback((text: string) => {
    setConsoleFlash(text)
    setTimeout(() => setConsoleFlash(null), 2700)
  }, [])

  const submit = useCallback(() => {
    // Fire the lead into the portal exactly once; never block on the network.
    if (!submittedRef.current) {
      submittedRef.current = true
      const base = buildIntakePayload(answers)
      const payload = {
        ...base,
        stage: 'complete' as const,
        meta: { ...base.meta, earlyCaptured: capturedRef.current },
      }
      fetch('/api/techgap-intake', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        keepalive: true,
      })
        .then((r) => r.json())
        .catch(() => null)
    }
    setAnalyzing(true)
  }, [answers])

  const restart = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY)
      localStorage.removeItem(CAPTURED_KEY)
      localStorage.removeItem(RESUME_KEY)
    } catch {}
    capturedRef.current = false
    setAnswers(emptyAnswers)
    setIndex(0)
    setCheckpoints(14)
    secondsFloor.current = 45
    submittedRef.current = false
    setSubmitted(false)
    setAnalyzing(false)
  }, [])

  if (!hydrated) {
    return <div className="techgap" aria-hidden />
  }

  if (analyzing) {
    return (
      <AnalysisBurst
        checkpoints={checkpoints}
        onDone={() => {
          setAnalyzing(false)
          setSubmitted(true)
        }}
      />
    )
  }

  if (submitted) {
    return <FinalScreen answers={answers} onRestart={restart} />
  }

  const showConsole = current !== 'hero'
  const canSkip = !NO_SKIP.has(current)

  return (
    <main className="techgap">
      <div className="tg-backdrop" aria-hidden>
        <div className="tg-grid-bg" />
        {showConsole && (
          <div className="tg-radar">
            <div className="tg-radar__rings" />
            <div className="tg-radar__beam" />
            {/* Remounts on every question change → replays the ping animation.
                This is the one intentional "signal" moment; the sweep behind it
                is kept very faint so the form stays the focus. */}
            <span key={index} className="tg-ping" />
          </div>
        )}
        <div className="tg-aurora" />
      </div>
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          minHeight: '100%',
          maxWidth: 480,
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          padding: '1rem 1.15rem 2rem',
        }}
      >
        {/* Persistent top elements */}
        <div style={{ position: 'sticky', top: 0, zIndex: 5, paddingTop: '0.5rem' }}>
          <div
            style={{
              background: 'linear-gradient(180deg, var(--tg-bg) 70%, transparent)',
              paddingBottom: '0.6rem',
            }}
          >
            <ProgressHeader progress={progress} seconds={seconds} showSeconds={current !== 'hero'} />
            {showConsole && (
              <div style={{ marginTop: '0.6rem' }}>
                <ScanConsole target={target} checkpoints={checkpoints} extraLine={consoleFlash} />
              </div>
            )}
          </div>
        </div>

        {/* Screen body */}
        <div
          key={current}
          className="tg-enter"
          style={{ flex: 1, display: 'flex', flexDirection: 'column', paddingTop: '1.25rem' }}
        >
          {current !== 'hero' && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '1.1rem',
              }}
            >
              <button
                onClick={back}
                className="tg-mono"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  minHeight: 44,
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--tg-muted)',
                  fontSize: '0.9rem',
                  padding: '0.5rem 0.75rem 0.5rem 0',
                  marginLeft: '-0.1rem',
                  cursor: 'pointer',
                }}
                aria-label="Go back"
              >
                <ArrowLeft size={18} /> Back
              </button>
              {canSkip && (
                <button
                  onClick={skip}
                  className="tg-mono"
                  style={{
                    minHeight: 44,
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--tg-faint)',
                    fontSize: '0.9rem',
                    padding: '0.5rem 0 0.5rem 0.75rem',
                    marginRight: '-0.1rem',
                    cursor: 'pointer',
                  }}
                >
                  Skip →
                </button>
              )}
            </div>
          )}

          <div
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              /* Center the question in the remaining space so it reads as the
                 main element on every step. The console above is now a slim
                 fixed strip, so centering no longer causes the old jitter. */
              justifyContent: 'center',
              paddingBottom: '1rem',
            }}
          >
            <Screen
              current={current}
              answers={answers}
              set={set}
              next={next}
              submit={submit}
              flashGap={flashGap}
            />
          </div>
        </div>
      </div>
    </main>
  )
}

/* ────────────────────────────────────────────────────────────────────────── */

function ProgressHeader({
  progress,
  seconds,
  showSeconds,
}: {
  progress: number
  seconds: number
  showSeconds: boolean
}) {
  const half = progress / 2
  return (
    <div>
      <div className="tg-gapbar" aria-hidden>
        <div className="tg-gapbar__seg tg-gapbar__seg--left" style={{ width: `${half}%` }} />
        <div className="tg-gapbar__seg tg-gapbar__seg--right" style={{ width: `${half}%` }} />
      </div>
      <div
        className="tg-mono"
        style={{
          marginTop: '0.4rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: '0.75rem',
          color: 'var(--tg-faint)',
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        <span>
          <span style={{ color: 'var(--tg-accent)', fontWeight: 700 }}>{progress}%</span> gap closed
        </span>
        {showSeconds && (
          <span>
            about{' '}
            <span style={{ display: 'inline-block', minWidth: '1.5em', textAlign: 'right' }}>
              {seconds}
            </span>{' '}
            seconds left
          </span>
        )}
      </div>
    </div>
  )
}

/* ── Small shared UI primitives ── */

function Eyebrow({ children, icon: Icon }: { children: React.ReactNode; icon?: LucideIcon }) {
  return (
    <div className="tg-secthead">
      {Icon && (
        <span className="tg-secthead__icon" aria-hidden>
          <Icon size={34} strokeWidth={2} />
        </span>
      )}
      <span className="tg-mono tg-secthead__label">{children}</span>
    </div>
  )
}

function Title({ children }: { children: React.ReactNode }) {
  return (
    <h1
      style={{
        fontSize: 'clamp(1.7rem, 5.4vw, 2.1rem)',
        lineHeight: 1.15,
        fontWeight: 800,
        letterSpacing: '-0.02em',
        color: 'var(--tg-text)',
        margin: 0,
        textAlign: 'center',
        textWrap: 'balance',
      }}
    >
      {children}
    </h1>
  )
}

function Desc({ children }: { children: React.ReactNode }) {
  return (
    <p
      style={{
        marginTop: '0.7rem',
        marginBottom: 0,
        fontSize: '1rem',
        lineHeight: 1.55,
        color: 'var(--tg-muted)',
        maxWidth: '34rem',
        marginLeft: 'auto',
        marginRight: 'auto',
        textAlign: 'center',
        textWrap: 'pretty',
      }}
    >
      {children}
    </p>
  )
}

function Chip({
  label,
  selected,
  onClick,
  showCheck,
}: {
  label: string
  selected: boolean
  onClick: () => void
  showCheck?: boolean
}) {
  return (
    <button className="tg-chip" data-selected={selected} onClick={onClick} type="button">
      {showCheck && selected && (
        <span className="tg-chip__check" aria-hidden>
          <Check size={18} />
        </span>
      )}
      {label}
    </button>
  )
}

/* ────────────────────────────────────────────────────────────────────────── */

function Screen({
  current,
  answers,
  set,
  next,
  submit,
  flashGap,
}: {
  current: string
  answers: Answers
  set: (patch: Partial<Answers>) => void
  next: () => void
  submit: () => void
  flashGap: (t: string) => void
}) {
  const advanceAfter = (fn: () => void) => {
    fn()
    setTimeout(next, 260)
  }

  if (current === 'hero') return <Hero answers={answers} set={set} next={next} />

  /* 2 — Contacts */
  if (current === 'contact') {
    // Phone is required: CTM FormReactor rejects leads without one, and CTM is
    // the pipeline this lead is delivered through (same rule as the contact and
    // estimator forms). Without it the submission cannot be delivered anywhere.
    const valid =
      answers.name.trim() &&
      answers.email.trim() &&
      answers.phone.replace(/\D/g, '').length >= 10
    return (
      <div className="tg-stagger" style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
        <div>
          <Eyebrow icon={Building2}>About your business</Eyebrow>
          <Title>Where should we send your report?</Title>
          <Desc>
            We already started scanning. Tell us where to send it — we review your answers personally and{' '}
            <span className="tg-b">come back within one business day.</span>
          </Desc>
        </div>
        <input
          className="tg-input"
          placeholder="Your name"
          value={answers.name}
          onChange={(e) => set({ name: e.target.value })}
          autoComplete="name"
        />
        <input
          className="tg-input"
          placeholder="Phone (so we can send the report)"
          value={answers.phone}
          onChange={(e) => set({ phone: e.target.value })}
          inputMode="tel"
          autoComplete="tel"
        />
        <input
          className="tg-input"
          placeholder="Email"
          value={answers.email}
          onChange={(e) => set({ email: e.target.value })}
          inputMode="email"
          autoComplete="email"
          onKeyDown={(e) => {
            if (valid && e.key === 'Enter' && !e.nativeEvent.isComposing) next()
          }}
        />
        <button className="tg-btn" disabled={!valid} onClick={next}>
          Send My Report There <ArrowRight size={18} />
        </button>
        <p className="tg-mono" style={{ fontSize: '0.78rem', color: 'var(--tg-faint)', margin: 0 }}>
          No spam. One report, one follow-up call only if you book it.
        </p>
      </div>
    )
  }

  /* 3 — Industry (required, no skip) */
  if (current === 'industry') {
    return (
      <IndustryStep
        value={answers.industry}
        onSelect={(v) => {
          set({ industry: v })
          flashGap('Tuning the scan to your industry…')
          setTimeout(next, 220)
        }}
      />
    )
  }

  /* 4 — Team size */
  if (current === 'teamSize') {
    return (
      <ChipStep
        eyebrow="About your business"
        icon={Building2}
        title="How many people on your team?"
        desc="Size sets the math — every hour we find is priced at your scale."
        options={TEAM_SIZES}
        value={answers.teamSize}
        onSelect={(v) => advanceAfter(() => set({ teamSize: v }))}
      />
    )
  }

  /* 5 — CRM (searchable, industry-reordered) */
  if (current === 'crm') {
    return (
      <SearchSelectStep
        eyebrow="Your systems"
        icon={Blocks}
        title="What do you use to keep track of customers?"
        desc="The system's name tells us what it can't do on its own…"
        placeholder="Search or type your CRM…"
        options={crmListForIndustry(answers.industry)}
        value={answers.crm}
        otherValue={answers.crmOther}
        onOtherChange={(v) => set({ crmOther: v })}
        onSelect={(v) => {
          if (v === OTHER_OPTION) {
            set({ crm: v })
          } else {
            advanceAfter(() => set({ crm: v, crmOther: '' }))
          }
        }}
        onOtherNext={next}
      />
    )
  }

  /* 6 — Accounting */
  if (current === 'accounting') {
    const isOther = answers.accounting === OTHER_OPTION
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
        <div>
          <Eyebrow icon={Blocks}>Your systems</Eyebrow>
          <Title>What do you use for invoicing and books?</Title>
          <Desc>
            This pair — your CRM and your books — is where the{' '}
            <span className="tg-b">most expensive gap usually hides.</span>
          </Desc>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', justifyContent: 'center' }}>
          {ACCOUNTING.map((o) => (
            <Chip
              key={o}
              label={o}
              selected={answers.accounting === o}
              onClick={() => {
                if (o === OTHER_OPTION) {
                  set({ accounting: o })
                } else {
                  advanceAfter(() => set({ accounting: o, accountingOther: '' }))
                }
              }}
            />
          ))}
        </div>
        {isOther && (
          <div className="tg-reveal" style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
            <input
              className="tg-input"
              type="text"
              autoFocus
              placeholder="Type your accounting tool…"
              value={answers.accountingOther}
              onChange={(e) => set({ accountingOther: e.target.value })}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.nativeEvent.isComposing && e.keyCode !== 229) next()
              }}
            />
            <button className="tg-btn" disabled={!answers.accountingOther.trim()} onClick={next}>
              Continue <ArrowRight size={18} />
            </button>
          </div>
        )}
      </div>
    )
  }

  /* 7 — Lead sources (multi) */
  if (current === 'leadSources') {
    const toggle = (s: string) => {
      if (s === 'Not sure') {
        set({ leadSources: answers.leadSources.includes(s) ? [] : ['Not sure'] })
        return
      }
      const base = answers.leadSources.filter((x) => x !== 'Not sure')
      set({
        leadSources: base.includes(s) ? base.filter((x) => x !== s) : [...base, s],
      })
    }
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
        <div>
          <Eyebrow icon={Phone}>How work arrives</Eyebrow>
          <Title>Where do new customers come from?</Title>
          <Desc>Tap all that apply — this maps where your leads can leak.</Desc>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', justifyContent: 'center' }}>
          {LEAD_SOURCES.map((s) => (
            <Chip
              key={s}
              label={s}
              selected={answers.leadSources.includes(s)}
              onClick={() => toggle(s)}
              showCheck
            />
          ))}
        </div>
        <button className="tg-btn" disabled={answers.leadSources.length === 0} onClick={next}>
          Next <ArrowRight size={18} />
        </button>
      </div>
    )
  }

  /* 8 — Contact handling */
  if (current === 'contactHandling') {
    return (
      <ChipStep
        eyebrow="How work arrives"
        icon={Phone}
        title="What happens when someone contacts you?"
        desc="Speed-to-lead is where most revenue quietly slips away."
        options={CONTACT_HANDLING}
        value={answers.contactHandling}
        onSelect={(v) => advanceAfter(() => set({ contactHandling: v }))}
      />
    )
  }

  /* 9 — Manual work (free text) */
  if (current === 'manualWork') {
    return (
      <TextStep
        eyebrow="How work arrives"
        icon={Phone}
        title="What takes the most time that a computer should be doing?"
        desc="The busywork you'd hand off first. This becomes your Manual Work Map."
        placeholder="typing the same info in twice"
        value={answers.manualWork}
        onChange={(v) => set({ manualWork: v })}
        onNext={next}
      />
    )
  }

  /* 10 — Visibility */
  if (current === 'visibility') {
    return (
      <ChipStep
        eyebrow="Your numbers"
        icon={BarChart3}
        title="How quickly can you see how the business is doing?"
        desc="If the answer is slow, the report shows you the fix first."
        options={VISIBILITY}
        value={answers.visibility}
        onSelect={(v) => advanceAfter(() => set({ visibility: v }))}
      />
    )
  }

  /* 11 — Priority (free text, verbatim) */
  if (current === 'priority') {
    return (
      <TextStep
        eyebrow="One thing"
        icon={Target}
        title="If we fixed one thing this quarter, what would it be?"
        desc="Your words — this goes on page one of your report, exactly as you write it."
        placeholder="e.g. stop leads slipping through the cracks"
        value={answers.priority}
        onChange={(v) => set({ priority: v })}
        onNext={next}
      />
    )
  }

  /* 11a — AI status */
  if (current === 'aiStatus') {
    return (
      <ChipStep
        eyebrow="AI"
        icon={Bot}
        title="Have you looked at AI for your business yet?"
        desc="This sets the tone of page one — no jargon, just where you actually are."
        options={AI_STATUS}
        value={answers.aiStatus}
        onSelect={(v) => advanceAfter(() => set({ aiStatus: v }))}
      />
    )
  }

  /* 12 — Scale (two chip groups) → submit */
  if (current === 'scale') {
    const canBuild = !!answers.monthlyVolume && !!answers.jobValue
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.3rem' }}>
        <div>
          <Eyebrow icon={Calculator}>The math</Eyebrow>
          <Title>Roughly how many jobs or clients a month?</Title>
          <Desc>Last one — this lets the report put a real dollar figure on every gap.</Desc>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', justifyContent: 'center' }}>
          {MONTHLY_VOLUME.map((o) => (
            <Chip
              key={o}
              label={o}
              selected={answers.monthlyVolume === o}
              onClick={() => set({ monthlyVolume: o })}
            />
          ))}
        </div>
        <div style={{ textAlign: 'center' }}>
          <p
            className="tg-mono"
            style={{
              margin: '0 0 0.6rem',
              fontSize: '0.8rem',
              letterSpacing: '0.06em',
              color: 'var(--tg-muted)',
            }}
          >
            What&apos;s a typical job worth?
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', justifyContent: 'center' }}>
            {JOB_VALUE.map((o) => (
              <Chip
                key={o}
                label={o}
                selected={answers.jobValue === o}
                onClick={() => set({ jobValue: o })}
              />
            ))}
          </div>
        </div>
        <button className="tg-btn" disabled={!canBuild} onClick={submit}>
          Build My Report <ArrowRight size={18} />
        </button>
      </div>
    )
  }

  return null
}

/* ── Analysis burst — brief scan visual between the last answer and the
   handoff. Kept per request to preserve the scan visuals. ── */
function AnalysisBurst({ checkpoints, onDone }: { checkpoints: number; onDone: () => void }) {
  const lines = useMemo(
    () => [
      'Mapping your systems…',
      'Tracing your manual work…',
      'Checking AI readiness…',
      'Building your report…',
    ],
    [],
  )
  const [step, setStep] = useState(0)
  const [num, setNum] = useState(checkpoints)

  useEffect(() => {
    const lineId = setInterval(() => setStep((s) => Math.min(s + 1, lines.length - 1)), 600)
    const numId = setInterval(() => setNum((n) => n + 3 + Math.floor(Math.random() * 8)), 90)
    const doneId = setTimeout(onDone, 2500)
    return () => {
      clearInterval(lineId)
      clearInterval(numId)
      clearTimeout(doneId)
    }
  }, [lines.length, onDone])

  return (
    <main className="techgap">
      <div className="tg-backdrop" aria-hidden>
        <div className="tg-grid-bg" />
        <div className="tg-aurora" />
      </div>
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          minHeight: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '1.4rem',
          padding: '2rem 1.15rem',
          textAlign: 'center',
        }}
      >
        <div
          className="tg-mono"
          style={{
            fontSize: '0.72rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: 'var(--tg-accent)',
          }}
        >
          Building your report
        </div>
        <div className="tg-burstnum" aria-live="polite">
          {num}
        </div>
        <div className="tg-eq tg-eq--burst" aria-hidden>
          {Array.from({ length: 16 }).map((_, i) => (
            <span key={i} style={{ animationDelay: `${i * 0.07}s` }} />
          ))}
        </div>
        <div
          key={step}
          className="tg-mono tg-enter"
          style={{ fontSize: '0.98rem', color: 'var(--tg-text)', minHeight: '1.4em' }}
        >
          {lines[step]}
        </div>
      </div>
    </main>
  )
}

/* ── Composite step components ── */

function Hero({
  answers,
  set,
  next,
}: {
  answers: Answers
  set: (patch: Partial<Answers>) => void
  next: () => void
}) {
  const [noWebsite, setNoWebsite] = useState(!answers.hasWebsite)

  const submitHero = () => {
    if (noWebsite) {
      if (!answers.businessName.trim() || !answers.city.trim()) return
      set({ hasWebsite: false })
    } else {
      if (!answers.website.trim()) return
      set({ hasWebsite: true })
    }
    next()
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.4rem', paddingTop: '1.5rem' }}>
      <div>
        <div
          className="tg-mono"
          style={{
            fontSize: '0.72rem',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: 'var(--tg-faint)',
            marginBottom: '1rem',
          }}
        >
          Syntecho · Business Scan
        </div>
        <h1
          style={{
            margin: 0,
            fontSize: '2.15rem',
            lineHeight: 1.14,
            fontWeight: 800,
            letterSpacing: '-0.03em',
            textWrap: 'balance',
          }}
        >
          <span style={{ color: 'var(--tg-text)' }}>Find out what your business</span>
          <br />
          <span className="tg-headline-accent" style={{ fontStyle: 'italic', fontWeight: 800 }}>
            is still doing by hand…
          </span>
          <br />
          <span style={{ color: 'var(--tg-text)' }}>
            and what to fix before AI can even work for you.
          </span>
        </h1>
        <p
          style={{
            marginTop: '1rem',
            marginBottom: 0,
            fontSize: '1.02rem',
            lineHeight: 1.55,
            color: 'var(--tg-muted)',
          }}
        >
          Answer a few questions. We&apos;ll map the manual work, the disconnected systems, and{' '}
          <span className="tg-em">what it costs you every month</span> —{' '}
          <span className="tg-b">free report in your inbox within one business day.</span>
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
        {!noWebsite ? (
          <input
            className="tg-input"
            placeholder="yourbusiness.com"
            value={answers.website}
            onChange={(e) => set({ website: e.target.value })}
            inputMode="url"
            autoCapitalize="none"
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.nativeEvent.isComposing) submitHero()
            }}
          />
        ) : (
          <>
            <input
              className="tg-input"
              placeholder="Business name"
              value={answers.businessName}
              onChange={(e) => set({ businessName: e.target.value })}
            />
            <input
              className="tg-input"
              placeholder="City"
              value={answers.city}
              onChange={(e) => set({ city: e.target.value })}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.nativeEvent.isComposing) submitHero()
              }}
            />
          </>
        )}

        <button className="tg-btn" onClick={submitHero}>
          Start My Business Scan <ArrowRight size={18} />
        </button>

        <p
          className="tg-mono"
          style={{ fontSize: '0.78rem', color: 'var(--tg-faint)', margin: 0, lineHeight: 1.5 }}
        >
          Takes about 90 seconds · Free report with estimates · No sales call required
        </p>

        <button
          type="button"
          onClick={() => setNoWebsite((v) => !v)}
          style={{
            alignSelf: 'flex-start',
            background: 'transparent',
            border: 'none',
            color: 'var(--tg-muted)',
            fontSize: '0.88rem',
            textDecoration: 'underline',
            textUnderlineOffset: 3,
            cursor: 'pointer',
            padding: '0.3rem 0',
          }}
        >
          {noWebsite ? '← I do have a website' : "I don't have a website →"}
        </button>
      </div>
    </div>
  )
}

function TextStep({
  eyebrow,
  icon,
  title,
  desc,
  placeholder,
  value,
  onChange,
  onNext,
}: {
  eyebrow: string
  icon?: LucideIcon
  title: React.ReactNode
  desc: string
  placeholder: string
  value: string
  onChange: (v: string) => void
  onNext: () => void
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
      <div>
        <Eyebrow icon={icon}>{eyebrow}</Eyebrow>
        <Title>{title}</Title>
        <Desc>{desc}</Desc>
      </div>
      <textarea
        className="tg-input"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <button className="tg-btn" disabled={!value.trim()} onClick={onNext}>
        Continue <ArrowRight size={18} />
      </button>
    </div>
  )
}

function ChipStep({
  eyebrow,
  icon,
  title,
  desc,
  options,
  value,
  onSelect,
}: {
  eyebrow: string
  icon?: LucideIcon
  title: string
  desc: string
  options: string[]
  value: string
  onSelect: (v: string) => void
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
      <div>
        <Eyebrow icon={icon}>{eyebrow}</Eyebrow>
        <Title>{title}</Title>
        <Desc>{desc}</Desc>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', justifyContent: 'center' }}>
        {options.map((o) => (
          <Chip key={o} label={o} selected={value === o} onClick={() => onSelect(o)} />
        ))}
      </div>
    </div>
  )
}

/* Searchable list select with an inline "Other — type it in" reveal. */
function SearchSelectStep({
  eyebrow,
  icon,
  title,
  desc,
  placeholder,
  options,
  value,
  otherValue,
  onOtherChange,
  onSelect,
  onOtherNext,
}: {
  eyebrow: string
  icon?: LucideIcon
  title: string
  desc: string
  placeholder: string
  options: string[]
  value: string
  otherValue: string
  onOtherChange: (v: string) => void
  onSelect: (v: string) => void
  onOtherNext: () => void
}) {
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()
  const filtered = q ? options.filter((o) => o.toLowerCase().includes(q)) : options
  const isOther = value === OTHER_OPTION

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
      <div>
        <Eyebrow icon={icon}>{eyebrow}</Eyebrow>
        <Title>{title}</Title>
        <Desc>{desc}</Desc>
      </div>
      <div style={{ position: 'relative' }}>
        <Search
          size={18}
          style={{
            position: 'absolute',
            left: 14,
            top: '50%',
            transform: 'translateY(-50%)',
            color: 'var(--tg-faint)',
          }}
        />
        <input
          className="tg-input"
          style={{ paddingLeft: 42 }}
          placeholder={placeholder}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '0.4rem',
          maxHeight: '34vh',
          overflowY: 'auto',
          paddingRight: 2,
        }}
      >
        {filtered.map((o) => (
          <button
            key={o}
            type="button"
            onClick={() => onSelect(o)}
            className="tg-chip"
            data-selected={value === o}
            style={{ justifyContent: 'flex-start', width: '100%', borderRadius: 12 }}
          >
            {o}
          </button>
        ))}
      </div>
      {isOther && (
        <div className="tg-reveal" style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
          <input
            className="tg-input"
            type="text"
            autoFocus
            placeholder="Type the name…"
            value={otherValue}
            onChange={(e) => onOtherChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.nativeEvent.isComposing && e.keyCode !== 229) onOtherNext()
            }}
          />
          <button className="tg-btn" disabled={!otherValue.trim()} onClick={onOtherNext}>
            Continue <ArrowRight size={18} />
          </button>
        </div>
      )}
    </div>
  )
}

function IndustryStep({
  value,
  onSelect,
}: {
  value: string
  onSelect: (v: string) => void
}) {
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()
  const trimmed = query.trim()
  const showOther =
    trimmed.length > 0 && !ALL_INDUSTRIES.some((i) => i.toLowerCase() === trimmed.toLowerCase())

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
      <div>
        <Eyebrow icon={Building2}>About your business</Eyebrow>
        <Title>What kind of business is this?</Title>
        <Desc>
          This decides what our system looks for — get it right and{' '}
          <span className="tg-b">the report reads like it was written about you.</span>
        </Desc>
      </div>
      <div style={{ position: 'relative' }}>
        <Search
          size={18}
          style={{
            position: 'absolute',
            left: 14,
            top: '50%',
            transform: 'translateY(-50%)',
            color: 'var(--tg-faint)',
          }}
        />
        <input
          className="tg-input"
          style={{ paddingLeft: 42 }}
          placeholder="Search industries…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem',
          maxHeight: '40vh',
          overflowY: 'auto',
          paddingRight: 2,
        }}
      >
        {INDUSTRY_GROUPS.map((grp) => {
          const items = q ? grp.items.filter((i) => i.toLowerCase().includes(q)) : grp.items
          if (items.length === 0) return null
          return (
            <div key={grp.group} style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              <div
                className="tg-mono"
                style={{
                  fontSize: '0.68rem',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: 'var(--tg-faint)',
                  padding: '0.3rem 0.2rem 0.1rem',
                }}
              >
                {grp.group}
              </div>
              {items.map((i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => onSelect(i)}
                  className="tg-chip"
                  data-selected={value === i}
                  style={{ justifyContent: 'flex-start', width: '100%', borderRadius: 12 }}
                >
                  {i}
                </button>
              ))}
            </div>
          )
        })}
        {showOther && (
          <button
            type="button"
            onClick={() => onSelect(trimmed)}
            className="tg-chip"
            style={{ justifyContent: 'flex-start', width: '100%', borderRadius: 12 }}
          >
            Use “{trimmed}” (Other)
          </button>
        )}
      </div>
    </div>
  )
}
