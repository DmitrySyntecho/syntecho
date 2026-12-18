'use client'

/**
 * Connected-network decorative background for dark sections.
 * Inspired by the Shutterstock connected-dots world-map pattern.
 * Renders a dense constellation of nodes with connecting lines and
 * animated glowing hub nodes, all via lightweight SVG.
 */

interface DecorativeBgDarkProps {
  variant: 'workflows' | 'automation' | 'integrations'
  opacity?: number
}

/* ------------------------------------------------------------------ */
/*  Shared small decorative dots scattered across the canvas          */
/* ------------------------------------------------------------------ */

function ScatteredDots() {
  // A grid of small dots to create the "network particle" feel
  const dots: [number, number, number][] = [
    // [x%, y%, radius]
    [3, 8, 1], [7, 22, 1.5], [12, 5, 1], [5, 45, 1], [2, 68, 1.5],
    [8, 82, 1], [14, 92, 1], [10, 35, 1.5], [6, 55, 1],
    [18, 12, 1], [22, 38, 1.5], [16, 62, 1], [25, 78, 1], [19, 88, 1.5],
    [28, 8, 1], [32, 28, 1], [35, 55, 1.5], [30, 72, 1], [24, 95, 1],
    [38, 15, 1.5], [42, 42, 1], [45, 68, 1], [40, 85, 1.5], [36, 32, 1],
    [48, 5, 1], [52, 22, 1.5], [55, 48, 1], [50, 75, 1], [47, 92, 1.5],
    [58, 12, 1], [62, 35, 1.5], [65, 58, 1], [60, 82, 1], [56, 28, 1],
    [68, 8, 1.5], [72, 45, 1], [75, 65, 1], [70, 88, 1.5], [66, 18, 1],
    [78, 15, 1], [82, 32, 1.5], [85, 52, 1], [80, 72, 1], [76, 95, 1.5],
    [88, 8, 1], [92, 25, 1.5], [95, 55, 1], [90, 78, 1], [86, 42, 1],
    [97, 12, 1], [94, 65, 1.5], [98, 88, 1], [91, 92, 1],
  ]

  return (
    <>
      {dots.map(([x, y, r], i) => (
        <circle
          key={i}
          cx={`${x}%`}
          cy={`${y}%`}
          r={r}
          fill="oklch(0.7 0.12 290 / 0.2)"
        />
      ))}
    </>
  )
}

/* ------------------------------------------------------------------ */
/*  Variant 1: Workflows -- clustered network nodes with hub-spoke    */
/* ------------------------------------------------------------------ */

