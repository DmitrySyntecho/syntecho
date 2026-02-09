'use client'

/**
 * Decorative floating background elements for light-themed sections.
 * Renders faded UI artifacts (code blocks, task cards, chat messages,
 * service logos, connection lines) to give an "engineering activity" feel.
 *
 * Variants:
 *  - "code"       : code snippets + terminal commands + git log
 *  - "tasks"      : kanban cards + sprint assignments + checklists
 *  - "integrations": service logos (Stripe, HubSpot, Salesforce, QB, Slack) connected by dashed lines
 *  - "chat"       : Slack-style messages + notifications + deployment logs
 */

interface DecorativeBgProps {
  variant?: 'code' | 'tasks' | 'integrations' | 'chat'
  /** Overall opacity for the entire layer (0-1). Defaults to 0.45 */
  opacity?: number
}

/* ------------------------------------------------------------------ */
/*  Shared mini-card wrapper                                          */
/* ------------------------------------------------------------------ */
function FloatingCard({
  children,
  className = '',
  style = {},
}: {
  children: React.ReactNode
  className?: string
  style?: React.CSSProperties
}) {
  return (
    <div
      className={`pointer-events-none absolute rounded-xl border shadow-sm ${className}`}
      style={{
        borderColor: 'oklch(0.9 0.01 285)',
        backgroundColor: 'oklch(1 0 0)',
        ...style,
      }}
    >
      {children}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  CODE variant                                                      */
/* ------------------------------------------------------------------ */
function CodeElements() {
  return (
    <>
      {/* Top-left: code snippet */}
      <FloatingCard className="left-[2%] top-[8%] w-52 rotate-[-3deg]" style={{ padding: '12px' }}>
        <div className="flex items-center gap-1.5 mb-2">
          <div className="h-2 w-2 rounded-full" style={{ backgroundColor: 'oklch(0.7 0.2 25)' }} />
          <div className="h-2 w-2 rounded-full" style={{ backgroundColor: 'oklch(0.8 0.18 90)' }} />
          <div className="h-2 w-2 rounded-full" style={{ backgroundColor: 'oklch(0.7 0.18 145)' }} />
          <span className="ml-auto text-[9px] font-mono" style={{ color: 'oklch(0.6 0.02 285)' }}>api/sync.ts</span>
        </div>
        <pre className="text-[9px] font-mono leading-relaxed" style={{ color: 'oklch(0.45 0.02 285)' }}>
{`const sync = async () => {
  await crm.push(leads);
  await billing.reconcile();
  return { status: "ok" };
};`}
        </pre>
      </FloatingCard>

      {/* Top-right: terminal */}
      <FloatingCard className="right-[3%] top-[12%] w-48 rotate-[2deg]" style={{ padding: '10px', backgroundColor: 'oklch(0.16 0.02 285)' }}>
        <div className="flex items-center gap-1.5 mb-2">
          <div className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: 'oklch(0.7 0.2 25)' }} />
          <div className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: 'oklch(0.8 0.18 90)' }} />
          <div className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: 'oklch(0.7 0.18 145)' }} />
        </div>
        <pre className="text-[8px] font-mono leading-relaxed" style={{ color: 'oklch(0.7 0.18 145)' }}>
{`$ npm run deploy
✓ Build passed
✓ Tests passed (47/47)
✓ Deployed to prod`}
        </pre>
      </FloatingCard>

      {/* Bottom-left: git log */}
      <FloatingCard className="left-[5%] bottom-[10%] w-44 rotate-[1deg]" style={{ padding: '10px' }}>
        <div className="text-[8px] font-mono space-y-1" style={{ color: 'oklch(0.5 0.02 285)' }}>
          <div className="flex items-center gap-1.5">
            <div className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: 'oklch(0.7 0.18 145)' }} />
            <span>feat: add Stripe webhook</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: 'oklch(0.58 0.23 290)' }} />
            <span>fix: QB sync race condition</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: 'oklch(0.72 0.15 195)' }} />
            <span>feat: HubSpot lead routing</span>
          </div>
        </div>
      </FloatingCard>

      {/* Bottom-right: metrics */}
      <FloatingCard className="right-[4%] bottom-[8%] w-40 rotate-[-2deg]" style={{ padding: '10px' }}>
        <div className="text-[9px] font-medium mb-1.5" style={{ color: 'oklch(0.35 0.02 285)' }}>System Health</div>
        <div className="space-y-1.5">
          <div>
            <div className="flex justify-between text-[8px]" style={{ color: 'oklch(0.5 0.02 285)' }}>
              <span>Uptime</span><span>99.9%</span>
            </div>
            <div className="h-1 rounded-full" style={{ backgroundColor: 'oklch(0.93 0.01 285)' }}>
              <div className="h-1 rounded-full" style={{ width: '99%', backgroundColor: 'oklch(0.7 0.18 145)' }} />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-[8px]" style={{ color: 'oklch(0.5 0.02 285)' }}>
              <span>Response</span><span>45ms</span>
            </div>
            <div className="h-1 rounded-full" style={{ backgroundColor: 'oklch(0.93 0.01 285)' }}>
              <div className="h-1 rounded-full" style={{ width: '85%', backgroundColor: 'oklch(0.72 0.15 195)' }} />
            </div>
          </div>
        </div>
      </FloatingCard>
    </>
  )
}

