'use client'

import Image from 'next/image'

/**
 * n8n-inspired decorative background for dark sections.
 * Layers: dot grid + faded workflow screenshots + SVG circuit lines + radial glow.
 *
 * Variants:
 * - "workflows"  – workflow diagrams (Error→Mattermost/Twilio, If→Loop→Code)
 * - "automation" – AI agent pipeline + meeting availability workflow
 * - "integrations" – trigger nodes + code editor
 */

interface DecorativeBgDarkProps {
  variant: 'workflows' | 'automation' | 'integrations'
  opacity?: number
}

const configs = {
  workflows: {
    images: [
      { src: '/images/decor/workflow-error.png', alt: '', className: 'absolute -left-20 top-10 w-[520px]', rotate: -2 },
      { src: '/images/decor/workflow-loop.png', alt: '', className: 'absolute -right-16 bottom-8 w-[480px]', rotate: 2 },
    ],
    // SVG circuit traces: horizontal + vertical lines with nodes
    lines: (
      <>
        {/* Horizontal trace top */}
        <line x1="5%" y1="18%" x2="95%" y2="18%" stroke="oklch(0.58 0.23 290 / 0.12)" strokeWidth="1" strokeDasharray="8 6" />
        <circle cx="5%" cy="18%" r="3" fill="oklch(0.58 0.23 290 / 0.25)" />
        <circle cx="30%" cy="18%" r="4" fill="oklch(0.72 0.15 195 / 0.2)" />
        <circle cx="60%" cy="18%" r="3" fill="oklch(0.58 0.23 290 / 0.15)" />
        <circle cx="95%" cy="18%" r="3" fill="oklch(0.65 0.2 310 / 0.25)" />

        {/* Horizontal trace bottom */}
        <line x1="8%" y1="82%" x2="92%" y2="82%" stroke="oklch(0.72 0.15 195 / 0.1)" strokeWidth="1" strokeDasharray="6 8" />
        <circle cx="8%" cy="82%" r="3" fill="oklch(0.72 0.15 195 / 0.2)" />
        <circle cx="50%" cy="82%" r="4" fill="oklch(0.58 0.23 290 / 0.15)" />
        <circle cx="92%" cy="82%" r="3" fill="oklch(0.72 0.15 195 / 0.2)" />

        {/* Vertical trace left */}
        <line x1="12%" y1="5%" x2="12%" y2="95%" stroke="oklch(0.58 0.23 290 / 0.08)" strokeWidth="1" strokeDasharray="4 8" />
        <circle cx="12%" cy="5%" r="2.5" fill="oklch(0.58 0.23 290 / 0.15)" />
        <circle cx="12%" cy="50%" r="3" fill="oklch(0.72 0.19 145 / 0.2)" />
        <circle cx="12%" cy="95%" r="2.5" fill="oklch(0.58 0.23 290 / 0.15)" />

        {/* Vertical trace right */}
        <line x1="88%" y1="10%" x2="88%" y2="90%" stroke="oklch(0.65 0.2 310 / 0.08)" strokeWidth="1" strokeDasharray="4 8" />
        <circle cx="88%" cy="10%" r="2.5" fill="oklch(0.65 0.2 310 / 0.15)" />
        <circle cx="88%" cy="55%" r="3" fill="oklch(0.58 0.23 290 / 0.15)" />
        <circle cx="88%" cy="90%" r="2.5" fill="oklch(0.65 0.2 310 / 0.15)" />

        {/* Diagonal connector */}
        <line x1="30%" y1="18%" x2="50%" y2="82%" stroke="oklch(0.72 0.19 145 / 0.08)" strokeWidth="1" strokeDasharray="6 6" />
        <line x1="60%" y1="18%" x2="88%" y2="55%" stroke="oklch(0.58 0.23 290 / 0.06)" strokeWidth="1" strokeDasharray="4 8" />
      </>
    ),
  },
  automation: {
    images: [
      { src: '/images/decor/workflow-ai-agent.png', alt: '', className: 'absolute -left-24 top-6 w-[560px]', rotate: -1 },
      { src: '/images/decor/workflow-meeting.png', alt: '', className: 'absolute -right-20 bottom-12 w-[440px]', rotate: 3 },
    ],
    lines: (
      <>
        {/* Central horizontal bus */}
        <line x1="0%" y1="50%" x2="100%" y2="50%" stroke="oklch(0.72 0.15 195 / 0.08)" strokeWidth="1" strokeDasharray="12 8" />
        <circle cx="15%" cy="50%" r="4" fill="oklch(0.72 0.15 195 / 0.15)" />
        <circle cx="40%" cy="50%" r="5" fill="oklch(0.58 0.23 290 / 0.12)" />
        <circle cx="65%" cy="50%" r="4" fill="oklch(0.72 0.19 145 / 0.15)" />
        <circle cx="85%" cy="50%" r="4" fill="oklch(0.65 0.2 310 / 0.12)" />

        {/* Branch up from 40% */}
        <line x1="40%" y1="50%" x2="40%" y2="15%" stroke="oklch(0.58 0.23 290 / 0.1)" strokeWidth="1" strokeDasharray="6 6" />
        <line x1="40%" y1="15%" x2="65%" y2="15%" stroke="oklch(0.58 0.23 290 / 0.08)" strokeWidth="1" strokeDasharray="6 6" />
        <circle cx="40%" cy="15%" r="3" fill="oklch(0.58 0.23 290 / 0.15)" />
        <circle cx="65%" cy="15%" r="3" fill="oklch(0.58 0.23 290 / 0.12)" />

        {/* Branch down from 65% */}
        <line x1="65%" y1="50%" x2="65%" y2="85%" stroke="oklch(0.72 0.19 145 / 0.08)" strokeWidth="1" strokeDasharray="6 6" />
        <line x1="65%" y1="85%" x2="88%" y2="85%" stroke="oklch(0.72 0.19 145 / 0.06)" strokeWidth="1" strokeDasharray="6 6" />
        <circle cx="65%" cy="85%" r="3" fill="oklch(0.72 0.19 145 / 0.12)" />
        <circle cx="88%" cy="85%" r="3" fill="oklch(0.72 0.19 145 / 0.1)" />

        {/* Extra branch from 15% */}
        <line x1="15%" y1="50%" x2="15%" y2="25%" stroke="oklch(0.72 0.15 195 / 0.08)" strokeWidth="1" strokeDasharray="4 8" />
        <circle cx="15%" cy="25%" r="3" fill="oklch(0.72 0.15 195 / 0.12)" />
      </>
    ),
  },
  integrations: {
    images: [
      { src: '/images/decor/workflow-triggers.png', alt: '', className: 'absolute -left-16 bottom-8 w-[420px]', rotate: 1 },
      { src: '/images/decor/code-editor.png', alt: '', className: 'absolute -right-12 top-10 w-[380px]', rotate: -2 },
    ],
    lines: (
      <>
        {/* Crisscross web pattern */}
        <line x1="10%" y1="20%" x2="90%" y2="80%" stroke="oklch(0.58 0.23 290 / 0.06)" strokeWidth="1" strokeDasharray="8 8" />
        <line x1="90%" y1="20%" x2="10%" y2="80%" stroke="oklch(0.72 0.15 195 / 0.06)" strokeWidth="1" strokeDasharray="8 8" />

        {/* Horizontal rows */}
        <line x1="5%" y1="30%" x2="95%" y2="30%" stroke="oklch(0.58 0.23 290 / 0.06)" strokeWidth="1" strokeDasharray="6 10" />
        <line x1="5%" y1="70%" x2="95%" y2="70%" stroke="oklch(0.72 0.15 195 / 0.06)" strokeWidth="1" strokeDasharray="6 10" />

        {/* Vertical columns */}
        <line x1="25%" y1="5%" x2="25%" y2="95%" stroke="oklch(0.65 0.2 310 / 0.05)" strokeWidth="1" strokeDasharray="4 10" />
        <line x1="75%" y1="5%" x2="75%" y2="95%" stroke="oklch(0.65 0.2 310 / 0.05)" strokeWidth="1" strokeDasharray="4 10" />

        {/* Intersection nodes */}
        <circle cx="25%" cy="30%" r="4" fill="oklch(0.58 0.23 290 / 0.12)" />
        <circle cx="75%" cy="30%" r="4" fill="oklch(0.72 0.15 195 / 0.12)" />
        <circle cx="25%" cy="70%" r="4" fill="oklch(0.72 0.19 145 / 0.12)" />
        <circle cx="75%" cy="70%" r="4" fill="oklch(0.65 0.2 310 / 0.12)" />
        <circle cx="50%" cy="50%" r="5" fill="oklch(0.58 0.23 290 / 0.15)" />

        {/* Connecting arcs from center */}
        <line x1="50%" y1="50%" x2="25%" y2="30%" stroke="oklch(0.58 0.23 290 / 0.08)" strokeWidth="1" />
        <line x1="50%" y1="50%" x2="75%" y2="30%" stroke="oklch(0.72 0.15 195 / 0.08)" strokeWidth="1" />
        <line x1="50%" y1="50%" x2="25%" y2="70%" stroke="oklch(0.72 0.19 145 / 0.08)" strokeWidth="1" />
        <line x1="50%" y1="50%" x2="75%" y2="70%" stroke="oklch(0.65 0.2 310 / 0.08)" strokeWidth="1" />
      </>
    ),
  },
}

