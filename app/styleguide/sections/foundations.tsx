'use client'

import * as React from 'react'
import Image from 'next/image'
import { ArrowRight, Sun, Moon } from 'lucide-react'
import { cn } from '@/lib/utils'
import tokens from '@/lib/brand/design-tokens.json'
import {
  Section, SubHead, Panel, Stage, Copy, CopyChip, CodeBlock, DownloadLink, Verdict, Fact, Uses, Note,
} from '../ui'

type Props = { id: string; num: number }

const geo = tokens.logoGeometry

/* ══════════════════════════════════════════════════════════════════════════
   01 · Brand overview
   ══════════════════════════════════════════════════════════════════════════ */

const DNA = [
  {
    title: 'Engineered, not decorated',
    body: 'Every surface is a rectangle with a 12 px radius, a 1 px border and honest hierarchy. Nothing is styled for its own sake.',
  },
  {
    title: 'One violet, used with discipline',
    body: 'A single primary carries every action. Cyan appears only as counterweight. Colour marks intent, never mood.',
  },
  {
    title: 'Dark by conviction, light by default',
    body: 'The palette is built in oklch around a 285° violet axis, so both themes are the same brand — not a filter over it.',
  },
  {
    title: 'Proof over adjectives',
    body: 'Numbers, named deliverables and time-bounded offers. The copy tone is a senior engineer, not a sales deck.',
  },
]

export function OverviewSection({ id, num }: Props) {
  const primary = findColor('--primary')
  const accent = findColor('--accent')

  return (
    <Section
      id={id}
      num={num}
      title="Brand overview"
      source="app/layout.tsx · globals.css"
      lede={
        <>
          Syntecho is a custom software company: enterprise systems, integrations and AI
          infrastructure. The identity has to read as competence under pressure — so it is built
          from very few parts, each of them precise. This page documents those parts as they exist
          in the shipping code, not as an aspiration.
        </>
      }
    >
      {/* Cover */}
      <div className="relative overflow-hidden rounded-2xl border border-border bg-[#0D0B1A]">
        <div className="grid-pattern absolute inset-0 opacity-[0.18]" aria-hidden />
        <div
          className="absolute inset-x-0 top-0 h-[3px]"
          style={{ background: 'linear-gradient(90deg, #0CD8D8, #7C3AED, #D28AFF)' }}
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-[26rem] w-[26rem] rounded-full opacity-30 blur-[120px]"
          style={{ background: 'radial-gradient(circle, #7C3AED, transparent 70%)' }}
          aria-hidden
        />
        <div className="relative p-8 md:p-14">
          <Image
            src="/brand/logo/syntecho-logo-white.svg"
            alt="Syntecho"
            width={geo.viewBox.width}
            height={geo.viewBox.height}
            className="h-14 w-auto md:h-20"
            priority
          />
          <div className="mt-10 max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-[#D28AFF]" />
              <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#D28AFF]">
                {tokens.meta.tagline}
              </span>
            </div>
            <h3 className="mb-0 text-3xl font-bold leading-[1.08] tracking-tight text-white md:text-5xl">
              Systems that hold
              <br />
              when you scale
            </h3>
            <p className="mb-0 mt-5 max-w-xl text-base leading-relaxed text-white/70">
              Custom software, integrations and AI infrastructure — built by senior engineers who
              stay accountable through delivery.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <span className="btn-primary cta-attention text-sm">
                Get a Quote <ArrowRight className="ml-2 h-4 w-4" />
              </span>
              <span className="inline-flex items-center justify-center rounded-full border-2 border-white/25 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10">
                Book a Call
              </span>
            </div>
          </div>

          {/* Palette strip */}
          <div className="mt-12 flex flex-wrap gap-1.5">
            {tokens.logoPalette.map((c) => (
              <Copy key={c.hex} value={c.hex} className="group">
                <span
                  className="block h-10 w-10 rounded-lg ring-1 ring-inset ring-white/15 transition-transform group-hover:scale-110 md:h-12 md:w-12"
                  style={{ backgroundColor: c.hex }}
                  title={`${c.hex} — ${c.role}`}
                />
              </Copy>
            ))}
          </div>
        </div>
      </div>

      {/* DNA */}
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {DNA.map((d, i) => (
          <Panel key={d.title} className="p-6">
            <span className="font-mono text-[11px] text-primary">0{i + 1}</span>
            <h4 className="mb-0 mt-2 text-base font-semibold text-foreground">{d.title}</h4>
            <p className="mb-0 mt-2 max-w-none text-sm leading-relaxed text-muted-foreground">
              {d.body}
            </p>
          </Panel>
        ))}
      </div>

      {/* At a glance */}
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Panel className="p-5">
          <SubHead>Primary</SubHead>
          <div
            className="mb-3 h-16 rounded-lg ring-1 ring-inset ring-black/5"
            style={{ backgroundColor: primary?.hex }}
          />
          <CopyChip value={primary?.hex ?? ''} tone="primary" />
        </Panel>
        <Panel className="p-5">
          <SubHead>Accent</SubHead>
          <div
            className="mb-3 h-16 rounded-lg ring-1 ring-inset ring-black/5"
            style={{ backgroundColor: accent?.hex }}
          />
          <CopyChip value={accent?.hex ?? ''} />
        </Panel>
        <Panel className="p-5">
          <SubHead>Typeface</SubHead>
          <div className="mb-3 flex h-16 items-center rounded-lg bg-secondary/50 px-4">
            <span className="text-3xl font-bold tracking-tight text-foreground">Aa</span>
            <span className="ml-auto font-mono text-xs text-muted-foreground">Geist</span>
          </div>
          <CopyChip value="var(--font-sans)" />
        </Panel>
        <Panel className="p-5">
          <SubHead>Radius</SubHead>
          <div className="mb-3 flex h-16 items-center justify-center bg-secondary/50" style={{ borderRadius: 'var(--radius)' }}>
            <span className="font-mono text-xs text-muted-foreground">{tokens.radius.base}</span>
          </div>
          <CopyChip value="var(--radius)" />
        </Panel>
      </div>
    </Section>
  )
}

