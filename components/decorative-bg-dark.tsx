'use client'

/**
 * n8n-inspired decorative background for dark sections.
 * Renders:
 * 1. CSS dot-grid overlay
 * 2. SVG circuit-board trace lines with visible glowing node points
 * 3. Subtle radial purple/teal haze
 *
 * All purely decorative, hidden on mobile, pointer-events-none.
 */

interface DecorativeBgDarkProps {
  variant: 'workflows' | 'automation' | 'integrations'
  opacity?: number
}

/* ------------------------------------------------------------------ */
/*  Each variant defines a set of SVG trace lines + glowing nodes     */
/* ------------------------------------------------------------------ */

function WorkflowLines() {
  return (
    <>
      {/* === Main horizontal bus lines === */}
      {/* Top bus */}
      <line x1="0%" y1="15%" x2="100%" y2="15%" stroke="oklch(0.58 0.23 290 / 0.18)" strokeWidth="1" strokeDasharray="8 6" />
      {/* Bottom bus */}
      <line x1="0%" y1="85%" x2="100%" y2="85%" stroke="oklch(0.72 0.15 195 / 0.14)" strokeWidth="1" strokeDasharray="8 6" />
      {/* Middle bus */}
      <line x1="5%" y1="50%" x2="95%" y2="50%" stroke="oklch(0.58 0.23 290 / 0.1)" strokeWidth="1" strokeDasharray="12 8" />

      {/* === Vertical traces === */}
      <line x1="15%" y1="8%" x2="15%" y2="92%" stroke="oklch(0.72 0.15 195 / 0.12)" strokeWidth="1" strokeDasharray="6 8" />
      <line x1="40%" y1="5%" x2="40%" y2="95%" stroke="oklch(0.58 0.23 290 / 0.08)" strokeWidth="1" strokeDasharray="4 10" />
      <line x1="65%" y1="5%" x2="65%" y2="95%" stroke="oklch(0.65 0.2 310 / 0.08)" strokeWidth="1" strokeDasharray="4 10" />
      <line x1="85%" y1="8%" x2="85%" y2="92%" stroke="oklch(0.72 0.15 195 / 0.12)" strokeWidth="1" strokeDasharray="6 8" />

      {/* === Diagonal cross connections === */}
      <line x1="15%" y1="15%" x2="40%" y2="50%" stroke="oklch(0.58 0.23 290 / 0.1)" strokeWidth="1" strokeDasharray="6 6" />
      <line x1="65%" y1="15%" x2="85%" y2="50%" stroke="oklch(0.72 0.15 195 / 0.08)" strokeWidth="1" strokeDasharray="6 6" />
      <line x1="40%" y1="50%" x2="65%" y2="85%" stroke="oklch(0.65 0.2 310 / 0.1)" strokeWidth="1" strokeDasharray="6 6" />
      <line x1="15%" y1="50%" x2="40%" y2="85%" stroke="oklch(0.72 0.19 145 / 0.08)" strokeWidth="1" strokeDasharray="6 6" />

      {/* === Glowing junction nodes === */}
      {/* Top row */}
      <circle cx="15%" cy="15%" r="4" fill="oklch(0.72 0.15 195 / 0.35)">
        <animate attributeName="r" values="3;5;3" dur="3s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.6;1;0.6" dur="3s" repeatCount="indefinite" />
      </circle>
      <circle cx="15%" cy="15%" r="8" fill="none" stroke="oklch(0.72 0.15 195 / 0.15)" strokeWidth="1">
        <animate attributeName="r" values="6;10;6" dur="3s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.3;0.1;0.3" dur="3s" repeatCount="indefinite" />
      </circle>

      <circle cx="40%" cy="15%" r="3" fill="oklch(0.58 0.23 290 / 0.3)" />
      <circle cx="65%" cy="15%" r="4" fill="oklch(0.65 0.2 310 / 0.35)">
        <animate attributeName="r" values="3;5;3" dur="4s" repeatCount="indefinite" />
      </circle>
      <circle cx="65%" cy="15%" r="8" fill="none" stroke="oklch(0.65 0.2 310 / 0.12)" strokeWidth="1">
        <animate attributeName="r" values="6;10;6" dur="4s" repeatCount="indefinite" />
      </circle>
      <circle cx="85%" cy="15%" r="3" fill="oklch(0.72 0.15 195 / 0.25)" />

      {/* Middle row */}
      <circle cx="15%" cy="50%" r="3" fill="oklch(0.58 0.23 290 / 0.25)" />
      <circle cx="40%" cy="50%" r="5" fill="oklch(0.58 0.23 290 / 0.4)">
        <animate attributeName="r" values="4;6;4" dur="3.5s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.7;1;0.7" dur="3.5s" repeatCount="indefinite" />
      </circle>
      <circle cx="40%" cy="50%" r="10" fill="none" stroke="oklch(0.58 0.23 290 / 0.12)" strokeWidth="1">
        <animate attributeName="r" values="8;14;8" dur="3.5s" repeatCount="indefinite" />
      </circle>
      <circle cx="65%" cy="50%" r="3" fill="oklch(0.72 0.19 145 / 0.3)" />
      <circle cx="85%" cy="50%" r="4" fill="oklch(0.72 0.15 195 / 0.35)">
        <animate attributeName="r" values="3;5;3" dur="4.5s" repeatCount="indefinite" />
      </circle>

      {/* Bottom row */}
      <circle cx="15%" cy="85%" r="3" fill="oklch(0.72 0.19 145 / 0.25)" />
      <circle cx="40%" cy="85%" r="4" fill="oklch(0.72 0.19 145 / 0.35)">
        <animate attributeName="r" values="3;5;3" dur="5s" repeatCount="indefinite" />
      </circle>
      <circle cx="65%" cy="85%" r="5" fill="oklch(0.58 0.23 290 / 0.4)">
        <animate attributeName="r" values="4;6;4" dur="4s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.7;1;0.7" dur="4s" repeatCount="indefinite" />
      </circle>
      <circle cx="65%" cy="85%" r="10" fill="none" stroke="oklch(0.58 0.23 290 / 0.1)" strokeWidth="1">
        <animate attributeName="r" values="8;14;8" dur="4s" repeatCount="indefinite" />
      </circle>
      <circle cx="85%" cy="85%" r="3" fill="oklch(0.65 0.2 310 / 0.25)" />
    </>
  )
}

