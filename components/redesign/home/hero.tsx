'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { ArrowRight, Check, Play, X } from 'lucide-react'
import MuxPlayer from '@mux/mux-player-react'
import { siHubspot, siOdoo, siStripe, siQuickbooks, siZapier } from 'simple-icons'
import { QuoteFormModal } from '@/components/quote-form-modal'

const MUX_PLAYBACK_ID = '02US7f7KvjI00O9mdLK3u9WkSWLib3YLzp8gInDJQdaOw'
const POSTER = `https://image.mux.com/${MUX_PLAYBACK_ID}/thumbnail.webp?width=1920&time=2`

const points = [
  'Custom software built for your exact workflows',
  'AI automation that removes repetitive manual work',
  'ERP and CRM integrations that connect all your tools',
  'Systems designed to scale as your business grows',
]

const stats = [
  { value: '50+', label: 'Projects delivered' },
  { value: '99%', label: 'Client satisfaction' },
  { value: '24/7', label: 'Support' },
  { value: '3x', label: 'Faster operations' },
]

type Node = { tag: string; name: string; metric: string; icon?: { path: string; hex: string }; core?: boolean }

const nodes: Node[] = [
  { tag: 'CRM', name: 'HubSpot', metric: 'New deal → order', icon: siHubspot },
  { tag: 'ERP', name: 'Odoo', metric: 'Order → fulfillment', icon: siOdoo },
  { tag: 'Core', name: 'Syntecho layer', metric: 'Rules, AI routing, sync', core: true },
  { tag: 'Billing', name: 'Stripe + QuickBooks', metric: 'Invoice → books', icon: siStripe },
  { tag: 'Ops', name: 'Zapier + alerts', metric: 'Exceptions → your team', icon: siZapier },
]

function BrandMark({ icon }: { icon: { path: string; hex: string } }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4" style={{ fill: `#${icon.hex}` }}>
      <path d={icon.path} />
    </svg>
  )
}

function SystemMap() {
  return (
    <div
      className="rd-in rounded-[20px] border p-4 backdrop-blur-xl md:p-6"
      style={{ ['--d' as string]: '0.7s', borderColor: 'var(--rd-line-dark)', background: 'rgba(20, 17, 42, 0.72)' }}
    >
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 pb-4 md:pb-6">
        <span className="font-mono text-[13px]" style={{ color: 'var(--rd-on-dark-3)' }}>
          System map · example setup
        </span>
        <span className="inline-flex items-center gap-2 text-[13px]" style={{ color: 'var(--rd-on-dark-2)' }}>
          <span className="rd-dot" aria-hidden="true" />
          All systems in sync
        </span>
      </div>

      <ol className="grid grid-cols-2 gap-3 lg:grid-cols-[1fr_24px_1fr_24px_1.15fr_24px_1fr_24px_1fr] lg:items-center lg:gap-0">
        {nodes.map((n, i) => (
          <li key={n.tag} className={`contents`}>
            <div
              className={`flex flex-col gap-3 rounded-[14px] p-4 ${n.core ? 'col-span-2 lg:col-span-1' : ''}`}
              style={
                n.core
                  ? { background: 'var(--rd-accent)', boxShadow: '0 0 0 1px rgba(255,255,255,0.18) inset' }
                  : { background: 'var(--rd-ink-2)', boxShadow: '0 0 0 1px var(--rd-line-dark) inset' }
              }
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[12px]" style={{ color: n.core ? 'rgba(255,255,255,0.75)' : 'var(--rd-on-dark-3)' }}>
                  {n.tag}
                </span>
                {n.icon ? (
                  <BrandMark icon={n.icon} />
                ) : (
                  <span className="h-3 w-3 bg-white" style={{ clipPath: 'polygon(0 0, 100% 50%, 0 100%, 28% 50%)' }} aria-hidden="true" />
                )}
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[15px] font-medium leading-tight text-white">{n.name}</span>
                <span className="text-[13px] leading-snug" style={{ color: n.core ? 'rgba(255,255,255,0.78)' : 'var(--rd-on-dark-3)' }}>
                  {n.metric}
                </span>
              </div>
            </div>
            {i < nodes.length - 1 && (
              <div className="rd-wire hidden lg:block" style={{ ['--d' as string]: `${i * 0.7}s` }} aria-hidden="true" />
            )}
          </li>
        ))}
      </ol>
    </div>
  )
}

