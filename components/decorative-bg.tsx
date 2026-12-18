'use client'

import Image from 'next/image'

/**
 * Decorative floating background elements for light-themed sections.
 * Uses real platform screenshots and logos that fade into the background,
 * giving an "engineering / integrations at work" feel.
 *
 * Variants:
 *  - "integrations" : HubSpot pipeline + Stripe dashboard + logo badges + dashed connection lines
 *  - "code"         : Stripe dashboard + code card + terminal + tools logos collage
 *  - "tasks"        : HubSpot contact + pipeline + task cards
 *  - "chat"         : Tools logos + chat cards + notification cards
 */

interface DecorativeBgProps {
  variant?: 'code' | 'tasks' | 'integrations' | 'chat'
  opacity?: number
}

/* ------------------------------------------------------------------ */
/*  Floating screenshot with gradient mask                            */
/* ------------------------------------------------------------------ */
function FloatingScreenshot({
  src,
  alt,
  className = '',
  width = 320,
  height = 200,
  maskDirection = 'to right',
}: {
  src: string
  alt: string
  className?: string
  width?: number
  height?: number
  maskDirection?: string
}) {
  return (
    <div
      className={`pointer-events-none absolute overflow-hidden rounded-xl border shadow-lg ${className}`}
      style={{ borderColor: 'oklch(0.88 0.01 285 / 0.5)' }}
    >
      <div
        style={{
          WebkitMaskImage: `linear-gradient(${maskDirection}, black 20%, transparent 95%)`,
          maskImage: `linear-gradient(${maskDirection}, black 20%, transparent 95%)`,
        }}
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          className="h-auto w-full object-cover"
          unoptimized
        />
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Small logo badge                                                  */
/* ------------------------------------------------------------------ */
function LogoBadge({
  src,
  alt,
  className = '',
  size = 44,
}: {
  src: string
  alt: string
  className?: string
  size?: number
}) {
  return (
    <div
      className={`pointer-events-none absolute overflow-hidden rounded-xl border shadow-md ${className}`}
      style={{
        width: size,
        height: size,
        borderColor: 'oklch(0.9 0.01 285 / 0.5)',
      }}
    >
      <Image src={src} alt={alt} width={size} height={size} className="h-full w-full object-cover" unoptimized />
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Floating mini-card (for code/task text blocks)                    */
/* ------------------------------------------------------------------ */
function FloatingCard({
  children,
  className = '',
  style = {},
  dark = false,
}: {
  children: React.ReactNode
  className?: string
  style?: React.CSSProperties
  dark?: boolean
}) {
  return (
    <div
      className={`pointer-events-none absolute rounded-xl border shadow-sm ${className}`}
      style={{
        borderColor: dark ? 'oklch(0.25 0.02 285)' : 'oklch(0.9 0.01 285)',
        backgroundColor: dark ? 'oklch(0.16 0.02 285)' : 'oklch(1 0 0)',
        ...style,
      }}
    >
      {children}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  INTEGRATIONS variant                                              */
/* ------------------------------------------------------------------ */
function IntegrationElements() {
  return (
    <>
      {/* Left: HubSpot pipeline screenshot */}
      <FloatingScreenshot
        src="/images/decor/hubspot-pipeline.png"
        alt=""
        className="left-[-2%] top-[5%] w-[340px] rotate-[-4deg]"
        width={680}
        height={400}
        maskDirection="to right"
      />

      {/* Right: Stripe dashboard screenshot */}
      <FloatingScreenshot
        src="/images/decor/stripe-dashboard.png"
        alt=""
        className="right-[-2%] top-[8%] w-[300px] rotate-[3deg]"
        width={600}
        height={360}
        maskDirection="to left"
      />

      {/* Bottom-left: HubSpot contact page */}
      <FloatingScreenshot
        src="/images/decor/hubspot-contact.png"
        alt=""
        className="left-[0%] bottom-[2%] w-[280px] rotate-[2deg]"
        width={560}
        height={360}
        maskDirection="to top right"
      />

      {/* Bottom-right: tools logos collage */}
      <FloatingScreenshot
        src="/images/decor/tools-logos.png"
        alt=""
        className="right-[0%] bottom-[0%] w-[260px] rotate-[-2deg]"
        width={520}
        height={300}
        maskDirection="to top left"
      />

      {/* Logo badges scattered */}
      <LogoBadge src="/images/decor/hubspot-logo.png" alt="" className="left-[18%] top-[3%] rotate-[6deg]" size={40} />
      <LogoBadge src="/images/decor/stripe-logo.png" alt="" className="right-[16%] bottom-[6%] rotate-[-4deg]" size={38} />

      {/* Center dashed connection lines */}
      <svg className="pointer-events-none absolute inset-0 h-full w-full" style={{ opacity: 0.25 }}>
        <line x1="12%" y1="30%" x2="50%" y2="50%" stroke="oklch(0.6 0.18 30)" strokeWidth="1" strokeDasharray="6 4" />
        <line x1="88%" y1="28%" x2="50%" y2="50%" stroke="oklch(0.55 0.2 290)" strokeWidth="1" strokeDasharray="6 4" />
        <line x1="14%" y1="72%" x2="50%" y2="50%" stroke="oklch(0.6 0.18 240)" strokeWidth="1" strokeDasharray="6 4" />
        <line x1="86%" y1="74%" x2="50%" y2="50%" stroke="oklch(0.55 0.18 145)" strokeWidth="1" strokeDasharray="6 4" />
        <circle cx="50%" cy="50%" r="5" fill="oklch(0.58 0.23 290 / 0.25)" />
        <circle cx="50%" cy="50%" r="12" fill="none" stroke="oklch(0.58 0.23 290 / 0.15)" strokeWidth="1" />
      </svg>
    </>
  )
}

/* ------------------------------------------------------------------ */
/*  CODE variant                                                      */
/* ------------------------------------------------------------------ */
function CodeElements() {
  return (
    <>
      {/* Left: Stripe dashboard */}
      <FloatingScreenshot
        src="/images/decor/stripe-dashboard.png"
        alt=""
        className="left-[-3%] top-[8%] w-[300px] rotate-[-3deg]"
        width={600}
        height={360}
        maskDirection="to right"
      />

      {/* Right: tools logos collage */}
      <FloatingScreenshot
        src="/images/decor/tools-logos.png"
        alt=""
        className="right-[-2%] top-[4%] w-[280px] rotate-[2deg]"
        width={560}
        height={300}
        maskDirection="to left"
      />

      {/* Bottom-left: code snippet card */}
      <FloatingCard className="left-[2%] bottom-[8%] w-52 rotate-[2deg]" style={{ padding: '12px' }}>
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

      {/* Bottom-right: terminal */}
      <FloatingCard className="right-[3%] bottom-[6%] w-48 rotate-[-2deg]" style={{ padding: '10px' }} dark>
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

      {/* Scattered small logos */}
      <LogoBadge src="/images/decor/stripe-logo.png" alt="" className="left-[22%] top-[2%] rotate-[5deg]" size={36} />
      <LogoBadge src="/images/decor/hubspot-logo.png" alt="" className="right-[20%] bottom-[4%] rotate-[-5deg]" size={36} />
    </>
  )
}

/* ------------------------------------------------------------------ */
/*  TASKS variant                                                     */
/* ------------------------------------------------------------------ */
function TaskElements() {
  return (
    <>
      {/* Left: HubSpot contact page */}
      <FloatingScreenshot
        src="/images/decor/hubspot-contact.png"
        alt=""
        className="left-[-3%] top-[6%] w-[300px] rotate-[-3deg]"
        width={600}
        height={400}
        maskDirection="to right"
      />

      {/* Right: HubSpot pipeline */}
      <FloatingScreenshot
        src="/images/decor/hubspot-pipeline.png"
        alt=""
        className="right-[-2%] top-[10%] w-[320px] rotate-[2deg]"
        width={640}
        height={380}
        maskDirection="to left"
      />

      {/* Bottom-left: task card */}
      <FloatingCard className="left-[3%] bottom-[6%] w-48 rotate-[1deg]" style={{ padding: '10px' }}>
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

      {/* Bottom-right: checklist */}
      <FloatingCard className="right-[4%] bottom-[8%] w-40 rotate-[-2deg]" style={{ padding: '10px' }}>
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

      {/* Small logos */}
      <LogoBadge src="/images/decor/hubspot-logo.png" alt="" className="left-[20%] bottom-[2%] rotate-[4deg]" size={38} />
      <LogoBadge src="/images/decor/stripe-logo.png" alt="" className="right-[18%] top-[3%] rotate-[-3deg]" size={36} />
    </>
  )
}

/* ------------------------------------------------------------------ */
/*  CHAT variant                                                      */
/* ------------------------------------------------------------------ */
function ChatElements() {
  return (
    <>
      {/* Left: tools logos collage */}
      <FloatingScreenshot
        src="/images/decor/tools-logos.png"
        alt=""
        className="left-[-2%] top-[4%] w-[280px] rotate-[-2deg]"
        width={560}
        height={300}
        maskDirection="to right"
      />

      {/* Right: Stripe dashboard */}
      <FloatingScreenshot
        src="/images/decor/stripe-dashboard.png"
        alt=""
        className="right-[-3%] top-[6%] w-[280px] rotate-[3deg]"
        width={560}
        height={340}
        maskDirection="to left"
      />

      {/* Bottom-left: Slack message card */}
      <FloatingCard className="left-[2%] bottom-[8%] w-52 rotate-[2deg]" style={{ padding: '10px' }}>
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
              CRM sync is live -- all leads now flow into HubSpot automatically
            </div>
          </div>
        </div>
      </FloatingCard>

      {/* Bottom-right: notification stack */}
      <FloatingCard className="right-[3%] bottom-[6%] w-48 rotate-[-1deg]" style={{ padding: '10px' }}>
        <div className="text-[9px] font-semibold mb-2" style={{ color: 'oklch(0.35 0.02 285)' }}>Notifications</div>
        <div className="space-y-1.5">
          {[
            { color: 'oklch(0.7 0.18 145)', text: 'Stripe payment $2,400 received' },
            { color: 'oklch(0.6 0.18 240)', text: 'New Salesforce lead: Acme Corp' },
            { color: 'oklch(0.75 0.18 60)', text: 'QB invoice #1042 synced' },
          ].map((n, i) => (
            <div key={i} className="flex items-center gap-1.5">
              <div className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: n.color }} />
              <span className="text-[7px]" style={{ color: 'oklch(0.45 0.02 285)' }}>{n.text}</span>
            </div>
          ))}
        </div>
      </FloatingCard>

      {/* Scattered logos */}
      <LogoBadge src="/images/decor/hubspot-logo.png" alt="" className="left-[16%] bottom-[3%] rotate-[-6deg]" size={40} />
      <LogoBadge src="/images/decor/stripe-logo.png" alt="" className="right-[14%] top-[2%] rotate-[4deg]" size={38} />
    </>
  )
}

/* ------------------------------------------------------------------ */
/*  Main export                                                       */
/* ------------------------------------------------------------------ */
export function DecorativeBg({ variant = 'code', opacity = 0.45 }: DecorativeBgProps) {
  // Redesign: decorative screenshot collages removed (visual noise).
  return null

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
