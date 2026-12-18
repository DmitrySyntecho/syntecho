'use client'

import { useState } from 'react'
import { Section } from '@/components/redesign/kit/blocks'

export interface CityHubTechTab {
  label: string
  items: string[]
}

export function CityHubTechStack({ title, description, tabs }: { title: string; description?: string; tabs: CityHubTechTab[] }) {
  const [active, setActive] = useState(0)
  const tab = tabs[active] ?? tabs[0]
  if (!tab) return null

  return (
    <Section tone="white" kicker="Tech stack" title={title} lead={description}>
      <div className="flex flex-col gap-6">
        <div role="tablist" className="flex flex-wrap gap-2">
          {tabs.map((t, i) => (
            <button
              key={t.label}
              role="tab"
              type="button"
              aria-selected={active === i}
              onClick={() => setActive(i)}
              className="rounded-full px-4 py-2 text-[14px] font-medium transition-all duration-300"
              style={
                active === i
                  ? { background: 'var(--rd-ink)', color: '#fff' }
                  : { background: 'var(--rd-paper)', color: 'var(--rd-text-2)' }
              }
            >
              {t.label}
            </button>
          ))}
        </div>
        <div key={tab.label} className="rd-in flex flex-wrap gap-2.5 rounded-[18px] p-6 md:p-8" style={{ background: 'var(--rd-paper)' }}>
          {tab.items.map((item) => (
            <span
              key={item}
              className="rounded-[10px] bg-white px-4 py-2.5 text-[14px] font-medium"
              style={{ boxShadow: '0 0 0 1px var(--rd-line) inset', color: 'var(--rd-text)' }}
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </Section>
  )
}