/* ------------------------------------------------------------------ */
/*  TASKS variant                                                     */
/* ------------------------------------------------------------------ */
function TaskElements() {
  return (
    <>
      {/* Top-left: sprint board column */}
      <FloatingCard className="left-[2%] top-[6%] w-44 rotate-[-2deg]" style={{ padding: '10px' }}>
        <div className="text-[9px] font-semibold mb-2 flex items-center gap-1.5" style={{ color: 'oklch(0.35 0.02 285)' }}>
          <div className="h-2 w-2 rounded" style={{ backgroundColor: 'oklch(0.72 0.15 195)' }} />
          In Progress
        </div>
        <div className="space-y-1.5">
          {['API Integration', 'Dashboard UI', 'Data Migration'].map((t) => (
            <div key={t} className="rounded-lg border px-2.5 py-1.5 text-[8px]" style={{ borderColor: 'oklch(0.92 0.01 285)', color: 'oklch(0.4 0.02 285)' }}>
              {t}
            </div>
          ))}
        </div>
      </FloatingCard>

      {/* Top-right: task detail */}
      <FloatingCard className="right-[3%] top-[10%] w-48 rotate-[2deg]" style={{ padding: '10px' }}>
        <div className="flex items-center gap-2 mb-2">
          <div className="h-5 w-5 rounded-full" style={{ backgroundColor: 'oklch(0.58 0.23 290 / 0.2)' }}>
            <div className="flex h-full w-full items-center justify-center text-[7px] font-bold" style={{ color: 'oklch(0.58 0.23 290)' }}>AK</div>
          </div>
          <div>
            <div className="text-[9px] font-medium" style={{ color: 'oklch(0.25 0.02 285)' }}>Stripe webhook handler</div>
            <div className="text-[7px]" style={{ color: 'oklch(0.55 0.02 285)' }}>Assigned to Alex K.</div>
          </div>
        </div>
        <div className="flex gap-1">
          <span className="rounded px-1.5 py-0.5 text-[7px] font-medium" style={{ backgroundColor: 'oklch(0.7 0.18 145 / 0.15)', color: 'oklch(0.55 0.15 145)' }}>Backend</span>
          <span className="rounded px-1.5 py-0.5 text-[7px] font-medium" style={{ backgroundColor: 'oklch(0.75 0.18 60 / 0.15)', color: 'oklch(0.6 0.15 60)' }}>Priority</span>
        </div>
      </FloatingCard>

      {/* Bottom-left: checklist */}
      <FloatingCard className="left-[4%] bottom-[8%] w-40 rotate-[1deg]" style={{ padding: '10px' }}>
        <div className="text-[9px] font-semibold mb-2" style={{ color: 'oklch(0.35 0.02 285)' }}>Sprint Checklist</div>
        <div className="space-y-1">
          {[
            { done: true, text: 'Schema design' },
            { done: true, text: 'API endpoints' },
            { done: false, text: 'Frontend views' },
            { done: false, text: 'QA testing' },
          ].map((item) => (
            <div key={item.text} className="flex items-center gap-1.5 text-[8px]" style={{ color: item.done ? 'oklch(0.65 0.12 145)' : 'oklch(0.5 0.02 285)' }}>
              <div className="flex h-3 w-3 items-center justify-center rounded border" style={{ borderColor: item.done ? 'oklch(0.7 0.18 145)' : 'oklch(0.85 0.01 285)', backgroundColor: item.done ? 'oklch(0.7 0.18 145 / 0.15)' : 'transparent' }}>
                {item.done && <span className="text-[6px]" style={{ color: 'oklch(0.5 0.15 145)' }}>{'✓'}</span>}
              </div>
              <span className={item.done ? 'line-through' : ''}>{item.text}</span>
            </div>
          ))}
        </div>
      </FloatingCard>

      {/* Bottom-right: velocity */}
      <FloatingCard className="right-[5%] bottom-[12%] w-36 rotate-[-1deg]" style={{ padding: '10px' }}>
        <div className="text-[9px] font-semibold mb-2" style={{ color: 'oklch(0.35 0.02 285)' }}>Velocity</div>
        <div className="flex items-end gap-1 h-8">
          {[40, 65, 55, 80, 72, 90, 85].map((h, i) => (
            <div key={i} className="flex-1 rounded-t" style={{ height: `${h}%`, backgroundColor: `oklch(0.58 0.23 290 / ${0.2 + i * 0.08})` }} />
          ))}
        </div>
      </FloatingCard>
    </>
  )
}