function findColor(token: string) {
  for (const group of tokens.palette) {
    const hit = group.colors.find((c: any) => c.token === token)
    if (hit) return hit.light ?? hit.dark
  }
  return null
}

/* ══════════════════════════════════════════════════════════════════════════
   02 · Logo system
   ══════════════════════════════════════════════════════════════════════════ */

const LOGO_CARDS = [
  {
    slug: 'syntecho-logo',
    name: 'Primary lockup',
    note: 'The default. Full colour on light or near-white surfaces. This is what the site header renders.',
    stage: 'paper' as const,
  },
  {
    slug: 'syntecho-logo-white',
    name: 'White / knockout',
    note: 'Every path forced to #FFFFFF. For photography, video, the ink ground and any dark section.',
    stage: 'ink' as const,
  },
  {
    slug: 'syntecho-logo-ink',
    name: 'Ink monochrome',
    note: 'Single-colour #0D0B1A. Invoices, one-colour print, embroidery, faxed contracts.',
    stage: 'paper' as const,
  },
  {
    slug: 'syntecho-logo-white',
    name: 'On brand violet',
    note: 'On the primary itself, always use the white lockup — never the full-colour one.',
    stage: 'brand' as const,
  },
]

const MARK_CARDS = [
  { slug: 'syntecho-mark', name: 'Mark, full colour', stage: 'paper' as const },
  { slug: 'syntecho-mark-white', name: 'Mark, white', stage: 'ink' as const },
  { slug: 'syntecho-mark-ink', name: 'Mark, ink', stage: 'paper' as const },
]

const PNG_SIZES = [128, 256, 512, 1024, 2048]

