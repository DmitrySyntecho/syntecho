'use client'

import { useState } from 'react'
import { Send } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

const systemOptions = [
  'HubSpot', 'Salesforce', 'Stripe', 'QuickBooks', 'WordPress',
  'Shopify', 'AWS', 'Custom API', 'Other',
]

export function CTASection() {
  const [selectedSystems, setSelectedSystems] = useState<string[]>([])

  const toggleSystem = (system: string) => {
    setSelectedSystems((prev) =>
      prev.includes(system) ? prev.filter((s) => s !== system) : [...prev, system]
    )
  }

  return (
    <section className="relative py-24" id="contact">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-3xl px-6">
        <FadeIn>
          <div className="text-center">
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Get Started</span>
            <h2 className="mt-4 text-3xl font-bold text-foreground md:text-4xl text-balance">
              Request a Project Review
            </h2>
            <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted-foreground">
              Tell us about your project and we&apos;ll come back with a clear plan, timeline, and budget.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={150}>
          <form
            className="mt-12 space-y-6 rounded-2xl border border-border/50 bg-card p-8"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="cta-name" className="mb-2 block text-sm font-medium text-foreground">
                  Name
                </label>
                <input
                  id="cta-name"
                  type="text"
                  placeholder="John Doe"
                  className="w-full rounded-xl border border-border bg-input px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
              <div>
                <label htmlFor="cta-email" className="mb-2 block text-sm font-medium text-foreground">
                  Email
                </label>
                <input
                  id="cta-email"
                  type="email"
                  placeholder="john@company.com"
                  className="w-full rounded-xl border border-border bg-input px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="cta-company" className="mb-2 block text-sm font-medium text-foreground">
                  Company
                </label>
                <input
                  id="cta-company"
                  type="text"
                  placeholder="Acme Inc."
                  className="w-full rounded-xl border border-border bg-input px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
              <div>
                <label htmlFor="cta-website" className="mb-2 block text-sm font-medium text-foreground">
                  Website URL
                </label>
                <input
                  id="cta-website"
                  type="url"
                  placeholder="https://acme.com"
                  className="w-full rounded-xl border border-border bg-input px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>

            <div>
              <label className="mb-3 block text-sm font-medium text-foreground">
                What systems do you use?
              </label>
              <div className="flex flex-wrap gap-2">
                {systemOptions.map((system) => (
                  <button
                    key={system}
                    type="button"
                    onClick={() => toggleSystem(system)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-all ${
                      selectedSystems.includes(system)
                        ? 'border-primary bg-primary/20 text-primary'
                        : 'border-border bg-secondary text-secondary-foreground hover:border-primary/50'
                    }`}
                  >
                    {system}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="cta-message" className="mb-2 block text-sm font-medium text-foreground">
                Describe the problem
              </label>
              <textarea
                id="cta-message"
                rows={4}
                placeholder="Tell us about your current setup, pain points, and what you'd like to achieve..."
                className="w-full resize-none rounded-xl border border-border bg-input px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-accent/80 px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30 sm:w-auto"
            >
              Request a Project Review <Send className="h-4 w-4" />
            </button>
          </form>
        </FadeIn>
      </div>
    </section>
  )
}
