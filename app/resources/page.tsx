'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Clock, BookOpen, FileText, HelpCircle, Lightbulb } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'
import { cn } from '@/lib/utils'

const categories = ['All', 'Blog', 'Use Cases', 'Guides', 'FAQ']

const resources = [
  {
    type: 'Blog',
    title: 'Why Your ERP Implementation Is Failing (And How to Fix It)',
    description: 'The 5 most common ERP implementation mistakes and the systematic approach that prevents them.',
    readTime: '8 min read',
    industry: 'Professional Services',
    href: '#',
  },
  {
    type: 'Use Cases',
    title: 'How a Marketing Agency Automated Client Reporting',
    description: 'Case study: Replacing 15 hours of weekly manual reporting with an automated pipeline.',
    readTime: '5 min read',
    industry: 'Marketing Agencies',
    href: '#',
  },
  {
    type: 'Guides',
    title: 'The Business Systems Assessment Checklist',
    description: 'A step-by-step framework for auditing your current systems and identifying automation opportunities.',
    readTime: '12 min read',
    industry: null,
    href: '#',
  },
  {
    type: 'Blog',
    title: 'AI in Business Operations: Where to Start',
    description: 'A practical guide to identifying where AI automation will have the highest ROI in your operations.',
    readTime: '10 min read',
    industry: null,
    href: '#',
  },
  {
    type: 'Use Cases',
    title: 'Loan Origination Automation for a Fintech Lender',
    description: 'How we reduced loan processing time by 80% with AI-powered document verification.',
    readTime: '6 min read',
    industry: 'Finance',
    href: '#',
  },
  {
    type: 'FAQ',
    title: 'Odoo vs Salesforce: Which CRM Is Right for You?',
    description: 'An honest comparison of Odoo and Salesforce for mid-market businesses, with decision criteria.',
    readTime: '7 min read',
    industry: null,
    href: '#',
  },
  {
    type: 'Guides',
    title: 'How to Scope a Custom Software Project',
    description: 'What to prepare, what questions to ask, and how to evaluate proposals from development firms.',
    readTime: '15 min read',
    industry: null,
    href: '#',
  },
  {
    type: 'Blog',
    title: 'The Hidden Cost of Disconnected Systems',
    description: 'Quantifying the time, money, and opportunity cost of running your business on disconnected tools.',
    readTime: '6 min read',
    industry: null,
    href: '#',
  },
  {
    type: 'Use Cases',
    title: 'Field-to-Office Automation for a General Contractor',
    description: 'Connecting crews, job sites, and the back office with a custom job management platform.',
    readTime: '5 min read',
    industry: 'Construction',
    href: '#',
  },
]

const typeIcons: Record<string, typeof BookOpen> = {
  Blog: BookOpen,
  'Use Cases': Lightbulb,
  Guides: FileText,
  FAQ: HelpCircle,
}

const typeColors: Record<string, string> = {
  Blog: 'oklch(0.72 0.15 195)',
  'Use Cases': 'oklch(0.72 0.19 145)',
  Guides: 'oklch(0.7 0.18 250)',
  FAQ: 'oklch(0.75 0.18 60)',
}

export default function ResourcesPage() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = activeCategory === 'All'
    ? resources
    : resources.filter((r) => r.type === activeCategory)

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-20 lg:pt-44 lg:pb-28">
        <div className="pointer-events-none absolute inset-0">
          <div className="grid-pattern absolute inset-0" />
          <div className="absolute top-20 left-1/3 h-[500px] w-[500px] rounded-full bg-primary/15 blur-[160px]" />
          <div className="vignette absolute inset-0" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 text-center">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Resources</span>
            <h1 className="mt-4 text-4xl font-bold leading-[1.1] tracking-tight text-foreground md:text-5xl lg:text-6xl text-balance">
              Insights & <span className="gradient-text">Guides</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-foreground/60">
              Practical content on business systems, AI automation, and software development.
              Written by the engineers who build this every day.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Filters + Content */}
      <section className="relative pb-24">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <div className="mb-10 flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    'rounded-lg border px-4 py-2 text-sm font-medium transition-all',
                    activeCategory === cat
                      ? 'border-primary bg-primary/20 text-primary'
                      : 'border-border/50 bg-card text-foreground/60 hover:border-primary/50 hover:text-foreground'
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </FadeIn>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((resource, index) => {
              const Icon = typeIcons[resource.type] || BookOpen
              const color = typeColors[resource.type] || 'oklch(0.72 0.15 195)'

              return (
                <FadeIn key={resource.title} delay={index * 60}>
                  <Link
                    href={resource.href}
                    className="card-glow group flex h-full flex-col rounded-2xl border border-border/50 bg-card p-6"
                  >
                    <div className="mb-4 flex items-center gap-3">
                      <div
                        className="flex h-8 w-8 items-center justify-center rounded-lg"
                        style={{ backgroundColor: `${color.replace(')', ' / 0.15)')}` }}
                      >
                        <Icon className="h-4 w-4" style={{ color }} />
                      </div>
                      <span className="text-xs font-medium uppercase tracking-wider" style={{ color }}>{resource.type}</span>
                    </div>
                    <h3 className="text-base font-semibold text-foreground leading-snug">{resource.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-foreground/60">
                      {resource.description}
                    </p>
                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-xs text-foreground/40">
                        <Clock className="h-3.5 w-3.5" />
                        {resource.readTime}
                      </div>
                      <div className="flex items-center gap-1 text-sm font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
                        Read <ArrowRight className="h-3.5 w-3.5" />
                      </div>
                    </div>
                  </Link>
                </FadeIn>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        </div>
        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground md:text-4xl text-balance">
              Want a personalized assessment?
            </h2>
            <p className="mx-auto mt-4 max-w-xl leading-relaxed text-foreground/60">
              Skip the reading. Get a free systems assessment specific to your business.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/assessment"
                className="group inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90"
              >
                Get a Free Assessment <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-primary/50 px-7 py-3.5 text-sm font-semibold text-primary transition-all hover:bg-primary/10"
              >
                Book a Call
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
