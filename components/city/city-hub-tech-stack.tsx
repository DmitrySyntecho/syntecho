'use client'

import { useState } from 'react'
import { BarChart3 } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export interface CityHubTechTab {
  label: string
  items: string[]
}

export function CityHubTechStack({
  title,
  description,
  tabs,
}: {
  title: string
  description?: string
  tabs: CityHubTechTab[]
}) {
  const [activeTechTab, setActiveTechTab] = useState(0)

  return (
    <section className="border-t border-border/30 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <FadeIn>
          <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Tech Stack</span>
          <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">{title}</h2>
          {description ? <p className="mt-3 text-lg text-muted-foreground">{description}</p> : null}
        </FadeIn>

        <FadeIn delay={100}>
          <div className="mt-10 flex flex-wrap gap-2">
            {tabs.map((tab, index) => (
              <button
                key={tab.label}
                type="button"
                onClick={() => setActiveTechTab(index)}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-all ${
                  activeTechTab === index
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border/50 bg-background/50 text-foreground/70 hover:border-primary/40 hover:text-foreground'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={150}>
          <div className="mt-8 rounded-2xl border border-border/50 bg-card/60 p-8">
            <div className="flex items-center gap-3">
              <BarChart3 className="h-5 w-5 text-primary" />
              <h3 className="text-xl font-bold text-foreground">{tabs[activeTechTab].label}</h3>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              {tabs[activeTechTab].items.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-border/50 bg-background px-4 py-2 text-sm text-foreground/80"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
