'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, BadgeCheck, Building2, Clock3, Pause, Play, Quote } from 'lucide-react'
import { Reveal } from '@/components/redesign/motion'

type Story = {
  id: string
  name: string
  role: string
  company: string
  quote: string
  length: string
}

// Quotes are word for word from the recordings.
const STORIES: Story[] = [
  {
    id: 'marc',
    name: 'Marc LoPresti',
    role: 'CEO',
    company: 'Market Rebellion',
    quote: 'In a matter of days they assembled a team that was able to solve our technological problems.',
    length: '0:31',
  },
  {
    id: 'brandon',
    name: 'Brandon Dawson',
    role: 'CEO and Co-Founder',
    company: 'Cardone Ventures',
    quote: "Everything you said you're going to do, you do. You make it easy for my team.",
    length: '0:25',
  },
  {
    id: 'izach',
    name: 'Izach Porter',
    role: 'President & Managing Director',
    company: '10X Health | Cardone Ventures',
    quote: 'You guys took the time to understand how the business worked, how we drive revenue, what our products were.',
    length: '0:16',
  },
]

const src = (id: string) => `/video/testimonials/${id}.mp4`
const poster = (id: string) => `/images/testimonials/${id}.webp`

/** Second homepage block: client video testimonials as a stage + quote + thumbnail rail. */
export function RdTestimonials() {
  const [active, setActive] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const videoRef = useRef<HTMLVideoElement>(null)
  const touchX = useRef<number | null>(null)
  const story = STORIES[active]

  const go = (i: number, autoplay = false) => {
    const next = (i + STORIES.length) % STORIES.length
    videoRef.current?.pause()
    setActive(next)
    setProgress(0)
    setPlaying(autoplay)
  }

  // after switching, start the new clip only if the switch came from a play intent
  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    if (playing) v.play().catch(() => setPlaying(false))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active])

  const toggle = () => {
    const v = videoRef.current
    if (!v) return
    if (v.paused) {
      v.play().then(() => setPlaying(true)).catch(() => setPlaying(false))
    } else {
      v.pause()
      setPlaying(false)
    }
  }

  return (
    <section className="rd-white py-20 md:py-28" aria-roledescription="carousel" aria-label="Client video testimonials">
      <div className="rd-container flex flex-col gap-10 md:gap-14">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-16">
          <Reveal from="left" className="flex flex-col gap-5">
            <span className="rd-kicker">
              <span className="rd-shard" aria-hidden="true" />
              Client Testimonials
            </span>
            <h2 className="rd-h2">What Our Clients Say</h2>
          </Reveal>
          <Reveal from="right" className="flex flex-col items-start gap-5">
            <p className="rd-lead" style={{ color: 'var(--rd-text-2)' }}>
              Founders and executives we build for, on camera, in their own words.
            </p>
          </Reveal>
        </div>

        <Reveal from="up">
          <div className="grid gap-5 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:gap-6">
            {/* stage */}
            <div
              className="relative aspect-video overflow-hidden rounded-[24px] lg:aspect-auto lg:h-full lg:min-h-[400px]"
              style={{ background: '#08060f', boxShadow: '0 0 0 1px rgba(13,11,26,0.08), 0 40px 100px -40px rgba(45, 22, 110, 0.55)' }}
              onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
              onTouchEnd={(e) => {
                if (touchX.current === null) return
                const dx = e.changedTouches[0].clientX - touchX.current
                touchX.current = null
                if (Math.abs(dx) > 50) go(active + (dx < 0 ? 1 : -1))
              }}
            >
              <video
                key={story.id}
                ref={videoRef}
                className="absolute inset-0 h-full w-full object-cover"
                src={src(story.id)}
                poster={poster(story.id)}
                preload="none"
                playsInline
                controls={playing}
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                onTimeUpdate={(e) => {
                  const v = e.currentTarget
                  if (v.duration) setProgress(v.currentTime / v.duration)
                }}
                onEnded={() => go(active + 1)}
                aria-label={`Video testimonial from ${story.name}, ${story.role}, ${story.company}`}
              />
              {!playing && (
                <button
                  type="button"
                  onClick={toggle}
                  className="group absolute inset-0 block h-full w-full cursor-pointer text-left"
                  aria-label={`Play ${story.name}'s testimonial with sound`}
                >
                  <span
                    className="absolute inset-0"
                    style={{ background: 'linear-gradient(180deg, rgba(13,11,26,0) 45%, rgba(13,11,26,0.82) 100%)' }}
                  />
                  <span className="absolute inset-0 grid place-items-center">
                    <span className="grid h-[72px] w-[72px] place-items-center rounded-full bg-white/15 shadow-[0_0_0_1px_rgba(255,255,255,0.25)_inset] backdrop-blur-md transition-all duration-500 group-hover:scale-105 group-hover:bg-[#7c3aed]">
                      <Play className="ml-1 h-7 w-7 fill-white text-white" />
                    </span>
                  </span>
                  <span className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4 md:bottom-6 md:left-6 md:right-6">
                    <span className="flex flex-col gap-1">
                      <span className="text-[18px] font-medium leading-tight text-white md:text-[20px]">{story.name}</span>
                      <span className="text-[13px] leading-snug text-white/70">
                        {story.role}, {story.company}
                      </span>
                    </span>
                    <span className="inline-flex flex-none items-center gap-1.5 rounded-full bg-white/12 px-3 py-1.5 font-mono text-[12px] text-white backdrop-blur-md">
                      <Clock3 className="h-3.5 w-3.5" />
                      {story.length}
                    </span>
                  </span>
                </button>
              )}
            </div>

            {/* quote panel */}
            <div className="rd-card rd-card-light flex flex-col justify-between gap-6 p-6 md:p-7" aria-live="polite">
              <div className="flex flex-col gap-6">
                <span className="rd-icon h-12 w-12" aria-hidden="true">
                  <Quote className="h-5 w-5" style={{ color: '#a78bfa' }} />
                </span>
                <blockquote key={story.id} className="rd-in text-[20px] font-medium leading-[1.4] tracking-[-0.01em] md:text-[23px]" style={{ color: 'var(--rd-text)' }}>
                  “{story.quote}”
                </blockquote>
                <div className="flex flex-col gap-3">
                  <div>
                    <div className="text-[16px] font-medium" style={{ color: 'var(--rd-text)' }}>{story.name}</div>
                    <div className="text-[14px]" style={{ color: 'var(--rd-text-3)' }}>{story.role}</div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px]" style={{ background: '#f4f1fe', color: 'var(--rd-accent)' }}>
                      <Building2 className="h-3.5 w-3.5" />
                      {story.company}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px]" style={{ background: '#e8fbfb', color: '#0a8f8f' }}>
                      <BadgeCheck className="h-3.5 w-3.5" />
                      Verified client
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 border-t pt-5" style={{ borderColor: 'var(--rd-line)' }}>
                <span className="font-mono text-[13px]" style={{ color: 'var(--rd-text-3)' }}>
                  <span style={{ color: 'var(--rd-text)' }}>{String(active + 1).padStart(2, '0')}</span> / {String(STORIES.length).padStart(2, '0')}
                </span>
                <div className="flex gap-2">
                  <button type="button" onClick={() => go(active - 1)} aria-label="Previous testimonial" className="rd-btn rd-btn-outline rd-btn-sm !h-11 !w-11 !px-0">
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button type="button" onClick={() => go(active + 1)} aria-label="Next testimonial" className="rd-btn rd-btn-ink rd-btn-sm !h-11 !w-11 !px-0">
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* rail */}
        <Reveal from="up" className="-mt-4 md:-mt-8">
          <div className="rd-team-track -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 md:mx-0 md:grid md:grid-cols-3 md:gap-4 md:overflow-visible md:px-0">
            {STORIES.map((s, i) => {
              const on = i === active
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => (on ? toggle() : go(i, true))}
                  aria-current={on || undefined}
                  aria-label={`${s.name}, ${s.company}`}
                  className="rd-card rd-card-light group flex w-[78%] flex-none snap-start items-center gap-4 overflow-hidden p-3 text-left md:w-auto"
                  style={on ? { borderColor: '#b9a5f5', boxShadow: '0 18px 40px -24px rgba(45, 22, 110, 0.35)' } : undefined}
                >
                  <span className="relative aspect-video w-[112px] flex-none overflow-hidden rounded-[10px]" style={{ background: '#08060f' }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={poster(s.id)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <span className="absolute inset-0 grid place-items-center bg-black/25">
                      {on && playing ? <Pause className="h-4 w-4 fill-white text-white" /> : <Play className="ml-0.5 h-4 w-4 fill-white text-white" />}
                    </span>
                  </span>
                  <span className="flex min-w-0 flex-col gap-0.5">
                    <span className="truncate text-[15px] font-medium" style={{ color: 'var(--rd-text)' }}>{s.name}</span>
                    <span className="truncate text-[13px]" style={{ color: 'var(--rd-text-3)' }}>{s.company}</span>
                    <span className="font-mono text-[12px]" style={{ color: on ? 'var(--rd-accent)' : 'var(--rd-text-3)' }}>{s.length}</span>
                  </span>
                  <span className="absolute inset-x-0 bottom-0 h-[3px]" style={{ background: on ? 'rgba(124,58,237,0.12)' : 'transparent' }} aria-hidden="true">
                    <span className="block h-full transition-[width] duration-300 ease-linear" style={{ width: on ? `${progress * 100}%` : '0%', background: 'var(--rd-accent)' }} />
                  </span>
                </button>
              )
            })}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
