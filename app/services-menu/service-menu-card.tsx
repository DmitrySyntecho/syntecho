'use client'

import Link from 'next/link'
import { useState } from 'react'
import {
  Clock, DollarSign, CheckCircle2, ArrowRight, ChevronRight, Zap,
  Cog, Code, Workflow, LayoutDashboard, Headphones, FileText, Users, Shield, LucideIcon
} from 'lucide-react'

// Icon mapping to avoid passing React components from Server to Client
const iconMap: Record<string, LucideIcon> = {
  Cog,
  Code,
  Workflow,
  LayoutDashboard,
  Headphones,
  FileText,
  Zap,
  Users,
  Shield,
}

interface ServiceData {
  id: string
  iconName: string
  title: string
  tagline: string
  color: string
  bgColor: string
  description: string
  highlights: string[]
  deliverables: string[]
  timeline: string
  startingPrice: string
  bestFor: string
  includes: string[]
  href: string
}

export function ServiceMenuCard({ service }: { service: ServiceData }) {
  const [expanded, setExpanded] = useState(false)
  const Icon = iconMap[service.iconName] || Cog

  return (
    <div
      className="group relative rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden transition-all duration-300"
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
    >
      {/* Decorative gradient bar */}
      <div
        className="absolute top-0 left-0 right-0 h-1"
        style={{ backgroundColor: service.color }}
      />

      <div className="p-8">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <div
              className="flex h-12 w-12 items-center justify-center rounded-xl mb-3 ring-1"
              style={{ backgroundColor: service.bgColor, boxShadow: `0 0 0 1px ${service.color}20` }}
            >
              <Icon className="h-6 w-6" style={{ color: service.color }} />
            </div>
            <h3 className="text-xl font-bold text-foreground">{service.title}</h3>
            <p className="text-sm font-medium mt-1" style={{ color: service.color }}>
              {service.tagline}
            </p>
          </div>
          <ChevronRight className="h-5 w-5 text-foreground/30 transition-transform duration-300 group-hover:translate-x-1" />
        </div>

        {/* Description */}
        <p className="text-sm leading-relaxed text-foreground/70 mb-6">
          {service.description}
        </p>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div
            className="rounded-lg p-3 border border-border/30"
            style={{ backgroundColor: `${service.color}08` }}
          >
            <div className="flex items-center gap-2 mb-1">
              <Clock className="h-3.5 w-3.5" style={{ color: service.color }} />
              <span className="text-xs text-foreground/60">Timeline</span>
            </div>
            <p className="text-sm font-semibold text-foreground">{service.timeline}</p>
          </div>
          <div
            className="rounded-lg p-3 border border-border/30"
            style={{ backgroundColor: `${service.color}08` }}
          >
            <div className="flex items-center gap-2 mb-1">
              <DollarSign className="h-3.5 w-3.5" style={{ color: service.color }} />
              <span className="text-xs text-foreground/60">Starting</span>
            </div>
            <p className="text-sm font-semibold text-foreground">{service.startingPrice}</p>
          </div>
        </div>

        {/* Highlights */}
        <div className="mb-6">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground/50 mb-3">
            Key Components
          </h4>
          <div className="space-y-2">
            {service.highlights.slice(0, 3).map((highlight) => (
              <div key={highlight} className="flex items-center gap-2">
                <CheckCircle2
                  className="h-3.5 w-3.5 shrink-0"
                  style={{ color: service.color }}
                />
                <span className="text-sm text-foreground/70">{highlight}</span>
              </div>
            ))}
            {service.highlights.length > 3 && (
              <p className="text-xs text-foreground/50 mt-2">
                + {service.highlights.length - 3} more components
              </p>
            )}
          </div>
        </div>

        {/* Best For */}
        <div
          className="rounded-lg p-4 mb-6 border border-border/30"
          style={{ backgroundColor: `${service.color}08` }}
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-foreground/50 mb-2">
            Best For
          </p>
          <p className="text-sm text-foreground/80">{service.bestFor}</p>
        </div>

        {/* Expanded Details */}
        {expanded && (
          <div className="space-y-4 mb-6 pt-4 border-t border-border/30 animate-in fade-in">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground/50 mb-3">
                Included in Scope
              </h4>
              <ul className="space-y-2">
                {service.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-foreground/70">
                    <Zap className="h-3.5 w-3.5 mt-0.5 shrink-0" style={{ color: service.color }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* CTA */}
        <Link
          href={service.href}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg font-semibold text-sm py-3 px-4 transition-all"
          style={{
            color: service.color,
            backgroundColor: `${service.color}15`,
            border: `1px solid ${service.color}30`
          }}
        >
          Learn More <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  )
}
