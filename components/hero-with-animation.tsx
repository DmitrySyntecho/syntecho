'use client'

import type { ReactNode } from 'react'
import { useState } from 'react'
import { usePathname } from 'next/navigation'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'
import { QuoteFormModal } from '@/components/quote-form-modal'
import { Breadcrumbs, type Crumb } from '@/components/breadcrumbs'
import { slugToLabel } from '@/lib/locations'

type AnimationType = 'code' | 'ai' | 'mobile' | 'cloud' | 'data' | 'erp' | 'web' | 'system'

interface HeroWithAnimationProps {
  title: string
  description: string
  badge?: string
  bullets?: string[]
  microcopy?: string
  primaryCTA?: {
    text: string
    href?: string
  }
  // secondaryCTA kept in interface for backward compat but no longer rendered
  secondaryCTA?: {
    text: string
    href: string
  }
  animationType: AnimationType
  sideContent?: ReactNode
}

export function HeroWithAnimation({
  title,
  description,
  badge,
  bullets,
  microcopy = 'No credit card required. Free consultation.',
  primaryCTA = { text: 'Get a Free Consultation' },
  animationType,
  sideContent,
}: HeroWithAnimationProps) {
  const [modalOpen, setModalOpen] = useState(false)
  const pathname = usePathname() || '/'

  // Breadcrumb: Syntecho > [path segments]. Last segment is the current page.
  const segments = pathname.split('/').filter(Boolean)
  const crumbs: Crumb[] = [
    { label: 'Syntecho', href: '/' },
    ...segments.map((seg, i) => ({
      label: slugToLabel(seg),
      href: i < segments.length - 1 ? `/${segments.slice(0, i + 1).join('/')}` : undefined,
    })),
  ]

  return (
    <section className="relative overflow-hidden pt-28 pb-20 lg:pt-36 lg:pb-28">
      <div className="pointer-events-none absolute inset-0">
        <div className="grid-pattern absolute inset-0" />
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse 70% 50% at 50% 40%, oklch(0.58 0.23 290 / 0.15) 0%, transparent 70%)',
          }}
        />
      </div>
      <div className="relative mx-auto max-w-7xl px-6">
        <FadeIn>
          <Breadcrumbs items={crumbs} />
        </FadeIn>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Left: Copy */}
          <div className="flex flex-col gap-5">
            <FadeIn>
              {badge ? (
                <div className="mb-3 inline-flex w-fit rounded-full border border-primary/15 bg-primary/8 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-primary">
                  {badge}
                </div>
              ) : null}
              <h1 className="text-4xl md:text-5xl lg:text-[3.2rem] font-bold text-foreground text-balance leading-[1.1] tracking-tight">
                {title}
              </h1>
            </FadeIn>
            <FadeIn delay={100}>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
                {description}
              </p>
            </FadeIn>
            {bullets && bullets.length > 0 && (
              <FadeIn delay={180}>
                <ul className="space-y-2.5">
                  {bullets.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm text-foreground/70">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </FadeIn>
            )}
            <FadeIn delay={bullets && bullets.length > 0 ? 260 : 180}>
              <div className="pt-2">
                <button
                  onClick={() => setModalOpen(true)}
                  className="btn-primary gap-2"
                >
                  {primaryCTA.text}
                  <ArrowRight className="h-5 w-5" />
                </button>
                <p className="microcopy">{microcopy}</p>
              </div>
            </FadeIn>
          </div>

          {/* Right: Animation */}
          <div className="flex flex-col gap-6">
            <FadeIn delay={0.2} className="relative flex items-center justify-center">
              <HeroAnimation type={animationType} />
            </FadeIn>
            {sideContent ? <FadeIn delay={0.28}>{sideContent}</FadeIn> : null}
          </div>
        </div>
      </div>

      <QuoteFormModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </section>
  )
}

/**
 * Individual animation components for different hero types
 */

