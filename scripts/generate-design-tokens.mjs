/**
 * Derive the brand design tokens from the code that already ships.
 *
 * Nothing here is invented: colours, radii, gradients, effects and keyframes
 * are read out of app/globals.css, the logo palette is read out of the logo
 * SVG, and the spacing / radius / container / breakpoint scales are measured by
 * scanning which Tailwind utilities the app actually uses.
 *
 * Outputs
 *   lib/brand/design-tokens.json     consumed by /styleguide (single source)
 *   public/brand/tokens/design-tokens.json
 *   public/brand/tokens/design-tokens.css
 *
 * Run: node scripts/generate-design-tokens.mjs
 */

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseColor, toHex, toRgbString, toHslString, contrastRatio } from './brand/color.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const CSS_PATH = path.join(ROOT, 'app/globals.css')
const LOGO_PATH = path.join(ROOT, 'public/images/syntecho-logo.svg')

const css = fs.readFileSync(CSS_PATH, 'utf8')

/* ── 1. CSS custom properties ────────────────────────────────────────────── */

/** Pull `--name: value;` pairs out of the first block matching `selector`. */
function readVarBlock(selector) {
  const idx = css.indexOf(selector)
  if (idx === -1) throw new Error(`selector ${selector} not found in globals.css`)
  const open = css.indexOf('{', idx)
  const close = css.indexOf('}', open)
  const body = css.slice(open + 1, close)
  const out = {}
  for (const line of body.split('\n')) {
    const m = line.match(/^\s*(--[\w-]+)\s*:\s*([^;]+);/)
    if (m) out[m[1]] = m[2].trim()
  }
  return out
}

const lightVars = readVarBlock(':root')
const darkVars = readVarBlock('.dark')
const themeVars = readVarBlock('@theme inline')

/* ── 2. Colour groups ────────────────────────────────────────────────────── */

// Curated: the tokens the site actually renders with. The --sidebar-* family is
// declared but unused (the project has no shadcn sidebar), so it is exported in
// the token files yet kept out of the visual palette.
const COLOR_GROUPS = [
  {
    id: 'primary',
    name: 'Primary',
    blurb: 'The violet the whole brand leans on — every CTA, link, active state and focus ring.',
    tokens: ['--primary', '--primary-foreground', '--ring'],
  },
  {
    id: 'surface',
    name: 'Surface & Neutrals',
    blurb: 'The page, the cards and the text on them. Near-neutral with a constant 285° violet cast.',
    tokens: [
      '--background',
      '--foreground',
      '--card',
      '--card-foreground',
      '--popover',
      '--secondary',
      '--secondary-foreground',
      '--muted',
      '--muted-foreground',
      '--border',
      '--input',
    ],
  },
  {
    id: 'accent',
    name: 'Accent & Data',
    blurb: 'Cyan counterweight to the violet, plus the five-step series used for charts and icon coding.',
    tokens: ['--accent', '--accent-foreground', '--chart-1', '--chart-2', '--chart-3', '--chart-4', '--chart-5'],
  },
  {
    id: 'status',
    name: 'Status',
    blurb: 'Destructive / error state. Form validation also uses Tailwind red-500 directly.',
    tokens: ['--destructive', '--destructive-foreground'],
  },
]

function describeColor(name, raw, mode) {
  const parsed = parseColor(raw)
  if (!parsed) return null
  const onLight = parseColor(lightVars['--background'])
  const onDark = parseColor(darkVars['--background'])
  return {
    name,
    css: `var(${name})`,
    raw,
    hex: toHex(parsed),
    rgb: toRgbString(parsed),
    hsl: toHslString(parsed),
    alpha: parsed.a,
    mode,
    contrastOnBackground: Number(
      contrastRatio(parsed, mode === 'dark' ? onDark : onLight).toFixed(2)
    ),
  }
}

const palette = COLOR_GROUPS.map((group) => ({
  ...group,
  colors: group.tokens
    .map((token) => {
      const light = describeColor(token, lightVars[token], 'light')
      const dark = describeColor(token, darkVars[token], 'dark')
      if (!light && !dark) return null
      return { token, light, dark }
    })
    .filter(Boolean),
}))