export function LogoSection({ id, num }: Props) {
  return (
    <Section
      id={id}
      num={num}
      title="Logo system"
      source="public/images/syntecho-logo.svg"
      lede={
        <>
          One lockup: a faceted bird built from nine flat polygons, plus the wordmark and its
          sub-line. Every variant below is generated from that single SVG by recolouring paths — no
          redraws, so a change to the source flows through the whole kit.
        </>
      }
    >
      {/* Variants */}
      <SubHead meta={`${geo.viewBox.width} × ${geo.viewBox.height} artboard · ${geo.aspect}:1`}>
        Lockup variants
      </SubHead>
      <div className="grid gap-4 sm:grid-cols-2">
        {LOGO_CARDS.map((card) => (
          <Panel key={card.name} padded={false}>
            <Stage tone={card.stage} className="min-h-[10rem] rounded-none border-0 border-b border-border/50">
              <Image
                src={`/brand/logo/${card.slug}.svg`}
                alt={card.name}
                width={geo.viewBox.width}
                height={geo.viewBox.height}
                className="h-11 w-auto md:h-14"
              />
            </Stage>
            <div className="p-5">
              <h4 className="mb-0 text-sm font-semibold text-foreground">{card.name}</h4>
              <p className="mb-0 mt-1.5 max-w-none text-xs leading-relaxed text-muted-foreground">
                {card.note}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <DownloadLink href={`/brand/logo/${card.slug}.svg`} label="SVG" />
                {PNG_SIZES.map((s) => (
                  <DownloadLink
                    key={s}
                    href={`/brand/logo/png/${card.slug}-${s}.png`}
                    label={`PNG ${s}`}
                  />
                ))}
              </div>
            </div>
          </Panel>
        ))}
      </div>

      {/* Mark */}
      <div className="mt-12">
        <SubHead meta="Use alone only when the wordmark appears elsewhere in the same view">
          The mark
        </SubHead>
        <div className="grid gap-4 sm:grid-cols-3">
          {MARK_CARDS.map((card) => (
            <Panel key={card.name} padded={false}>
              <Stage tone={card.stage} className="min-h-[9rem] rounded-none border-0 border-b border-border/50">
                <Image src={`/brand/logo/${card.slug}.svg`} alt={card.name} width={96} height={96} className="h-20 w-20" />
              </Stage>
              <div className="p-4">
                <h4 className="mb-0 text-xs font-semibold text-foreground">{card.name}</h4>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  <DownloadLink href={`/brand/logo/${card.slug}.svg`} label="SVG" />
                  <DownloadLink href={`/brand/logo/png/${card.slug}-512.png`} label="PNG 512" />
                  <DownloadLink href={`/brand/logo/png/${card.slug}-2048.png`} label="PNG 2048" />
                </div>
              </div>
            </Panel>
          ))}
        </div>
      </div>

      {/* Construction */}
      <div className="mt-12 grid gap-4 lg:grid-cols-2">
        <Panel className="p-6">
          <SubHead meta={`x = ${(geo.clearSpaceRatio * 100).toFixed(0)}% of lockup height`}>
            Clear space
          </SubHead>
          <div className="flex items-center justify-center rounded-xl bg-secondary/40 p-6">
            <div className="relative">
              <div
                className="rounded border border-dashed border-primary/50"
                style={{ padding: `${geo.clearSpaceRatio * 48}px` }}
              >
                <Image
                  src="/brand/logo/syntecho-logo.svg"
                  alt=""
                  width={geo.viewBox.width}
                  height={geo.viewBox.height}
                  className="h-12 w-auto"
                />
              </div>
              <span className="absolute -left-6 top-1/2 -translate-y-1/2 font-mono text-[11px] font-semibold text-primary">
                x
              </span>
            </div>
          </div>
          <Note>
            Keep a margin equal to the height of the mark (<strong className="text-foreground">x</strong>)
            on all four sides. Nothing — type, another logo, a button, an image edge — enters it.
            The mark measures {geo.markBox.width} × {geo.markBox.height} inside the{' '}
            {geo.viewBox.width} × {geo.viewBox.height} artboard.
          </Note>
        </Panel>

        <Panel className="p-6">
          <SubHead>Minimum size</SubHead>
          <div className="flex flex-wrap items-end gap-6 rounded-xl bg-secondary/40 p-6">
            <div className="text-center">
              <Image
                src="/brand/logo/syntecho-logo.svg"
                alt=""
                width={geo.minSize.lockupScreenPx}
                height={geo.minSize.lockupScreenPx / geo.aspect}
                style={{ width: geo.minSize.lockupScreenPx }}
                className="h-auto"
              />
              <div className="mt-2 font-mono text-[10px] text-muted-foreground">
                {geo.minSize.lockupScreenPx} px — floor
              </div>
            </div>
            <div className="text-center">
              <Image
                src="/brand/logo/syntecho-mark.svg"
                alt=""
                width={geo.minSize.markScreenPx}
                height={geo.minSize.markScreenPx}
                style={{ width: geo.minSize.markScreenPx, height: geo.minSize.markScreenPx }}
              />
              <div className="mt-2 font-mono text-[10px] text-muted-foreground">
                {geo.minSize.markScreenPx} px — mark floor
              </div>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2">
            <Fact label="Screen" value={`${geo.minSize.lockupScreenPx} px`} />
            <Fact label="Print" value={`${geo.minSize.lockupPrintMm} mm`} />
            <Fact label="Header" value={`${geo.headerRenderedHeightPx} px tall`} />
          </div>
          <Note>
            Below the mark floor, switch to the ink tile in the Icons section — the nine facets
            collapse into mush at favicon sizes without a solid ground behind them.
          </Note>
        </Panel>
      </div>

      {/* Do / don't */}
      <div className="mt-12">
        <SubHead>Do &amp; don’t</SubHead>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <Verdict ok title="White on dark" note="On any dark ground or photograph, use the knockout lockup. Contrast stays absolute.">
            <div className="flex w-full items-center justify-center rounded-lg bg-[#0D0B1A] p-6">
              <Image src="/brand/logo/syntecho-logo-white.svg" alt="" width={162} height={65} className="h-8 w-auto" />
            </div>
          </Verdict>
          <Verdict ok title="Full colour on white" note="The primary lockup needs a near-white ground so the cyan and orchid facets separate.">
            <div className="flex w-full items-center justify-center rounded-lg bg-white p-6">
              <Image src="/brand/logo/syntecho-logo.svg" alt="" width={162} height={65} className="h-8 w-auto" />
            </div>
          </Verdict>
          <Verdict ok={false} title="Full colour on violet" note="The mark's purples disappear into the primary. Use the white lockup on brand grounds.">
            <div className="flex w-full items-center justify-center rounded-lg bg-primary p-6">
              <Image src="/brand/logo/syntecho-logo.svg" alt="" width={162} height={65} className="h-8 w-auto" />
            </div>
          </Verdict>
          <Verdict ok={false} title="Stretched or re-tinted" note="Never distort the aspect ratio, recolour individual facets, add a shadow or rotate the lockup.">
            <div className="flex w-full items-center justify-center rounded-lg bg-white p-6">
              <Image
                src="/brand/logo/syntecho-logo.svg"
                alt=""
                width={162}
                height={65}
                className="h-8 w-auto"
                style={{ transform: 'scaleX(1.55) rotate(-6deg)', filter: 'hue-rotate(90deg) drop-shadow(2px 3px 2px rgba(0,0,0,.5))' }}
              />
            </div>
          </Verdict>
        </div>
      </div>
    </Section>
  )
}

