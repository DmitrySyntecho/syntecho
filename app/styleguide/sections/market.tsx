'use client'

import * as React from 'react'
import Image from 'next/image'
import { ArrowRight, Check, Package, Palette, FileJson, ImageIcon, Shapes } from 'lucide-react'
import { cn } from '@/lib/utils'
import assets from '@/lib/brand/asset-manifest.json'
import ai from '@/lib/brand/ai-prompts.json'
import {
  Section, SubHead, Panel, Copy, CodeBlock, DownloadLink, Verdict, Note, formatBytes,
} from '../ui'

type Props = { id: string; num: number }

/* ══════════════════════════════════════════════════════════════════════════
   12 · Social media system
   ══════════════════════════════════════════════════════════════════════════ */

const PROFILE_SPECS = [
  { platform: 'LinkedIn', avatar: '400 × 400', cover: '1128 × 191', note: 'The primary channel. Cover uses the 16:9 infrastructure plate, cropped to the strip.' },
  { platform: 'Instagram', avatar: '320 × 320', cover: '—', note: 'Avatar is the ink tile. Grid alternates 1:1 and 4:5.' },
  { platform: 'X', avatar: '400 × 400', cover: '1500 × 500', note: 'Same tile; cover is the abstract plate with the wordmark bottom-left.' },
  { platform: 'YouTube', avatar: '800 × 800', cover: '2560 × 1440', note: 'Safe area 1546 × 423 centred — keep the lockup inside it.' },
  { platform: 'Facebook', avatar: '360 × 360', cover: '1640 × 856', note: 'Cover crops hard on mobile; keep type in the middle third.' },
]