/* ── 3. Logo palette (read from the real SVG) ────────────────────────────── */

const logoSvg = fs.readFileSync(LOGO_PATH, 'utf8')
const iconSvg = fs.readFileSync(path.join(ROOT, 'app/icon.svg'), 'utf8')

// The mark is the first 9 paths; the remaining paths are the wordmark + tagline.
const logoFills = [...logoSvg.matchAll(/fill="(#[0-9A-Fa-f]{6})"/g)].map((m) => m[1].toUpperCase())
const markFills = logoFills.slice(0, 9)
const wordmarkFills = logoFills.slice(9)
const iconBg = (iconSvg.match(/<rect[^>]*fill="(#[0-9A-Fa-f]{6})"/) || [])[1]?.toUpperCase()

// Tight bounding box of the mark, measured from its polygon coordinates. The
// style guide draws the clear-space diagram from these numbers.
const markBox = (() => {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity
  const markPathData = [...logoSvg.matchAll(/<path\s+d="([^"]+)"/g)].slice(0, 9).map((m) => m[1])
  for (const d of markPathData) {
    for (const m of d.matchAll(/(-?\d*\.?\d+)\s+(-?\d*\.?\d+)/g)) {
      const x = Number(m[1]); const y = Number(m[2])
      if (x < minX) minX = x
      if (y < minY) minY = y
      if (x > maxX) maxX = x
      if (y > maxY) maxY = y
    }
  }
  return {
    x: Number(minX.toFixed(3)),
    y: Number(minY.toFixed(3)),
    width: Number((maxX - minX).toFixed(3)),
    height: Number((maxY - minY).toFixed(3)),
  }
})()