/* ══════════════════════════════════════════════════════════════════════════
   03 · Colour system
   ══════════════════════════════════════════════════════════════════════════ */

export function ColorSection({ id, num }: Props) {
  const [mode, setMode] = React.useState<'light' | 'dark'>('light')

  return (
    <Section
      id={id}
      num={num}
      title="Colour system"
      source="app/globals.css — :root / .dark"
      lede={
        <>
          Authored in <code className="rounded bg-secondary/60 px-1 font-mono text-[0.85em]">oklch()</code> so
          lightness is perceptually even and both themes stay on the same 285° violet axis. The HEX,
          RGB and HSL below are converted from those authored values — click any of them to copy.
        </>
      }
    >
      {/* Mode switch */}
      <div className="mb-8 flex items-center gap-3">
        <div className="inline-flex rounded-lg border border-border bg-card p-1">
          {(['light', 'dark'] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium capitalize transition-colors',
                mode === m ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {m === 'light' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
              {m}
            </button>
          ))}
        </div>
        <span className="text-xs text-muted-foreground">
          Showing the values declared under{' '}
          <code className="font-mono">{mode === 'light' ? ':root' : '.dark'}</code>
        </span>
      </div>

      {tokens.palette.map((group: any) => (
        <div key={group.id} className="mb-12">
          <SubHead meta={`${group.colors.length} tokens`}>{group.name}</SubHead>
          <p className="mb-5 mt-0 max-w-2xl text-sm text-muted-foreground">{group.blurb}</p>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {group.colors.map((entry: any) => {
              const c = entry[mode] ?? entry.light ?? entry.dark
              if (!c) return null
              return <Swatch key={entry.token} token={entry.token} c={c} />
            })}
          </div>
        </div>
      ))}

      {/* Logo palette */}
      <div className="mb-12">
        <SubHead meta="read from the SVG paths">Logo palette</SubHead>
        <p className="mb-5 mt-0 max-w-2xl text-sm text-muted-foreground">
          These are not theme tokens — they are the literal fills inside the mark and wordmark. Use
          them for illustration and AI prompts, never for UI state.
        </p>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {tokens.logoPalette.map((c: any) => (
            <Copy key={c.hex} value={c.hex} className="block w-full">
              <div className="card-light-glow flex items-center gap-4 rounded-xl border border-border bg-card p-3">
                <span
                  className="h-14 w-14 shrink-0 rounded-lg ring-1 ring-inset ring-black/10"
                  style={{ backgroundColor: c.hex }}
                />
                <span className="min-w-0">
                  <span className="block font-mono text-sm font-semibold text-foreground">{c.hex}</span>
                  <span className="mt-0.5 block truncate text-xs text-muted-foreground">{c.role}</span>
                  {c.inMark && (
                    <span className="mt-1 inline-block rounded bg-primary/10 px-1.5 py-0.5 text-[10px] font-medium text-primary">
                      in the mark
                    </span>
                  )}
                </span>
              </div>
            </Copy>
          ))}
        </div>
      </div>

      {/* Gradients */}
      <div>
        <SubHead meta={`${tokens.gradients.length} in globals.css`}>Gradients</SubHead>
        <div className="grid gap-4 lg:grid-cols-2">
          {tokens.gradients.map((g: any) => (
            <Panel key={g.id} padded={false}>
              <div className="h-24" style={{ backgroundImage: g.css }} />
              <div className="p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="mb-0 font-mono text-sm font-semibold text-foreground">{g.name}</h4>
                  <span className="font-mono text-[10px] text-muted-foreground">{g.direction}</span>
                </div>
                <p className="mb-0 mt-1.5 max-w-none text-xs leading-relaxed text-muted-foreground">
                  {g.usage}
                </p>
                <CodeBlock className="mt-3" code={`background-image: ${g.css};`} />
                {g.id !== 'brand-hairline' && (
                  <div className="mt-4">
                    <span
                      className={cn('text-2xl font-bold tracking-tight', g.id)}
                      style={{
                        backgroundImage: g.css,
                        WebkitBackgroundClip: 'text',
                        backgroundClip: 'text',
                        color: 'transparent',
                      }}
                    >
                      Systems that scale
                    </span>
                  </div>
                )}
              </div>
            </Panel>
          ))}
        </div>
      </div>
    </Section>
  )
}