function AutomationLines() {
  return (
    <>
      {/* === Central horizontal pipeline === */}
      <line x1="0%" y1="50%" x2="100%" y2="50%" stroke="oklch(0.72 0.15 195 / 0.2)" strokeWidth="1.5" strokeDasharray="12 6" />

      {/* === Branch lines upward === */}
      <line x1="20%" y1="50%" x2="20%" y2="18%" stroke="oklch(0.58 0.23 290 / 0.16)" strokeWidth="1" strokeDasharray="6 6" />
      <line x1="20%" y1="18%" x2="50%" y2="18%" stroke="oklch(0.58 0.23 290 / 0.14)" strokeWidth="1" strokeDasharray="8 6" />
      <line x1="50%" y1="18%" x2="80%" y2="18%" stroke="oklch(0.65 0.2 310 / 0.12)" strokeWidth="1" strokeDasharray="8 6" />

      {/* === Branch lines downward === */}
      <line x1="50%" y1="50%" x2="50%" y2="82%" stroke="oklch(0.72 0.19 145 / 0.16)" strokeWidth="1" strokeDasharray="6 6" />
      <line x1="50%" y1="82%" x2="80%" y2="82%" stroke="oklch(0.72 0.19 145 / 0.12)" strokeWidth="1" strokeDasharray="8 6" />
      <line x1="80%" y1="50%" x2="80%" y2="82%" stroke="oklch(0.75 0.18 60 / 0.12)" strokeWidth="1" strokeDasharray="6 6" />

      {/* === Extra vertical traces === */}
      <line x1="8%" y1="10%" x2="8%" y2="90%" stroke="oklch(0.58 0.23 290 / 0.06)" strokeWidth="1" strokeDasharray="4 12" />
      <line x1="92%" y1="10%" x2="92%" y2="90%" stroke="oklch(0.72 0.15 195 / 0.06)" strokeWidth="1" strokeDasharray="4 12" />

      {/* === Curved connector (bezier-like with polyline) === */}
      <path d="M 35%,50% Q 35%,30% 50%,18%" fill="none" stroke="oklch(0.65 0.2 310 / 0.1)" strokeWidth="1" strokeDasharray="6 6" />

      {/* === Glowing junction nodes === */}
      {/* Pipeline main nodes */}
      <circle cx="20%" cy="50%" r="5" fill="oklch(0.58 0.23 290 / 0.4)">
        <animate attributeName="r" values="4;6;4" dur="3s" repeatCount="indefinite" />
      </circle>
      <circle cx="20%" cy="50%" r="10" fill="none" stroke="oklch(0.58 0.23 290 / 0.15)" strokeWidth="1">
        <animate attributeName="r" values="8;14;8" dur="3s" repeatCount="indefinite" />
      </circle>

      <circle cx="50%" cy="50%" r="6" fill="oklch(0.72 0.15 195 / 0.45)">
        <animate attributeName="r" values="5;7;5" dur="3.5s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.7;1;0.7" dur="3.5s" repeatCount="indefinite" />
      </circle>
      <circle cx="50%" cy="50%" r="12" fill="none" stroke="oklch(0.72 0.15 195 / 0.12)" strokeWidth="1">
        <animate attributeName="r" values="10;16;10" dur="3.5s" repeatCount="indefinite" />
      </circle>

      <circle cx="80%" cy="50%" r="5" fill="oklch(0.65 0.2 310 / 0.4)">
        <animate attributeName="r" values="4;6;4" dur="4s" repeatCount="indefinite" />
      </circle>
      <circle cx="80%" cy="50%" r="10" fill="none" stroke="oklch(0.65 0.2 310 / 0.12)" strokeWidth="1">
        <animate attributeName="r" values="8;14;8" dur="4s" repeatCount="indefinite" />
      </circle>

      {/* Branch junction nodes */}
      <circle cx="20%" cy="18%" r="4" fill="oklch(0.58 0.23 290 / 0.35)">
        <animate attributeName="r" values="3;5;3" dur="4.5s" repeatCount="indefinite" />
      </circle>
      <circle cx="50%" cy="18%" r="4" fill="oklch(0.65 0.2 310 / 0.35)">
        <animate attributeName="r" values="3;5;3" dur="3.8s" repeatCount="indefinite" />
      </circle>
      <circle cx="80%" cy="18%" r="3" fill="oklch(0.65 0.2 310 / 0.25)" />

      <circle cx="50%" cy="82%" r="4" fill="oklch(0.72 0.19 145 / 0.35)">
        <animate attributeName="r" values="3;5;3" dur="4.2s" repeatCount="indefinite" />
      </circle>
      <circle cx="80%" cy="82%" r="4" fill="oklch(0.75 0.18 60 / 0.35)">
        <animate attributeName="r" values="3;5;3" dur="5s" repeatCount="indefinite" />
      </circle>

      {/* Small edge accents */}
      <circle cx="8%" cy="30%" r="2" fill="oklch(0.58 0.23 290 / 0.15)" />
      <circle cx="8%" cy="70%" r="2" fill="oklch(0.58 0.23 290 / 0.15)" />
      <circle cx="92%" cy="35%" r="2" fill="oklch(0.72 0.15 195 / 0.15)" />
      <circle cx="92%" cy="65%" r="2" fill="oklch(0.72 0.15 195 / 0.15)" />
    </>
  )
}