function WorkflowLines() {
  return (
    <>
      <ScatteredDots />

      {/* === Cluster A: upper-left hub === */}
      <line x1="18%" y1="22%" x2="8%" y2="10%" stroke="oklch(0.65 0.18 290 / 0.18)" strokeWidth="0.8" />
      <line x1="18%" y1="22%" x2="30%" y2="12%" stroke="oklch(0.65 0.18 290 / 0.15)" strokeWidth="0.8" />
      <line x1="18%" y1="22%" x2="10%" y2="38%" stroke="oklch(0.7 0.14 200 / 0.15)" strokeWidth="0.8" />
      <line x1="18%" y1="22%" x2="28%" y2="35%" stroke="oklch(0.65 0.18 290 / 0.12)" strokeWidth="0.8" />
      <line x1="8%" y1="10%" x2="30%" y2="12%" stroke="oklch(0.65 0.18 290 / 0.08)" strokeWidth="0.5" />
      <line x1="10%" y1="38%" x2="28%" y2="35%" stroke="oklch(0.7 0.14 200 / 0.08)" strokeWidth="0.5" />

      {/* === Cluster B: center hub === */}
      <line x1="50%" y1="45%" x2="38%" y2="35%" stroke="oklch(0.7 0.14 200 / 0.2)" strokeWidth="0.8" />
      <line x1="50%" y1="45%" x2="62%" y2="35%" stroke="oklch(0.65 0.18 290 / 0.18)" strokeWidth="0.8" />
      <line x1="50%" y1="45%" x2="42%" y2="58%" stroke="oklch(0.6 0.2 310 / 0.15)" strokeWidth="0.8" />
      <line x1="50%" y1="45%" x2="60%" y2="58%" stroke="oklch(0.7 0.14 200 / 0.15)" strokeWidth="0.8" />
      <line x1="50%" y1="45%" x2="50%" y2="28%" stroke="oklch(0.65 0.18 290 / 0.16)" strokeWidth="0.8" />
      <line x1="38%" y1="35%" x2="42%" y2="58%" stroke="oklch(0.6 0.2 310 / 0.06)" strokeWidth="0.5" />
      <line x1="62%" y1="35%" x2="60%" y2="58%" stroke="oklch(0.7 0.14 200 / 0.06)" strokeWidth="0.5" />

      {/* === Cluster C: lower-right hub === */}
      <line x1="78%" y1="72%" x2="68%" y2="62%" stroke="oklch(0.7 0.14 200 / 0.18)" strokeWidth="0.8" />
      <line x1="78%" y1="72%" x2="90%" y2="65%" stroke="oklch(0.65 0.18 290 / 0.15)" strokeWidth="0.8" />
      <line x1="78%" y1="72%" x2="70%" y2="85%" stroke="oklch(0.6 0.2 310 / 0.15)" strokeWidth="0.8" />
      <line x1="78%" y1="72%" x2="88%" y2="85%" stroke="oklch(0.7 0.14 200 / 0.12)" strokeWidth="0.8" />
      <line x1="68%" y1="62%" x2="90%" y2="65%" stroke="oklch(0.65 0.18 290 / 0.06)" strokeWidth="0.5" />
      <line x1="70%" y1="85%" x2="88%" y2="85%" stroke="oklch(0.6 0.2 310 / 0.06)" strokeWidth="0.5" />

      {/* === Inter-cluster connections === */}
      <line x1="28%" y1="35%" x2="38%" y2="35%" stroke="oklch(0.65 0.18 290 / 0.1)" strokeWidth="0.5" strokeDasharray="4 4" />
      <line x1="60%" y1="58%" x2="68%" y2="62%" stroke="oklch(0.7 0.14 200 / 0.1)" strokeWidth="0.5" strokeDasharray="4 4" />
      <line x1="30%" y1="12%" x2="50%" y2="28%" stroke="oklch(0.65 0.18 290 / 0.08)" strokeWidth="0.5" strokeDasharray="4 4" />

      {/* === Lonely edge nodes connected to nearest cluster === */}
      <line x1="5%" y1="70%" x2="18%" y2="22%" stroke="oklch(0.6 0.2 310 / 0.05)" strokeWidth="0.5" strokeDasharray="3 6" />
      <line x1="95%" y1="20%" x2="78%" y2="72%" stroke="oklch(0.7 0.14 200 / 0.05)" strokeWidth="0.5" strokeDasharray="3 6" />
      <line x1="35%" y1="90%" x2="50%" y2="45%" stroke="oklch(0.65 0.18 290 / 0.05)" strokeWidth="0.5" strokeDasharray="3 6" />
      <line x1="92%" y1="40%" x2="78%" y2="72%" stroke="oklch(0.65 0.18 290 / 0.06)" strokeWidth="0.5" strokeDasharray="3 6" />

      {/* === Hub nodes with animated glow === */}
      {/* Hub A */}
      <circle cx="18%" cy="22%" r="4" fill="oklch(0.72 0.19 290 / 0.45)">
        <animate attributeName="r" values="3;5.5;3" dur="3s" repeatCount="indefinite" />
      </circle>
      <circle cx="18%" cy="22%" r="10" fill="none" stroke="oklch(0.72 0.19 290 / 0.12)" strokeWidth="1">
        <animate attributeName="r" values="8;14;8" dur="3s" repeatCount="indefinite" />
      </circle>
      {/* Spokes */}
      <circle cx="8%" cy="10%" r="2.5" fill="oklch(0.65 0.18 290 / 0.3)" />
      <circle cx="30%" cy="12%" r="2" fill="oklch(0.65 0.18 290 / 0.25)" />
      <circle cx="10%" cy="38%" r="2.5" fill="oklch(0.7 0.14 200 / 0.3)" />
      <circle cx="28%" cy="35%" r="2" fill="oklch(0.65 0.18 290 / 0.25)" />

      {/* Hub B */}
      <circle cx="50%" cy="45%" r="5" fill="oklch(0.7 0.14 200 / 0.5)">
        <animate attributeName="r" values="4;7;4" dur="3.5s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.7;1;0.7" dur="3.5s" repeatCount="indefinite" />
      </circle>
      <circle cx="50%" cy="45%" r="14" fill="none" stroke="oklch(0.7 0.14 200 / 0.1)" strokeWidth="1">
        <animate attributeName="r" values="10;18;10" dur="3.5s" repeatCount="indefinite" />
      </circle>
      {/* Spokes */}
      <circle cx="38%" cy="35%" r="2.5" fill="oklch(0.7 0.14 200 / 0.3)" />
      <circle cx="62%" cy="35%" r="2.5" fill="oklch(0.65 0.18 290 / 0.3)" />
      <circle cx="42%" cy="58%" r="2" fill="oklch(0.6 0.2 310 / 0.25)" />
      <circle cx="60%" cy="58%" r="2" fill="oklch(0.7 0.14 200 / 0.25)" />
      <circle cx="50%" cy="28%" r="2" fill="oklch(0.65 0.18 290 / 0.3)" />

      {/* Hub C */}
      <circle cx="78%" cy="72%" r="4" fill="oklch(0.6 0.2 310 / 0.45)">
        <animate attributeName="r" values="3;5.5;3" dur="4s" repeatCount="indefinite" />
      </circle>
      <circle cx="78%" cy="72%" r="10" fill="none" stroke="oklch(0.6 0.2 310 / 0.12)" strokeWidth="1">
        <animate attributeName="r" values="8;14;8" dur="4s" repeatCount="indefinite" />
      </circle>
      {/* Spokes */}
      <circle cx="68%" cy="62%" r="2.5" fill="oklch(0.7 0.14 200 / 0.3)" />
      <circle cx="90%" cy="65%" r="2" fill="oklch(0.65 0.18 290 / 0.25)" />
      <circle cx="70%" cy="85%" r="2.5" fill="oklch(0.6 0.2 310 / 0.3)" />
      <circle cx="88%" cy="85%" r="2" fill="oklch(0.7 0.14 200 / 0.25)" />

      {/* Edge lonely nodes */}
      <circle cx="5%" cy="70%" r="1.5" fill="oklch(0.6 0.2 310 / 0.2)" />
      <circle cx="95%" cy="20%" r="1.5" fill="oklch(0.7 0.14 200 / 0.2)" />
      <circle cx="35%" cy="90%" r="1.5" fill="oklch(0.65 0.18 290 / 0.2)" />
      <circle cx="92%" cy="40%" r="1.5" fill="oklch(0.65 0.18 290 / 0.2)" />
    </>
  )
}