function VideoModal({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 backdrop-blur-sm"
      style={{ background: 'rgba(8, 6, 18, 0.92)' }}
      role="dialog"
      aria-modal="true"
      aria-label="Syntecho overview video"
      onClick={onClose}
    >
      <button
        type="button"
        aria-label="Close video"
        onClick={onClose}
        className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
      >
        <X className="h-5 w-5" />
      </button>
      <div className="w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
        <MuxPlayer
          playbackId={MUX_PLAYBACK_ID}
          streamType="on-demand"
          autoPlay
          accentColor="#7c3aed"
          poster={POSTER}
          className="overflow-hidden rounded-2xl"
          style={{ width: '100%', aspectRatio: '16 / 9' }}
        />
      </div>
    </div>
  )
}

export function RdHero() {
  const [quoteOpen, setQuoteOpen] = useState(false)
  const [videoOpen, setVideoOpen] = useState(false)

  return (
    <section className="rd-dark relative overflow-hidden">
      {/* Scene */}
      <div className="rd-in-fade absolute inset-0" aria-hidden="true">
        <Image
          src="/images/home-redesign/hero.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[72%_30%] lg:object-[right_center]"
        />
        <div
          className="absolute inset-0 hidden lg:block"
          style={{ background: 'linear-gradient(90deg, #0d0b1a 0%, #0d0b1a 34%, rgba(13,11,26,0.55) 58%, rgba(13,11,26,0) 78%)' }}
        />
        <div
          className="absolute inset-0 lg:hidden"
          style={{ background: 'linear-gradient(180deg, rgba(13,11,26,0.35) 0%, rgba(13,11,26,0.82) 38%, #0d0b1a 62%)' }}
        />
        <div className="absolute inset-x-0 bottom-0 h-48" style={{ background: 'linear-gradient(180deg, rgba(13,11,26,0), #0d0b1a)' }} />
      </div>

      <div className="rd-container relative pt-[132px] pb-16 md:pt-[160px] md:pb-24">
        <div className="flex max-w-[760px] flex-col gap-6">
          <span className="rd-kicker rd-in" style={{ ['--d' as string]: '0.05s' }}>
            <span className="rd-shard" aria-hidden="true" />
            Custom software · AI automation · ERP · Integrations
          </span>

          <h1 className="rd-h1 rd-in text-white" style={{ ['--d' as string]: '0.12s' }}>
            Software development company in the United States, built for business growth
          </h1>

          <p className="rd-lead rd-in max-w-[560px]" style={{ ['--d' as string]: '0.22s', color: 'var(--rd-on-dark-2)' }}>
            We design and implement systems that automate operations, connect your tools, and give you full
            control over your business.
          </p>

          <div className="rd-in flex flex-col gap-3 pt-2 sm:flex-row sm:items-center" style={{ ['--d' as string]: '0.32s' }}>
            <button type="button" onClick={() => setQuoteOpen(true)} className="rd-btn rd-btn-primary">
              Get a free consultation
              <ArrowRight className="h-4 w-4" />
            </button>
            <button type="button" onClick={() => setVideoOpen(true)} className="rd-btn rd-btn-ghost">
              <Play className="h-4 w-4 fill-current" />
              Watch the overview
            </button>
          </div>
          <p className="rd-in text-[14px]" style={{ ['--d' as string]: '0.38s', color: 'var(--rd-on-dark-3)' }}>
            No credit card. A 30-minute call. A custom roadmap.
          </p>

          <ul className="rd-in grid gap-x-8 gap-y-3 pt-2 sm:grid-cols-2" style={{ ['--d' as string]: '0.45s' }}>
            {points.map((p) => (
              <li key={p} className="flex items-start gap-3 text-[15px] leading-snug" style={{ color: 'var(--rd-on-dark-2)' }}>
                <Check className="mt-0.5 h-4 w-4 flex-none" style={{ color: 'var(--rd-signal)' }} />
                {p}
              </li>
            ))}
          </ul>
        </div>

        <dl
          className="rd-in mt-14 grid grid-cols-2 gap-y-6 border-t pt-8 md:mt-20 md:grid-cols-4"
          style={{ ['--d' as string]: '0.55s', borderColor: 'var(--rd-line-dark)' }}
        >
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col gap-1">
              <dt className="order-2 text-[14px]" style={{ color: 'var(--rd-on-dark-3)' }}>
                {s.label}
              </dt>
              <dd className="order-1 text-[36px] font-medium leading-none tracking-[-0.03em] tabular-nums text-white md:text-[44px]">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-10 md:mt-14">
          <SystemMap />
        </div>
      </div>

      {videoOpen && <VideoModal onClose={() => setVideoOpen(false)} />}
      <QuoteFormModal isOpen={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </section>
  )
}