const logoViewBox = (() => {
  const [, , w, h] = ((logoSvg.match(/viewBox="([^"]+)"/) || [])[1] || '0 0 162 65')
    .split(/\s+/)
    .map(Number)
  return { width: w, height: h }
})()

const logoGeometry = {
  viewBox: logoViewBox,
  markBox,
  aspect: Number((logoViewBox.width / logoViewBox.height).toFixed(4)),
  /** Clear space `x` as a multiple of the rendered lockup height. */
  clearSpaceRatio: Number((markBox.height / logoViewBox.height).toFixed(4)),
  minSize: {
    lockupScreenPx: 120,
    lockupPrintMm: 30,
    markScreenPx: 24,
  },
  headerRenderedHeightPx: 40,
}

const LOGO_ROLES = {
  '#D28AFF': 'Orchid — the mark’s brightest facet and the wordmark “ntecho”',
  '#7122A3': 'Royal purple — the deep core facet',
  '#835A9D': 'Muted plum — mid-tone facets',
  '#0CD8D8': 'Electric cyan — the accent facet',
  '#8860F6': 'Periwinkle — lower wing facet',
  '#0DB1B1': 'Deep teal — the tail facet',
  '#89CEE2': 'Ice blue — the highest tip',
  '#8D7EFF': 'Wordmark violet — the “Sy” lockup',
  '#8274EA': 'Tagline violet — the sub-line under the wordmark',
  '#0D0B1A': 'Ink — the favicon tile and darkest brand ground',
}

const logoPalette = [...new Set([...markFills, ...wordmarkFills, ...(iconBg ? [iconBg] : [])])].map(
  (hex) => {
    const parsed = parseColor(hex)
    return {
      hex,
      rgb: toRgbString(parsed),
      hsl: toHslString(parsed),
      role: LOGO_ROLES[hex] || 'Logo facet',
      inMark: markFills.includes(hex),
    }
  }
)

/* ── 4. Gradients, effects and keyframes lifted verbatim from globals.css ─── */

/** Grab the declaration body of a selector, normalised to one line per rule. */
function readRuleBody(selector) {
  const re = new RegExp(
    `(^|\\n)\\s*${selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*\\{([\\s\\S]*?)\\n?\\s*\\}`
  )
  const m = css.match(re)
  if (!m) return null
  return m[2]
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .join('\n')
}

function gradientOf(selector) {
  const body = readRuleBody(selector)
  if (!body) return null
  const m = body.match(/background-image:\s*([^;]+);/) || body.match(/background:\s*([^;]+);/)
  return m ? m[1].trim() : null
}

const gradients = [
  {
    id: 'brand-hairline',
    name: 'Brand hairline',
    usage: 'The 2px bar pinned to the top of every page (body::before).',
    css: gradientOf('body::before'),
    cssDark: gradientOf('\.dark body::before'),
    direction: '90deg',
  },
  {
    id: 'gradient-text',
    name: '.gradient-text',
    usage: 'Cyan → violet → magenta. Full-spectrum brand sweep for section headings.',
    css: gradientOf('\.gradient-text'),
    direction: '135deg',
  },
  {
    id: 'gradient-text-purple',
    name: '.gradient-text-purple',
    usage: 'Violet → magenta. The tighter, more corporate variant.',
    css: gradientOf('\.gradient-text-purple'),
    direction: '135deg',
  },
  {
    id: 'gradient-text-bright',
    name: '.gradient-text-bright',
    usage: 'Lifted for dark hero video backgrounds — the homepage stat counters.',
    css: gradientOf('\.gradient-text-bright'),
    direction: '135deg',
  },
].filter((g) => g.css)

const effects = [
  { id: 'glass', name: '.glass', usage: 'Sticky header, mega-menu panels and the mobile drawer.', css: readRuleBody('\.glass'), cssDark: readRuleBody('\.dark \.glass') },
  { id: 'glow-purple', name: '.glow-purple', usage: 'Static double-radius violet halo for featured cards.', css: readRuleBody('\.glow-purple') },
  { id: 'glow-border', name: '.glow-border', usage: '1px violet border at 30% for outlined panels.', css: readRuleBody('\.glow-border') },
  { id: 'card-glow', name: '.card-glow:hover', usage: 'Dark-section card hover — border warms, halo blooms.', css: readRuleBody('\.card-glow:hover') },
  { id: 'card-light-glow', name: '.card-light-glow:hover', usage: 'Light-section card hover — a single softer shadow.', css: readRuleBody('\.card-light-glow:hover') },
  { id: 'grid-pattern', name: '.grid-pattern', usage: '4rem engineering graph paper behind hero sections.', css: readRuleBody('\.grid-pattern'), cssDark: readRuleBody('\.dark \.grid-pattern') },
  { id: 'dot-grid', name: '.dot-grid', usage: '20px dot field — the quieter background texture.', css: readRuleBody('\.dot-grid'), cssDark: readRuleBody('\.dark \.dot-grid') },
  { id: 'vignette', name: '.vignette', usage: 'Radial fade that dissolves imagery into the page background.', css: readRuleBody('\.vignette') },
].filter((e) => e.css)

const keyframes = [...css.matchAll(/@keyframes\s+([\w-]+)\s*\{([\s\S]*?)\n\}/g)].map((m) => ({
  name: m[1],
  css: `@keyframes ${m[1]} {${m[2]}\n}`,
}))

/* ── 5. Measured scales — what the codebase actually uses ────────────────── */

const SCAN_DIRS = ['app', 'components']
const SCAN_EXT = new Set(['.tsx', '.ts', '.jsx', '.js'])

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules' || entry.name.startsWith('.')) continue
      walk(full, out)
    } else if (SCAN_EXT.has(path.extname(entry.name))) {
      out.push(full)
    }
  }
  return out
}

// The style guide itself must not skew the measurement of the site's own scales.
const sourceFiles = SCAN_DIRS.flatMap((d) => walk(path.join(ROOT, d))).filter(
  (f) => !f.includes(`${path.sep}styleguide${path.sep}`)
)
const source = sourceFiles.map((f) => fs.readFileSync(f, 'utf8')).join('\n')

function countMatches(re) {
  const tally = new Map()
  for (const m of source.matchAll(re)) {
    const key = m[1]
    tally.set(key, (tally.get(key) || 0) + 1)
  }
  return tally
}