function HeroAnimation({ type }: { type: AnimationType }) {
  switch (type) {
    case 'ai':
      return <AIAnimation />
    case 'code':
      return <CodeAnimation />
    case 'mobile':
      return <MobileAnimation />
    case 'cloud':
      return <CloudAnimation />
    case 'data':
      return <DataAnimation />
    case 'erp':
      return <ERPAnimation />
    case 'web':
      return <WebAnimation />
    case 'system':
      return <SystemAnimation />
    default:
      return <SystemAnimation />
  }
}

/**
 * AI Neural Network Animation
 */
function AIAnimation() {
  return (
    <div className="relative h-80 w-80">
      <svg viewBox="0 0 300 300" className="h-full w-full">
        <defs>
          <linearGradient id="aiGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.3" />
          </linearGradient>
          <filter id="aiGlow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        
        {/* Network nodes */}
        <g filter="url(#aiGlow)">
          <circle cx="150" cy="50" r="12" fill="#7c3aed" opacity="0.9" />
          <circle cx="80" cy="150" r="10" fill="#a78bfa" opacity="0.8" />
          <circle cx="220" cy="150" r="10" fill="#a78bfa" opacity="0.8" />
          <circle cx="100" cy="250" r="10" fill="#c4b5fd" opacity="0.7" />
          <circle cx="200" cy="250" r="10" fill="#c4b5fd" opacity="0.7" />
          <circle cx="150" cy="200" r="8" fill="#f0f0f0" opacity="0.6" />
        </g>

        {/* Connecting lines with animation */}
        <g stroke="#8b5cf6" strokeWidth="1.5" opacity="0.3" strokeDasharray="5,5">
          <line x1="150" y1="50" x2="80" y2="150" />
          <line x1="150" y1="50" x2="220" y2="150" />
          <line x1="80" y1="150" x2="100" y2="250" />
          <line x1="220" y1="150" x2="200" y2="250" />
          <line x1="150" y1="50" x2="150" y2="200" />
        </g>

        {/* Pulsing circle */}
        <circle cx="150" cy="150" r="90" fill="none" stroke="#7c3aed" strokeWidth="1" opacity="0.2">
          <animate attributeName="r" from="70" to="100" dur="3s" repeatCount="indefinite" />
          <animate attributeName="opacity" from="0.3" to="0" dur="3s" repeatCount="indefinite" />
        </circle>
      </svg>
    </div>
  )
}

/**
 * Code/Terminal Animation
 */
function CodeAnimation() {
  return (
    <div className="relative h-80 w-80 rounded-lg border border-border/50 bg-gradient-to-br from-slate-950 to-slate-900 p-4 overflow-hidden">
      <div className="space-y-2 text-xs font-mono text-green-400">
        <div className="flex items-center gap-2">
          <span className="text-blue-400">$</span>
          <span>npm install @company/sdk</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-blue-400">$</span>
          <span>import</span>
          <span className="text-yellow-400">{'{ '}</span>
          <span>buildApp</span>
          <span className="text-yellow-400">{'}'}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-blue-400">$</span>
          <span>const app = </span>
          <span className="text-cyan-400">buildApp()</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-blue-400">$</span>
          <span>app</span>
          <span className="text-purple-400">.</span>
          <span className="text-green-400">deploy</span>
          <span className="text-purple-400">()</span>
        </div>
        <div className="flex items-center gap-2 pt-2">
          <span className="text-blue-400">$</span>
          <span className="inline-block w-2 h-4 bg-green-400 animate-pulse" />
        </div>
      </div>
      
      {/* Glow effect */}
      <div className="absolute inset-0 bg-gradient-to-t from-green-500/10 to-transparent opacity-0 animate-pulse" />
    </div>
  )
}

/**
 * Mobile App Animation
 */