/* ------------------------------------------------------------------ */
/*  Variant 2: Automation -- flowing pipeline with branch nodes       */
/* ------------------------------------------------------------------ */

function AutomationLines() {
  return (
    <>
      <ScatteredDots />

      {/* === Curved data-flow paths === */}
      {/* Nested viewBox so path coords can use a 0–100 space (SVG <path d> does
          not accept % units; the outer svg's %-based lines/dots are untouched). */}
      <svg x="0" y="0" width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" style={{ overflow: 'visible' }}>
        <path d="M 5,50 C 20,30 35,65 50,42" fill="none" stroke="oklch(0.7 0.14 200 / 0.22)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        <path d="M 50,42 C 65,20 80,55 95,38" fill="none" stroke="oklch(0.65 0.18 290 / 0.18)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        <path d="M 10,25 C 25,20 35,35 45,28" fill="none" stroke="oklch(0.65 0.18 290 / 0.12)" strokeWidth="0.8" vectorEffect="non-scaling-stroke" />
        <path d="M 55,65 C 65,70 75,60 90,72" fill="none" stroke="oklch(0.6 0.2 310 / 0.12)" strokeWidth="0.8" vectorEffect="non-scaling-stroke" />
      </svg>

      {/* === Branch connections === */}
      <line x1="20%" y1="38%" x2="20%" y2="18%" stroke="oklch(0.65 0.18 290 / 0.14)" strokeWidth="0.8" />
      <line x1="20%" y1="18%" x2="35%" y2="10%" stroke="oklch(0.65 0.18 290 / 0.1)" strokeWidth="0.6" />
      <line x1="50%" y1="42%" x2="50%" y2="65%" stroke="oklch(0.7 0.14 200 / 0.16)" strokeWidth="0.8" />
      <line x1="50%" y1="65%" x2="38%" y2="78%" stroke="oklch(0.6 0.2 310 / 0.1)" strokeWidth="0.6" />
      <line x1="50%" y1="65%" x2="62%" y2="78%" stroke="oklch(0.7 0.14 200 / 0.1)" strokeWidth="0.6" />
      <line x1="80%" y1="48%" x2="80%" y2="28%" stroke="oklch(0.65 0.18 290 / 0.14)" strokeWidth="0.8" />
      <line x1="80%" y1="28%" x2="92%" y2="18%" stroke="oklch(0.65 0.18 290 / 0.08)" strokeWidth="0.5" />
      <line x1="80%" y1="48%" x2="80%" y2="68%" stroke="oklch(0.7 0.14 200 / 0.1)" strokeWidth="0.6" />

      {/* === Tertiary connectors === */}
      <line x1="10%" y1="80%" x2="25%" y2="72%" stroke="oklch(0.6 0.2 310 / 0.06)" strokeWidth="0.5" strokeDasharray="3 5" />
      <line x1="25%" y1="72%" x2="38%" y2="78%" stroke="oklch(0.6 0.2 310 / 0.08)" strokeWidth="0.5" strokeDasharray="3 5" />
      <line x1="62%" y1="78%" x2="78%" y2="88%" stroke="oklch(0.7 0.14 200 / 0.06)" strokeWidth="0.5" strokeDasharray="3 5" />
      <line x1="92%" y1="18%" x2="95%" y2="8%" stroke="oklch(0.65 0.18 290 / 0.06)" strokeWidth="0.5" strokeDasharray="3 5" />
      <line x1="5%" y1="50%" x2="5%" y2="35%" stroke="oklch(0.7 0.14 200 / 0.06)" strokeWidth="0.5" strokeDasharray="3 5" />

      {/* === Pipeline nodes === */}
      {/* Start */}
      <circle cx="5%" cy="50%" r="3.5" fill="oklch(0.7 0.14 200 / 0.4)">
        <animate attributeName="r" values="3;5;3" dur="3s" repeatCount="indefinite" />
      </circle>
      <circle cx="5%" cy="50%" r="8" fill="none" stroke="oklch(0.7 0.14 200 / 0.1)" strokeWidth="1">
        <animate attributeName="r" values="6;12;6" dur="3s" repeatCount="indefinite" />
      </circle>

      {/* Junction 1 */}
      <circle cx="20%" cy="38%" r="3" fill="oklch(0.65 0.18 290 / 0.35)" />
      <circle cx="20%" cy="18%" r="2.5" fill="oklch(0.65 0.18 290 / 0.3)" />
      <circle cx="35%" cy="10%" r="2" fill="oklch(0.65 0.18 290 / 0.2)" />

      {/* Center hub */}
      <circle cx="50%" cy="42%" r="5" fill="oklch(0.65 0.18 290 / 0.5)">
        <animate attributeName="r" values="4;6.5;4" dur="3.5s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.7;1;0.7" dur="3.5s" repeatCount="indefinite" />
      </circle>
      <circle cx="50%" cy="42%" r="14" fill="none" stroke="oklch(0.65 0.18 290 / 0.1)" strokeWidth="1">
        <animate attributeName="r" values="10;18;10" dur="3.5s" repeatCount="indefinite" />
      </circle>

      {/* Downward branches */}
      <circle cx="50%" cy="65%" r="3" fill="oklch(0.7 0.14 200 / 0.35)" />
      <circle cx="38%" cy="78%" r="2.5" fill="oklch(0.6 0.2 310 / 0.3)" />
      <circle cx="62%" cy="78%" r="2.5" fill="oklch(0.7 0.14 200 / 0.3)" />

      {/* Junction 2 */}
      <circle cx="80%" cy="48%" r="4" fill="oklch(0.6 0.2 310 / 0.45)">
        <animate attributeName="r" values="3;5.5;3" dur="4s" repeatCount="indefinite" />
      </circle>
      <circle cx="80%" cy="48%" r="10" fill="none" stroke="oklch(0.6 0.2 310 / 0.12)" strokeWidth="1">
        <animate attributeName="r" values="8;14;8" dur="4s" repeatCount="indefinite" />
      </circle>
      <circle cx="80%" cy="28%" r="2.5" fill="oklch(0.65 0.18 290 / 0.3)" />
      <circle cx="92%" cy="18%" r="2" fill="oklch(0.65 0.18 290 / 0.2)" />
      <circle cx="80%" cy="68%" r="2" fill="oklch(0.7 0.14 200 / 0.25)" />

      {/* End */}
      <circle cx="95%" cy="38%" r="3.5" fill="oklch(0.72 0.19 290 / 0.4)">
        <animate attributeName="r" values="3;5;3" dur="4.5s" repeatCount="indefinite" />
      </circle>

      {/* Tertiary small nodes */}
      <circle cx="10%" cy="25%" r="2" fill="oklch(0.65 0.18 290 / 0.2)" />
      <circle cx="45%" cy="28%" r="1.5" fill="oklch(0.65 0.18 290 / 0.18)" />
      <circle cx="10%" cy="80%" r="1.5" fill="oklch(0.6 0.2 310 / 0.15)" />
      <circle cx="25%" cy="72%" r="2" fill="oklch(0.6 0.2 310 / 0.2)" />
      <circle cx="78%" cy="88%" r="1.5" fill="oklch(0.7 0.14 200 / 0.15)" />
      <circle cx="95%" cy="8%" r="1.5" fill="oklch(0.65 0.18 290 / 0.15)" />
      <circle cx="5%" cy="35%" r="1.5" fill="oklch(0.7 0.14 200 / 0.15)" />
      <circle cx="55%" cy="65%" r="1.5" fill="oklch(0.6 0.2 310 / 0.15)" />
      <circle cx="90%" cy="72%" r="1.5" fill="oklch(0.6 0.2 310 / 0.18)" />
    </>
  )
}