const SPACING_REM = {
  0: '0', 0.5: '0.125rem', 1: '0.25rem', 1.5: '0.375rem', 2: '0.5rem', 2.5: '0.625rem',
  3: '0.75rem', 3.5: '0.875rem', 4: '1rem', 5: '1.25rem', 6: '1.5rem', 7: '1.75rem',
  8: '2rem', 9: '2.25rem', 10: '2.5rem', 11: '2.75rem', 12: '3rem', 14: '3.5rem',
  16: '4rem', 20: '5rem', 24: '6rem', 28: '7rem', 32: '8rem', 36: '9rem', 40: '10rem',
  44: '11rem', 48: '12rem', 52: '13rem', 56: '14rem', 60: '15rem', 64: '16rem',
  72: '18rem', 80: '20rem', 96: '24rem',
}

const spacingTally = countMatches(
  /(?:^|[\s"'`:])(?:-)?(?:p|px|py|pt|pr|pb|pl|m|mx|my|mt|mr|mb|ml|gap|gap-x|gap-y|space-x|space-y)-(\d+(?:\.\d)?)(?=[\s"'`\]]|$)/g
)

const spacingScale = Object.entries(SPACING_REM)
  .map(([step, rem]) => ({
    step,
    rem,
    px: Math.round(parseFloat(rem) * 16) || 0,
    uses: spacingTally.get(step) || 0,
  }))
  .filter((s) => s.uses > 0)
  .sort((a, b) => parseFloat(a.step) - parseFloat(b.step))

const radiusTally = countMatches(
  /(?:^|[\s"'`:])rounded(?:-(?:t|r|b|l|tl|tr|br|bl))?-(none|sm|md|lg|xl|2xl|3xl|full)(?=[\s"'`\]]|$)/g
)
const plainRounded = (source.match(/(?:^|[\s"'`:])rounded(?=[\s"'`\]]|$)/g) || []).length

const RADIUS_BASE = themeVars['--radius-lg'] ? lightVars['--radius'] : '0.75rem'
const RADIUS_SCALE = [
  { key: 'none', value: '0px', formula: '0', note: 'Square — tables and full-bleed media.' },
  { key: 'sm', value: 'calc(var(--radius) - 4px)', formula: themeVars['--radius-sm'], note: 'Tightest — inline code, tiny chips.' },
  { key: 'md', value: 'calc(var(--radius) - 2px)', formula: themeVars['--radius-md'], note: 'Compact controls.' },
  { key: 'DEFAULT', value: '0.25rem', formula: '0.25rem', note: 'Tailwind default — rarely used bare.' },
  { key: 'lg', value: 'var(--radius)', formula: themeVars['--radius-lg'], note: 'The workhorse: nav items, icon tiles, buttons.' },
  { key: 'xl', value: 'calc(var(--radius) + 4px)', formula: themeVars['--radius-xl'], note: 'Cards, dropdown panels, inputs.' },
  { key: '2xl', value: '1rem', formula: '1rem', note: 'Form shells and large surfaces.' },
  { key: '3xl', value: '1.5rem', formula: '1.5rem', note: 'Hero-scale containers.' },
  { key: 'full', value: '9999px', formula: '9999px', note: 'Pills — every .btn-primary and badge.' },
]
const radiusScale = RADIUS_SCALE.map((r) => ({
  ...r,
  base: RADIUS_BASE,
  uses: r.key === 'DEFAULT' ? plainRounded : radiusTally.get(r.key) || 0,
})).filter((r) => r.uses > 0 || ['sm', 'md', 'lg', 'xl', 'full'].includes(r.key))

const containerTally = countMatches(/(?:^|[\s"'`:])max-w-(\w+(?:-\w+)?)(?=[\s"'`\]]|$)/g)
const CONTAINER_PX = {
  xs: '20rem', sm: '24rem', md: '28rem', lg: '32rem', xl: '36rem', '2xl': '42rem',
  '3xl': '48rem', '4xl': '56rem', '5xl': '64rem', '6xl': '72rem', '7xl': '80rem',
  full: '100%', prose: '65ch', fit: 'fit-content', none: 'none',
}
const containers = [...containerTally.entries()]
  .filter(([k]) => CONTAINER_PX[k])
  .map(([key, uses]) => ({ key: `max-w-${key}`, value: CONTAINER_PX[key], uses }))
  .sort((a, b) => b.uses - a.uses)
  .slice(0, 8)

const BREAKPOINTS = [
  { key: 'sm', min: '40rem', px: 640 },
  { key: 'md', min: '48rem', px: 768 },
  { key: 'lg', min: '64rem', px: 1024 },
  { key: 'xl', min: '80rem', px: 1280 },
  { key: '2xl', min: '96rem', px: 1536 },
]
const bpTally = countMatches(/(?:^|[\s"'`])(sm|md|lg|xl|2xl):/g)
const breakpoints = BREAKPOINTS.map((b) => ({ ...b, uses: bpTally.get(b.key) || 0 }))

const shadowTally = countMatches(/(?:^|[\s"'`:])shadow-(sm|md|lg|xl|2xl|none|inner)(?=[\s"'`\]]|$)/g)
const SHADOW_VALUES = {
  sm: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
  md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
  lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
  xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
  '2xl': '0 25px 50px -12px rgb(0 0 0 / 0.25)',
}
const shadows = Object.entries(SHADOW_VALUES).map(([key, value]) => ({
  key: `shadow-${key}`,
  value,
  uses: shadowTally.get(key) || 0,
}))

const durationTally = countMatches(/duration-(\d+)(?=[\s"'`\]]|$)/g)
const durations = [...durationTally.entries()]
  .map(([ms, uses]) => ({ ms: Number(ms), uses }))
  .sort((a, b) => a.ms - b.ms)

const easingTally = countMatches(/(?:^|[\s"'`:])ease-(linear|in|out|in-out)(?=[\s"'`\]]|$)/g)
const EASING_VALUES = {
  linear: 'linear',
  in: 'cubic-bezier(0.4, 0, 1, 1)',
  out: 'cubic-bezier(0, 0, 0.2, 1)',
  'in-out': 'cubic-bezier(0.4, 0, 0.2, 1)',
}
const easings = Object.entries(EASING_VALUES).map(([key, value]) => ({
  key: `ease-${key}`,
  value,
  uses: easingTally.get(key) || 0,
}))

/* ── 6. Typography — the real base rules from @layer base ────────────────── */

const typography = {
  families: [
    {
      name: 'Geist',
      token: '--font-sans',
      stack: themeVars['--font-sans'],
      loader: "next/font/google — Geist({ subsets: ['latin'] }) in app/layout.tsx",
      role: 'Everything: headings, body, UI, numerals.',
      weights: [400, 500, 600, 700, 800],
    },
    {
      name: 'Geist Mono',
      token: '--font-mono',
      stack: themeVars['--font-mono'],
      loader: "next/font/google — Geist_Mono({ subsets: ['latin'] }) in app/layout.tsx",
      role: 'Code, token values and tabular figures.',
      weights: [400, 500, 600],
    },
  ],
  // Lifted from `@layer base` in globals.css plus the heading utilities the
  // page components apply on top of it.
  scale: [
    { key: 'Display', sample: 'Systems that scale', classes: 'text-5xl md:text-7xl font-bold tracking-tight', size: '3rem → 4.5rem', lineHeight: '1', weight: 700, tracking: '-0.025em', usage: 'Homepage / city hero headlines.' },
    { key: 'H1', sample: 'Custom software development', classes: 'text-4xl md:text-5xl font-bold tracking-tight', size: '2.25rem → 3rem', lineHeight: '2.5rem → 1', weight: 700, tracking: '-0.025em', usage: 'Service and industry page titles.' },
    { key: 'H2', sample: 'Why projects fail', classes: 'text-3xl font-bold', size: '1.875rem', lineHeight: '2.25rem', weight: 700, tracking: '0', usage: 'Section headings. Base rule sets mb-6.' },
    { key: 'H2 · large', sample: 'What we build', classes: 'text-4xl font-bold', size: '2.25rem', lineHeight: '2.5rem', weight: 700, tracking: '0', usage: 'The `h2.text-4xl` escape hatch in globals.css.' },
    { key: 'H3', sample: 'Discovery and scoping', classes: 'text-2xl font-semibold', size: '1.5rem', lineHeight: '2rem', weight: 600, tracking: '0', usage: 'Card and sub-section titles. Base rule sets mb-4.' },
    { key: 'H4', sample: 'Services', classes: 'text-sm font-semibold', size: '0.875rem', lineHeight: '1.25rem', weight: 600, tracking: '0', usage: 'Footer column heads, dense labels.' },
    { key: 'Body', sample: 'We build custom software, automation systems, and AI-driven infrastructure for growing businesses.', classes: 'text-lg leading-relaxed', size: '1.125rem', lineHeight: '1.625', weight: 400, tracking: '0', usage: 'The body default — set on <body> and <p>, capped at max-w-3xl.' },
    { key: 'Body · prose', sample: 'Long-form article copy runs one step down at a tighter leading.', classes: 'text-base leading-7 text-foreground/70', size: '1rem', lineHeight: '1.75rem', weight: 400, tracking: '0', usage: '.prose-custom p — blog and resource articles.' },
    { key: 'Small', sample: 'Senior engineers stay on the project.', classes: 'text-sm', size: '0.875rem', lineHeight: '1.25rem', weight: 400, tracking: '0', usage: 'Nav links, footer links, form labels.' },
    { key: 'Eyebrow', sample: 'GET IN TOUCH', classes: 'text-sm font-medium uppercase tracking-[0.2em] text-primary', size: '0.875rem', lineHeight: '1.25rem', weight: 500, tracking: '0.2em', usage: 'The violet kicker above section titles.' },
    { key: 'Caption', sample: 'No spam. We respond within 24 hours.', classes: '.microcopy — text-sm text-slate-500 mt-2', size: '0.875rem', lineHeight: '1.25rem', weight: 400, tracking: '0', usage: 'Reassurance copy under buttons and inputs.' },
  ],
}

/* ── 7. Motion ───────────────────────────────────────────────────────────── */

const motion = {
  durations,
  easings,
  keyframes,
  patterns: [
    { name: 'FadeIn on scroll', spec: 'transition-all duration-700 ease-out · translate-y-8 → 0 · opacity-0 → 100', trigger: 'IntersectionObserver, threshold 0.1, fires once', file: 'components/fade-in.tsx' },
    { name: 'Stagger', spec: 'transitionDelay = index × 100ms via the FadeIn `delay` prop', trigger: 'Applied per card in a grid', file: 'components/home/*-section.tsx' },
    { name: 'Dropdown open', spec: 'transition-all duration-200 · -translate-y-2 → 0 · opacity-0 → 100 · pointer-events flip', trigger: 'onMouseEnter on the nav item', file: 'components/site-header.tsx' },
    { name: 'Chevron flip', spec: 'transition-transform · rotate-0 → rotate-180', trigger: 'Open state on dropdowns and accordions', file: 'components/service-faq.tsx' },
    { name: 'Accordion', spec: 'overflow-hidden · transition-all duration-300 · max-h-0 → max-h-[32rem]', trigger: 'Click', file: 'components/service-faq.tsx' },
    { name: 'Header condense', spec: 'transition-all duration-300 → .glass + border + shadow-lg', trigger: 'window.scrollY > 10', file: 'components/site-header.tsx' },
    { name: 'Button lift', spec: 'transition-all · hover:-translate-y-0.5 + background darkens one step', trigger: 'Hover on .btn-primary', file: 'app/globals.css' },
    { name: 'CTA attention pulse', spec: 'cta-attention 2.6s ease-out infinite — expanding 10px violet ring', trigger: 'Always on, on the hero CTA', file: 'app/globals.css' },
    { name: 'Stat count-up', spec: 'requestAnimationFrame, 1400ms, easeOutCubic, 400ms start delay', trigger: 'Hero mount', file: 'components/home/hero-section.tsx' },
  ],
  reducedMotion:
    'globals.css disables .cta-attention and pins .hero-connector to opacity 1 under prefers-reduced-motion: reduce. hero-section.tsx additionally checks the media query in JS to stop the background video and snap counters to their final value.',
}

/* ── 8. Assemble + write ─────────────────────────────────────────────────── */

const tokens = {
  meta: {
    brand: 'Syntecho',
    tagline: 'Custom Software Development Company',
    generatedFrom: ['app/globals.css', 'public/images/syntecho-logo.svg', 'app/icon.svg', 'app/layout.tsx'],
    generator: 'scripts/generate-design-tokens.mjs',
    note: 'Generated file — do not edit by hand. Change globals.css and re-run the generator.',
  },
  palette,
  logoPalette,
  logoGeometry,
  gradients,
  effects,
  radius: { base: RADIUS_BASE, scale: radiusScale },
  spacing: { step: '0.25rem', scale: spacingScale },
  containers,
  breakpoints,
  shadows,
  typography,
  motion,
  raw: { light: lightVars, dark: darkVars, theme: themeVars },
}

writeJson(path.join(ROOT, 'lib/brand/design-tokens.json'), tokens)
writeJson(path.join(ROOT, 'public/brand/tokens/design-tokens.json'), tokens)
fs.writeFileSync(path.join(ROOT, 'public/brand/tokens/design-tokens.css'), buildTokenCss(), 'utf8')

function writeJson(file, data) {
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n', 'utf8')
  console.log('  ✓', path.relative(ROOT, file))
}

function buildTokenCss() {
  const line = (k, v, comment) => `  ${k}: ${v};${comment ? ` /* ${comment} */` : ''}`
  // Only annotate when the authored value isn't already a plain hex.
  const hexComment = (raw) => {
    if (/^#[0-9a-f]{3,8}$/i.test(raw.trim())) return ''
    const p = parseColor(raw)
    return p ? toHex(p) : ''
  }

  const out = [
    '/**',
    ' * Syntecho design tokens',
    ' *',
    ' * Generated from app/globals.css by scripts/generate-design-tokens.mjs.',
    ' * Drop-in for any surface that needs the brand outside this Next app',
    ' * (email, Framer, a partner site). Colours keep their authored oklch()',
    ' * values; the sRGB hex equivalent is in the trailing comment.',
    ' */',
    '',
    ':root {',
    '  /* ── Typography ── */',
    line('--syntecho-font-sans', themeVars['--font-sans']),
    line('--syntecho-font-mono', themeVars['--font-mono']),
    '',
    '  /* ── Colour · light ── */',
  ]

  for (const group of palette) {
    out.push(`  /* ${group.name} */`)
    for (const c of group.colors) {
      if (c.light) out.push(line(c.token, c.light.raw, hexComment(c.light.raw)))
    }
  }

  out.push('', '  /* ── Radius ── */', line('--radius', lightVars['--radius']))
  for (const key of ['sm', 'md', 'lg', 'xl']) {
    out.push(line(`--radius-${key}`, themeVars[`--radius-${key}`]))
  }

  out.push('', '  /* ── Logo palette (from the mark itself) ── */')
  for (const c of logoPalette) {
    out.push(line(`--syntecho-logo-${c.hex.slice(1).toLowerCase()}`, c.hex, c.role))
  }

  out.push('', '  /* ── Gradients ── */')
  for (const g of gradients) {
    out.push(line(`--syntecho-${g.id}`, g.css))
  }

  out.push('}', '', '.dark {', '  /* ── Colour · dark ── */')
  for (const group of palette) {
    out.push(`  /* ${group.name} */`)
    for (const c of group.colors) {
      if (c.dark) out.push(line(c.token, c.dark.raw, hexComment(c.dark.raw)))
    }
  }
  out.push('}', '')

  out.push('/* ── Signature effects ── */', '')
  for (const e of effects) {
    out.push(`/* ${e.usage} */`)
    out.push(`${e.name.startsWith('.') ? e.name : '.' + e.name} {`)
    out.push(...e.css.split('\n').map((l) => '  ' + l))
    out.push('}', '')
  }

  out.push('/* ── Keyframes ── */', '')
  for (const k of keyframes) out.push(k.css, '')

  return out.join('\n')
}

console.log(
  `\nTokens: ${palette.reduce((n, g) => n + g.colors.length, 0)} colours · ${logoPalette.length} logo · ` +
    `${gradients.length} gradients · ${effects.length} effects · ${keyframes.length} keyframes · ` +
    `${spacingScale.length} spacing steps · ${radiusScale.length} radii`
)