function MobileAnimation() {
  return (
    <div className="relative h-80 w-80">
      <svg viewBox="0 0 200 350" className="h-full w-full">
        <defs>
          <linearGradient id="mobileGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0ea5e9" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
        </defs>

        {/* Phone body */}
        <rect x="40" y="30" width="120" height="250" rx="12" fill="none" stroke="#e5e7eb" strokeWidth="3" />
        
        {/* Phone notch */}
        <rect x="80" y="35" width="40" height="15" rx="4" fill="#1f2937" />
        
        {/* Screen */}
        <defs>
          <mask id="phoneMask">
            <rect x="42" y="48" width="116" height="228" rx="8" fill="white" />
          </mask>
        </defs>

        <g mask="url(#phoneMask)">
          <rect x="42" y="48" width="116" height="228" fill="url(#mobileGradient)" />
          
          {/* Animated UI elements */}
          <rect x="48" y="60" width="104" height="20" rx="4" fill="white" opacity="0.2">
            <animate attributeName="opacity" from="0.2" to="0.4" dur="2s" repeatCount="indefinite" />
          </rect>
          <rect x="48" y="90" width="104" height="12" rx="2" fill="white" opacity="0.15">
            <animate attributeName="opacity" from="0.15" to="0.3" dur="1.5s" repeatCount="indefinite" />
          </rect>
          <rect x="48" y="110" width="70" height="12" rx="2" fill="white" opacity="0.15" />
          
          {/* Scrolling indicator */}
          <circle cx="100" cy="180" r="3" fill="white" opacity="0.6">
            <animate attributeName="cy" from="160" to="200" dur="2s" repeatCount="indefinite" />
          </circle>
        </g>

        {/* Home button */}
        <circle cx="100" cy="295" r="5" fill="none" stroke="#e5e7eb" strokeWidth="2" />
      </svg>
    </div>
  )
}

/**
 * Cloud/Server Animation
 */
function CloudAnimation() {
  return (
    <div className="relative h-80 w-80">
      <svg viewBox="0 0 300 300" className="h-full w-full">
        <defs>
          <linearGradient id="cloudGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0ea5e9" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
        </defs>

        {/* Cloud shape */}
        <path
          d="M 80 180 Q 60 180 60 160 Q 60 140 80 140 Q 90 120 110 120 Q 130 120 140 140 Q 160 140 160 160 Q 160 180 140 180 Z"
          fill="url(#cloudGradient)"
          opacity="0.8"
        />

        {/* Server nodes */}
        <g>
          <rect x="100" y="60" width="40" height="30" rx="4" fill="#0ea5e9" opacity="0.6" />
          <rect x="100" y="100" width="40" height="30" rx="4" fill="#06b6d4" opacity="0.6" />
          <circle cx="105" cy="70" r="3" fill="#10b981" opacity="0.8" />
          <circle cx="130" cy="70" r="3" fill="#10b981" opacity="0.8" />
          <circle cx="105" cy="110" r="3" fill="#f59e0b" opacity="0.8" />
          <circle cx="130" cy="110" r="3" fill="#f59e0b" opacity="0.8" />
        </g>

        {/* Data transfer lines */}
        <g stroke="#0ea5e9" strokeWidth="2" opacity="0.4">
          <line x1="120" y1="90" x2="120" y2="100" />
          <line x1="130" y1="90" x2="130" y2="100" />
          <line x1="115" y1="130" x2="100" y2="160" />
          <line x1="145" y1="130" x2="160" y2="160" />
          <line x1="120" y1="130" x2="120" y2="160" />
        </g>

        {/* Pulsing indicator */}
        <circle cx="120" cy="200" r="8" fill="none" stroke="#10b981" strokeWidth="2" opacity="0.6">
          <animate attributeName="r" from="5" to="12" dur="2s" repeatCount="indefinite" />
          <animate attributeName="opacity" from="1" to="0" dur="2s" repeatCount="indefinite" />
        </circle>
      </svg>
    </div>
  )
}

/**
 * Data/Analytics Animation
 */
