'use client'

import * as React from 'react'
import Image from 'next/image'
import {
  ArrowRight, Brain, Cog, Code, Workflow, LayoutDashboard, Plug, Bot, BarChart3, ShieldCheck,
  Briefcase, Stethoscope, DollarSign, BookOpen, FileText, CheckSquare, Users, Route, Lock, Mail,
  Zap, ShoppingCart, Phone, MapPin, Send, Loader2, AlertCircle, CheckCircle, ChevronDown, Star,
  Menu, X, Sun, Moon, Download, Play, Truck, Landmark, HeartPulse, Factory, GraduationCap,
  Building2, Clock,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import tokens from '@/lib/brand/design-tokens.json'
import assets from '@/lib/brand/asset-manifest.json'
import {
  Section, SubHead, Panel, Stage, CopyChip, CodeBlock, PreviewCode, DownloadLink, Fact, Uses, Note,
} from '../ui'

type Props = { id: string; num: number }

/* ══════════════════════════════════════════════════════════════════════════
   07 · Core UI components
   ══════════════════════════════════════════════════════════════════════════ */

const INPUT_CLASS =
  'w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20'
const LABEL_CLASS = 'mb-1.5 block text-sm font-medium text-foreground/80'

export function ComponentsSection({ id, num }: Props) {
  const [open, setOpen] = React.useState<number | null>(0)

  return (
    <Section
      id={id}
      num={num}
      title="Core UI components"
      source="globals.css utilities · components/"
      lede={
        <>
          This project has no component library — the UI is composed from three utility classes in{' '}
          <code className="rounded bg-secondary/60 px-1 font-mono text-[0.85em]">globals.css</code>{' '}
          plus Tailwind applied at the call site. Everything below is the real markup, copied out of
          the components that render it.
        </>
      }
    >
      {/* Buttons */}
      <SubHead meta=".btn-primary · .btn-secondary · .btn-primary-full">Buttons</SubHead>
      <PreviewCode
        preview={
          <div className="flex flex-wrap items-center gap-4">
            <button type="button" className="btn-primary">
              Get a Quote
            </button>
            <button type="button" className="btn-primary">
              Get a Quote <ArrowRight className="ml-2 h-4 w-4" />
            </button>
            <button type="button" className="btn-secondary">
              Book a Call
            </button>
            <button type="button" className="btn-primary cta-attention">
              Hero CTA
            </button>
            <button
              type="button"
              className="rounded-xl bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25"
            >
              Header CTA
            </button>
            <button type="button" disabled className="btn-primary disabled:cursor-not-allowed disabled:opacity-60">
              Sending…
            </button>
          </div>
        }
        code={`<button className="btn-primary">Get a Quote</button>
<button className="btn-primary">Get a Quote <ArrowRight className="ml-2 h-4 w-4" /></button>
<button className="btn-secondary">Book a Call</button>

{/* Hero only — the attention pulse is deliberately scarce */}
<button className="btn-primary cta-attention">Hero CTA</button>

{/* The header uses rounded-xl, not the pill, so it sits tighter in the bar */}
<button className="rounded-xl bg-primary px-5 py-2.5 text-sm font-medium
  text-primary-foreground transition-all hover:bg-primary/90
  hover:shadow-lg hover:shadow-primary/25">Header CTA</button>

<button disabled className="btn-primary disabled:opacity-60
  disabled:cursor-not-allowed">Sending…</button>`}
      />
      <Note>
        <code className="font-mono">.btn-primary</code> is a full pill that lifts{' '}
        <code className="font-mono">0.5</code> spacing units on hover. Note the two radii in play:
        marketing CTAs are pills, chrome CTAs are <code className="font-mono">rounded-xl</code>. Do
        not mix them within one surface.
      </Note>

      {/* Inputs */}
      <div className="mt-12">
        <SubHead meta="components/contact-form.tsx">Inputs &amp; form states</SubHead>
        <PreviewCode
          preview={
            <div className="grid max-w-2xl gap-5">
              <div>
                <label className={LABEL_CLASS}>
                  Default <span className="text-red-500">*</span>
                </label>
                <input className={INPUT_CLASS} placeholder="jane@company.com" />
              </div>
              <div>
                <label className={LABEL_CLASS}>Hover</label>
                <input className={cn(INPUT_CLASS, 'border-primary/40')} placeholder="Border warms on hover" />
              </div>
              <div>
                <label className={LABEL_CLASS}>Focus</label>
                <input
                  className={cn(INPUT_CLASS, 'border-primary ring-2 ring-primary/20')}
                  placeholder="2px violet ring at 20%"
                />
              </div>
              <div>
                <label className={LABEL_CLASS}>Error</label>
                <input className={cn(INPUT_CLASS, 'border-red-500/60')} defaultValue="not-an-email" />
                <div className="mt-2 flex items-center gap-2 rounded-xl border border-red-500/25 bg-red-500/10 px-4 py-3 text-sm text-red-500 dark:text-red-400">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  Enter a valid email address.
                </div>
              </div>
              <div>
                <label className={LABEL_CLASS}>Disabled</label>
                <input disabled className={cn(INPUT_CLASS, 'cursor-not-allowed opacity-55')} placeholder="Unavailable" />
              </div>
              <div>
                <label className={LABEL_CLASS}>Textarea</label>
                <textarea rows={3} className={cn(INPUT_CLASS, 'resize-none')} placeholder="Tell us about your project…" />
                <p className="microcopy mb-0">No spam. We respond within 24 hours.</p>
              </div>
            </div>
          }
          code={`const inputClass =
  'w-full rounded-xl border border-border bg-background px-4 py-3 text-sm ' +
  'text-foreground placeholder:text-muted-foreground transition-colors ' +
  'focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20'

const labelClass = 'mb-1.5 block text-sm font-medium text-foreground/80'

<label className={labelClass}>Email <span className="text-red-500">*</span></label>
<input type="email" required className={inputClass} placeholder="jane@company.com" />

{/* Error banner */}
<div className="flex items-center gap-2 rounded-xl border border-red-500/25
  bg-red-500/10 px-4 py-3 text-sm text-red-400">
  <AlertCircle className="h-4 w-4 shrink-0" /> {errorMsg}
</div>

{/* Reassurance under the submit */}
<p className="microcopy text-center">No spam. We respond within 24 hours.</p>`}
        />
      </div>

      {/* Badges */}
      <div className="mt-12">
        <SubHead meta="pills, always rounded-full">Badges &amp; pills</SubHead>
        <PreviewCode
          preview={
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex w-fit rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                Most popular
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-xs font-medium text-accent">
                <Zap className="h-3 w-3" /> AI automation
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-border/50 bg-card/30 px-4 py-2 text-sm text-foreground/70">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-green-400" />
                Available now
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs text-foreground backdrop-blur-sm">
                On imagery
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.2em] text-primary">
                Get in touch
              </span>
            </div>
          }
          code={`{/* Solid tint — the default */}
<span className="inline-flex w-fit rounded-full bg-primary/10 px-3 py-1
  text-xs font-medium text-primary">Most popular</span>

{/* Outlined accent, with an icon */}
<span className="inline-flex items-center gap-2 rounded-full border
  border-accent/30 bg-accent/10 px-4 py-1.5 text-xs font-medium text-accent">
  <Zap className="h-3 w-3" /> AI automation
</span>

{/* Live status — the pulsing dot */}
<span className="inline-flex items-center gap-2 rounded-full border
  border-border/50 bg-card/30 px-4 py-2 text-sm text-foreground/70">
  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-green-400" />
  Available now
</span>

{/* Over photography — translucent + blur */}
<span className="inline-flex items-center gap-2 rounded-full border
  border-white/20 bg-white/10 px-3 py-1 text-xs backdrop-blur-sm">On imagery</span>

{/* Eyebrow — not a pill, but the same job */}
<span className="text-sm font-medium uppercase tracking-[0.2em]
  text-primary">Get in touch</span>`}
        />
      </div>

      {/* Cards */}
      <div className="mt-12">
        <SubHead meta=".card-standard · .card-glow · .card-light-glow">Cards</SubHead>
        <PreviewCode
          preview={
            <div className="grid gap-4 md:grid-cols-3">
              <div className="card-glow rounded-xl border border-border bg-card p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Cog className="h-5 w-5 text-primary" />
                </div>
                <h4 className="mb-0 text-base font-semibold text-foreground">ERP implementation</h4>
                <p className="mb-0 mt-2 max-w-none text-sm text-muted-foreground">
                  Odoo and NetSuite, configured against your actual process.
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                  Learn more <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
              <div className="glow-purple rounded-xl border border-primary/30 bg-card p-6">
                <span className="mb-3 inline-flex w-fit rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                  Featured
                </span>
                <h4 className="mb-0 text-base font-semibold text-foreground">AI automation</h4>
                <p className="mb-0 mt-2 max-w-none text-sm text-muted-foreground">
                  Agents for intake, routing and follow-up.
                </p>
              </div>
              <div className="card-light-glow rounded-xl border border-border bg-card p-6">
                <div className="text-3xl font-bold tracking-tight text-foreground tabular-nums">
                  50<span className="text-primary">+</span>
                </div>
                <div className="mt-1 text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                  Projects delivered
                </div>
              </div>
            </div>
          }
          code={`{/* Dark-section card — border warms and a halo blooms on hover */}
<div className="card-glow rounded-xl border border-border bg-card p-6">
  <div className="mb-4 flex h-12 w-12 items-center justify-center
    rounded-full bg-primary/10">
    <Cog className="h-5 w-5 text-primary" />
  </div>
  <h3 className="text-base font-semibold text-foreground">ERP implementation</h3>
  <p className="mt-2 text-sm text-muted-foreground">…</p>
  <span className="mt-4 inline-flex items-center gap-1.5 text-sm
    font-medium text-primary">Learn more <ArrowRight className="h-3.5 w-3.5" /></span>
</div>

{/* Featured — a static glow, not a hover one */}
<div className="glow-purple rounded-xl border border-primary/30 bg-card p-6">…</div>

{/* Light-section card — softer single shadow */}
<div className="card-light-glow rounded-xl border border-border bg-card p-6">…</div>

{/* The one-liner utility for light marketing sections */}
<div className="card-standard">…</div>`}
        />
      </div>

      {/* Accordion + rating */}
      <div className="mt-12 grid gap-4 lg:grid-cols-2">
        <div>
          <SubHead meta="components/service-faq.tsx">Accordion</SubHead>
          <Panel className="p-4">
            <div className="space-y-3">
              {[
                { q: 'How long does an ERP implementation take?', a: 'Eight to sixteen weeks for a mid-market rollout, depending on how many systems have to be reconciled first.' },
                { q: 'Do I work with the engineers who scoped the project?', a: 'Yes. The senior engineer who scopes the work stays accountable for delivery — that is the whole model.' },
              ].map((f, i) => (
                <div key={i} className="card-glow rounded-xl border border-border/50 bg-card">
                  <button
                    type="button"
                    onClick={() => setOpen(open === i ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
                  >
                    <span className="text-sm font-semibold text-foreground">{f.q}</span>
                    <ChevronDown
                      className={cn(
                        'h-4 w-4 shrink-0 text-muted-foreground transition-transform',
                        open === i && 'rotate-180'
                      )}
                    />
                  </button>
                  <div
                    className={cn(
                      'overflow-hidden transition-all duration-300',
                      open === i ? 'max-h-[32rem] pb-4' : 'max-h-0'
                    )}
                  >
                    <p className="mb-0 max-w-none px-6 text-sm leading-relaxed text-muted-foreground">
                      {f.a}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Panel>
        </div>

        <div>
          <SubHead meta="components/testimonial-card.tsx">Testimonial &amp; rating</SubHead>
          <Panel className="p-4">
            <div className="rounded-xl border border-border bg-card p-6">
              <div className="mb-4 flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>
              <blockquote className="mb-6">
                <p className="mb-0 max-w-none text-base italic leading-relaxed text-muted-foreground">
                  “They rebuilt our order pipeline in six weeks and it has not gone down since.”
                </p>
              </blockquote>
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 font-semibold text-primary">
                  DR
                </div>
                <div>
                  <div className="text-sm font-semibold text-foreground">Operations Director</div>
                  <div className="text-xs text-muted-foreground">Logistics · 240 staff</div>
                </div>
              </div>
            </div>
          </Panel>
        </div>
      </div>

      {/* Progress + ticker */}
      <div className="mt-12 grid gap-4 lg:grid-cols-2">
        <div>
          <SubHead meta="components/forms/step-progress.tsx">Progress</SubHead>
          <Panel className="p-6">
            <div className="mb-2 flex items-center justify-between text-xs text-muted-foreground">
              <span>Step 3 of 5</span>
              <span className="font-mono">60%</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary">
              <div
                className="h-1.5 rounded-full bg-gradient-to-r from-primary to-accent/80 transition-all duration-500 ease-out"
                style={{ width: '60%' }}
              />
            </div>
            <CodeBlock
              className="mt-4"
              code={`<div className="h-1.5 w-full rounded-full bg-secondary">
  <div className="h-1.5 rounded-full bg-gradient-to-r from-primary
    to-accent/80 transition-all duration-500 ease-out"
    style={{ width: \`\${pct}%\` }} />
</div>`}
            />
          </Panel>
        </div>

        <div>
          <SubHead meta="components/client-logo-banner.tsx">Industry ticker</SubHead>
          <Panel className="p-6">
            <div className="flex flex-wrap gap-x-6 gap-y-4">
              {[
                { icon: Landmark, label: 'Finance', cls: 'text-emerald-600' },
                { icon: HeartPulse, label: 'Healthcare', cls: 'text-rose-600' },
                { icon: ShoppingCart, label: 'E-commerce', cls: 'text-violet-600' },
                { icon: Truck, label: 'Logistics', cls: 'text-amber-600' },
                { icon: Building2, label: 'Real estate', cls: 'text-sky-600' },
                { icon: Factory, label: 'Manufacturing', cls: 'text-slate-600' },
                { icon: GraduationCap, label: 'Education', cls: 'text-teal-600' },
              ].map((it) => (
                <span key={it.label} className="inline-flex items-center gap-2 text-sm text-foreground/70">
                  <it.icon className={cn('h-4 w-4 shrink-0', it.cls)} />
                  {it.label}
                </span>
              ))}
            </div>
            <Note>
              The one place the brand steps outside its violet/cyan pair: each industry keeps a
              fixed, semantic hue so the row reads as a taxonomy rather than decoration.
            </Note>
          </Panel>
        </div>
      </div>

      {/* Nav + contact rows */}
      <div className="mt-12">
        <SubHead meta="components/site-header.tsx · site-footer.tsx">Navigation &amp; contact rows</SubHead>
        <PreviewCode
          stage="card"
          preview={
            <div className="space-y-6">
              <div className="glass flex items-center gap-1 rounded-xl border border-border/50 p-2 shadow-xl">
                {['Services', 'Solutions', 'Industries'].map((l, i) => (
                  <span
                    key={l}
                    className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-foreground/80 hover:text-foreground"
                  >
                    {[Cog, Workflow, Briefcase][i] &&
                      React.createElement([Cog, Workflow, Briefcase][i], { className: 'h-4 w-4 shrink-0 text-primary' })}
                    {l}
                    <ChevronDown className="h-3.5 w-3.5" />
                  </span>
                ))}
                <span className="ml-auto rounded-xl bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground">
                  Get a Quote
                </span>
              </div>

              <div className="max-w-sm space-y-4">
                {[
                  { icon: Phone, label: '(347) 878-4663' },
                  { icon: MapPin, label: '700 S. Rosemary Ave, Suite 204' },
                  { icon: Clock, label: 'We respond within 24 hours' },
                ].map((r) => (
                  <span key={r.label} className="flex items-center gap-3 text-sm text-foreground/70">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <r.icon className="h-4 w-4" />
                    </span>
                    {r.label}
                  </span>
                ))}
              </div>

              <div className="flex max-w-md items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-foreground/70 hover:bg-secondary hover:text-foreground">
                <Brain className="h-4 w-4 shrink-0" style={{ color: 'oklch(0.72 0.19 145)' }} />
                AI Software Development
              </div>
            </div>
          }
          code={`{/* Nav item — the icon is always text-primary, the label never is */}
<Link className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm
  font-medium text-foreground/80 hover:text-foreground">
  <Cog className="h-4 w-4 shrink-0 text-primary" />
  Services <ChevronDown className="h-3.5 w-3.5 transition-transform" />
</Link>

{/* Contact row — icon in a 36px tinted tile */}
<a className="flex items-center gap-3 text-sm text-foreground/70
  transition-colors hover:text-primary">
  <div className="flex h-9 w-9 shrink-0 items-center justify-center
    rounded-lg bg-primary/10 text-primary"><Phone className="h-4 w-4" /></div>
  {PHONE_DISPLAY}
</a>

{/* Dropdown item — per-item semantic colour, passed inline */}
<Link className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm
  text-foreground/70 hover:bg-secondary hover:text-foreground">
  <item.icon className="h-4 w-4 shrink-0" style={{ color: item.color }} />
  {item.name}
</Link>`}
        />
      </div>
    </Section>
  )
}

/* ══════════════════════════════════════════════════════════════════════════
   08 · Icons & favicons
   ══════════════════════════════════════════════════════════════════════════ */

const ICON_SET = [
  { Icon: Cog, name: 'Cog', use: 'Services' },
  { Icon: Workflow, name: 'Workflow', use: 'Solutions' },
  { Icon: Briefcase, name: 'Briefcase', use: 'Industries' },
  { Icon: BookOpen, name: 'BookOpen', use: 'Resources' },
  { Icon: Users, name: 'Users', use: 'Company' },
  { Icon: Code, name: 'Code', use: 'Web dev' },
  { Icon: Brain, name: 'Brain', use: 'AI' },
  { Icon: Bot, name: 'Bot', use: 'Agents' },
  { Icon: Plug, name: 'Plug', use: 'Integrations' },
  { Icon: BarChart3, name: 'BarChart3', use: 'Analytics' },
  { Icon: LayoutDashboard, name: 'LayoutDashboard', use: 'Portals' },
  { Icon: ShieldCheck, name: 'ShieldCheck', use: 'Security' },
  { Icon: Stethoscope, name: 'Stethoscope', use: 'Healthcare' },
  { Icon: DollarSign, name: 'DollarSign', use: 'Fintech' },
  { Icon: Route, name: 'Route', use: 'Logistics' },
  { Icon: ShoppingCart, name: 'ShoppingCart', use: 'Ecommerce' },
  { Icon: Zap, name: 'Zap', use: 'Energy / speed' },
  { Icon: CheckSquare, name: 'CheckSquare', use: 'Tools' },
  { Icon: FileText, name: 'FileText', use: 'Comparisons' },
  { Icon: Lock, name: 'Lock', use: 'Privacy' },
  { Icon: Mail, name: 'Mail', use: 'Contact' },
  { Icon: Phone, name: 'Phone', use: 'Phone' },
  { Icon: MapPin, name: 'MapPin', use: 'Address' },
  { Icon: ArrowRight, name: 'ArrowRight', use: 'Every CTA' },
  { Icon: ChevronDown, name: 'ChevronDown', use: 'Disclosure' },
  { Icon: Menu, name: 'Menu', use: 'Mobile open' },
  { Icon: X, name: 'X', use: 'Close' },
  { Icon: Sun, name: 'Sun', use: 'Light theme' },
  { Icon: Moon, name: 'Moon', use: 'Dark theme' },
  { Icon: Send, name: 'Send', use: 'Submit' },
  { Icon: Loader2, name: 'Loader2', use: 'Pending' },
  { Icon: CheckCircle, name: 'CheckCircle', use: 'Success' },
  { Icon: AlertCircle, name: 'AlertCircle', use: 'Error' },
  { Icon: Play, name: 'Play', use: 'Video' },
  { Icon: Download, name: 'Download', use: 'Assets' },
  { Icon: Star, name: 'Star', use: 'Rating' },
]

const FAVICONS = [
  { file: 'icon.svg', label: 'icon.svg', note: 'Vector, any size', size: 64 },
  { file: 'favicon.ico', label: 'favicon.ico', note: '16 · 32 · 48 bundled', size: 48, raster: false },
  { file: 'favicon-16.png', label: '16 × 16', note: 'Browser tab', size: 16 },
  { file: 'favicon-32.png', label: '32 × 32', note: 'Retina tab, bookmarks', size: 32 },
  { file: 'favicon-48.png', label: '48 × 48', note: 'Windows shortcut', size: 48 },
  { file: 'apple-touch-icon-180.png', label: '180 × 180', note: 'iOS home screen', size: 64 },
  { file: 'icon-192.png', label: '192 × 192', note: 'Android / PWA', size: 64 },
  { file: 'icon-512.png', label: '512 × 512', note: 'PWA splash, store', size: 64 },
]

export function IconsSection({ id, num }: Props) {
  return (
    <Section
      id={id}
      num={num}
      title="Icons & favicons"
      source="lucide-react · app/icon.svg"
      lede={
        <>
          Icons are <strong className="text-foreground">Lucide</strong> (
          <code className="rounded bg-secondary/60 px-1 font-mono text-[0.85em]">lucide-react</code>
          ), used at its defaults: 24 px grid, 2 px stroke, round caps and joins,{' '}
          <code className="font-mono">currentColor</code> fill-none. No second icon set appears
          anywhere in the codebase — keep it that way.
        </>
      }
    >
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Fact label="Library" value="lucide-react" />
        <Fact label="Stroke" value="2px, round" />
        <Fact label="Grid" value="24 × 24" />
        <Fact label="Colour" value="currentColor" />
      </div>

      {/* Sizes */}
      <div className="mt-8">
        <SubHead meta="the four sizes the site uses">Sizes</SubHead>
        <PreviewCode
          preview={
            <div className="flex flex-wrap items-end gap-8">
              {[
                { cls: 'h-3 w-3', px: 12, use: 'Inline dot / tiny chip' },
                { cls: 'h-3.5 w-3.5', px: 14, use: 'Chevrons, inline arrows' },
                { cls: 'h-4 w-4', px: 16, use: 'The default — nav, buttons, rows' },
                { cls: 'h-5 w-5', px: 20, use: 'Card icon tiles' },
                { cls: 'h-6 w-6', px: 24, use: 'Mobile menu toggle' },
                { cls: 'h-12 w-12', px: 48, use: 'Success / empty states' },
              ].map((s) => (
                <div key={s.px} className="text-center">
                  <div className="flex h-14 items-end justify-center">
                    <ArrowRight className={cn(s.cls, 'text-primary')} />
                  </div>
                  <div className="mt-2 font-mono text-[11px] font-semibold text-foreground">{s.cls}</div>
                  <div className="font-mono text-[10px] text-muted-foreground">{s.px}px</div>
                  <div className="mt-1 max-w-[7rem] text-[10px] leading-tight text-muted-foreground">
                    {s.use}
                  </div>
                </div>
              ))}
            </div>
          }
          code={`import { ArrowRight } from 'lucide-react'

<ArrowRight className="h-4 w-4" />           {/* default */}
<ArrowRight className="h-3.5 w-3.5" />       {/* inline with small text */}
<ArrowRight className="h-5 w-5 text-primary" /> {/* in a 48px tile */}

{/* Always pair with shrink-0 inside a flex row so long labels
    can never squash the glyph */}
<item.icon className="h-4 w-4 shrink-0" style={{ color: item.color }} />`}
        />
      </div>

      {/* Set */}
      <div className="mt-12">
        <SubHead meta={`${ICON_SET.length} icons in active use`}>The working set</SubHead>
        <Panel className="p-5">
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6 xl:grid-cols-9">
            {ICON_SET.map(({ Icon, name, use }) => (
              <div
                key={name}
                title={`${name} — ${use}`}
                className="group flex flex-col items-center gap-2 rounded-lg border border-border/50 bg-card p-3 transition-colors hover:border-primary/40"
              >
                <Icon className="h-5 w-5 text-foreground/70 transition-colors group-hover:text-primary" />
                <span className="w-full truncate text-center font-mono text-[9px] text-muted-foreground">
                  {name}
                </span>
              </div>
            ))}
          </div>
        </Panel>
        <Note>
          Icon tiles: a{' '}
          <code className="font-mono">h-9 w-9 rounded-lg bg-primary/10 text-primary</code> square
          for contact rows, a <code className="font-mono">h-12 w-12 rounded-full bg-primary/10</code>{' '}
          circle for card headers. Never a raw icon floating on the background.
        </Note>
      </div>

      {/* Favicons */}
      <div className="mt-12">
        <SubHead meta="generated from the mark, on the ink tile">Favicon set</SubHead>
        <div className="mb-4 grid gap-4 lg:grid-cols-[auto_minmax(0,1fr)]">
          <Stage tone="card" className="min-h-0 py-6">
            <div className="flex items-end gap-5">
              {[16, 32, 48, 64, 96].map((s) => (
                <div key={s} className="text-center">
                  <Image
                    src="/brand/favicon/icon.svg"
                    alt=""
                    width={s}
                    height={s}
                    style={{ width: s, height: s }}
                  />
                  <div className="mt-2 font-mono text-[10px] text-muted-foreground">{s}px</div>
                </div>
              ))}
            </div>
          </Stage>
          <Panel className="p-5">
            <p className="mb-0 max-w-none text-sm leading-relaxed text-muted-foreground">
              The favicon is not a shrunken lockup — it is the mark alone, centred on a{' '}
              <code className="font-mono text-foreground">#0D0B1A</code> squircle with a{' '}
              22% corner radius. The tile matters: on the nine translucent facets alone, a browser
              tab shows nothing. Small sizes (16–48) are cut from a tighter variant with a 16%
              radius and less padding so the silhouette survives.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <CopyChip value="app/icon.svg" tone="muted" />
              <CopyChip value="app/apple-icon.png" tone="muted" />
              <CopyChip value="app/favicon.ico" tone="muted" />
            </div>
            <Note>
              Next.js emits versioned{' '}
              <code className="font-mono">&lt;link&gt;</code> tags from those file conventions, so
              a regenerated icon cache-busts itself.
            </Note>
          </Panel>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {FAVICONS.map((f) => (
            <Panel key={f.file} className="p-4">
              <div className="flex h-20 items-center justify-center rounded-lg bg-secondary/40">
                <Image
                  src={`/brand/favicon/${f.file.endsWith('.ico') ? 'favicon-48.png' : f.file}`}
                  alt=""
                  width={f.size}
                  height={f.size}
                  style={{ width: f.size, height: f.size }}
                  unoptimized
                />
              </div>
              <div className="mt-3 font-mono text-xs font-semibold text-foreground">{f.label}</div>
              <div className="text-[11px] text-muted-foreground">{f.note}</div>
              <DownloadLink className="mt-3" href={`/brand/favicon/${f.file}`} label={f.file} />
            </Panel>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <DownloadLink href="/brand/favicon/mark-transparent-512.png" label="Mark, transparent 512" />
          <DownloadLink href="/brand/favicon/mark-transparent-192.png" label="Mark, transparent 192" />
        </div>
      </div>
    </Section>
  )
}

/* ══════════════════════════════════════════════════════════════════════════
   09 · Imagery
   ══════════════════════════════════════════════════════════════════════════ */

const SITE_IMAGERY = [
  {
    group: 'Editorial — articles and resources',
    note: 'Desaturated, single dominant hue, one clear subject, generous negative space. Photographic but never stocky: no handshakes, no pointing at monitors.',
    ratio: '16:9',
    files: [
      '/images/blog/ai-operations.jpg',
      '/images/blog/disconnected-systems.jpg',
      '/images/blog/erp-implementation.jpg',
      '/images/blog/loan-automation.jpg',
    ],
  },
  {
    group: 'Platform — the tools we integrate',
    note: 'Product-truthful. Real logos and real UI on a neutral ground. These exist to prove familiarity, so they are never stylised or recoloured.',
    ratio: '16:9',
    files: [
      '/images/platforms/odoo.jpg',
      '/images/platforms/hubspot.jpg',
      '/images/platforms/stripe.jpg',
      '/images/platforms/salesforce.jpg',
    ],
  },
]

const DECOR = [
  '/images/decor/hubspot-pipeline.png',
  '/images/decor/stripe-dashboard.png',
  '/images/decor/workflow-ai-agent.png',
  '/images/decor/code-editor.png',
]

export function ImagerySection({ id, num }: Props) {
  return (
    <Section
      id={id}
      num={num}
      title="Imagery"
      source="public/images/ · public/brand/banners/plates/"
      lede={
        <>
          Three distinct jobs, three distinct treatments. Editorial photography carries articles,
          real product screenshots carry credibility, and generated brand plates carry advertising.
          Mixing their treatments is the fastest way to make the brand look borrowed.
        </>
      }
    >
      {SITE_IMAGERY.map((set) => (
        <div key={set.group} className="mb-12">
          <SubHead meta={set.ratio}>{set.group}</SubHead>
          <p className="mb-5 mt-0 max-w-2xl text-sm text-muted-foreground">{set.note}</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {set.files.map((src) => (
              <Panel key={src} padded={false}>
                <div className="relative aspect-video bg-secondary/40">
                  <Image src={src} alt="" fill className="object-cover" sizes="(max-width:1024px) 50vw, 25vw" />
                </div>
                <div className="p-3">
                  <code className="block truncate font-mono text-[10px] text-muted-foreground">
                    {src.split('/').pop()}
                  </code>
                  <DownloadLink className="mt-2" href={src} label="Download" />
                </div>
              </Panel>
            ))}
          </div>
        </div>
      ))}

      {/* Decor */}
      <div className="mb-12">
        <SubHead meta="masked to transparent, 40–60% opacity">Decorative UI fragments</SubHead>
        <p className="mb-5 mt-0 max-w-2xl text-sm text-muted-foreground">
          Real interface screenshots floated behind light sections, each with a{' '}
          <code className="rounded bg-secondary/60 px-1 font-mono text-[0.85em]">
            linear-gradient
          </code>{' '}
          mask that dissolves it into the page. They read as “work in progress”, never as content —
          which is why they are always cropped, never whole.
        </p>
        <Panel className="relative overflow-hidden p-0">
          <div className="dot-grid relative flex h-56 items-center gap-6 overflow-hidden px-8">
            {DECOR.map((src, i) => (
              <div
                key={src}
                className="shrink-0 overflow-hidden rounded-xl border border-border/50 shadow-lg"
                style={{
                  WebkitMaskImage: 'linear-gradient(to right, black 20%, transparent 95%)',
                  maskImage: 'linear-gradient(to right, black 20%, transparent 95%)',
                  transform: `translateY(${i % 2 ? 14 : -10}px)`,
                }}
              >
                <Image src={src} alt="" width={260} height={160} className="h-auto w-[260px]" unoptimized />
              </div>
            ))}
          </div>
        </Panel>
        <div className="mt-3 flex flex-wrap gap-2">
          {DECOR.map((src) => (
            <DownloadLink key={src} href={src} label={src.split('/').pop() ?? ''} />
          ))}
        </div>
      </div>

      {/* Generated plates */}
      <div>
        <SubHead meta={`${assets.plates.length} plates · Higgsfield nano_banana_pro`}>
          Brand plates
        </SubHead>
        <p className="mb-5 mt-0 max-w-2xl text-sm text-muted-foreground">
          Backgrounds generated for advertising, all to the same recipe: an ink{' '}
          <code className="font-mono">#0D0B1A</code> ground, a strict violet/cyan duotone, one
          subject, and a hard-reserved area of true negative space for type. That reserved area is
          the whole point — see the prompts in{' '}
          <a href="#ai-visuals" className="font-medium text-primary underline decoration-primary/30 underline-offset-2 hover:decoration-primary">
            AI visual guidelines
          </a>
          .
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {assets.plates.map((p: any) => (
            <Panel key={p.slug} padded={false}>
              <div
                className="relative bg-[#0D0B1A]"
                style={{ aspectRatio: `${p.width} / ${p.height}` }}
              >
                <Image
                  src={p.preview}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width:1024px) 50vw, 33vw"
                />
              </div>
              <div className="p-4">
                <div className="flex items-baseline justify-between gap-2">
                  <code className="truncate font-mono text-[11px] font-semibold text-foreground">
                    {p.slug.replace('plate-', '')}
                  </code>
                  <span className="shrink-0 rounded bg-secondary/70 px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                    {p.ratio}
                  </span>
                </div>
                <div className="mt-1 font-mono text-[10px] text-muted-foreground">
                  {p.width} × {p.height}
                </div>
                <DownloadLink className="mt-3" href={p.src} label="Full-res JPG" />
              </div>
            </Panel>
          ))}
        </div>
      </div>

      {/* Rules */}
      <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[
          { t: 'Light', b: 'Single directional source, violet key and cyan rim. No flat, even, white-box lighting.' },
          { t: 'Palette', b: 'Duotone discipline. If a frame has a third hue, it belongs to a product screenshot, not to the brand.' },
          { t: 'Contrast', b: 'Deep blacks that stay black. Highlights clip only on light sources, never on skin or paper.' },
          { t: 'Crop & space', b: 'Subject to one side or one third. At least 40% of the frame stays empty for type.' },
        ].map((r) => (
          <Panel key={r.t} className="p-5">
            <h4 className="mb-0 text-sm font-semibold text-foreground">{r.t}</h4>
            <p className="mb-0 mt-2 max-w-none text-xs leading-relaxed text-muted-foreground">{r.b}</p>
          </Panel>
        ))}
      </div>

      <div className="mt-6">
        <SubHead>Aspect ratios in use</SubHead>
        <div className="flex flex-wrap gap-3">
          {[
            { r: '16:9', use: 'Article and platform cards, leaderboards', w: 96, h: 54 },
            { r: '1:1', use: 'Feed posts, avatars', w: 64, h: 64 },
            { r: '4:5', use: 'Portrait feed posts', w: 56, h: 70 },
            { r: '9:16', use: 'Stories and Reels', w: 40, h: 71 },
            { r: '1.91:1', use: 'Link previews, OG image', w: 100, h: 52 },
          ].map((a) => (
            <div key={a.r} className="text-center">
              <div
                className="flex items-center justify-center rounded-lg border border-primary/30 bg-primary/[0.07]"
                style={{ width: a.w, height: a.h }}
              >
                <span className="font-mono text-[10px] text-primary">{a.r}</span>
              </div>
              <div className="mt-2 max-w-[7rem] text-[10px] leading-tight text-muted-foreground">
                {a.use}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}

/* ══════════════════════════════════════════════════════════════════════════
   10 · Motion & interaction
   ══════════════════════════════════════════════════════════════════════════ */

export function MotionSection({ id, num }: Props) {
  const [replay, setReplay] = React.useState(0)

  return (
    <Section
      id={id}
      num={num}
      title="Motion & interaction"
      source="measured in components/ · globals.css @keyframes"
      lede={
        <>
          Motion here is confirmation, not entertainment. Four durations carry the entire site, all
          of them on <code className="rounded bg-secondary/60 px-1 font-mono text-[0.85em]">ease-out</code>{' '}
          — things arrive quickly and settle, they never bounce.
        </>
      }
    >
      {/* Durations */}
      <SubHead meta="counts are real occurrences">Durations</SubHead>
      <Panel className="p-6">
        <div className="space-y-3">
          {tokens.motion.durations.map((d: any) => {
            const longest = Math.max(...tokens.motion.durations.map((x: any) => x.ms))
            return (
              <div key={d.ms} className="flex items-center gap-4">
                <code className="w-24 shrink-0 font-mono text-xs font-semibold text-foreground">
                  duration-{d.ms}
                </code>
                {/* The track length encodes the duration so the rows stay
                    readable once the sweep has finished. */}
                <div className="min-w-0 flex-1">
                  <div
                    className="overflow-hidden rounded-full bg-secondary"
                    style={{ width: `${(d.ms / longest) * 100}%` }}
                  >
                    <div
                      key={`${d.ms}-${replay}`}
                      className="h-2 rounded-full bg-primary"
                      style={{ animation: `sg-sweep ${d.ms}ms cubic-bezier(0,0,0.2,1) forwards` }}
                    />
                  </div>
                </div>
                <Uses n={d.uses} />
              </div>
            )
          })}
        </div>
        <style>{`@keyframes sg-sweep { from { width: 0% } to { width: 100% } }`}</style>
        <button
          type="button"
          onClick={() => setReplay((n) => n + 1)}
          className="mt-5 inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground/80 transition-colors hover:border-primary/50 hover:text-foreground"
        >
          <Play className="h-3 w-3" /> Replay
        </button>
        <Note>
          <code className="font-mono">200ms</code> for chrome that must feel instant (dropdowns),{' '}
          <code className="font-mono">300ms</code> for state that changes shape (accordions,
          header),
          <code className="font-mono"> 500ms</code> for progress, and{' '}
          <code className="font-mono">700ms</code> for content arriving on scroll. Nothing else.
        </Note>
      </Panel>

      {/* Easings */}
      <div className="mt-12">
        <SubHead>Easing</SubHead>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {tokens.motion.easings.map((e: any) => (
            <Panel key={e.key} className="p-4">
              <div className="flex items-baseline justify-between">
                <code className="font-mono text-xs font-semibold text-foreground">{e.key}</code>
                <Uses n={e.uses} />
              </div>
              <div className="mt-3 h-14 overflow-hidden rounded-lg bg-secondary/40">
                <div
                  key={`${e.key}-${replay}`}
                  className="relative h-full"
                  style={{ animation: `sg-slide 1200ms ${e.value} infinite alternate` }}
                >
                  <span className="absolute left-1 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-primary" />
                </div>
              </div>
              <CopyChip value={e.value} tone="muted" className="mt-3 w-full" />
            </Panel>
          ))}
        </div>
        <style>{`@keyframes sg-slide { from { transform: translateX(0) } to { transform: translateX(calc(100% - 1.5rem)) } }`}</style>
      </div>

      {/* Keyframes */}
      <div className="mt-12">
        <SubHead meta={`${tokens.motion.keyframes.length} declared`}>Keyframes</SubHead>
        <div className="grid gap-4 lg:grid-cols-2">
          {tokens.motion.keyframes.map((k: any) => (
            <Panel key={k.name} padded={false}>
              <div className="flex h-32 items-center justify-center bg-secondary/30">
                {k.name === 'cta-attention' ? (
                  <button type="button" className="btn-primary cta-attention text-sm">
                    Get a Quote
                  </button>
                ) : (
                  <svg width="180" height="60" viewBox="0 0 180 60" className="text-primary">
                    <path
                      className="hero-connector"
                      d="M10 30 H70 M110 30 H170 M70 30 L90 12 L110 30"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                      fill="none"
                    />
                    <circle cx="90" cy="12" r="4" fill="currentColor" className="hero-connector" />
                  </svg>
                )}
              </div>
              <div className="p-5">
                <code className="font-mono text-sm font-semibold text-foreground">{k.name}</code>
                <CodeBlock className="mt-3" code={k.css} />
              </div>
            </Panel>
          ))}
        </div>
      </div>

      {/* Patterns */}
      <div className="mt-12">
        <SubHead meta={`${tokens.motion.patterns.length} patterns`}>Interaction patterns</SubHead>
        <div className="space-y-2">
          {tokens.motion.patterns.map((p: any) => (
            <Panel key={p.name} className="p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h4 className="mb-0 text-sm font-semibold text-foreground">{p.name}</h4>
                <code className="font-mono text-[10px] text-muted-foreground">{p.file}</code>
              </div>
              <div className="mt-1.5 font-mono text-[11px] leading-relaxed text-foreground/70">
                {p.spec}
              </div>
              <div className="mt-1 text-[11px] text-muted-foreground">Trigger: {p.trigger}</div>
            </Panel>
          ))}
        </div>
      </div>

      {/* Reduced motion */}
      <div className="mt-12">
        <SubHead>Reduced motion</SubHead>
        <Panel className="border-accent/30 bg-accent/[0.04] p-6">
          <p className="mb-0 max-w-none text-sm leading-relaxed text-foreground/80">
            {tokens.motion.reducedMotion}
          </p>
          <CodeBlock
            className="mt-4"
            code={`@media (prefers-reduced-motion: reduce) {
  .cta-attention { animation: none; }
  .hero-connector { opacity: 1; animation: none; }
}`}
          />
        </Panel>
      </div>
    </Section>
  )
}

/* ══════════════════════════════════════════════════════════════════════════
   11 · Design tokens
   ══════════════════════════════════════════════════════════════════════════ */

export function TokensSection({ id, num }: Props) {
  const [tab, setTab] = React.useState<'css' | 'json'>('css')
  const css = useTextFile(tab === 'css' ? '/brand/tokens/design-tokens.css' : null)
  const json = useTextFile(tab === 'json' ? '/brand/tokens/design-tokens.json' : null)
  const body = tab === 'css' ? css : json

  const counts = React.useMemo(
    () => ({
      colours: tokens.palette.reduce((n: number, g: any) => n + g.colors.length, 0),
      logo: tokens.logoPalette.length,
      gradients: tokens.gradients.length,
      effects: tokens.effects.length,
      keyframes: tokens.motion.keyframes.length,
    }),
    []
  )

  return (
    <Section
      id={id}
      num={num}
      title="Design tokens"
      source="scripts/generate-design-tokens.mjs"
      lede={
        <>
          Both exports are generated from{' '}
          <code className="rounded bg-secondary/60 px-1 font-mono text-[0.85em]">app/globals.css</code>{' '}
          — they inherit, they do not duplicate. Change a variable in the stylesheet, re-run the
          generator, and this page plus every export moves with it. Colours keep their authored{' '}
          <code className="font-mono">oklch()</code> values with the sRGB hex in a trailing comment.
        </>
      }
    >
      <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-5">
        <Fact label="Theme colours" value={`${counts.colours} × 2 modes`} />
        <Fact label="Logo palette" value={counts.logo} />
        <Fact label="Gradients" value={counts.gradients} />
        <Fact label="Effects" value={counts.effects} />
        <Fact label="Keyframes" value={counts.keyframes} />
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        <Panel className="p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h4 className="mb-0 font-mono text-sm font-semibold text-foreground">design-tokens.css</h4>
              <p className="mb-0 mt-1.5 max-w-none text-xs leading-relaxed text-muted-foreground">
                Drop-in custom properties plus the signature effect classes and keyframes. For email
                templates, a partner microsite, or anything outside this Next app.
              </p>
            </div>
            <DownloadLink href="/brand/tokens/design-tokens.css" label="CSS" primary />
          </div>
        </Panel>
        <Panel className="p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h4 className="mb-0 font-mono text-sm font-semibold text-foreground">design-tokens.json</h4>
              <p className="mb-0 mt-1.5 max-w-none text-xs leading-relaxed text-muted-foreground">
                The same data structured for tooling — every colour with hex, rgb, hsl and its
                contrast ratio, plus the measured spacing, radius, container and motion scales.
              </p>
            </div>
            <DownloadLink href="/brand/tokens/design-tokens.json" label="JSON" primary />
          </div>
        </Panel>
      </div>

      <div className="mt-6 overflow-hidden rounded-xl border border-border bg-card">
        <div className="flex items-center gap-1 border-b border-border/60 bg-secondary/30 p-1.5">
          {(['css', 'json'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={cn(
                'rounded-lg px-3 py-1.5 font-mono text-xs font-medium uppercase transition-colors',
                tab === t ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {t}
            </button>
          ))}
          <span className="ml-auto pr-2 font-mono text-[10px] text-muted-foreground">
            the shipped file, fetched live
          </span>
        </div>
        {body === null ? (
          <div className="flex h-40 items-center justify-center gap-2 text-xs text-muted-foreground">
            <Loader2 className="h-3.5 w-3.5 animate-spin" /> Loading…
          </div>
        ) : (
          <CodeBlock className="rounded-none border-0" code={body} maxHeight="28rem" />
        )}
      </div>

      <Panel className="mt-6 p-6">
        <SubHead>Regenerate</SubHead>
        <CodeBlock
          code={`# after editing app/globals.css or the logo SVG
node scripts/generate-design-tokens.mjs   # tokens + this page's data
node scripts/generate-brand-assets.mjs    # logos, favicons, banners, ZIP`}
        />
      </Panel>
    </Section>
  )
}

/** Fetch a shipped text asset so the page shows the real file, not a copy of it. */
function useTextFile(url: string | null) {
  const [text, setText] = React.useState<string | null>(null)
  const cache = React.useRef<Record<string, string>>({})

  React.useEffect(() => {
    if (!url) return
    if (cache.current[url]) {
      setText(cache.current[url])
      return
    }
    setText(null)
    let alive = true
    fetch(url)
      .then((r) => r.text())
      .then((t) => {
        if (!alive) return
        cache.current[url] = t
        setText(t)
      })
      .catch(() => alive && setText('/* could not load — download the file instead */'))
    return () => { alive = false }
  }, [url])

  return text
}
