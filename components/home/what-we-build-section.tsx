'use client'

import Link from 'next/link'
import { FadeIn } from '@/components/ui/fade-in'
import { Users, Cog, LayoutDashboard, BarChart3 } from 'lucide-react'

const buildCategories = [
  {
    title: 'Sales & CRM Systems',
    icon: Users,
    items: ['Lead routing', 'Pipeline automation', 'Follow-up sequences'],
    href: '/solutions/sales-automation-system',
    color: 'oklch(0.72 0.19 145)',
  },
  {
    title: 'Operations Systems',
    icon: Cog,
    items: ['Job tracking', 'Scheduling', 'Delivery workflows'],
    href: '/solutions/operations-management-system',
    color: 'oklch(0.72 0.15 195)',
  },
  {
    title: 'Client Portals',
    icon: LayoutDashboard,
    items: ['Dashboards', 'Communication', 'Document management'],
    href: '/solutions/client-portal-system',
    color: 'oklch(0.58 0.23 290)',
  },
  {
    title: 'Reporting Systems',
    icon: BarChart3,
    items: ['Real-time dashboards', 'Performance tracking', 'Financial insights'],
    href: '/solutions/business-intelligence-dashboard',
    color: 'oklch(0.7 0.18 250)',
  },
]

export function WhatWeBuildSection() {
  return (
    <section className="relative py-20 px-4 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent">
      <div className="mx-auto max-w-5xl">
        <FadeIn>
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">
            What We Actually Build
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {buildCategories.map((category, index) => (
            <FadeIn key={category.title} delay={100 + index * 75}>
              <Link
                href={category.href}
                className="group block h-full p-6 rounded-xl border border-border/50 bg-card/30 hover:bg-card/60 hover:border-primary/30 transition-all duration-300"
              >
                <div
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg mb-4"
                  style={{ backgroundColor: `color-mix(in oklch, ${category.color} 15%, transparent)` }}
                >
                  <category.icon
                    className="w-5 h-5"
                    style={{ color: category.color }}
                  />
                </div>
                <h3 className="font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {category.title}
                </h3>
                <ul className="space-y-1.5">
                  {category.items.map((item) => (
                    <li key={item} className="text-sm text-foreground/60">
                      {item}
                    </li>
                  ))}
                </ul>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