function Swatch({ token, c }: { token: string; c: any }) {
  const dark = isDarkColor(c.hex)
  return (
    <div className="card-light-glow overflow-hidden rounded-xl border border-border bg-card">
      <Copy value={c.hex} className="block w-full">
        <div
          className="relative flex h-24 items-end p-3"
          style={{ backgroundColor: c.hex }}
        >
          <span
            className={cn(
              'font-mono text-xs font-semibold',
              dark ? 'text-white/80' : 'text-black/60'
            )}
          >
            {c.hex}
          </span>
          {c.contrastOnBackground >= 4.5 && (
            <span
              className={cn(
                'absolute right-3 top-3 rounded px-1.5 py-0.5 text-[10px] font-semibold',
                dark ? 'bg-white/15 text-white/80' : 'bg-black/10 text-black/60'
              )}
              title={`${c.contrastOnBackground}:1 against the page background`}
            >
              AA
            </span>
          )}
        </div>
      </Copy>
      <div className="p-3">
        <div className="mb-2 flex items-baseline justify-between gap-2">
          <code className="font-mono text-xs font-semibold text-foreground">{token}</code>
          <span className="shrink-0 font-mono text-[10px] text-muted-foreground">
            {c.contrastOnBackground}:1
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <CopyChip value={`var(${token})`} tone="muted" />
          <CopyChip value={c.raw} tone="muted" />
          <CopyChip value={c.rgb} tone="muted" />
          <CopyChip value={c.hsl} tone="muted" />
        </div>
      </div>
    </div>
  )
}

function isDarkColor(hex: string) {
  const n = parseInt(hex.slice(1), 16)
  const r = (n >> 16) & 255
  const g = (n >> 8) & 255
  const b = n & 255
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 < 0.55
}

/* ══════════════════════════════════════════════════════════════════════════
   04 · Typography
   ══════════════════════════════════════════════════════════════════════════ */