function DataAnimation() {
  return (
    <div className="relative h-80 w-80">
      <svg viewBox="0 0 300 300" className="h-full w-full">
        <defs>
          <linearGradient id="dataGradient" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#a78bfa" />
          </linearGradient>
        </defs>

        {/* Axes */}
        <line x1="50" y1="250" x2="250" y2="250" stroke="#e5e7eb" strokeWidth="2" />
        <line x1="50" y1="50" x2="50" y2="250" stroke="#e5e7eb" strokeWidth="2" />

        {/* Bars */}
        <rect x="70" y="180" width="20" height="70" fill="url(#dataGradient)" opacity="0.8" />
        <rect x="110" y="150" width="20" height="100" fill="url(#dataGradient)" opacity="0.7">
          <animate attributeName="height" from="50" to="100" dur="2s" repeatCount="indefinite" />
        </rect>
        <rect x="150" y="160" width="20" height="90" fill="url(#dataGradient)" opacity="0.8" />
        <rect x="190" y="140" width="20" height="110" fill="url(#dataGradient)" opacity="0.6">
          <animate attributeName="height" from="80" to="110" dur="2.5s" repeatCount="indefinite" />
        </rect>

        {/* Trend line */}
        <polyline
          points="80,160 120,140 160,130 200,110"
          stroke="#10b981"
          strokeWidth="2"
          fill="none"
          opacity="0.7"
          strokeDasharray="20,5"
        >
          <animate attributeName="stroke-dashoffset" from="0" to="25" dur="1s" repeatCount="indefinite" />
        </polyline>

        {/* Labels */}
        <text x="80" y="270" fontSize="12" fill="#9ca3af" textAnchor="middle">Q1</text>
        <text x="120" y="270" fontSize="12" fill="#9ca3af" textAnchor="middle">Q2</text>
        <text x="160" y="270" fontSize="12" fill="#9ca3af" textAnchor="middle">Q3</text>
        <text x="200" y="270" fontSize="12" fill="#9ca3af" textAnchor="middle">Q4</text>
      </svg>
    </div>
  )
}

/**
 * ERP/Gears Animation
 */
function ERPAnimation() {
  return (
    <div className="relative h-80 w-80">
      <svg viewBox="0 0 300 300" className="h-full w-full">
        <defs>
          <linearGradient id="erpGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#d97706" />
          </linearGradient>
        </defs>

        {/* Center gear */}
        <g transform="translate(150, 150)">
          <circle cx="0" cy="0" r="35" fill="url(#erpGradient)" opacity="0.8" />
          <circle cx="0" cy="0" r="25" fill="#fff" opacity="0.1" />
          
          {/* Rotating gear teeth */}
          <g>
            <rect x="-8" y="-45" width="16" height="20" fill="url(#erpGradient)" opacity="0.9">
              <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="4s" repeatCount="indefinite" />
            </rect>
            <rect x="32" y="-8" width="20" height="16" fill="url(#erpGradient)" opacity="0.9">
              <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="4s" repeatCount="indefinite" />
            </rect>
            <rect x="-8" y="25" width="16" height="20" fill="url(#erpGradient)" opacity="0.9">
              <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="4s" repeatCount="indefinite" />
            </rect>
            <rect x="-52" y="-8" width="20" height="16" fill="url(#erpGradient)" opacity="0.9">
              <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="4s" repeatCount="indefinite" />
            </rect>
          </g>
        </g>

        {/* Orbit circles representing connected systems */}
        <circle cx="150" cy="150" r="100" fill="none" stroke="#f59e0b" strokeWidth="1" opacity="0.2" />
        <circle cx="150" cy="150" r="130" fill="none" stroke="#d97706" strokeWidth="1" opacity="0.15" />

        {/* System nodes on orbit */}
        <circle cx="150" cy="50" r="6" fill="#f59e0b" opacity="0.8" />
        <circle cx="230" cy="150" r="6" fill="#f59e0b" opacity="0.8" />
        <circle cx="150" cy="250" r="6" fill="#f59e0b" opacity="0.8" />
        <circle cx="70" cy="150" r="6" fill="#f59e0b" opacity="0.8" />
      </svg>
    </div>
  )
}

/**
 * Web/Browser Animation
 */