export function SocialSystemSection({ id, num }: Props) {
  return (
    <Section
      id={id}
      num={num}
      title="Social media system"
      source="derived from the site's own hierarchy"
      lede={
        <>
          Social is not a separate brand — it is the site, cropped. Same ink ground, same violet
          pill, same eyebrow → headline → proof → CTA order, same Geist. If a post would look
          out of place as a section on syntecho.com, it is off-brand.
        </>
      }
    >
      {/* Profile kit */}
      <SubHead meta="the ink tile, everywhere">Profile identity</SubHead>
      {/* Explicit first track: `auto` lets the prose panel eat the row and
          starve the cover strip down to a sliver. */}
      <div className="grid gap-4 lg:grid-cols-[22rem_minmax(0,1fr)]">
        <Panel className="p-6">
          <div className="flex items-end gap-6">
            <div className="text-center">
              <Image
                src="/brand/favicon/icon-512.png"
                alt="Avatar"
                width={96}
                height={96}
                className="h-24 w-24 rounded-2xl"
              />
              <div className="mt-2 font-mono text-[10px] text-muted-foreground">squircle</div>
            </div>
            <div className="text-center">
              <Image
                src="/brand/favicon/icon-512.png"
                alt="Avatar, circular crop"
                width={72}
                height={72}
                className="h-18 w-18 rounded-full"
                style={{ width: 72, height: 72 }}
              />
              <div className="mt-2 font-mono text-[10px] text-muted-foreground">circle crop</div>
            </div>
          </div>
          <Note>
            Every platform circle-crops. Because the mark sits inside a 16% padding ring on the
            tile, the crop never clips a facet — which is exactly why the avatar is the tile and not
            a transparent mark.
          </Note>
          <div className="mt-4 flex flex-wrap gap-2">
            <DownloadLink href="/brand/favicon/icon-512.png" label="Avatar 512" />
            <DownloadLink href="/brand/favicon/icon-192.png" label="Avatar 192" />
          </div>
        </Panel>

        <Panel padded={false}>
          {/* A cover strip built the way a real one should be */}
          <div className="relative h-40 overflow-hidden bg-[#0D0B1A] sm:h-48">
            <Image
              src="/brand/banners/plates/preview/plate-16x9-abstract.webp"
              alt=""
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(90deg, rgba(13,11,26,.95) 0%, rgba(13,11,26,.75) 45%, rgba(13,11,26,0) 80%)' }}
            />
            <div
              className="absolute inset-x-0 top-0 h-[3px]"
              style={{ background: 'linear-gradient(90deg, #0CD8D8, #7C3AED, #D28AFF)' }}
            />
            <div className="absolute inset-y-0 left-0 flex flex-col justify-center gap-3 p-6 sm:p-8">
              <Image
                src="/brand/logo/syntecho-logo-white.svg"
                alt="Syntecho"
                width={162}
                height={65}
                className="h-8 w-auto"
              />
              <span className="text-sm font-semibold text-white sm:text-base">
                Custom software · Integrations · AI infrastructure
              </span>
            </div>
          </div>
          <div className="p-5">
            <h4 className="mb-0 text-sm font-semibold text-foreground">Cover strip</h4>
            <p className="mb-0 mt-1.5 max-w-none text-xs leading-relaxed text-muted-foreground">
              Plate on the right, a left-to-right ink scrim, the white lockup and one line of
              positioning. The brand hairline pins the top edge — the same 3 px bar that sits above
              every page.
            </p>
          </div>
        </Panel>
      </div>

      <div className="mt-6 overflow-hidden rounded-xl border border-border">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="bg-secondary/40">
              <th className="px-4 py-3 text-xs font-semibold text-foreground">Platform</th>
              <th className="px-4 py-3 text-xs font-semibold text-foreground">Avatar</th>
              <th className="px-4 py-3 text-xs font-semibold text-foreground">Cover</th>
              <th className="hidden px-4 py-3 text-xs font-semibold text-foreground md:table-cell">Note</th>
            </tr>
          </thead>
          <tbody>
            {PROFILE_SPECS.map((p) => (
              <tr key={p.platform} className="border-t border-border/50">
                <td className="px-4 py-3 text-xs font-medium text-foreground">{p.platform}</td>
                <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{p.avatar}</td>
                <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{p.cover}</td>
                <td className="hidden px-4 py-3 text-xs text-muted-foreground md:table-cell">{p.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Post templates */}
      <div className="mt-12">
        <SubHead meta="three shapes cover almost every post">Post templates</SubHead>
        <div className="grid gap-4 md:grid-cols-3">
          {/* Stat card */}
          <div className="relative aspect-square overflow-hidden rounded-xl border border-border bg-[#0D0B1A] p-7">
            <div
              className="absolute inset-x-0 top-0 h-[3px]"
              style={{ background: 'linear-gradient(90deg, #0CD8D8, #7C3AED, #D28AFF)' }}
            />
            <div className="grid-pattern absolute inset-0 opacity-20" />
            <div className="relative flex h-full flex-col">
              <Image src="/brand/logo/syntecho-logo-white.svg" alt="" width={162} height={65} className="h-6 w-auto" />
              <div className="mt-auto">
                <div className="gradient-text-bright text-6xl font-bold tracking-tight tabular-nums">
                  8–16
                </div>
                <div className="mt-1 text-[10px] font-medium uppercase tracking-[0.2em] text-white/45">
                  weeks to an ERP rollout
                </div>
                <p className="mb-0 mt-4 max-w-none text-sm leading-snug text-white/70">
                  Mid-market, multi-system, senior engineers throughout.
                </p>
              </div>
            </div>
          </div>

          {/* Quote card */}
          <div className="relative aspect-square overflow-hidden rounded-xl border border-border bg-white p-7">
            <div className="flex h-full flex-col">
              <Image src="/brand/logo/syntecho-logo.svg" alt="" width={162} height={65} className="h-6 w-auto" />
              <blockquote className="mt-auto">
                <p className="mb-0 max-w-none text-lg font-semibold leading-snug text-slate-900">
                  “They rebuilt our order pipeline in six weeks and it has not gone down since.”
                </p>
              </blockquote>
              <div className="mt-5 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-100 text-xs font-bold text-violet-700">
                  DR
                </span>
                <span className="text-xs text-slate-600">
                  Operations Director
                  <br />
                  Logistics · 240 staff
                </span>
              </div>
            </div>
          </div>

          {/* Announcement */}
          <div className="relative aspect-square overflow-hidden rounded-xl border border-border bg-[#0D0B1A]">
            <Image
              src="/brand/banners/plates/preview/plate-1x1-abstract.webp"
              alt=""
              fill
              className="object-cover"
              sizes="33vw"
            />
            <div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(0deg, rgba(13,11,26,.96) 0%, rgba(13,11,26,.7) 45%, rgba(13,11,26,0) 85%)' }}
            />
            <div className="relative flex h-full flex-col p-7">
              <Image src="/brand/logo/syntecho-logo-white.svg" alt="" width={162} height={65} className="h-6 w-auto" />
              <div className="mt-auto">
                <div className="mb-3 flex items-center gap-2">
                  <span className="h-px w-6 bg-[#D28AFF]" />
                  <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#D28AFF]">
                    New
                  </span>
                </div>
                <h4 className="mb-0 text-xl font-bold leading-tight text-white">
                  Technology Gap Scanner
                </h4>
                <p className="mb-0 mt-2 max-w-none text-xs leading-relaxed text-white/70">
                  Nine questions, one honest read on where your stack leaks time.
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-white">
                  Start the Scan <ArrowRight className="h-3 w-3" />
                </span>
              </div>
            </div>
          </div>
        </div>
        <Note>
          Left to right: the <strong className="text-foreground">stat card</strong> (a number is the
          headline), the <strong className="text-foreground">quote card</strong> (the only template
          that goes light, so quotes stand apart in a feed), and the{' '}
          <strong className="text-foreground">announcement</strong> (plate + scrim + the same
          eyebrow/headline/CTA stack as a banner).
        </Note>
      </div>

      {/* Rules */}
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { t: 'Lockup, every time', b: 'White lockup top-left on dark, full colour on the light quote card. Never a bare mark on a post.' },
          { t: 'One CTA', b: 'A single violet pill, and only when there is somewhere to go. Posts without a destination get no button.' },
          { t: 'Type, not stickers', b: 'Hierarchy is carried by weight and size. No emoji in headlines, no outline fonts, no drop shadows on type.' },
          { t: 'The hairline', b: 'The 3 px cyan→violet→orchid bar is the cheapest brand cue there is. Use it on every dark template.' },
        ].map((r) => (
          <Panel key={r.t} className="p-5">
            <h4 className="mb-0 text-sm font-semibold text-foreground">{r.t}</h4>
            <p className="mb-0 mt-2 max-w-none text-xs leading-relaxed text-muted-foreground">{r.b}</p>
          </Panel>
        ))}
      </div>
    </Section>
  )
}

/* ══════════════════════════════════════════════════════════════════════════
   13 · Banner concepts
   ══════════════════════════════════════════════════════════════════════════ */

export function BannersSection({ id, num }: Props) {
  return (
    <Section
      id={id}
      num={num}
      title="Banner concepts"
      source="public/brand/banners/ · scripts/brand/banner.mjs"
      lede={
        <>
          Four finished ads, not four photographs. Each carries the whole stack — lockup, eyebrow,
          headline, description, a time-bounded offer and a CTA — set in real Geist outlines on a
          plate generated for that exact composition. The plates reserve their negative space, so
          the subject and the type never fight.
        </>
      }
    >
      <div className="space-y-8">
        {assets.banners.map((b: any) => (
          <Panel key={b.id} padded={false}>
            <div className="grid lg:grid-cols-[1fr_20rem]">
              <div className="bg-[#0D0B1A] p-4 sm:p-6">
                <div
                  className="relative mx-auto w-full overflow-hidden rounded-lg"
                  style={{ aspectRatio: `${b.width} / ${b.height}`, maxWidth: b.height > b.width ? '22rem' : '100%' }}
                >
                  <Image
                    src={b.src}
                    alt={b.content.headline.replace(/\n/g, ' ')}
                    fill
                    className="object-contain"
                    sizes="(max-width:1024px) 100vw, 60vw"
                  />
                </div>
              </div>
              <div className="border-t border-border/60 p-5 lg:border-l lg:border-t-0">
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-primary/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-primary">
                    {b.ratio}
                  </span>
                  <span className="font-mono text-[10px] text-muted-foreground">
                    {b.width} × {b.height}
                  </span>
                </div>
                <h4 className="mb-0 mt-3 text-sm font-semibold text-foreground">{b.label}</h4>

                <dl className="mt-4 space-y-2.5 text-xs">
                  {[
                    ['Eyebrow', b.content.eyebrow],
                    ['Headline', b.content.headline.replace(/\n/g, ' / ')],
                    ['Description', b.content.body],
                    ['Offer', b.content.offer],
                    ['CTA', b.content.cta],
                  ].map(([k, v]) => (
                    <div key={k as string}>
                      <dt className="text-[10px] uppercase tracking-wider text-muted-foreground/70">{k}</dt>
                      <dd className="mt-0.5 leading-relaxed text-foreground/80">{v}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-5 flex flex-wrap gap-2">
                  <DownloadLink href={b.src} label="PNG" meta={formatBytes(b.bytes)} primary />
                  <DownloadLink href={b.plate} label="Plate only" />
                </div>
              </div>
            </div>
          </Panel>
        ))}
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {[
          { t: 'The offer is not optional', b: 'Every banner names something free and time-bounded — a 45-minute review, a scan, a 30-day milestone. A banner without an offer is a wallpaper.' },
          { t: 'One CTA, verb first', b: '“Get a Quote”, “Book a Call”, “Start the Scan”. Two buttons on a banner halves both.' },
          { t: 'Type never over subject', b: 'The plate is prompted with a reserved area; the scrim only deepens it. If type has to sit on detail, the plate is wrong — regenerate it.' },
        ].map((r) => (
          <Panel key={r.t} className="p-5">
            <h4 className="mb-0 text-sm font-semibold text-foreground">{r.t}</h4>
            <p className="mb-0 mt-2 max-w-none text-xs leading-relaxed text-muted-foreground">{r.b}</p>
          </Panel>
        ))}
      </div>
    </Section>
  )
}

/* ══════════════════════════════════════════════════════════════════════════
   14 · Social formats & adaptation
   ══════════════════════════════════════════════════════════════════════════ */

/** Story UI keep-outs, in px on a 1080 × 1920 canvas. */
const STORY_SAFE = { top: 250, bottom: 250, side: 64, height: 1920 }

export function FormatsSection({ id, num }: Props) {
  const [guides, setGuides] = React.useState(true)

  return (
    <Section
      id={id}
      num={num}
      title="Social formats & adaptation"
      source="public/brand/social/"
      lede={
        <>
          One campaign, four canvases, four different layouts. Nothing here is a centre crop of
          anything else: the plate is regenerated per ratio, the headline is re-broken, the body copy
          is shortened or restored, and the stack is re-anchored. A crop would have thrown away the
          CTA on at least two of these.
        </>
      }
    >
      <div className="mb-6 flex items-center gap-3">
        <button
          type="button"
          onClick={() => setGuides((g) => !g)}
          className={cn(
            'inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors',
            guides
              ? 'border-primary/40 bg-primary/10 text-primary'
              : 'border-border bg-card text-muted-foreground hover:text-foreground'
          )}
        >
          <Shapes className="h-3.5 w-3.5" />
          {guides ? 'Hide safe zones' : 'Show safe zones'}
        </button>
        <span className="text-xs text-muted-foreground">
          Story keep-outs: top {STORY_SAFE.top} px, bottom {STORY_SAFE.bottom} px
        </span>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {assets.social.map((s: any) => {
          const isStory = s.height === 1920
          return (
            <Panel key={s.id} padded={false} className="flex flex-col">
              <div className="relative bg-[#0D0B1A]" style={{ aspectRatio: `${s.width} / ${s.height}` }}>
                <Image
                  src={s.src}
                  alt={s.label}
                  fill
                  className="object-cover"
                  sizes="(max-width:640px) 100vw, (max-width:1280px) 50vw, 25vw"
                />
                {guides && isStory && (
                  <>
                    <div
                      className="absolute inset-x-0 top-0 border-b border-dashed border-red-400/70 bg-red-500/20"
                      style={{ height: `${(STORY_SAFE.top / STORY_SAFE.height) * 100}%` }}
                    >
                      <span className="absolute bottom-1 left-1.5 text-[8px] font-semibold uppercase tracking-wider text-red-200">
                        platform UI
                      </span>
                    </div>
                    <div
                      className="absolute inset-x-0 bottom-0 border-t border-dashed border-red-400/70 bg-red-500/20"
                      style={{ height: `${(STORY_SAFE.bottom / STORY_SAFE.height) * 100}%` }}
                    >
                      <span className="absolute left-1.5 top-1 text-[8px] font-semibold uppercase tracking-wider text-red-200">
                        caption / CTA UI
                      </span>
                    </div>
                  </>
                )}
                {guides && !isStory && (
                  <div className="absolute inset-[6%] border border-dashed border-accent/60">
                    <span className="absolute -top-4 left-0 text-[8px] font-semibold uppercase tracking-wider text-accent">
                      margin
                    </span>
                  </div>
                )}
              </div>
              <div className="flex flex-1 flex-col p-4">
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-primary/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-primary">
                    {s.ratio}
                  </span>
                </div>
                <h4 className="mb-0 mt-2 text-xs font-semibold text-foreground">{s.label}</h4>
                <p className="mb-0 mt-1.5 max-w-none text-[11px] leading-relaxed text-muted-foreground">
                  {s.note}
                </p>
                <DownloadLink className="mt-auto pt-4" href={s.src} label="PNG" meta={formatBytes(s.bytes)} />
              </div>
            </Panel>
          )
        })}
      </div>

      <Panel className="mt-8 p-6">
        <SubHead>What changes between formats</SubHead>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[38rem] border-collapse text-left">
            <thead>
              <tr className="bg-secondary/40">
                {['', '1080²', '1080 × 1350', '1080 × 1920', '1200 × 628'].map((h) => (
                  <th key={h} className="px-3 py-2.5 text-[11px] font-semibold text-foreground">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="font-mono text-[11px] text-muted-foreground">
              {[
                ['Plate', '1:1 render', '4:5 render', '9:16 render', '16:9 render'],
                ['Anchor', 'bottom', 'bottom', 'bottom + 270', 'left, centred'],
                ['Headline', '54 px', '64 px', '72 px', '46 px'],
                ['Body', 'one line', 'full', 'full', 'trimmed'],
                ['Column', '700 px', '900 px', '900 px', '520 px'],
              ].map((row) => (
                <tr key={row[0]} className="border-t border-border/50">
                  <td className="px-3 py-2 font-sans text-[11px] font-medium text-foreground">{row[0]}</td>
                  {row.slice(1).map((cell, i) => (
                    <td key={i} className="px-3 py-2">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Note>
          The rule of thumb: as the canvas gets taller, the headline grows and the body returns. As
          it gets wider, the column narrows and the body is cut. Never scale the whole stack — the
          CTA has a minimum tap target regardless of canvas.
        </Note>
      </Panel>
    </Section>
  )
}

/* ══════════════════════════════════════════════════════════════════════════
   15 · AI visual guidelines
   ══════════════════════════════════════════════════════════════════════════ */

export function AiSection({ id, num }: Props) {
  const [openId, setOpenId] = React.useState<string>(ai.templates[0].id)

  return (
    <Section
      id={id}
      num={num}
      title="AI visual guidelines"
      source="lib/brand/ai-prompts.json"
      lede={
        <>
          Every plate on this page came out of {ai.meta.tool} on{' '}
          <code className="rounded bg-secondary/60 px-1 font-mono text-[0.85em]">{ai.meta.model}</code>{' '}
          at {ai.meta.resolution}, using one of the four templates below. {ai.meta.note}
        </>
      }
    >
      {/* Palette to quote */}
      <SubHead meta="quote these hex codes verbatim">Palette for prompts</SubHead>
      <div className="grid gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {Object.entries(ai.palette).map(([name, hex]) => (
          <Copy key={name} value={hex as string} className="block w-full">
            <div className="rounded-lg border border-border bg-card p-2.5">
              <span className="mb-2 block h-10 rounded-md ring-1 ring-inset ring-black/10" style={{ backgroundColor: hex as string }} />
              <span className="block font-mono text-[11px] font-semibold text-foreground">{hex as string}</span>
              <span className="block text-[10px] capitalize text-muted-foreground">{name}</span>
            </div>
          </Copy>
        ))}
      </div>

      {/* Rules */}
      <div className="mt-10">
        <SubHead meta="hard-won">Rules</SubHead>
        <div className="grid gap-3 md:grid-cols-2">
          {ai.rules.map((r, i) => (
            <div key={i} className="flex gap-3 rounded-xl border border-border bg-card p-4">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 font-mono text-[10px] font-bold text-primary">
                {i + 1}
              </span>
              <p className="mb-0 max-w-none text-xs leading-relaxed text-foreground/80">{r}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Templates */}
      <div className="mt-10">
        <SubHead meta={`${ai.templates.length} templates`}>Prompt templates</SubHead>
        <div className="space-y-3">
          {ai.templates.map((t) => {
            const open = openId === t.id
            return (
              <Panel key={t.id} padded={false}>
                <button
                  type="button"
                  onClick={() => setOpenId(open ? '' : t.id)}
                  className="flex w-full items-start justify-between gap-4 p-5 text-left"
                >
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-foreground">{t.name}</span>
                    <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">{t.use}</span>
                    <span className="mt-2.5 flex flex-wrap gap-1.5">
                      {t.aspectRatios.map((r) => (
                        <span key={r} className="rounded bg-secondary/70 px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                          {r}
                        </span>
                      ))}
                      {t.variables.map((v) => (
                        <span key={v} className="rounded bg-primary/10 px-1.5 py-0.5 font-mono text-[10px] text-primary">
                          {v}
                        </span>
                      ))}
                    </span>
                  </span>
                  <span
                    className={cn(
                      'shrink-0 rounded-lg border border-border px-2.5 py-1 text-[11px] font-medium text-muted-foreground transition-colors',
                      open && 'border-primary/40 bg-primary/10 text-primary'
                    )}
                  >
                    {open ? 'Hide' : 'Show'}
                  </span>
                </button>
                {open && (
                  <div className="border-t border-border/60 p-5">
                    <CodeBlock code={t.prompt} maxHeight="20rem" />
                  </div>
                )}
              </Panel>
            )
          })}
        </div>
        <div className="mt-4">
          <DownloadLink href="/brand/AI-PROMPTS.md" label="AI-PROMPTS.md" primary />
        </div>
      </div>
    </Section>
  )
}

/* ══════════════════════════════════════════════════════════════════════════
   16 · Do / Don't
   ══════════════════════════════════════════════════════════════════════════ */

export function DosDontsSection({ id, num }: Props) {
  return (
    <Section
      id={id}
      num={num}
      title="Do & don’t"
      lede={
        <>
          The failure modes that actually happen, side by side with the fix. Every example below is
          rendered with real classes and real assets — the wrong ones are wrong on purpose.
        </>
      }
    >
      {/* Colour */}
      <SubHead>Colour</SubHead>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Verdict ok title="One violet for action" note="A single primary carries every CTA. The eye learns it in one screen and trusts it afterwards.">
          <div className="flex w-full flex-col items-center gap-3">
            <button type="button" className="btn-primary text-sm">Get a Quote</button>
            <span className="text-xs text-muted-foreground">and nothing else violet</span>
          </div>
        </Verdict>
        <Verdict ok={false} title="Rainbow CTAs" note="Colour that changes per button means colour no longer means anything. Cyan is a counterweight, not a second CTA.">
          <div className="flex w-full flex-wrap items-center justify-center gap-2">
            <span className="rounded-full bg-primary px-4 py-2 text-xs font-semibold text-white">Quote</span>
            <span className="rounded-full bg-accent px-4 py-2 text-xs font-semibold text-white">Call</span>
            <span className="rounded-full bg-emerald-500 px-4 py-2 text-xs font-semibold text-white">Scan</span>
          </div>
        </Verdict>
        <Verdict ok title="Tint for surfaces" note="Backgrounds use the primary at 10%. It reads as belonging without competing with type.">
          <div className="flex w-full items-center gap-3 rounded-lg bg-primary/10 p-4">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/20 text-primary">
              <Palette className="h-4 w-4" />
            </span>
            <span className="text-xs text-foreground">bg-primary/10</span>
          </div>
        </Verdict>
        <Verdict ok={false} title="Solid violet panels" note="Full-strength primary as a large surface kills contrast for everything inside it and buries the actual CTA.">
          <div className="flex w-full items-center justify-center rounded-lg bg-primary p-6">
            <span className="rounded-full bg-white/20 px-4 py-2 text-xs font-semibold text-white/70">
              Where is the button?
            </span>
          </div>
        </Verdict>
      </div>

      {/* Typography */}
      <div className="mt-10">
        <SubHead>Typography</SubHead>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <Verdict ok title="Weight for hierarchy" note="Bold at a larger size, regular at a smaller one. Two decisions, unambiguous result.">
            <div className="w-full">
              <div className="text-xl font-bold leading-tight text-foreground">Systems that hold</div>
              <div className="mt-1.5 text-xs text-muted-foreground">Custom software and integrations.</div>
            </div>
          </Verdict>
          <Verdict ok={false} title="All-caps body copy" note="Tracking-out belongs to the eyebrow only. A whole sentence in caps loses word shapes and reads slower.">
            <div className="w-full">
              <div className="text-xs uppercase tracking-[0.2em] text-foreground">
                Custom software and integrations built by senior engineers
              </div>
            </div>
          </Verdict>
          <Verdict ok title="Gradient on one line" note="The gradient utilities are for a single headline line, where the sweep is legible as a sweep.">
            <div className="gradient-text-purple text-2xl font-bold tracking-tight">Built to last</div>
          </Verdict>
          <Verdict ok={false} title="Gradient on paragraphs" note="Clipped gradient text at body size destroys contrast and fails every accessibility check.">
            <div className="gradient-text text-xs leading-relaxed">
              We build custom software, automation systems and AI-driven infrastructure for growing
              businesses across the United States.
            </div>
          </Verdict>
        </div>
      </div>

      {/* Logo */}
      <div className="mt-10">
        <SubHead>Logo</SubHead>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <Verdict ok title="Clear space respected" note="A margin of one mark-height on every side. The lockup gets room to be a logo.">
            <div className="flex w-full items-center justify-center rounded-lg bg-white p-8">
              <Image src="/brand/logo/syntecho-logo.svg" alt="" width={162} height={65} className="h-7 w-auto" />
            </div>
          </Verdict>
          <Verdict ok={false} title="Crowded and boxed" note="Type, rules and edges inside the clear space turn the lockup into part of a busy graphic.">
            <div className="flex w-full items-center gap-1.5 rounded-lg bg-white p-1">
              <span className="text-[9px] font-bold text-slate-900">SINCE 2019 —</span>
              <Image src="/brand/logo/syntecho-logo.svg" alt="" width={162} height={65} className="h-6 w-auto" />
              <span className="text-[9px] font-bold text-slate-900">— USA</span>
            </div>
          </Verdict>
          <Verdict ok title="Knockout on imagery" note="On a photograph, the white lockup over a scrim. Legible at every crop.">
            <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-lg">
              <Image src="/brand/banners/plates/preview/plate-16x9-infrastructure.webp" alt="" fill className="object-cover" sizes="240px" />
              <div className="absolute inset-0 bg-[#0D0B1A]/55" />
              <Image src="/brand/logo/syntecho-logo-white.svg" alt="" width={162} height={65} className="relative h-7 w-auto" />
            </div>
          </Verdict>
          <Verdict ok={false} title="Full colour, no scrim" note="The mark's purples vanish into a violet-lit photograph and the wordmark loses its edges.">
            <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-lg">
              <Image src="/brand/banners/plates/preview/plate-1x1-abstract.webp" alt="" fill className="object-cover" sizes="240px" />
              <Image src="/brand/logo/syntecho-logo.svg" alt="" width={162} height={65} className="relative h-7 w-auto" />
            </div>
          </Verdict>
        </div>
      </div>

      {/* Banners & AI */}
      <div className="mt-10">
        <SubHead>Banners &amp; AI imagery</SubHead>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <Verdict ok title="Type in reserved space" note="The plate was prompted with an empty side. Type lands there, the subject keeps its detail.">
            <div className="relative h-full w-full overflow-hidden rounded-lg">
              <Image src="/brand/banners/plates/preview/plate-16x9-infrastructure.webp" alt="" fill className="object-cover" sizes="240px" />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg, rgba(13,11,26,.94), rgba(13,11,26,.4) 55%, transparent)' }} />
              <div className="absolute inset-y-0 left-0 flex w-2/3 flex-col justify-center p-4">
                <span className="text-sm font-bold leading-tight text-white">Systems that hold</span>
                <span className="mt-2 w-fit rounded-full bg-primary px-3 py-1 text-[10px] font-semibold text-white">
                  Get a Quote
                </span>
              </div>
            </div>
          </Verdict>
          <Verdict ok={false} title="Type across the subject" note="No scrim, type over detail. Unreadable at thumbnail size, which is where most of these are seen.">
            <div className="relative h-full w-full overflow-hidden rounded-lg">
              <Image src="/brand/banners/plates/preview/plate-16x9-infrastructure.webp" alt="" fill className="object-cover" sizes="240px" />
              <div className="absolute inset-0 flex items-center justify-end p-4">
                <span className="text-right text-sm font-bold leading-tight text-white">
                  Systems that hold when you scale
                </span>
              </div>
            </div>
          </Verdict>
          <Verdict ok title="Eyes open, into the lens" note="Prompt it explicitly. A confident open gaze is the difference between a portrait and an artefact.">
            <div className="relative h-full w-full overflow-hidden rounded-lg">
              <Image src="/brand/banners/plates/preview/plate-1x1-portrait.webp" alt="" fill className="object-cover object-[70%_25%]" sizes="240px" />
            </div>
          </Verdict>
          <Verdict ok={false} title="Generated lettering" note="Never let the model render text. It cannot be corrected, it is never the brand typeface, and it is usually misspelled.">
            <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-lg bg-[#0D0B1A]">
              <Image src="/brand/banners/plates/preview/plate-9x16-abstract.webp" alt="" fill className="object-cover opacity-70" sizes="240px" />
              <span
                className="relative text-lg font-black italic tracking-tight text-white/90"
                style={{ fontFamily: 'Georgia, serif', textShadow: '2px 2px 0 rgba(0,0,0,.6)' }}
              >
                SYNTHECO
              </span>
            </div>
          </Verdict>
        </div>
      </div>
    </Section>
  )
}

/* ══════════════════════════════════════════════════════════════════════════
   17 · Brand asset download centre
   ══════════════════════════════════════════════════════════════════════════ */

const PNG_SIZES = [128, 256, 512, 1024, 2048]

export function DownloadsSection({ id, num }: Props) {
  return (
    <Section
      id={id}
      num={num}
      title="Brand asset download centre"
      source="public/brand/"
      lede={
        <>
          Every link on this page points at a file that was actually generated — the manifest this
          section renders from is written by the build script, so a missing asset would mean a
          missing card, never a dead link.
        </>
      }
    >
      {/* Full kit */}
      <div className="relative overflow-hidden rounded-2xl border border-primary/30 bg-[#0D0B1A] p-8 md:p-10">
        <div className="grid-pattern absolute inset-0 opacity-[0.15]" />
        <div
          className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full opacity-25 blur-[110px]"
          style={{ background: 'radial-gradient(circle, #7C3AED, transparent 70%)' }}
        />
        <div className="relative flex flex-wrap items-center gap-8">
          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-primary/20 text-primary">
            <Package className="h-7 w-7" />
          </span>
          <div className="min-w-0 flex-1">
            <h3 className="mb-0 text-2xl font-bold tracking-tight text-white">Full brand kit</h3>
            <p className="mb-0 mt-2 max-w-xl text-sm leading-relaxed text-white/70">
              Logos, favicons, design tokens, all four banner concepts, every social adaptation, the
              background plates and the AI prompt guide — one archive, {assets.kit.count ?? ''}
              {assets.kit.count ? ' files' : ''}.
            </p>
          </div>
          <a
            href={assets.kit.src}
            download
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-primary/90 hover:-translate-y-0.5"
          >
            Download ZIP
            <span className="font-mono text-xs font-normal opacity-70">{formatBytes(assets.kit.bytes)}</span>
          </a>
        </div>
      </div>

      {/* Packages */}
      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        <Panel className="p-6">
          <PackageHead icon={<ImageIcon className="h-4 w-4" />} title="Logo package" note="SVG + PNG, three tones, lockup and mark" />
          <div className="mt-4 space-y-4">
            {[
              { slug: 'syntecho-logo', label: 'Lockup — full colour' },
              { slug: 'syntecho-logo-white', label: 'Lockup — white' },
              { slug: 'syntecho-logo-ink', label: 'Lockup — ink' },
              { slug: 'syntecho-mark', label: 'Mark — full colour' },
              { slug: 'syntecho-mark-white', label: 'Mark — white' },
              { slug: 'syntecho-mark-ink', label: 'Mark — ink' },
            ].map((v) => (
              <div key={v.slug}>
                <div className="mb-1.5 text-[11px] font-medium text-foreground/70">{v.label}</div>
                <div className="flex flex-wrap gap-1.5">
                  <DownloadLink href={`/brand/logo/${v.slug}.svg`} label="SVG" />
                  {PNG_SIZES.map((s) => (
                    <DownloadLink key={s} href={`/brand/logo/png/${v.slug}-${s}.png`} label={String(s)} />
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-5 border-t border-border/60 pt-4">
            <DownloadLink href="/brand/logo/CLEARSPACE.txt" label="CLEARSPACE.txt — construction notes" />
          </div>
        </Panel>

        <div className="space-y-4">
          <Panel className="p-6">
            <PackageHead icon={<Shapes className="h-4 w-4" />} title="Favicons & app icons" note="Generated from the mark on the ink tile" />
            <div className="mt-4 flex flex-wrap gap-1.5">
              {[
                'icon.svg', 'favicon.ico', 'favicon-16.png', 'favicon-32.png', 'favicon-48.png',
                'apple-touch-icon-180.png', 'icon-192.png', 'icon-512.png',
                'mark-transparent-192.png', 'mark-transparent-512.png',
              ].map((f) => (
                <DownloadLink key={f} href={`/brand/favicon/${f}`} label={f} />
              ))}
            </div>
          </Panel>

          <Panel className="p-6">
            <PackageHead icon={<FileJson className="h-4 w-4" />} title="Design tokens" note="Generated from app/globals.css" />
            <div className="mt-4 flex flex-wrap gap-1.5">
              <DownloadLink href="/brand/tokens/design-tokens.css" label="design-tokens.css" primary />
              <DownloadLink href="/brand/tokens/design-tokens.json" label="design-tokens.json" primary />
            </div>
          </Panel>

          <Panel className="p-6">
            <PackageHead icon={<Palette className="h-4 w-4" />} title="Reference docs" note="Written by the generator" />
            <div className="mt-4 flex flex-wrap gap-1.5">
              <DownloadLink href="/brand/AI-PROMPTS.md" label="AI-PROMPTS.md" />
              <DownloadLink href="/brand/README.txt" label="README.txt" />
              <DownloadLink href="/brand/banners/MANIFEST.txt" label="MANIFEST.txt" />
            </div>
          </Panel>
        </div>
      </div>

      {/* Banners + social */}
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Panel className="p-6">
          <PackageHead icon={<ImageIcon className="h-4 w-4" />} title="Banner concepts" note={`${assets.banners.length} finished ads`} />
          <div className="mt-4 space-y-2">
            {assets.banners.map((b: any) => (
              <div key={b.id} className="flex items-center gap-3">
                <div className="relative h-10 w-16 shrink-0 overflow-hidden rounded-md bg-[#0D0B1A]">
                  <Image src={b.src} alt="" fill className="object-cover" sizes="64px" />
                </div>
                <span className="min-w-0 flex-1 truncate text-[11px] text-foreground/70">{b.label}</span>
                <DownloadLink href={b.src} label={b.ratio} meta={formatBytes(b.bytes)} />
              </div>
            ))}
          </div>
          <div className="mt-4 border-t border-border/60 pt-4">
            <div className="mb-2 text-[11px] font-medium text-foreground/70">Background plates</div>
            <div className="flex flex-wrap gap-1.5">
              {assets.plates.map((p: any) => (
                <DownloadLink key={p.slug} href={p.src} label={p.slug.replace('plate-', '')} />
              ))}
            </div>
          </div>
        </Panel>

        <Panel className="p-6">
          <PackageHead icon={<ImageIcon className="h-4 w-4" />} title="Social banners" note={`${assets.social.length} formats, one campaign`} />
          <div className="mt-4 space-y-2">
            {assets.social.map((s: any) => (
              <div key={s.id} className="flex items-center gap-3">
                <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-md bg-[#0D0B1A]">
                  <Image src={s.src} alt="" fill className="object-cover" sizes="40px" />
                </div>
                <span className="min-w-0 flex-1 truncate text-[11px] text-foreground/70">{s.label}</span>
                <DownloadLink href={s.src} label={s.ratio} meta={formatBytes(s.bytes)} />
              </div>
            ))}
          </div>
        </Panel>
      </div>

      {/* Licence */}
      <Panel className="mt-4 p-6">
        <SubHead>Usage &amp; licence</SubHead>
        <ul className="mb-0 space-y-2 pl-0">
          {[
            'The logo, mark and colour palette are Syntecho property. Partners and press may use them unmodified; nobody may recolour, redraw or lock them up with another mark.',
            'Geist and Geist Mono ship under the SIL Open Font License and are loaded from Google Fonts by the app — the ZIP does not redistribute the font files.',
            'The background plates are generated imagery with no third-party rights attached. The editorial and platform photography in public/images is licensed for Syntecho use only.',
            'Regenerate rather than edit: every asset here is an output of the two scripts, so hand-edits are lost on the next run.',
          ].map((li) => (
            <li key={li} className="flex gap-2.5 text-xs leading-relaxed text-muted-foreground">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
              <span>{li}</span>
            </li>
          ))}
        </ul>
      </Panel>
    </Section>
  )
}

function PackageHead({ icon, title, note }: { icon: React.ReactNode; title: string; note: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-semibold text-foreground">{title}</span>
        <span className="block text-[11px] text-muted-foreground">{note}</span>
      </span>
    </div>
  )
}