export function TypographySection({ id, num }: Props) {
  const [text, setText] = React.useState('Systems that hold when you scale')

  return (
    <Section
      id={id}
      num={num}
      title="Typography"
      source="app/layout.tsx · globals.css @layer base"
      lede={
        <>
          Geist for everything, Geist Mono for values and code — both loaded through{' '}
          <code className="rounded bg-secondary/60 px-1 font-mono text-[0.85em]">next/font/google</code>{' '}
          so they are self-hosted and swap-free. The base layer sets an unusually large body size
          (1.125 rem) on purpose: the site sells to people reading carefully.
        </>
      }
    >
      {/* Families */}
      <div className="grid gap-4 lg:grid-cols-2">
        {tokens.typography.families.map((f: any) => (
          <Panel key={f.name} className="p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h4 className="mb-0 text-lg font-semibold text-foreground">{f.name}</h4>
                <p className="mb-0 mt-1 max-w-none text-xs text-muted-foreground">{f.role}</p>
              </div>
              <CopyChip value={`var(${f.token})`} tone="primary" />
            </div>
            <div
              className={cn('mt-6 text-6xl leading-none text-foreground', f.name.includes('Mono') && 'font-mono')}
            >
              Aa
            </div>
            <div
              className={cn(
                'mt-4 border-t border-border/60 pt-4 text-sm text-foreground/70',
                f.name.includes('Mono') && 'font-mono'
              )}
            >
              ABCDEFGHIJKLMNOPQRSTUVWXYZ
              <br />
              abcdefghijklmnopqrstuvwxyz
              <br />
              0123456789 &amp; @ # $ % — “ ” ’
            </div>
            <div className="mt-5 space-y-2">
              {f.weights.map((w: number) => (
                <div key={w} className="flex items-baseline gap-4">
                  <span className="w-8 shrink-0 font-mono text-[10px] text-muted-foreground">{w}</span>
                  <span
                    className={cn('truncate text-base text-foreground', f.name.includes('Mono') && 'font-mono')}
                    style={{ fontWeight: w }}
                  >
                    The quick brown fox
                  </span>
                </div>
              ))}
            </div>
            <Note>{f.loader}</Note>
          </Panel>
        ))}
      </div>

      {/* Scale */}
      <div className="mt-12">
        <SubHead meta={`${tokens.typography.scale.length} steps`}>Type scale</SubHead>
        <div className="space-y-3">
          {tokens.typography.scale.map((s: any) => (
            <Panel key={s.key} className="p-5">
              <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
                <div className="min-w-0 flex-1">
                  <div className="mb-2 flex items-center gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
                      {s.key}
                    </span>
                    <span className="font-mono text-[10px] text-muted-foreground">
                      {s.size} / {s.lineHeight} / {s.weight}
                      {s.tracking !== '0' && ` / ${s.tracking}`}
                    </span>
                  </div>
                  <div className={cn('text-foreground', s.classes.startsWith('.') ? 'microcopy' : s.classes)}>
                    {s.sample}
                  </div>
                </div>
                <div className="flex w-full shrink-0 flex-col items-start gap-2 lg:w-72">
                  <CopyChip value={s.classes} tone="muted" className="max-w-full" />
                  <span className="text-[11px] leading-relaxed text-muted-foreground">{s.usage}</span>
                </div>
              </div>
            </Panel>
          ))}
        </div>
      </div>

      {/* Playground */}
      <div className="mt-12">
        <SubHead meta="type anything">Playground</SubHead>
        <Panel className="p-6">
          <label htmlFor="sg-type" className="mb-1.5 block text-sm font-medium text-foreground/80">
            Your text
          </label>
          <input
            id="sg-type"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type to preview…"
            className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
          <div className="mt-8 space-y-6">
            {[
              { label: 'Display', cls: 'text-4xl font-bold tracking-tight md:text-6xl' },
              { label: 'H2', cls: 'text-3xl font-bold' },
              { label: 'H3', cls: 'text-2xl font-semibold' },
              { label: 'Body', cls: 'text-lg leading-relaxed' },
              { label: 'Small', cls: 'text-sm' },
              { label: 'Eyebrow', cls: 'text-sm font-medium uppercase tracking-[0.2em] text-primary' },
              { label: 'Gradient', cls: 'gradient-text-purple text-3xl font-bold tracking-tight' },
              { label: 'Mono', cls: 'font-mono text-sm' },
            ].map((v) => (
              <div key={v.label} className="border-b border-border/50 pb-5 last:border-0 last:pb-0">
                <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  {v.label}
                </div>
                <div className={cn('break-words text-foreground', v.cls)}>
                  {text || 'Systems that hold when you scale'}
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </Section>
  )
}

/* ══════════════════════════════════════════════════════════════════════════
   05 · Spacing, grid & responsive
   ══════════════════════════════════════════════════════════════════════════ */

export function SpacingSection({ id, num }: Props) {
  const scale = tokens.spacing.scale
  const max = Math.max(...scale.map((s: any) => s.px))

  return (
    <Section
      id={id}
      num={num}
      title="Spacing, grid & responsive"
      source="measured across app/ and components/"
      lede={
        <>
          Tailwind's {tokens.spacing.step} step, but only the rungs the site actually stands on. The
          counts below are real occurrences in the codebase — they tell you which values are
          load-bearing and which are one-offs you should not copy.
        </>
      }
    >
      <SubHead meta={`${scale.length} steps in use`}>Spacing scale</SubHead>
      <Panel className="p-6">
        <div className="space-y-2">
          {scale.map((s: any) => (
            <div key={s.step} className="flex items-center gap-3">
              <code className="w-8 shrink-0 font-mono text-[11px] text-muted-foreground">{s.step}</code>
              <code className="w-16 shrink-0 font-mono text-[11px] text-foreground/70">{s.rem}</code>
              <div className="min-w-0 flex-1">
                <div
                  className="h-4 rounded-sm bg-primary/80"
                  // Square-root scale: linear widths make everything from 0 to
                  // 8 px look identical, and the low end is where the real
                  // decisions live. The px label carries the exact value.
                  style={{ width: `${Math.max(1.5, Math.sqrt(s.px / max) * 100)}%` }}
                />
              </div>
              <code className="w-12 shrink-0 text-right font-mono text-[11px] text-muted-foreground">
                {s.px}px
              </code>
              <Uses n={s.uses} />
            </div>
          ))}
        </div>
        <Note>
          Bar length is √-scaled so the small steps stay distinguishable; the px column is exact.
          Section rhythm is standardised as{' '}
          <code className="rounded bg-secondary/60 px-1 font-mono">.section-spacing</code> —{' '}
          <code className="font-mono">py-24 lg:py-32</code> (6 rem rising to 8 rem). Page gutters
          are always <code className="font-mono">px-6</code>.
        </Note>
      </Panel>

      {/* Containers */}
      <div className="mt-12">
        <SubHead meta="ranked by usage">Containers</SubHead>
        <Panel className="p-6">
          <div className="space-y-3">
            {tokens.containers.map((c: any) => (
              <div key={c.key} className="flex items-center gap-3">
                <code className="w-28 shrink-0 font-mono text-[11px] text-foreground/70">{c.key}</code>
                <code className="w-16 shrink-0 font-mono text-[11px] text-muted-foreground">{c.value}</code>
                <div className="min-w-0 flex-1">
                  <div
                    className="h-3 rounded-sm bg-accent/70"
                    style={{ width: `${widthShare(c.value)}%` }}
                  />
                </div>
                <Uses n={c.uses} />
              </div>
            ))}
          </div>
          <Note>
            <code className="font-mono">max-w-7xl</code> (80 rem) is the page frame — header, footer
            and every section share it. <code className="font-mono">max-w-3xl</code> is the reading
            measure, applied to <code className="font-mono">&lt;p&gt;</code> by the base layer.
          </Note>
        </Panel>
      </div>

      {/* 12-col grid */}
      <div className="mt-12">
        <SubHead meta="max-w-7xl · px-6 · gap-6">12-column grid</SubHead>
        <Panel className="p-6">
          <div className="grid grid-cols-12 gap-2">
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className="flex h-20 items-center justify-center rounded-md border border-primary/20 bg-primary/[0.07] font-mono text-[10px] text-primary"
              >
                {i + 1}
              </div>
            ))}
          </div>
          <div className="mt-4 space-y-2">
            {[
              { label: 'Feature split', cls: 'lg:grid-cols-2', cols: ['6', '6'] },
              { label: 'Service cards', cls: 'md:grid-cols-2 lg:grid-cols-3', cols: ['4', '4', '4'] },
              { label: 'Footer', cls: 'md:grid-cols-2 lg:grid-cols-6', cols: ['2', '2', '2', '2', '2', '2'] },
            ].map((row) => (
              <div key={row.label} className="flex flex-wrap items-center gap-3">
                <span className="w-28 shrink-0 text-[11px] text-muted-foreground">{row.label}</span>
                <div className="grid min-w-0 flex-1 grid-cols-12 gap-2">
                  {row.cols.map((span, i) => (
                    <div
                      key={i}
                      className="flex h-8 items-center justify-center rounded-md bg-secondary text-[10px] text-foreground/60"
                      style={{ gridColumn: `span ${Number(span)} / span ${Number(span)}` }}
                    >
                      {span}
                    </div>
                  ))}
                </div>
                <CopyChip value={row.cls} tone="muted" />
              </div>
            ))}
          </div>
        </Panel>
      </div>

      {/* Breakpoints */}
      <div className="mt-12">
        <SubHead meta="Tailwind defaults, unmodified">Breakpoints</SubHead>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {tokens.breakpoints.map((b: any) => (
            <Panel key={b.key} className="p-4">
              <div className="flex items-baseline justify-between">
                <code className="font-mono text-sm font-semibold text-foreground">{b.key}:</code>
                <Uses n={b.uses} />
              </div>
              <div className="mt-1 font-mono text-xs text-muted-foreground">
                ≥ {b.min} · {b.px}px
              </div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-secondary">
                <div className="h-full bg-primary" style={{ width: `${(b.px / 1536) * 100}%` }} />
              </div>
            </Panel>
          ))}
        </div>
        <Note>
          <code className="font-mono">lg:</code> is the real breakpoint in this design system — it
          is where the header swaps from a drawer to mega-menus and where every multi-column layout
          engages. <code className="font-mono">md:</code> handles type scale, not structure.
        </Note>
      </div>
    </Section>
  )
}