/* ------------------------------------------------------------------ */
/*  Variant 3: Integrations -- mesh / constellation pattern           */
/* ------------------------------------------------------------------ */

function IntegrationLines() {
  return (
    <>
      <ScatteredDots />

      {/* === Dense mesh of thin connector lines === */}
      {/* Left cluster */}
      <line x1="12%" y1="20%" x2="25%" y2="30%" stroke="oklch(0.65 0.18 290 / 0.15)" strokeWidth="0.7" />
      <line x1="12%" y1="20%" x2="8%" y2="40%" stroke="oklch(0.7 0.14 200 / 0.12)" strokeWidth="0.7" />
      <line x1="25%" y1="30%" x2="18%" y2="50%" stroke="oklch(0.65 0.18 290 / 0.1)" strokeWidth="0.6" />
      <line x1="8%" y1="40%" x2="18%" y2="50%" stroke="oklch(0.7 0.14 200 / 0.1)" strokeWidth="0.6" />
      <line x1="18%" y1="50%" x2="15%" y2="70%" stroke="oklch(0.6 0.2 310 / 0.1)" strokeWidth="0.6" />
      <line x1="25%" y1="30%" x2="35%" y2="22%" stroke="oklch(0.65 0.18 290 / 0.08)" strokeWidth="0.5" />

      {/* Center constellation */}
      <line x1="40%" y1="35%" x2="55%" y2="28%" stroke="oklch(0.65 0.18 290 / 0.18)" strokeWidth="0.8" />
      <line x1="55%" y1="28%" x2="65%" y2="38%" stroke="oklch(0.7 0.14 200 / 0.16)" strokeWidth="0.8" />
      <line x1="65%" y1="38%" x2="55%" y2="52%" stroke="oklch(0.65 0.18 290 / 0.16)" strokeWidth="0.8" />
      <line x1="55%" y1="52%" x2="40%" y2="48%" stroke="oklch(0.6 0.2 310 / 0.16)" strokeWidth="0.8" />
      <line x1="40%" y1="48%" x2="40%" y2="35%" stroke="oklch(0.7 0.14 200 / 0.14)" strokeWidth="0.7" />
      <line x1="40%" y1="35%" x2="55%" y2="52%" stroke="oklch(0.65 0.18 290 / 0.08)" strokeWidth="0.5" />
      <line x1="55%" y1="28%" x2="40%" y2="48%" stroke="oklch(0.7 0.14 200 / 0.06)" strokeWidth="0.5" />
      <line x1="65%" y1="38%" x2="40%" y2="35%" stroke="oklch(0.65 0.18 290 / 0.06)" strokeWidth="0.5" />

      {/* Right cluster */}
      <line x1="78%" y1="22%" x2="88%" y2="32%" stroke="oklch(0.65 0.18 290 / 0.14)" strokeWidth="0.7" />
      <line x1="88%" y1="32%" x2="82%" y2="48%" stroke="oklch(0.7 0.14 200 / 0.12)" strokeWidth="0.7" />
      <line x1="82%" y1="48%" x2="92%" y2="55%" stroke="oklch(0.65 0.18 290 / 0.1)" strokeWidth="0.6" />
      <line x1="78%" y1="22%" x2="82%" y2="48%" stroke="oklch(0.6 0.2 310 / 0.08)" strokeWidth="0.5" />

      {/* Bottom cluster */}
      <line x1="30%" y1="68%" x2="45%" y2="72%" stroke="oklch(0.7 0.14 200 / 0.14)" strokeWidth="0.7" />
      <line x1="45%" y1="72%" x2="58%" y2="68%" stroke="oklch(0.65 0.18 290 / 0.12)" strokeWidth="0.7" />
      <line x1="58%" y1="68%" x2="70%" y2="78%" stroke="oklch(0.6 0.2 310 / 0.12)" strokeWidth="0.7" />
      <line x1="30%" y1="68%" x2="22%" y2="82%" stroke="oklch(0.6 0.2 310 / 0.08)" strokeWidth="0.5" />
      <line x1="45%" y1="72%" x2="42%" y2="88%" stroke="oklch(0.7 0.14 200 / 0.08)" strokeWidth="0.5" />
      <line x1="70%" y1="78%" x2="82%" y2="85%" stroke="oklch(0.65 0.18 290 / 0.08)" strokeWidth="0.5" />

      {/* Inter-cluster bridges */}
      <line x1="25%" y1="30%" x2="40%" y2="35%" stroke="oklch(0.65 0.18 290 / 0.08)" strokeWidth="0.5" strokeDasharray="3 4" />
      <line x1="65%" y1="38%" x2="78%" y2="22%" stroke="oklch(0.7 0.14 200 / 0.08)" strokeWidth="0.5" strokeDasharray="3 4" />
      <line x1="55%" y1="52%" x2="58%" y2="68%" stroke="oklch(0.65 0.18 290 / 0.08)" strokeWidth="0.5" strokeDasharray="3 4" />
      <line x1="18%" y1="50%" x2="30%" y2="68%" stroke="oklch(0.6 0.2 310 / 0.06)" strokeWidth="0.5" strokeDasharray="3 4" />
      <line x1="82%" y1="48%" x2="70%" y2="78%" stroke="oklch(0.7 0.14 200 / 0.06)" strokeWidth="0.5" strokeDasharray="3 4" />

      {/* === Center constellation hub nodes === */}
      <circle cx="40%" cy="35%" r="3.5" fill="oklch(0.7 0.14 200 / 0.4)">
        <animate attributeName="r" values="3;5;3" dur="3.2s" repeatCount="indefinite" />
      </circle>
      <circle cx="55%" cy="28%" r="4" fill="oklch(0.65 0.18 290 / 0.45)">
        <animate attributeName="r" values="3.5;5.5;3.5" dur="3s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.7;1;0.7" dur="3s" repeatCount="indefinite" />
      </circle>
      <circle cx="55%" cy="28%" r="10" fill="none" stroke="oklch(0.65 0.18 290 / 0.1)" strokeWidth="1">
        <animate attributeName="r" values="8;14;8" dur="3s" repeatCount="indefinite" />
      </circle>
      <circle cx="65%" cy="38%" r="3" fill="oklch(0.7 0.14 200 / 0.35)" />
      <circle cx="55%" cy="52%" r="3.5" fill="oklch(0.6 0.2 310 / 0.4)">
        <animate attributeName="r" values="3;5;3" dur="4s" repeatCount="indefinite" />
      </circle>
      <circle cx="40%" cy="48%" r="3" fill="oklch(0.65 0.18 290 / 0.35)" />

      {/* Left cluster nodes */}
      <circle cx="12%" cy="20%" r="3" fill="oklch(0.65 0.18 290 / 0.35)">
        <animate attributeName="r" values="2.5;4;2.5" dur="4.5s" repeatCount="indefinite" />
      </circle>
      <circle cx="25%" cy="30%" r="2.5" fill="oklch(0.65 0.18 290 / 0.3)" />
      <circle cx="8%" cy="40%" r="2" fill="oklch(0.7 0.14 200 / 0.25)" />
      <circle cx="18%" cy="50%" r="3" fill="oklch(0.7 0.14 200 / 0.35)">
        <animate attributeName="r" values="2.5;4;2.5" dur="3.8s" repeatCount="indefinite" />
      </circle>
      <circle cx="15%" cy="70%" r="2" fill="oklch(0.6 0.2 310 / 0.25)" />
      <circle cx="35%" cy="22%" r="1.5" fill="oklch(0.65 0.18 290 / 0.2)" />

      {/* Right cluster nodes */}
      <circle cx="78%" cy="22%" r="3" fill="oklch(0.65 0.18 290 / 0.35)">
        <animate attributeName="r" values="2.5;4;2.5" dur="5s" repeatCount="indefinite" />
      </circle>
      <circle cx="88%" cy="32%" r="2.5" fill="oklch(0.7 0.14 200 / 0.3)" />
      <circle cx="82%" cy="48%" r="2" fill="oklch(0.65 0.18 290 / 0.25)" />
      <circle cx="92%" cy="55%" r="1.5" fill="oklch(0.65 0.18 290 / 0.2)" />

      {/* Bottom cluster nodes */}
      <circle cx="30%" cy="68%" r="3" fill="oklch(0.7 0.14 200 / 0.35)">
        <animate attributeName="r" values="2.5;4;2.5" dur="4.2s" repeatCount="indefinite" />
      </circle>
      <circle cx="45%" cy="72%" r="2.5" fill="oklch(0.65 0.18 290 / 0.3)" />
      <circle cx="58%" cy="68%" r="2.5" fill="oklch(0.65 0.18 290 / 0.3)" />
      <circle cx="70%" cy="78%" r="3" fill="oklch(0.6 0.2 310 / 0.35)">
        <animate attributeName="r" values="2.5;4;2.5" dur="3.6s" repeatCount="indefinite" />
      </circle>
      <circle cx="22%" cy="82%" r="1.5" fill="oklch(0.6 0.2 310 / 0.2)" />
      <circle cx="42%" cy="88%" r="1.5" fill="oklch(0.7 0.14 200 / 0.2)" />
      <circle cx="82%" cy="85%" r="1.5" fill="oklch(0.65 0.18 290 / 0.2)" />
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
  // Redesign: decorative screenshot collages removed (visual noise).
  return null

  const Lines = variantMap[variant]

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* 1. Dot grid pattern */}
      <div className="dot-grid absolute inset-0" style={{ opacity: 0.4 }} />

      {/* 2. SVG network lines + constellation nodes */}
      <svg className="absolute inset-0 h-full w-full" style={{ opacity }} preserveAspectRatio="none">
        <Lines />
      </svg>

      {/* 3. Radial purple haze glow */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 60% 50% at 50% 50%, oklch(0.58 0.23 290 / 0.06) 0%, transparent 70%)',
        }}
      />

      {/* 4. Secondary teal accent glow */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 40% 35% at 25% 35%, oklch(0.7 0.14 200 / 0.04) 0%, transparent 55%)',
        }}
      />
    </div>
  )
}