export function DecorativeBgDark({ variant, opacity = 0.3 }: DecorativeBgDarkProps) {
  const config = configs[variant]

  return (
    <div className="pointer-events-none absolute inset-0 hidden overflow-hidden lg:block" aria-hidden="true">
      {/* Dot grid */}
      <div className="dot-grid absolute inset-0" style={{ opacity: opacity * 1.2 }} />

      {/* SVG circuit lines */}
      <svg className="absolute inset-0 h-full w-full" style={{ opacity }}>
        {config.lines}
      </svg>

      {/* Faded workflow screenshots */}
      {config.images.map((img, i) => (
        <div
          key={i}
          className={img.className}
          style={{
            opacity: opacity * 0.6,
            transform: `rotate(${img.rotate}deg)`,
            WebkitMaskImage: 'radial-gradient(ellipse 60% 55% at 50% 50%, black 20%, transparent 70%)',
            maskImage: 'radial-gradient(ellipse 60% 55% at 50% 50%, black 20%, transparent 70%)',
          }}
        >
          <Image
            src={img.src}
            alt={img.alt}
            width={560}
            height={320}
            className="h-auto w-full rounded-xl"
          />
        </div>
      ))}

      {/* Center radial glow */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 50% 40% at 50% 50%, oklch(0.58 0.23 290 / 0.06) 0%, transparent 70%)',
        }}
      />
    </div>
  )
}