function IntegrationLines() {
  return (
    <>
      {/* === Web / mesh network pattern === */}
      {/* Horizontal grid lines */}
      <line x1="0%" y1="25%" x2="100%" y2="25%" stroke="oklch(0.58 0.23 290 / 0.12)" strokeWidth="1" strokeDasharray="8 8" />
      <line x1="0%" y1="50%" x2="100%" y2="50%" stroke="oklch(0.72 0.15 195 / 0.1)" strokeWidth="1" strokeDasharray="12 8" />
      <line x1="0%" y1="75%" x2="100%" y2="75%" stroke="oklch(0.58 0.23 290 / 0.12)" strokeWidth="1" strokeDasharray="8 8" />

      {/* Vertical grid lines */}
      <line x1="20%" y1="0%" x2="20%" y2="100%" stroke="oklch(0.65 0.2 310 / 0.08)" strokeWidth="1" strokeDasharray="6 10" />
      <line x1="50%" y1="0%" x2="50%" y2="100%" stroke="oklch(0.58 0.23 290 / 0.08)" strokeWidth="1" strokeDasharray="6 10" />
      <line x1="80%" y1="0%" x2="80%" y2="100%" stroke="oklch(0.65 0.2 310 / 0.08)" strokeWidth="1" strokeDasharray="6 10" />

      {/* Diagonal cross connections from center node */}
      <line x1="50%" y1="50%" x2="20%" y2="25%" stroke="oklch(0.58 0.23 290 / 0.14)" strokeWidth="1" />
      <line x1="50%" y1="50%" x2="80%" y2="25%" stroke="oklch(0.72 0.15 195 / 0.14)" strokeWidth="1" />
      <line x1="50%" y1="50%" x2="20%" y2="75%" stroke="oklch(0.72 0.19 145 / 0.14)" strokeWidth="1" />
      <line x1="50%" y1="50%" x2="80%" y2="75%" stroke="oklch(0.65 0.2 310 / 0.14)" strokeWidth="1" />

      {/* Outer corner connectors */}
      <line x1="20%" y1="25%" x2="80%" y2="25%" stroke="oklch(0.58 0.23 290 / 0.08)" strokeWidth="1" strokeDasharray="6 6" />
      <line x1="20%" y1="75%" x2="80%" y2="75%" stroke="oklch(0.72 0.19 145 / 0.08)" strokeWidth="1" strokeDasharray="6 6" />
      <line x1="20%" y1="25%" x2="20%" y2="75%" stroke="oklch(0.65 0.2 310 / 0.06)" strokeWidth="1" strokeDasharray="4 8" />
      <line x1="80%" y1="25%" x2="80%" y2="75%" stroke="oklch(0.72 0.15 195 / 0.06)" strokeWidth="1" strokeDasharray="4 8" />

      {/* === Center hub node (biggest glow) === */}
      <circle cx="50%" cy="50%" r="6" fill="oklch(0.58 0.23 290 / 0.5)">
        <animate attributeName="r" values="5;8;5" dur="3s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.7;1;0.7" dur="3s" repeatCount="indefinite" />
      </circle>
      <circle cx="50%" cy="50%" r="14" fill="none" stroke="oklch(0.58 0.23 290 / 0.15)" strokeWidth="1">
        <animate attributeName="r" values="12;18;12" dur="3s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.2;0.05;0.2" dur="3s" repeatCount="indefinite" />
      </circle>

      {/* Corner nodes */}
      <circle cx="20%" cy="25%" r="4" fill="oklch(0.72 0.15 195 / 0.4)">
        <animate attributeName="r" values="3;5;3" dur="4s" repeatCount="indefinite" />
      </circle>
      <circle cx="20%" cy="25%" r="8" fill="none" stroke="oklch(0.72 0.15 195 / 0.12)" strokeWidth="1">
        <animate attributeName="r" values="6;10;6" dur="4s" repeatCount="indefinite" />
      </circle>

      <circle cx="80%" cy="25%" r="4" fill="oklch(0.65 0.2 310 / 0.4)">
        <animate attributeName="r" values="3;5;3" dur="3.5s" repeatCount="indefinite" />
      </circle>
      <circle cx="80%" cy="25%" r="8" fill="none" stroke="oklch(0.65 0.2 310 / 0.12)" strokeWidth="1">
        <animate attributeName="r" values="6;10;6" dur="3.5s" repeatCount="indefinite" />
      </circle>

      <circle cx="20%" cy="75%" r="4" fill="oklch(0.72 0.19 145 / 0.4)">
        <animate attributeName="r" values="3;5;3" dur="4.5s" repeatCount="indefinite" />
      </circle>
      <circle cx="20%" cy="75%" r="8" fill="none" stroke="oklch(0.72 0.19 145 / 0.12)" strokeWidth="1">
        <animate attributeName="r" values="6;10;6" dur="4.5s" repeatCount="indefinite" />
      </circle>

      <circle cx="80%" cy="75%" r="4" fill="oklch(0.75 0.18 60 / 0.4)">
        <animate attributeName="r" values="3;5;3" dur="5s" repeatCount="indefinite" />
      </circle>
      <circle cx="80%" cy="75%" r="8" fill="none" stroke="oklch(0.75 0.18 60 / 0.12)" strokeWidth="1">
        <animate attributeName="r" values="6;10;6" dur="5s" repeatCount="indefinite" />
      </circle>

      {/* Edge midpoint accents */}
      <circle cx="50%" cy="25%" r="3" fill="oklch(0.58 0.23 290 / 0.25)" />
      <circle cx="50%" cy="75%" r="3" fill="oklch(0.72 0.15 195 / 0.25)" />
      <circle cx="20%" cy="50%" r="3" fill="oklch(0.65 0.2 310 / 0.2)" />
      <circle cx="80%" cy="50%" r="3" fill="oklch(0.72 0.19 145 / 0.2)" />
    </>
  )
}

/* ------------------------------------------------------------------ */

const variantMap = {
  workflows: WorkflowLines,
  automation: AutomationLines,
  integrations: IntegrationLines,
} as const

export function DecorativeBgDark({ variant, opacity = 0.5 }: DecorativeBgDarkProps) {
  const Lines = variantMap[variant]

  return (
    <div className="pointer-events-none absolute inset-0 hidden overflow-hidden lg:block" aria-hidden="true">
      {/* 1. Dot grid pattern */}
      <div className="dot-grid absolute inset-0" style={{ opacity: 0.5 }} />

      {/* 2. SVG circuit-board lines + glowing nodes */}
      <svg className="absolute inset-0 h-full w-full" style={{ opacity }}>
        <Lines />
      </svg>

      {/* 3. Radial purple/teal haze in the center */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 60% 50% at 50% 50%, oklch(0.58 0.23 290 / 0.07) 0%, transparent 70%)',
        }}
      />

      {/* 4. Secondary accent glow offset */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 40% 35% at 30% 40%, oklch(0.72 0.15 195 / 0.04) 0%, transparent 60%)',
        }}
      />
    </div>
  )
}