function WebAnimation() {
  return (
    <div className="relative h-80 w-80">
      <svg viewBox="0 0 300 300" className="h-full w-full">
        <defs>
          <linearGradient id="webGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#6366f1" />
          </linearGradient>
        </defs>

        {/* Browser window */}
        <rect x="30" y="40" width="240" height="220" rx="8" fill="none" stroke="#e5e7eb" strokeWidth="2" />
        
        {/* Browser header */}
        <rect x="30" y="40" width="240" height="30" rx="8 8 0 0" fill="#f3f4f6" />
        <circle cx="45" cy="55" r="3" fill="#ef4444" opacity="0.7" />
        <circle cx="60" cy="55" r="3" fill="#f59e0b" opacity="0.7" />
        <circle cx="75" cy="55" r="3" fill="#10b981" opacity="0.7" />
        <rect x="110" y="48" width="80" height="14" rx="2" fill="#fff" opacity="0.6" />

        {/* Content with animation */}
        <g>
          <rect x="45" y="85" width="210" height="12" rx="2" fill="url(#webGradient)" opacity="0.6">
            <animate attributeName="width" from="150" to="210" dur="2s" repeatCount="indefinite" />
          </rect>
          <rect x="45" y="105" width="180" height="8" rx="2" fill="#e5e7eb" opacity="0.5" />
          <rect x="45" y="120" width="180" height="8" rx="2" fill="#e5e7eb" opacity="0.5" />
          <rect x="45" y="140" width="100" height="8" rx="2" fill="#e5e7eb" opacity="0.5" />
          
          {/* Scrollbar indicator */}
          <rect x="270" y="85" width="4" height="40" rx="2" fill="#8b5cf6" opacity="0.4">
            <animate attributeName="y" from="85" to="140" dur="2s" repeatCount="indefinite" />
          </rect>
        </g>
      </svg>
    </div>
  )
}

/**
 * System/Integration Animation (default)
 */
function SystemAnimation() {
  return (
    <div className="relative h-80 w-80">
      <svg viewBox="0 0 300 300" className="h-full w-full">
        <defs>
          <linearGradient id="systemGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#0891b2" />
          </linearGradient>
        </defs>

        {/* System boxes */}
        <rect x="50" y="50" width="60" height="60" rx="4" fill="url(#systemGradient)" opacity="0.7" />
        <rect x="190" y="50" width="60" height="60" rx="4" fill="url(#systemGradient)" opacity="0.7" />
        <rect x="50" y="190" width="60" height="60" rx="4" fill="url(#systemGradient)" opacity="0.7" />
        <rect x="190" y="190" width="60" height="60" rx="4" fill="url(#systemGradient)" opacity="0.7" />

        {/* Central hub */}
        <circle cx="150" cy="150" r="30" fill="#06b6d4" opacity="0.8" />

        {/* Connection lines */}
        <g stroke="#06b6d4" strokeWidth="2" opacity="0.3">
          <line x1="110" y1="80" x2="135" y2="130" />
          <line x1="190" y1="80" x2="165" y2="130" />
          <line x1="110" y1="220" x2="135" y2="170" />
          <line x1="190" y1="220" x2="165" y2="170" />
        </g>

        {/* Animated pulses on connections */}
        <circle cx="122" cy="105" r="3" fill="#06b6d4" opacity="0.8">
          <animate attributeName="r" from="2" to="6" dur="1.5s" repeatCount="indefinite" />
          <animate attributeName="opacity" from="1" to="0" dur="1.5s" repeatCount="indefinite" />
        </circle>
        <circle cx="178" cy="105" r="3" fill="#06b6d4" opacity="0.8">
          <animate attributeName="r" from="2" to="6" dur="1.5s" repeatCount="indefinite" delay="0.3s" />
          <animate attributeName="opacity" from="1" to="0" dur="1.5s" repeatCount="indefinite" delay="0.3s" />
        </circle>

        {/* Icons/labels */}
        <text x="80" y="87" fontSize="20" textAnchor="middle" fill="#fff" opacity="0.8">◈</text>
        <text x="220" y="87" fontSize="20" textAnchor="middle" fill="#fff" opacity="0.8">◈</text>
        <text x="80" y="227" fontSize="20" textAnchor="middle" fill="#fff" opacity="0.8">◈</text>
        <text x="220" y="227" fontSize="20" textAnchor="middle" fill="#fff" opacity="0.8">◈</text>
      </svg>
    </div>
  )
}