/* ------------------------------------------------------------------ */
/*  INTEGRATIONS variant                                              */
/* ------------------------------------------------------------------ */
function IntegrationElements() {
  const logos = [
    { name: 'Stripe', color: 'oklch(0.55 0.2 290)', initials: 'St', x: '3%', y: '10%', rotate: '-2deg' },
    { name: 'HubSpot', color: 'oklch(0.6 0.2 30)', initials: 'Hs', x: '6%', y: '70%', rotate: '1deg' },
    { name: 'Salesforce', color: 'oklch(0.6 0.18 240)', initials: 'Sf', x: '90%', y: '15%', rotate: '3deg' },
    { name: 'QuickBooks', color: 'oklch(0.55 0.18 145)', initials: 'QB', x: '88%', y: '68%', rotate: '-1deg' },
    { name: 'Slack', color: 'oklch(0.65 0.15 340)', initials: 'Sl', x: '92%', y: '42%', rotate: '2deg' },
    { name: 'Zapier', color: 'oklch(0.6 0.2 55)', initials: 'Zp', x: '1%', y: '42%', rotate: '-3deg' },
  ]

  return (
    <>
      {logos.map((logo) => (
        <div
          key={logo.name}
          className="pointer-events-none absolute flex flex-col items-center gap-1"
          style={{ left: logo.x, top: logo.y, transform: `rotate(${logo.rotate})` }}
        >
          <div
            className="flex h-10 w-10 items-center justify-center rounded-xl border shadow-sm"
            style={{
              backgroundColor: `${logo.color.replace(')', ' / 0.1)')}`,
              borderColor: `${logo.color.replace(')', ' / 0.2)')}`,
            }}
          >
            <span className="text-[10px] font-bold" style={{ color: logo.color }}>{logo.initials}</span>
          </div>
          <span className="text-[7px] font-medium" style={{ color: 'oklch(0.55 0.02 285)' }}>{logo.name}</span>
        </div>
      ))}

      {/* Dashed connection lines (SVG) */}
      <svg className="pointer-events-none absolute inset-0 h-full w-full" style={{ opacity: 0.3 }}>
        <line x1="10%" y1="18%" x2="50%" y2="50%" stroke="oklch(0.7 0.12 290)" strokeWidth="1" strokeDasharray="4 4" />
        <line x1="90%" y1="22%" x2="50%" y2="50%" stroke="oklch(0.7 0.12 240)" strokeWidth="1" strokeDasharray="4 4" />
        <line x1="8%" y1="76%" x2="50%" y2="50%" stroke="oklch(0.7 0.12 30)" strokeWidth="1" strokeDasharray="4 4" />
        <line x1="90%" y1="74%" x2="50%" y2="50%" stroke="oklch(0.7 0.12 145)" strokeWidth="1" strokeDasharray="4 4" />
        <line x1="6%" y1="48%" x2="50%" y2="50%" stroke="oklch(0.7 0.12 55)" strokeWidth="1" strokeDasharray="4 4" />
        <line x1="94%" y1="48%" x2="50%" y2="50%" stroke="oklch(0.7 0.12 340)" strokeWidth="1" strokeDasharray="4 4" />
        <circle cx="50%" cy="50%" r="6" fill="oklch(0.58 0.23 290 / 0.3)" />
      </svg>
    </>
  )
}