function widthShare(value: string) {
  const rem = parseFloat(value)
  if (!Number.isFinite(rem)) return 100
  return Math.min(100, (rem / 80) * 100)
}

/* ══════════════════════════════════════════════════════════════════════════
   06 · Radius, borders, shadows & effects
   ══════════════════════════════════════════════════════════════════════════ */

export function EffectsSection({ id, num }: Props) {
  return (
    <Section
      id={id}
      num={num}
      title="Radius, borders, shadows & effects"
      source="app/globals.css @layer utilities"
      lede={
        <>
          One radius variable drives four derived steps, borders are always exactly 1 px of{' '}
          <code className="rounded bg-secondary/60 px-1 font-mono text-[0.85em]">--border</code>,
          and depth comes from violet glow rather than grey shadow. The nine utilities below are the
          entire effect vocabulary of the site.
        </>
      }
    >
      {/* Radius */}
      <SubHead meta={`--radius: ${tokens.radius.base}`}>Radius</SubHead>
      <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {tokens.radius.scale.map((r: any) => (
          <Panel key={r.key} className="p-4">
            <div className="flex h-20 items-center justify-center bg-primary/10">
              <div
                className="h-16 w-16 border-2 border-primary/50 bg-card"
                style={{ borderRadius: r.formula }}
              />
            </div>
            <div className="mt-3 flex items-baseline justify-between">
              <code className="font-mono text-xs font-semibold text-foreground">
                {r.key === 'DEFAULT' ? 'rounded' : `rounded-${r.key}`}
              </code>
              <Uses n={r.uses} />
            </div>
            <div className="mt-1 font-mono text-[10px] text-muted-foreground">{r.formula}</div>
            <p className="mb-0 mt-2 max-w-none text-[11px] leading-relaxed text-muted-foreground">
              {r.note}
            </p>
          </Panel>
        ))}
      </div>

      {/* Shadows */}
      <div className="mt-12">
        <SubHead meta="Tailwind defaults — used sparingly">Shadows</SubHead>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tokens.shadows.map((s: any) => (
            <Panel key={s.key} className="p-5">
              <div className="flex h-24 items-center justify-center rounded-lg bg-secondary/30">
                <div className={cn('h-14 w-24 rounded-lg border border-border bg-card', s.key)} />
              </div>
              <div className="mt-3 flex items-baseline justify-between">
                <code className="font-mono text-xs font-semibold text-foreground">{s.key}</code>
                <Uses n={s.uses} />
              </div>
              <CodeBlock className="mt-2" code={`box-shadow: ${s.value};`} />
            </Panel>
          ))}
        </div>
        <Note>
          Grey drop shadows are the exception, not the rule. Elevation on this site is signalled by
          a violet glow (below) plus a border that warms on hover — see{' '}
          <code className="font-mono">.card-glow</code>.
        </Note>
      </div>

      {/* Signature effects */}
      <div className="mt-12">
        <SubHead meta={`${tokens.effects.length} utilities`}>Signature effects</SubHead>
        <div className="grid gap-4 lg:grid-cols-2">
          {tokens.effects.map((e: any) => (
            <Panel key={e.id} padded={false}>
              <EffectPreview id={e.id} />
              <div className="p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <code className="font-mono text-sm font-semibold text-foreground">{e.name}</code>
                  <CopyChip value={e.name.replace(/:hover$/, '').replace(/^\./, '')} tone="muted" />
                </div>
                <p className="mb-0 mt-1.5 max-w-none text-xs leading-relaxed text-muted-foreground">
                  {e.usage}
                </p>
                <CodeBlock className="mt-3" code={`${e.name} {\n  ${e.css.split('\n').join('\n  ')}\n}`} />
                {e.cssDark && (
                  <CodeBlock className="mt-2" code={`.dark ${e.name} {\n  ${e.cssDark.split('\n').join('\n  ')}\n}`} />
                )}
              </div>
            </Panel>
          ))}
        </div>
      </div>

      {/* Borders */}
      <div className="mt-12">
        <SubHead>Borders</SubHead>
        <Panel className="p-6">
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { label: 'Default', cls: 'border border-border', note: 'Cards, inputs, panels.' },
              { label: 'Softened', cls: 'border border-border/50', note: 'Section dividers, footer rules, header.' },
              { label: 'Focus / active', cls: 'border-2 border-primary', note: 'Outline buttons and the focus state.' },
            ].map((b) => (
              <div key={b.label}>
                <div className={cn('flex h-20 items-center justify-center rounded-xl bg-card', b.cls)}>
                  <code className="font-mono text-[10px] text-muted-foreground">1px</code>
                </div>
                <div className="mt-2 text-xs font-semibold text-foreground">{b.label}</div>
                <div className="text-[11px] text-muted-foreground">{b.note}</div>
                <CopyChip value={b.cls} tone="muted" className="mt-2" />
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </Section>
  )
}