/* ------------------------------------------------------------------ */
/*  CHAT variant                                                      */
/* ------------------------------------------------------------------ */
function ChatElements() {
  return (
    <>
      {/* Top-left: Slack-style message */}
      <FloatingCard className="left-[2%] top-[8%] w-52 rotate-[-2deg]" style={{ padding: '10px' }}>
        <div className="flex items-start gap-2">
          <div className="mt-0.5 h-5 w-5 shrink-0 rounded" style={{ backgroundColor: 'oklch(0.58 0.23 290 / 0.2)' }}>
            <div className="flex h-full w-full items-center justify-center text-[7px] font-bold" style={{ color: 'oklch(0.58 0.23 290)' }}>S</div>
          </div>
          <div>
            <div className="text-[8px]">
              <span className="font-semibold" style={{ color: 'oklch(0.25 0.02 285)' }}>Sarah</span>
              <span className="ml-1.5" style={{ color: 'oklch(0.6 0.02 285)' }}>10:32 AM</span>
            </div>
            <div className="mt-0.5 text-[8px]" style={{ color: 'oklch(0.4 0.02 285)' }}>
              CRM sync is live -- all leads flow into HubSpot automatically now
            </div>
          </div>
        </div>
      </FloatingCard>

      {/* Top-right: deploy notification */}
      <FloatingCard className="right-[3%] top-[12%] w-44 rotate-[1deg]" style={{ padding: '8px' }}>
        <div className="flex items-center gap-1.5">
          <div className="h-2 w-2 rounded-full" style={{ backgroundColor: 'oklch(0.7 0.18 145)' }} />
          <span className="text-[8px] font-medium" style={{ color: 'oklch(0.35 0.02 285)' }}>Deployment Successful</span>
        </div>
        <div className="mt-1 text-[7px] font-mono" style={{ color: 'oklch(0.55 0.02 285)' }}>
          prod-v2.4.1 deployed at 10:45 AM
        </div>
      </FloatingCard>

      {/* Bottom-left: notification stack */}
      <FloatingCard className="left-[4%] bottom-[10%] w-48 rotate-[2deg]" style={{ padding: '10px' }}>
        <div className="text-[9px] font-semibold mb-2" style={{ color: 'oklch(0.35 0.02 285)' }}>Notifications</div>
        <div className="space-y-1.5">
          {[
            { icon: 'oklch(0.7 0.18 145)', text: 'Stripe payment $2,400 received' },
            { icon: 'oklch(0.6 0.18 240)', text: 'New Salesforce lead: Acme Corp' },
            { icon: 'oklch(0.75 0.18 60)', text: 'QB invoice #1042 synced' },
          ].map((n, i) => (
            <div key={i} className="flex items-center gap-1.5">
              <div className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: n.icon }} />
              <span className="text-[7px]" style={{ color: 'oklch(0.45 0.02 285)' }}>{n.text}</span>
            </div>
          ))}
        </div>
      </FloatingCard>

      {/* Bottom-right: activity feed */}
      <FloatingCard className="right-[5%] bottom-[8%] w-40 rotate-[-2deg]" style={{ padding: '10px' }}>
        <div className="text-[9px] font-semibold mb-2" style={{ color: 'oklch(0.35 0.02 285)' }}>Activity</div>
        <div className="space-y-1.5">
          {[
            { time: '2m ago', text: 'Webhook processed' },
            { time: '5m ago', text: 'Data sync complete' },
            { time: '12m ago', text: 'New user onboarded' },
          ].map((a, i) => (
            <div key={i} className="flex items-center justify-between text-[7px]">
              <span style={{ color: 'oklch(0.45 0.02 285)' }}>{a.text}</span>
              <span style={{ color: 'oklch(0.65 0.02 285)' }}>{a.time}</span>
            </div>
          ))}
        </div>
      </FloatingCard>
    </>
  )
}

/* ------------------------------------------------------------------ */
/*  Main export                                                       */
/* ------------------------------------------------------------------ */
export function DecorativeBg({ variant = 'code', opacity = 0.45 }: DecorativeBgProps) {
  return (
    <div
      className="pointer-events-none absolute inset-0 hidden overflow-hidden lg:block"
      style={{ opacity }}
      aria-hidden="true"
    >
      {variant === 'code' && <CodeElements />}
      {variant === 'tasks' && <TaskElements />}
      {variant === 'integrations' && <IntegrationElements />}
      {variant === 'chat' && <ChatElements />}
    </div>
  )
}