/** Live, real-CSS preview for each signature utility. */
function EffectPreview({ id }: { id: string }) {
  const base = 'flex h-32 items-center justify-center border-0 border-b border-border/50'

  if (id === 'glass') {
    return (
      <div className={cn(base, 'relative overflow-hidden bg-[#0D0B1A]')}>
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(120deg, #7C3AED, #0CD8D8 60%, #D28AFF)' }}
        />
        <div className="glass relative rounded-xl border border-border/50 px-6 py-3 text-sm font-medium text-foreground shadow-xl">
          Sticky header
        </div>
      </div>
    )
  }
  if (id === 'glow-purple') {
    return (
      <div className={cn(base, 'bg-secondary/30')}>
        <div className="glow-purple rounded-xl border border-border bg-card px-6 py-4 text-sm text-foreground">
          Featured card
        </div>
      </div>
    )
  }
  if (id === 'glow-border') {
    return (
      <div className={cn(base, 'bg-secondary/30')}>
        <div className="glow-border rounded-xl bg-card px-6 py-4 text-sm text-foreground">
          Outlined panel
        </div>
      </div>
    )
  }
  if (id === 'card-glow' || id === 'card-light-glow') {
    return (
      <div className={cn(base, 'bg-secondary/30')}>
        <div className={cn(id, 'rounded-xl border border-border bg-card px-6 py-4 text-sm text-foreground')}>
          Hover me
        </div>
      </div>
    )
  }
  if (id === 'grid-pattern' || id === 'dot-grid') {
    return <div className={cn(base, id, 'bg-background')} />
  }
  if (id === 'vignette') {
    return (
      <div className={cn(base, 'relative overflow-hidden bg-background')}>
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(120deg, #7C3AED, #0CD8D8)' }}
        />
        <div className="vignette absolute inset-0" />
      </div>
    )
  }
  return <div className={cn(base, 'bg-secondary/30')} />
}
